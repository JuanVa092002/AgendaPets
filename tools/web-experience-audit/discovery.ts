type Classification = 'IN_SCOPE' | 'OUT_OF_SCOPE' | 'DUPLICATE' | 'REDIRECT' | 'BLOCKED' | 'UNKNOWN';
type Source = 'seed' | 'sitemap' | 'rendered' | 'redirect';

interface Route {
  url: string;
  classification: Classification;
  reason: string;
  source: Source;
  destination?: string;
}

interface Options {
  maxPages: number;
  visit(url: string): Promise<{ url: string; links: string[]; blocked: boolean }>;
  onProgress?(snapshot: { routes: Route[]; pending: string[] }): Promise<void>;
}

const commercial = /(?:^|[-/])(product|products|produto|productos|feature|features|funcionalidades|funciones|solution|solutions|soluciones|industries|industry|industrias|use-case|use-cases|casos-de-uso|integration|integrations|integraciones|pricing|precio|precios|plans|planes|tarifas|compare|comparison|comparisons|alternatives|vs|customers|clientes|success-stor(?:y|ies)|case-stud(?:y|ies)|casos-de-exito|demo|contact|enterprise|business|freelancers|scheduling|availability|meetings|notetaker|callie|ai-assistant|payments|payouts|checkout|automation|workflow|routing|invoicing|accounting|banking|features|marketing|sales)(?:[-/]|$)/i;
const excluded = /(?:^|\/)(?:help(?:-center)?|support|docs|developers|docs-api|api|community|legal|terms(?:-and-conditions)?|privacy(?:-policy)?|cookie(?:-policy|s)?|careers?|jobs|dashboard|admin|auth|login|log-in|sign-in|sign-up|signup|register|status|press|newsroom|cart)(?:\/|$)/i;
const languages = /^(?:en|es|pt|fr|de|it|nl|ja|ko|zh|ca|pl|sv|no|da|fi|ru|uk|tr|id|hi|ar|he|vi|th|(?:en|es|pt|fr|de|zh|ja)[-_][a-z]{2})$/i;

function normalize(raw: string, base: string): string | undefined {
  try {
    const url = new URL(raw, base);
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) return;
    url.search = '';
    url.hash = '';
    url.pathname = url.pathname.replace(/\/{2,}/g, '/').replace(/\/$/, '') || '/';
    return url.href;
  } catch { return undefined; }
}

function sameSite(left: URL, right: URL) {
  return left.hostname.replace(/^www\./, '') === right.hostname.replace(/^www\./, '')
    && left.port === right.port;
}

function routeLanguage(path: string) {
  return path.slice(1).split('/').slice(0, path.startsWith('/lang/') ? 2 : 1).find(part => languages.test(part));
}

function classify(url: string, seed: URL, source: Source): Route {
  const result = (classification: Classification, reason: string): Route => ({ url, classification, reason, source });
  const parsed = new URL(url);
  const path = parsed.pathname;
  if (!sameSite(parsed, seed) || parsed.protocol !== 'https:') {
    return result('OUT_OF_SCOPE', 'Destino externo o fuera del origen HTTPS del sitio público auditado.');
  }
  if (/\.(?:pdf|zip|svg|png|webp|jpe?g|mp4|woff2?|xml|json|txt)$/i.test(path)) {
    return result('OUT_OF_SCOPE', 'Recurso estático, no una pantalla comercial.');
  }
  const language = routeLanguage(path);
  const preferred = routeLanguage(seed.pathname) ?? 'en';
  if (language && language.split(/[-_]/)[0].toLowerCase() !== preferred.split(/[-_]/)[0].toLowerCase()) {
    return result('OUT_OF_SCOPE', 'Variante de idioma distinta de la priorizada para esta ejecución.');
  }
  if (excluded.test(path)) return result('OUT_OF_SCOPE', 'Soporte, documentación, cuenta, estado o contenido institucional.');
  if (/\/(?:academy|blog|resources|recursos|learn)\//i.test(path)
      && !/\/(?:case-stud(?:y|ies)|success-stor(?:y|ies)|casos-de-exito)\//i.test(path)) {
    return result('UNKNOWN', 'Contenido editorial pendiente de determinar relevancia comercial.');
  }
  if (commercial.test(path)) return result('IN_SCOPE', 'Ruta de producto, solución o adquisición identificada por su URL comercial.');
  return result('UNKNOWN', 'El propósito comercial de esta ruta requiere revisión.');
}

async function getText(url: string, origin: URL): Promise<string> {
  const signal = AbortSignal.timeout(8500);
  for (let redirects = 0; redirects <= 3; redirects++) {
    const response = await fetch(url, { signal, redirect: 'manual' });
    if (response.status >= 300 && response.status < 400) {
      const to = response.headers.get('location');
      if (!to) throw Error('Redirección sin destino.');
      const next = new URL(to, url);
      if (!sameSite(next, origin) || next.protocol !== 'https:') throw Error('Redirección de metadatos fuera del sitio HTTPS.');
      url = next.href;
      continue;
    }
    if (!response.ok) throw Error(`HTTP ${response.status}`);
    return response.text();
  }
  throw Error('Demasiadas redirecciones de metadatos.');
}

function robotsAccess(text: string) {
  const groups: { agents: string[]; rules: [boolean, string][] }[] = [];
  let current: typeof groups[number] | undefined;
  for (const raw of text.split(/\r?\n/)) {
    const [, directive, value] = raw.replace(/#.*$/, '').match(/^\s*([\w-]+)\s*:\s*(.*?)\s*$/) ?? [];
    if (!value) continue;
    if (directive.toLowerCase() === 'user-agent') {
      if (!current || current.rules.length) {
        current = { agents: [], rules: [] };
        groups.push(current);
      }
      current.agents.push(value.toLowerCase());
    } else if (current && /^(allow|disallow)$/i.test(directive) && value.startsWith('/')) {
      current.rules.push([directive.toLowerCase() === 'allow', value]);
    }
  }
  const rules = groups.filter(group => group.agents.includes('*')).flatMap(group => group.rules);
  return (url: string) => {
    const path = new URL(url).pathname;
    const best = rules.filter(([, value]) => {
      const escaped = value.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*');
      return new RegExp(`^${escaped}`).test(path);
    }).sort((a, b) => b[1].length - a[1].length || Number(b[0]) - Number(a[0]))[0];
    return best?.[0] ?? true;
  };
}

async function metadata(seed: URL, add: (link: string, base: string, source: Source) => void, gap: (url: string, reason: string, source: Source) => void) {
  const robotsUrl = new URL('/robots.txt', seed).href;
  let robots = '';
  try { robots = await getText(robotsUrl, seed); } catch (error) {
    gap(robotsUrl, `No se pudo comprobar robots.txt: ${String(error)}`, 'sitemap');
  }
  const sitemaps = [...robots.matchAll(/^\s*sitemap:\s*(\S+)/gim)].map(match => match[1]);
  const queue = new Set(sitemaps.length ? sitemaps : [new URL('/sitemap.xml', seed).href]);
  const seen = new Set<string>();
  const limit = 25;
  for (const location of queue) {
    const url = normalize(location, seed.href);
    if (!url || seen.has(url)) continue;
    if (!sameSite(new URL(url), seed)) {
      gap(url, 'Sitemap externo pendiente de revisión.', 'sitemap');
      continue;
    }
    if (seen.size >= limit) {
      gap(url, `Sitemap pendiente. Se alcanzó el presupuesto explícito de ${limit} archivos XML.`, 'sitemap');
      continue;
    }
    seen.add(url);
    try {
      const xml = await getText(url, seed);
      const matches = [...xml.matchAll(/<loc(?:\s[^>]*)?>\s*(.*?)\s*<\/loc>/gis)]
        .map(match => match[1].replace(/&amp;/g, '&'));
      if (!/<(?:\w+:)?(?:sitemapindex|urlset)\b/i.test(xml)) {
        gap(url, 'La respuesta no se identificó como sitemap XML.', 'sitemap');
      } else if (/<(?:\w+:)?sitemapindex\b/i.test(xml)) {
        for (const child of matches) queue.add(new URL(child, url).href);
      } else {
        for (const child of matches) add(child, url, 'sitemap');
      }
    } catch (error) {
      gap(url, `No se pudo leer el sitemap: ${String(error)}`, 'sitemap');
    }
  }
  return robotsAccess(robots);
}

export async function discover(seedUrl: string, options: Options): Promise<{ routes: Route[]; pending: string[] }> {
  const normalizedSeed = normalize(seedUrl, seedUrl);
  if (!normalizedSeed) throw new Error('URL inicial inválida.');
  const seed = new URL(normalizedSeed);
  const records = new Map<string, Route>();
  const queue = new Set<string>();
  const visited = new Set<string>();
  const pending = new Set<string>();
  const rendered = new Set<string>();

  function add(link: string, base: string, source: Source) {
    const url = normalize(link, base);
    if (!url) return;
    if (source === 'rendered') rendered.add(url);
    if (records.has(url)) return;
    const record = source === 'seed'
      ? { url, classification: 'IN_SCOPE' as const, reason: 'Portada indicada para la auditoría.', source }
      : classify(url, seed, source);
    records.set(url, record);
    if (record.classification === 'IN_SCOPE') queue.add(url);
  }
  add(seed.href, seed.href, 'seed');
  const allows = await metadata(seed, add, (url, reason, source) => {
    records.set(url, { url, reason, classification: 'UNKNOWN', source });
    pending.add(url);
  });
  const publish = (active?: string) => options.onProgress?.({
    routes: [...records.values()],
    pending: [...new Set([...pending, ...queue, ...(active ? [active] : [])])],
  });
  await publish();

  const next = () => [...queue].sort((a, b) =>
    Number(b === seed.href) - Number(a === seed.href)
    || Number(rendered.has(b)) - Number(rendered.has(a))
    || a.localeCompare(b))[0];

  for (let attempts = 0; queue.size && attempts < options.maxPages;) {
    const url = next();
    queue.delete(url);
    const record = records.get(url)!;
    if (!allows(url)) {
      record.classification = 'BLOCKED';
      record.reason = 'Excluida por robots.txt.';
      continue;
    }
    attempts++;
    visited.add(url);
    await publish(url);
    try {
      const result = await options.visit(url);
      if (result.blocked) {
        record.classification = 'BLOCKED';
        record.reason = 'Acceso público bloqueado durante la navegación.';
        continue;
      }
      const final = normalize(result.url, url) ?? url;
      if (final !== url) {
        record.classification = visited.has(final) ? 'DUPLICATE' : 'REDIRECT';
        record.destination = final;
        record.reason = visited.has(final) ? 'El destino de la redirección ya fue visitado.' : 'Redirección observada en navegador.';
        if (sameSite(new URL(final), seed) && new URL(final).protocol === 'https:') {
          const target = classify(final, seed, 'redirect');
          if (target.classification !== 'OUT_OF_SCOPE') {
            records.set(final, { url: final, classification: 'IN_SCOPE', reason: 'Destino observado de una ruta comercial.', source: 'redirect' });
          } else {
            records.set(final, target);
          }
          queue.delete(final);
          visited.add(final);
        } else add(final, url, 'redirect');
      }
      for (const link of result.links) add(link, final, 'rendered');
    } catch (error) {
      record.classification = 'UNKNOWN';
      record.reason = `Error de navegación: ${String(error)}`;
      pending.add(url);
    }
    await publish();
  }
  for (const url of queue) {
    if (allows(url)) {
      pending.add(url);
    } else {
      const record = records.get(url)!;
      record.classification = 'BLOCKED';
      record.reason = 'Excluida por robots.txt.';
    }
  }
  for (const record of records.values()) if (record.classification === 'UNKNOWN') pending.add(record.url);
  return { routes: [...records.values()], pending: [...pending] };
}
