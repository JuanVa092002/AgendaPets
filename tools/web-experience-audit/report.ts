import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { mkdir, open, readFile, readdir, realpath, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";

export const schemaVersion = "1.0.0";
export const Status = z.enum(["DISCOVERED", "QUEUED", "IN_PROGRESS", "OBSERVED", "DOCUMENTED", "VERIFIED", "FAILED", "BLOCKED", "NOT_TESTED", "OUT_OF_SCOPE"]);
const Class = z.enum(["IN_SCOPE", "OUT_OF_SCOPE", "DUPLICATE", "REDIRECT", "BLOCKED", "UNKNOWN"]);
const id = z.string().min(1);
const base = z.object({ id, schema_version: z.literal(schemaVersion), site: id, status: Status, evidence_ids: z.array(id) });
const pageEntity = base.extend({ page_id: id, viewport: id });
const detail = z.object({}).passthrough();
export const schemas = {
  Site: base.extend({ url: z.string().url() }),
  Route: base.extend({ url: z.string().url(), classification: Class, reason: id }),
  Page: base.extend({ url: z.string().url() }),
  Section: pageEntity.extend({ data: detail }),
  Component: pageEntity.extend({ data: detail }),
  InteractiveElement: pageEntity.extend({ data: detail }),
  Interaction: pageEntity.extend({ data: detail }),
  Animation: pageEntity.extend({ data: detail }),
  ScrollBehavior: pageEntity.extend({ data: detail }),
  ResponsiveState: pageEntity.extend({ data: detail }),
  Asset: pageEntity.extend({ data: detail }),
  TechnicalInspection: pageEntity.extend({ data: detail }),
  Evidence: pageEntity.extend({ url: z.string().url(), path: id, sha256: z.string().regex(/^[a-f0-9]{64}$/), bytes: z.number().int().positive(), timestamp: id, technique: id }),
  Finding: base.extend({ subject: id, reason: id }),
  CoverageRecord: z.object({ id, schema_version: z.literal(schemaVersion), site: id, category: id, discovered: z.number().int().nonnegative().nullable(), observed: z.number().int().nonnegative(), verified: z.number().int().nonnegative(), status: z.enum(["PARTIAL", "COMPLETED"]) }),
};

const stateSchema = z.object({
  site: id,
  seed: z.string().url(),
  routes: z.array(z.unknown()),
  pending: z.array(z.unknown()),
  expectedViewports: z.array(id).optional(),
  pages: z.record(z.string(), z.object({
    url: z.string().url(),
    views: z.record(z.string(), z.object({ evidence: id }).passthrough()),
    errors: z.array(z.unknown()).optional(),
  }).passthrough()),
}).passthrough();

type Data = Record<string, unknown>;
type Gap = z.infer<typeof schemas.Finding>;
type Evidence = z.infer<typeof schemas.Evidence>;
type Route = z.infer<typeof schemas.Route>;
type Coverage = z.infer<typeof schemas.CoverageRecord>;
type EntityName = "Section" | "Component" | "InteractiveElement" | "Interaction" | "Animation" | "ScrollBehavior" | "ResponsiveState" | "Asset" | "TechnicalInspection";
type Entry = z.infer<typeof schemas.Section>;
type SiteReport = {
  site: string;
  status: "PARTIAL" | "COMPLETED";
  routes: Record<string, number>;
  pages: number;
  views: number;
  evidence: number;
  inventory: Record<EntityName, number>;
  coverage: Coverage[];
  gaps: Gap[];
};
export type GlobalCoverage = { schema_version: string; status: "PARTIAL" | "COMPLETED"; sites: SiteReport[]; checkpointErrors: string[] };

const entries = (value: unknown): Data[] => Array.isArray(value) ? value.flatMap((item) => {
  const parsed = detail.safeParse(item);
  return parsed.success ? [parsed.data] : [];
}) : [];

function uniqueRows(...arrays: unknown[]): Data[] {
  const rows = arrays.flatMap(entries);
  return [...new Map(rows.map((row) => [JSON.stringify(row), row])).values()];
}

function key(...parts: string[]) {
  return createHash("sha256").update(JSON.stringify(parts)).digest("hex").slice(0, 24);
}

function within(root: string, candidate: string) {
  const relative = path.relative(root, candidate);
  return relative !== "" && relative !== ".." && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative);
}

async function fingerprint(root: string, file: string) {
  const absolute = await realpath(path.resolve(root, file));
  if (!within(root, absolute)) throw new Error("evidence path escapes output root");
  const info = await stat(absolute);
  if (!info.isFile() || info.size === 0) throw new Error("expected a nonempty evidence file");
  const hash = createHash("sha256");
  for await (const chunk of createReadStream(absolute)) hash.update(chunk);
  return { sha256: hash.digest("hex"), bytes: info.size, absolute };
}

async function assertArtifact(file: string, kind: string) {
  const magic = kind === "screenshot" ? "89504e470d0a1a0a" : kind === "trace" ? "504b0304" : kind === "video" ? "1a45dfa3" : null;
  if (!magic) return;
  const handle = await open(file, "r");
  try {
    const prefix = Buffer.alloc(magic.length / 2);
    await handle.read(prefix, 0, prefix.length, 0);
    if (prefix.toString("hex") !== magic) throw new Error(`Invalid ${kind} signature`);
  } finally {
    await handle.close();
  }
}

async function emit(directory: string, name: string, value: unknown) {
  const destination = path.join(directory, name);
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, typeof value === "string" ? value : `${JSON.stringify(value, null, 2)}\n`);
}

function routeRecord(site: string, raw: unknown): Route | undefined {
  const row = detail.safeParse(raw);
  if (!row.success) return undefined;
  const classification = Class.safeParse(row.data.classification ?? row.data.status);
  const url = z.string().url().safeParse(row.data.url);
  if (!classification.success || !url.success) return undefined;
  const reason = row.data.reason ?? row.data.message;
  return schemas.Route.parse({
    id: key(site, url.data), schema_version: schemaVersion, site, url: url.data, classification: classification.data,
    evidence_ids: [], reason: typeof reason === "string" && reason ? reason : "No hay motivo en el checkpoint.",
    status: classification.data === "OUT_OF_SCOPE" ? "OUT_OF_SCOPE" : classification.data === "BLOCKED" ? "BLOCKED" : "DISCOVERED",
  });
}

const metricNames = ["routes", "pages", "sections", "components", "interactive_elements", "interaction_states", "animations", "scroll_states", "responsive", "assets", "evidence", "technical_inspection"] as const;
const files: Record<EntityName, string> = {
  Section: "pages/section-inventory.json",
  Component: "components/component-inventory.json",
  InteractiveElement: "components/interactive-elements.json",
  Interaction: "components/interaction-inventory.json",
  Animation: "motion/animation-specifications.json",
  ScrollBehavior: "motion/scroll-behavior.json",
  ResponsiveState: "responsive/responsive-matrix.json",
  Asset: "assets/asset-inventory.json",
  TechnicalInspection: "visual/technical-inspection.json",
};

function inferCaptureRecords(capture: Data): Record<EntityName, Data[]> {
  const initial = detail.parse(capture.initial);
  const final = detail.parse(capture.final);
  const scroll = entries(capture.scroll);
  const snapshots = [initial, ...scroll.flatMap((row) => entries([row.snapshot])), final];
  const nested = (field: string) => snapshots.flatMap((sample) => entries(sample[field]));
  const dedupe = (rows: Data[]) => [...new Map(rows.map((row) => [typeof row.id === "string" ? row.id : JSON.stringify(row), row])).values()];
  const components = dedupe([...entries(initial.nodes), ...entries(final.nodes)]).map(({ id, tag, box, documentY, visible, role, classes, pseudo }) => ({
    id, tag, box, documentY, visible, role, classes, pseudo: pseudo && typeof pseudo === "object" ? Object.keys(pseudo) : [],
  }));
  const animationTrack = new Map<string, Data>();
  for (const sample of [initial, ...entries([capture.idleSample]), ...snapshots.slice(1)]) {
    for (const animation of entries(sample.animations)) {
      const entryKey = JSON.stringify([animation.target, animation.name, animation.timeline, animation.timing]);
      const existing = animationTrack.get(entryKey);
      const state = { y: sample.y, currentTime: animation.currentTime, playState: animation.playState };
      if (existing && Array.isArray(existing.samples)) existing.samples.push(state);
      else animationTrack.set(entryKey, { ...animation, samples: [state] });
    }
  }
  const motionProperties = ["transform", "translate", "rotate", "scale", "opacity", "filter", "clip-path", "mask-image", "background-color", "visibility"] as const;
  const previousById = new Map<string, { y: unknown; styles: Data }>();
  const measuredMotion = new Map<string, Data[]>();
  const scrollAndTime = [
    { sample: initial, direction: "initial" },
    ...entries([capture.idleSample]).map((sample) => ({ sample, direction: "idle" })),
    ...scroll.map(({ snapshot, direction }) => ({ sample: detail.parse(snapshot), direction })),
  ];
  for (const { sample, direction } of scrollAndTime) {
    for (const node of entries(sample.nodes)) {
      if (typeof node.id !== "string" || !node.visible) continue;
      const styles = detail.safeParse(node.styles);
      if (!styles.success) continue;
      const previous = previousById.get(node.id);
      previousById.set(node.id, { y: sample.y, styles: styles.data });
      if (!previous || !node.inViewport || direction === "initial") continue;
      const changes = Object.fromEntries(motionProperties.flatMap((property) => {
        const before = previous.styles[property];
        const after = styles.data[property];
        return typeof before === "string" && typeof after === "string" && before !== after
          ? [[property, { before, after }]] : [];
      }));
      if (Object.keys(changes).length === 0) continue;
      const measurements = measuredMotion.get(node.id) ?? [];
      measurements.push({ direction, previous_y: previous.y, y: sample.y, changes });
      measuredMotion.set(node.id, measurements);
    }
  }
  return {
    Section: dedupe(nested("sections")),
    Component: components,
    InteractiveElement: dedupe(nested("controls")),
    Interaction: uniqueRows(capture.interactions, capture.interactionLog),
    Animation: [...animationTrack.values(), ...[...measuredMotion].map(([target, samples]) => ({
      target, source: "computed_style_delta", causal_mechanism: null, samples,
    }))],
    ScrollBehavior: scroll.map(({ direction, target, snapshot, evidence }) => {
      const sample = detail.parse(snapshot);
      const nodes = entries(sample.nodes);
      return { direction, target, reached: sample.y, evidence, inViewport: nodes.filter((node) => node.inViewport).length,
        positioned: nodes.filter((node) => {
          const styles = detail.safeParse(node.styles);
          return node.inViewport && styles.success && ["fixed", "sticky"].includes(String(styles.data.position));
        }).map(({ id, box, styles }) => ({ id, box, styles })) };
    }),
    ResponsiveState: [{ viewport: initial.viewport, reducedMotion: initial.reducedMotion, width: initial.width, height: initial.height,
      initial_nodes: initial.nodeCount, final_nodes: final.nodeCount }],
    Asset: dedupe(nested("assets")),
    TechnicalInspection: [{ stylesheets: initial.stylesheets, resource_timings: final.resources, events: capture.eventObservations }],
  };
}

const tokenProperties = ["color", "background-color", "border-top-color", "background-image", "font-family", "font-size", "font-weight", "line-height", "letter-spacing", "gap", "padding-top", "margin-top", "border-top-left-radius", "max-width"] as const;

function sampledTokens(observations: Data) {
  const grouped = new Map<string, Map<string, number>>();
  for (const node of entries(detail.parse(observations.initial).nodes).filter((item) => item.inViewport)) {
    const styles = detail.safeParse(node.styles);
    if (!styles.success) continue;
    for (const property of tokenProperties) {
      const value = styles.data[property];
      if (typeof value !== "string" || ["", "none", "normal", "auto", "0px"].includes(value)) continue;
      const frequencies = grouped.get(property) ?? new Map();
      frequencies.set(value, (frequencies.get(value) ?? 0) + 1);
      grouped.set(property, frequencies);
    }
  }
  return Object.fromEntries([...grouped].map(([property, values]) => [property, [...values].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([value, count]) => ({ value, count }))]));
}

async function inspectSite(root: string, folder: string, state: z.infer<typeof stateSchema>): Promise<SiteReport> {
  const { site, seed, pages } = state;
  const header = { site, schema_version: schemaVersion as typeof schemaVersion };
  const inventory = Object.fromEntries(Object.keys(files).map((name) => [name, []])) as unknown as Record<EntityName, Entry[]>;
  const evidence: Evidence[] = [];
  const visualSamples: Data[] = [];
  const gaps: Gap[] = [];
  const gap = (subject: string, reason: string, status: Gap["status"] = "NOT_TESTED", evidence_ids: string[] = []) => {
    gaps.push(schemas.Finding.parse({ ...header, id: key(site, subject, reason), subject, reason, status, evidence_ids }));
  };
  const routes = state.routes.map((route) => routeRecord(site, route)).filter((route): route is Route => route !== undefined);
  const expected = state.expectedViewports;
  if (!expected?.length) gap(site, "El checkpoint no declara la matriz esperada de viewports.");
  if (!routes.length) gap(site, "El checkpoint no contiene un inventario de rutas clasificadas.");
  if (routes.length < state.routes.length) gap(site, "El checkpoint contiene rutas que no cumplen el contrato.", "FAILED");
  for (const route of routes) {
    if (route.classification === "BLOCKED" || route.classification === "UNKNOWN") gap(route.url, route.reason, route.classification === "BLOCKED" ? "BLOCKED" : "NOT_TESTED");
    if (route.classification === "IN_SCOPE" && !Object.values(pages).some((page) => page.url === route.url)) gap(route.url, "Ruta comercial sin captura.", "QUEUED");
  }
  for (const route of state.pending) {
    const item = detail.safeParse(route);
    const subject = typeof route === "string" ? route : item.success && typeof item.data.url === "string" ? item.data.url : site;
    gap(subject, "La ruta quedó pendiente de descubrimiento o captura.", "QUEUED");
  }
  let validViews = 0;
  const pageRecords = [];
  for (const page of Object.values(pages)) {
    const page_id = key(site, page.url);
    const pageEvidence: string[] = [];
    for (const error of page.errors ?? []) gap(page.url, typeof error === "string" ? error : JSON.stringify(error), "FAILED");
    for (const viewport of expected ?? []) {
      if (!page.views[viewport]) gap(`${page.url} · ${viewport}`, "Falta la captura esperada.", "QUEUED");
    }
    for (const [viewport, view] of Object.entries(page.views)) {
      const subject = `${page.url} · ${viewport}`;
      const evidence_id = key(site, page.url, viewport, view.evidence);
      try {
        const checked = await fingerprint(root, view.evidence);
        if (typeof view.sha256 === "string" && view.sha256 !== checked.sha256) throw new Error("El SHA-256 difiere del checkpoint.");
        const capture = detail.parse(JSON.parse(await readFile(checked.absolute, "utf8")));
        const timestamp = typeof capture.timestamp === "string" && capture.timestamp ? capture.timestamp : (await stat(checked.absolute)).mtime.toISOString();
        evidence.push(schemas.Evidence.parse({
          ...header, id: evidence_id, status: "VERIFIED", evidence_ids: [], viewport, page_id,
          url: page.url, path: view.evidence, sha256: checked.sha256, bytes: checked.bytes, timestamp, technique: "Playwright capture JSON",
        }));
        validViews += 1;
        pageEvidence.push(evidence_id);
        const artifacts = entries(capture.evidence);
        for (const kind of ["trace", "video"]) {
          if (typeof capture[kind] === "string") artifacts.push({ id: kind, kind, path: capture[kind] });
        }
        const evidenceKeys = new Map<string, string>();
        let observations: Data | undefined;
        const registered = new Set<string>();
        for (const entry of artifacts) {
          if (typeof entry.path !== "string" || path.isAbsolute(entry.path)) {
            gap(subject, "Ruta inválida en el registro de archivos.", "FAILED", [evidence_id]);
            continue;
          }
          const file = path.join(path.dirname(view.evidence), entry.path);
          if (registered.has(file)) continue;
          try {
            const hash = await fingerprint(root, file);
            const kind = String(entry.kind ?? "artifact");
            await assertArtifact(hash.absolute, kind);
            if (kind === "observations") observations = detail.parse(JSON.parse(await readFile(hash.absolute, "utf8")));
            const childId = key(site, page.url, viewport, file);
            evidence.push(schemas.Evidence.parse({
              ...header, id: childId, status: "VERIFIED", evidence_ids: [evidence_id], viewport, page_id,
              url: page.url, path: file, sha256: hash.sha256, bytes: hash.bytes, timestamp, technique: `Playwright ${kind}`,
            }));
            evidenceKeys.set(String(entry.id), childId);
            registered.add(file);
          } catch (error) {
            gap(subject, `Evidencia ${entry.path} inválida: ${error instanceof Error ? error.message : String(error)}`, "FAILED", [evidence_id]);
          }
        }
        for (const kind of ["screenshot", "trace", "video", "observations"]) {
          if (!artifacts.some((item) => item.kind === kind && evidenceKeys.has(String(item.id)))) {
            gap(subject, `Falta evidencia verificable de ${kind}.`, "NOT_TESTED", [evidence_id]);
          }
        }
        if (!observations) continue;
        const observationsId = evidenceKeys.get("observations") ?? evidence_id;
        const records = inferCaptureRecords(observations);
        visualSamples.push({ page_id, viewport, evidence_ids: [observationsId], values: sampledTokens(observations) });
        const documented = new Set<EntityName>();
        for (const type of Object.keys(records) as EntityName[]) {
          for (const [index, data] of records[type].entries()) {
            const referenced = [data.evidence, data.clickEvidence].filter((item): item is string => typeof item === "string");
            const screenshotIds = referenced.flatMap((label) => {
              const screenshotId = evidenceKeys.get(label);
              if (!screenshotId) gap(subject, `Referencia visual ausente: ${label}`, "FAILED", [observationsId]);
              return screenshotId ? [screenshotId] : [];
            });
            inventory[type].push(schemas[type].parse({
              ...header, id: key(page_id, viewport, type, String(index)), status: "OBSERVED",
              page_id, viewport, data, evidence_ids: [observationsId, ...screenshotIds],
            }));
          }
          if (records[type].length) documented.add(type);
        }
        for (const type of ["Section", "Component", "InteractiveElement", "Interaction", "Animation", "ScrollBehavior", "ResponsiveState", "Asset", "TechnicalInspection"] as const) {
          if (!documented.has(type)) gap(subject, `No hay registros estructurados de ${type} en esta captura.`, "NOT_TESTED", [evidence_id]);
        }
        for (const finding of uniqueRows(capture.gaps, observations.gaps, capture.unresolved)) {
          const context = typeof finding.target === "string" ? ` · ${finding.target}` : "";
          gap(subject + context, String(finding.reason ?? finding.message ?? JSON.stringify(finding)), finding.status === "BLOCKED" ? "BLOCKED" : "NOT_TESTED", [observationsId]);
        }
        gap(subject, "Hay evidencia automática. Falta verificar que cubra todos los estados interactivos, de movimiento y de scroll observables.", "NOT_TESTED", [evidence_id]);
      } catch (error) {
        gap(subject, `La captura no se pudo validar: ${error instanceof Error ? error.message : String(error)}`, "FAILED");
      }
    }
    pageRecords.push(schemas.Page.parse({ ...header, id: page_id, status: pageEvidence.length ? "OBSERVED" : "DISCOVERED", evidence_ids: pageEvidence, url: page.url }));
  }
  const count = Object.fromEntries(Object.entries(inventory).map(([name, records]) => [name, records.length])) as SiteReport["inventory"];
  const routeCounts: Record<string, number> = {};
  for (const route of routes) routeCounts[route.classification] = (routeCounts[route.classification] ?? 0) + 1;
  const status = gaps.length || !pageRecords.length ? "PARTIAL" : "COMPLETED";
  const values = [
    [state.routes.length, routes.length, 0], [routeCounts.IN_SCOPE ?? null, pageRecords.filter((p) => p.evidence_ids.length).length, 0],
    [null, count.Section, 0], [null, count.Component, 0], [null, count.InteractiveElement, 0],
    [null, count.Interaction, 0], [null, count.Animation, 0], [null, count.ScrollBehavior, 0],
    [expected?.length ? expected.length * pageRecords.length : null, validViews, 0], [null, count.Asset, 0],
    [null, evidence.length, evidence.length], [null, count.TechnicalInspection, 0],
  ];
  const coverage = metricNames.map((category, index) => {
    const [discovered, observed, verified] = values[index];
    return schemas.CoverageRecord.parse({ ...header, id: key(site, category), category, discovered, observed, verified, status });
  });
  const result: SiteReport = { site, status, routes: routeCounts, pages: pageRecords.length, views: validViews, evidence: evidence.length, inventory: count, coverage, gaps };
  await Promise.all([
    emit(folder, "manifest.json", { ...schemas.Site.parse({ ...header, id: key(site, seed), url: seed, status: "OBSERVED", evidence_ids: evidence.map((entry) => entry.id) }), audit_status: status }),
    emit(folder, "discovery/routes.json", { schema_version: schemaVersion, routes, pending: state.pending }),
    emit(folder, "discovery/excluded-routes.json", routes.filter((entry) => entry.classification === "OUT_OF_SCOPE" || entry.classification === "DUPLICATE")),
    emit(folder, "pages/page-inventory.json", pageRecords),
    emit(folder, "evidence/registry.json", evidence),
    emit(folder, "coverage/coverage-report.json", { schema_version: schemaVersion, ...result }),
    emit(folder, "coverage/unresolved-findings.json", gaps),
    emit(folder, "visual/design-tokens.json", { schema_version: schemaVersion, method: "Frecuencias de valores computados en las primeras pantallas. La frecuencia no asigna funciones semánticas.", samples: visualSamples }),
    ...Object.entries(files).map(([name, file]) => emit(folder, file, inventory[name as EntityName])),
    emit(folder, "site-report.md", `# ${site}\n\nEstado **${status}**. ${pageRecords.length} páginas registradas, ${validViews} capturas JSON legibles y ${evidence.length} archivos comprobados.\n\n## Rutas y cobertura\n\n[Inventario de rutas](discovery/routes.json) · [Cobertura](coverage/coverage-report.json) · [Pendientes](coverage/unresolved-findings.json) · [Evidencias](evidence/registry.json)\n\n## Inventarios por captura\n\n| Entidad | Observaciones | Datos |\n|---|---:|---|\n${Object.entries(files).map(([name, file]) => `| ${name} | ${count[name as EntityName]} | [JSON](${file}) |`).join("\n")}\n\n[Valores computados de diseño](visual/design-tokens.json)\n\nLos conteos se obtienen por página y viewport. Un componente que aparece en dos vistas puede aportar dos registros.\n`),
  ]);
  return result;
}

export async function report(outputDirectory: string): Promise<GlobalCoverage> {
  await mkdir(outputDirectory, { recursive: true });
  const root = await realpath(outputDirectory);
  const sites: SiteReport[] = [];
  const checkpointErrors: string[] = [];
  const dirs = (await readdir(root, { withFileTypes: true })).filter((entry) => entry.isDirectory() && entry.name !== "global");
  for (const entry of dirs.sort((a, b) => a.name.localeCompare(b.name))) {
    const folder = path.join(root, entry.name);
    try {
      const state = stateSchema.parse(JSON.parse(await readFile(path.join(folder, "state.json"), "utf8")));
      sites.push(await inspectSite(root, folder, state));
    } catch (error) {
      checkpointErrors.push(`${entry.name}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
  const status = sites.length && sites.every((site) => site.status === "COMPLETED") && !checkpointErrors.length ? "COMPLETED" : "PARTIAL";
  const global: GlobalCoverage = { schema_version: schemaVersion, status, sites, checkpointErrors };
  const summary = sites.map((site) => `| ${site.site} | ${site.status} | ${Object.values(site.routes).reduce((total, count) => total + count, 0)} | ${site.routes.IN_SCOPE ?? 0} | ${site.pages} | ${site.views} | ${site.evidence} | ${site.gaps.length} |`).join("\n");
  const globalFolder = path.join(root, "global");
  await Promise.all([
    emit(globalFolder, "all-sites-coverage.json", global),
    emit(globalFolder, "all-sites-summary.md", `# Resumen de la auditoría\n\nEstado **${status}**\n\n| Sitio | Estado | Rutas inventariadas | En alcance | Páginas registradas | Vistas con evidencia | Archivos verificados | Pendientes |\n|---|---|---:|---:|---:|---:|---:|---:|\n${summary}\n\n[Hallazgos pendientes](unresolved-findings.md)\n`),
    emit(globalFolder, "unresolved-findings.md", `# Hallazgos pendientes\n\n${checkpointErrors.map((error) => `- ${error.replaceAll("\n", " ")}`).join("\n")}\n\n${sites.map((site) => `- ${site.site} — ${site.gaps.length} hallazgos en el expediente individual.`).join("\n")}\n`),
    emit(globalFolder, "cross-site-pattern-analysis.md", `# Comparación de observaciones\n\nLos conteos incluyen capturas de distintos viewports. Describen el material disponible para contraste.\n\n| Sitio | Secciones | Componentes | Controles | Interacciones | Animaciones | Estados de scroll | Recursos |\n|---|---:|---:|---:|---:|---:|---:|---:|\n${sites.map(({ site, inventory }) => `| ${site} | ${inventory.Section} | ${inventory.Component} | ${inventory.InteractiveElement} | ${inventory.Interaction} | ${inventory.Animation} | ${inventory.ScrollBehavior} | ${inventory.Asset} |`).join("\n")}\n`),
  ]);
  return global;
}
