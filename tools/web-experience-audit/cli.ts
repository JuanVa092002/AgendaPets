import { createHash } from 'node:crypto';
import { appendFile, mkdir, mkdtemp, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { isAbsolute, join, relative, resolve } from 'node:path';
import { Command, Option } from 'commander';
import { strFromU8, strToU8, unzipSync, zipSync } from 'fflate';
import pino from 'pino';
import { chromium, type Browser } from 'playwright';
import { capture } from './browser.js';
import { discover } from './discovery.js';
import { report } from './report.js';

const sites = {
  calendly: 'https://calendly.com/',
  make: 'https://www.make.com/',
  clickup: 'https://clickup.com/',
  holded: 'https://www.holded.com/',
  brevo: 'https://www.brevo.com/es/',
  amplemarket: 'https://www.amplemarket.com/',
  yuno: 'https://y.uno/es',
} as const;
const viewportList = '1920x1080,1440x900,1280x800,1024x768,768x1024,430x932,390x844,375x812';
const logger = pino({ base: undefined });
const wait = (ms: number) => new Promise<void>(resolveWait => setTimeout(resolveWait, ms));

type Settings = {
  output: string; viewports: string; maxPages: number; concurrency: number;
  navigationTimeout: number; retries: number; scrollSteps: number; interactionDepth: number;
  locale?: string; reducedMotion: boolean; video: boolean; domains?: string;
};
type View = { evidence: string; sha256: string };
type PageState = { url: string; views: Record<string, View>; errors?: string[] };
type SiteState = {
  schema_version: string; site: string; seed: string; expectedViewports: string[];
  routes: Awaited<ReturnType<typeof discover>>['routes'];
  pending: Awaited<ReturnType<typeof discover>>['pending'];
  pages: Record<string, PageState>;
};

function parseInteger(value: string): number {
  if (!/^\d+$/.test(value) || !Number.isSafeInteger(Number(value))) throw new Error('Expected a nonnegative integer');
  return Number(value);
}

function cleanUrl(url: string): string {
  if (!/^https?:/i.test(url)) return url.split(':', 1)[0] + ':';
  const parsed = new URL(url);
  parsed.username = '';
  parsed.password = '';
  for (const key of parsed.searchParams.keys()) {
    if (/token|auth|password|email|session|signature|key|code|credential/i.test(key)) parsed.searchParams.set(key, '[redacted]');
  }
  parsed.hash = '';
  return parsed.href;
}

async function json(path: string, value: unknown) {
  const temporary = path + '.tmp';
  await writeFile(temporary, JSON.stringify(value, null, 2) + '\n');
  await rename(temporary, path);
}

async function previous(path: string): Promise<SiteState | undefined> {
  try {
    return JSON.parse(await readFile(path, 'utf8')) as SiteState;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
  }
}

async function valid(view?: View) {
  if (!view?.evidence) return false;
  try {
    const data = await readFile(view.evidence);
    return createHash('sha256').update(data).digest('hex') === view.sha256;
  } catch {
    return false;
  }
}

function cachedPath(root: string, entry: View) {
  const target = resolve(root, entry.evidence);
  const path = relative(root, target);
  if (!path || isAbsolute(path) || path === '..' || path.startsWith('../') || path.startsWith('..\\')) {
    throw new Error('Checkpoint evidence points outside the output directory');
  }
  return target;
}

function redact(text: string): string {
  return text.replace(/[\w.%+-]+@[\w.-]+\.[A-Za-z]{2,}/g, '[email]')
    .replace(/Bearer\s+\S+|(?:token|password|secret)[=:]\s*[^\s&"']+/gi, '[redacted]')
    .slice(0, 400);
}

async function sanitizedTrace(raw: string, output: string) {
  const zip = unzipSync(await readFile(raw));
  const filtered: Record<string, Uint8Array> = {};
  for (const [name, bytes] of Object.entries(zip)) {
    if (!/\.trace$/.test(name)) continue;
    const events = strFromU8(bytes).split('\n').filter(Boolean).flatMap(line => {
      const item = JSON.parse(line);
      if (!['context-options', 'before', 'after', 'event'].includes(item.type)) return [];
      const allowed = ['type', 'version', 'origin', 'browserName', 'platform', 'sdkLanguage',
        'wallTime', 'monotonicTime', 'startTime', 'endTime', 'time', 'callId', 'pageId', 'class', 'method'];
      return [JSON.stringify(Object.fromEntries(allowed.filter(key => key in item).map(key => [key, item[key]])))];
    });
    filtered[name] = strToU8(events.join('\n') + '\n');
  }
  if (!Object.keys(filtered).length) throw new Error('Trace has no action timeline');
  await writeFile(output, zipSync(filtered));
}

async function auditSite(browser: Browser, site: string, seed: string, settings: Settings) {
  const folder = join(settings.output, site);
  await mkdir(folder, { recursive: true });
  const event = (details: Record<string, unknown>) => appendFile(join(settings.output, 'audit-execution-log.jsonl'),
    JSON.stringify({ site, timestamp: new Date().toISOString(), ...details }) + '\n');
  const statePath = join(folder, 'state.json');
  const dimensions = settings.viewports.split(',').map(value => {
    const match = /^(\d+)x(\d+)$/.exec(value);
    if (!match || Number(match[1]) < 240 || Number(match[2]) < 240) throw new Error('Invalid viewport ' + value);
    return { key: value, width: Number(match[1]), height: Number(match[2]) };
  });
  const variants = dimensions.flatMap(item => settings.reducedMotion
    ? [{ ...item, reduce: false }, { ...item, key: item.key + '-reduce', reduce: true }]
    : [{ ...item, reduce: false }]);
  const state: SiteState = await previous(statePath) ?? {
    schema_version: '1.0.0', site, seed, expectedViewports: [], routes: [], pending: [], pages: {},
  };
  state.expectedViewports = [...new Set([...viewportList.split(','), ...state.expectedViewports, ...variants.map(item => item.key)])];
  if (state.seed !== seed) throw new Error('Output directory already contains a different seed for ' + site);
  const checkpoints = () => json(statePath, state);
  await checkpoints();

  const result = await discover(seed, {
    maxPages: settings.maxPages,
    onProgress: async snapshot => {
      state.routes = snapshot.routes;
      state.pending = snapshot.pending;
      await checkpoints();
    },
    visit: async url => {
      const id = createHash('sha256').update(url).digest('hex').slice(0, 16);
      const record = state.pages[id] ??= { url: cleanUrl(url), views: {} };
      const links = new Set<string>();
      let final = url;
      let blocked = false;
      record.errors = [];
      for (const variant of variants) {
        const entry = record.views[variant.key];
        if (entry && await valid({ ...entry, evidence: cachedPath(settings.output, entry) })) {
          const cached = JSON.parse(await readFile(cachedPath(settings.output, entry), 'utf8'));
          for (const link of cached.links ?? []) links.add(link);
          final = cached.url ?? final;
          continue;
        }
        delete record.views[variant.key];
        for (let attempt = 0; attempt <= settings.retries; attempt++) {
          const directory = join(folder, id, variant.key);
          await mkdir(directory, { recursive: true });
          const context = await browser.newContext({
            viewport: { width: variant.width, height: variant.height },
            locale: settings.locale ?? (['brevo', 'yuno'].includes(site) ? 'es-ES' : 'en-US'),
            reducedMotion: variant.reduce ? 'reduce' : 'no-preference',
            recordVideo: settings.video ? { dir: join(directory, 'video') } : undefined,
          });
          const network: unknown[] = [], consoleLog: unknown[] = [];
          const temporary = await mkdtemp(join(tmpdir(), 'experience-audit-'));
          try {
            const page = await context.newPage();
            await context.tracing.start({ screenshots: false, snapshots: false, sources: false });
            page.setDefaultTimeout(settings.navigationTimeout);
            page.on('response', response => network.push({ url: cleanUrl(response.url()), status: response.status(), type: response.request().resourceType() }));
            page.on('requestfailed', request => network.push({ url: cleanUrl(request.url()), failure: redact(request.failure()?.errorText ?? 'unknown') }));
            page.on('console', message => {
              if (['error', 'warning'].includes(message.type())) consoleLog.push({ level: message.type(), message: redact(message.text()) });
            });
            await wait(400);
            const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: settings.navigationTimeout });
            final = page.url();
            if (new URL(final).origin !== new URL(url).origin &&
                new URL(final).hostname.replace(/^www\./, '') !== new URL(url).hostname.replace(/^www\./, '')) {
              throw new Error('Redirected outside the public site hostname');
            }
            blocked = [401, 403, 429, 503].includes(response?.status() ?? 0)
              || /captcha|just a moment|access denied/i.test(await page.title());
            if (blocked || !response || response.status() >= 400) {
              throw new Error('Navigation unavailable, HTTP ' + (response?.status() ?? 'unknown'));
            }
            const observation = await capture(page, directory, { steps: settings.scrollSteps, interactionDepth: settings.interactionDepth });
            for (const link of observation.links) links.add(link);
            const traceRaw = join(temporary, 'raw.zip');
            await context.tracing.stop({ path: traceRaw });
            await sanitizedTrace(traceRaw, join(directory, 'trace.zip'));
            const evidencePath = join(directory, 'evidence.json');
            await json(evidencePath, {
              ...observation, url: cleanUrl(final), viewport: variant, links: observation.links.map(cleanUrl),
              schema_version: '1.0.0', id: `${site}-${id}-${variant.key}`, timestamp: new Date().toISOString(),
              network, console: consoleLog, trace: 'trace.zip',
            });
            const sha256 = createHash('sha256').update(await readFile(evidencePath)).digest('hex');
            record.views[variant.key] = { evidence: relative(settings.output, evidencePath), sha256 };
            await checkpoints();
            await event({ url: cleanUrl(final), view: variant.key, status: 'OBSERVED', evidence: record.views[variant.key].evidence });
            logger.info({ site, view: variant.key, url: cleanUrl(final) }, 'captured');
            break;
          } catch (error) {
            const message = redact(String(error));
            if (blocked || attempt === settings.retries) record.errors.push(variant.key + ': ' + message);
            await event({ url: cleanUrl(url), view: variant.key, status: blocked ? 'BLOCKED' : 'FAILED', attempt, message });
            logger.warn({ site, view: variant.key, message }, 'capture failed');
            if (blocked) break;
            await wait(500 * (attempt + 1));
          } finally {
            await context.close();
            await rm(temporary, { recursive: true, force: true });
          }
        }
        if (blocked) break;
      }
      await checkpoints();
      return { url: final, links: [...links], blocked };
    },
  });
  state.routes = result.routes;
  state.pending = result.pending;
  await checkpoints();
}

function options(command: Command) {
  return command.option('-o, --output <path>', 'Directorio de evidencias', 'artifacts')
    .option('--viewports <list>', 'Lista ancho x alto', viewportList)
    .option('--max-pages <number>', 'Presupuesto de páginas por sitio', parseInteger, 10)
    .option('--concurrency <number>', 'Sitios simultáneos', parseInteger, 2)
    .option('--navigation-timeout <ms>', 'Presupuesto de navegación', parseInteger, 25000)
    .option('--retries <number>', 'Reintentos por estado', parseInteger, 1)
    .option('--scroll-steps <number>', 'Presupuesto de muestras por vista', parseInteger, 20)
    .option('--interaction-depth <number>', 'Presupuesto de controles por vista', parseInteger, 8)
    .option('--reduced-motion', 'Añadir estados con movimiento reducido', false)
    .option('--video', 'Registrar video local del navegador', false)
    .option('--domains <list>', 'Sitios por nombre o URL pública')
    .option('--locale <locale>', 'Idioma del navegador');
}

function selected(value?: string): Record<string, string> {
  if (!value) return { ...sites };
  return Object.fromEntries(value.split(',').map(raw => {
    const name = raw.trim();
    if (Object.hasOwn(sites, name)) return [name, sites[name as keyof typeof sites]];
    const url = new URL(name);
    if (url.protocol !== 'https:' || url.username || url.password || !url.hostname.includes('.')) {
      throw new Error('Use a public HTTPS URL');
    }
    return [url.hostname.replace(/^www\./, ''), cleanUrl(url.href)];
  }));
}

async function run(value: string | undefined, settings: Settings) {
  settings.output = resolve(settings.output);
  if (settings.concurrency < 1 || settings.navigationTimeout < 1 || settings.scrollSteps < 1) throw new Error('Invalid execution budget');
  const inputs = Object.entries(selected(value ?? settings.domains));
  const browser = await chromium.launch();
  const failures: string[] = [];
  try {
    await Promise.all(Array.from({ length: Math.min(settings.concurrency, inputs.length) }, async () => {
      let entry;
      while ((entry = inputs.shift())) {
        try {
          await auditSite(browser, entry[0], entry[1], settings);
        } catch (error) {
          const message = redact(String(error));
          failures.push(entry[0] + ': ' + message);
          logger.error({ site: entry[0], message }, 'site error');
        }
      }
    }));
  } finally {
    await browser.close();
    await mkdir(settings.output, { recursive: true });
    await json(join(settings.output, 'execution.json'), { finished: new Date().toISOString(), failures });
    await report(settings.output);
  }
  if (failures.length) process.exitCode = 1;
}

const app = new Command().name('audit');
options(app.command('all')).action((settings: Settings) => run(undefined, settings));
options(app.command('site').argument('<name>')).action((name: string, settings: Settings) => run(name, settings));
options(app.command('resume')).action((settings: Settings) => run(undefined, settings));
for (const name of ['report', 'coverage', 'status', 'gaps']) {
  app.command(name)
    .addOption(new Option('-o, --output <path>', 'Directorio de evidencias').default('artifacts'))
    .action(async ({ output }: { output: string }) => {
      const result = await report(resolve(output));
      const sites = result.sites.map(({ gaps, coverage, ...site }) => {
        if (name === 'gaps') return { site: site.site, gaps };
        if (name === 'coverage') return { ...site, gapCount: gaps.length, coverage };
        return { ...site, gapCount: gaps.length };
      });
      process.stdout.write(JSON.stringify({ ...result, sites }, null, 2) + '\n');
    });
}
await app.parseAsync().catch(error => {
  logger.error({ message: redact(String(error)) }, 'audit failed');
  process.exitCode = 1;
});
