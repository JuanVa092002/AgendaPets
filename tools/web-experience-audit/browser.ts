import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { Page } from "playwright";

interface CaptureOptions {
  steps: number;
  interactionDepth: number;
}

interface EvidenceFile {
  id: string;
  kind: "screenshot" | "observations";
  path: string;
}

const visualProperties = [
  "display", "visibility", "position", "top", "right", "bottom", "left", "z-index",
  "overflow", "overflow-x", "overflow-y", "width", "height", "max-width", "min-height",
  "aspect-ratio", "box-sizing", "margin", "padding", "gap", "grid-template-columns",
  "grid-template-rows", "grid-area", "flex-direction", "flex-wrap", "align-items",
  "justify-content", "order", "font-family", "font-size", "font-weight", "line-height",
  "letter-spacing", "text-align", "text-transform", "text-decoration", "color",
  "background-color", "background-image", "border", "border-radius", "box-shadow",
  "outline", "outline-offset", "pointer-events", "cursor", "content-visibility",
  "scroll-snap-type", "scroll-snap-align", "scroll-behavior", "object-fit", "object-position",
  "transform", "transform-origin", "translate", "rotate", "scale", "opacity", "filter",
  "backdrop-filter", "clip-path", "mask-image", "perspective", "animation-name",
  "animation-duration", "animation-delay", "animation-timing-function", "animation-fill-mode",
  "animation-iteration-count", "animation-play-state", "animation-timeline", "animation-range",
  "transition-property", "transition-duration", "transition-delay", "transition-timing-function",
];

const interactiveSelector = [
  "a[href]", "button", "summary", "input:not([type=hidden])", "textarea", "select",
  "[role=button]", "[role=tab]", "[role=menuitem]", "[role=switch]", "[role=slider]",
  "[role=checkbox]", "[role=radio]", "[role=combobox]", "[contenteditable=true]", "[tabindex]",
].join(",");

function publicUrl(input: string): string {
  try {
    const url = new URL(input);
    if (url.protocol !== "http:" && url.protocol !== "https:") return "";
    url.username = "";
    url.password = "";
    url.search = "";
    url.hash = "";
    return url.href;
  } catch {
    return "";
  }
}

async function settle(page: Page, milliseconds = 90) {
  await page.evaluate((duration) => new Promise<void>((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(resolve, duration)));
  }), milliseconds);
}

async function readPage(page: Page, includeInventory: boolean) {
  return page.evaluate(({ properties, selectors, inventory }) => {
    const cleanUrl = (value: string | null) => {
      if (!value?.trim()) return null;
      try {
        const url = new URL(value, location.href);
        return /^https?:$/.test(url.protocol) ? url.origin + url.pathname : null;
      } catch {
        return null;
      }
    };
    const clean = (value: string) => value
      .replace(/url\(([^)]*)\)/gi, (_, src: string) => {
        const url = cleanUrl(src.trim().replace(/^["']|["']$/g, ""));
        return url ? `url("${url}")` : "url([redacted])";
      })
      .replace(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi, "[redacted-email]")
      .replace(/\b(?:Bearer\s+|eyJ)[A-Za-z0-9_.-]{15,}/gi, "[redacted-token]");
    const shorten = (value: string | null | undefined) =>
      clean(value ?? "").trim().replace(/\s+/g, " ").slice(0, 100);
    const normalize = (value: number) => Math.round(value * 100) / 100;
    const identify = (element: Element) => {
      const parts: string[] = [];
      let current: Element | null = element;
      while (current && current !== document.documentElement) {
        const parent: Element | null = current.parentElement;
        const index = parent ? Array.prototype.indexOf.call(parent.children, current) + 1 : 1;
        parts.unshift(`${CSS.escape(current.localName)}:nth-child(${index})`);
        current = parent;
      }
      return parts.join(" > ");
    };
    const box = (rect: DOMRect) =>
      [normalize(rect.x), normalize(rect.y), normalize(rect.width), normalize(rect.height)];
    const style = (computed: CSSStyleDeclaration, keys = properties) =>
      Object.fromEntries(keys.map((key) => [key, clean(computed.getPropertyValue(key))]));
    const dynamicKeys = [
      "position", "top", "z-index", "display", "visibility", "opacity", "transform",
      "translate", "rotate", "scale", "filter", "clip-path", "mask-image", "background-color",
      "background-image", "animation-name", "animation-play-state", "animation-timeline",
    ];
    const nodes = [];
    const elements = [...document.querySelectorAll("body,body *")];
    for (const element of elements) {
      const bounds = element.getBoundingClientRect();
      const css = getComputedStyle(element);
      const visible = bounds.width > 0 && bounds.height > 0 && css.visibility !== "hidden";
      const inViewport = visible && bounds.bottom > 0 && bounds.top < innerHeight &&
        bounds.right > 0 && bounds.left < innerWidth;
      const motionCandidate = css.position === "sticky" || css.position === "fixed" ||
        css.animationName !== "none" || css.transform !== "none" || css.translate !== "none" ||
        css.clipPath !== "none" || css.maskImage !== "none" || css.opacity !== "1";
      if (!inventory && !inViewport && !(visible && motionCandidate)) continue;
      const selector = identify(element);
      const base = {
        id: selector,
        tag: element.localName,
        box: box(bounds),
        documentY: normalize(bounds.top + scrollY),
        visible,
        inViewport,
        styles: style(css, inventory ? properties : dynamicKeys),
      };
      if (!inventory) {
        nodes.push(base);
        continue;
      }
      const pseudo = Object.fromEntries(["::before", "::after", "::marker"].flatMap((type) => {
        if (type === "::marker" && css.display !== "list-item") return [];
        const computed = getComputedStyle(element, type);
        return computed.content === "none" || (computed.content === "normal" && type !== "::marker")
          ? []
          : [[type, { content: shorten(computed.content), styles: style(computed) }]];
      }));
      nodes.push({
        ...base,
        classes: shorten(element.getAttribute("class")),
        role: element.getAttribute("role"),
        inlineStyle: shorten(element.getAttribute("style")),
        pseudo,
      });
    }
    const sections = [...document.querySelectorAll(
      "header,nav,main,section,article,aside,footer,[role=banner],[role=region],h1,h2,h3",
    )].map((element) => {
      const bounds = element.getBoundingClientRect();
      return {
        id: identify(element),
        tag: element.localName,
        label: shorten(element.getAttribute("aria-label") ??
          (element.matches("h1,h2,h3") ? element.textContent : element.querySelector("h1,h2,h3")?.textContent)),
        start: normalize(bounds.top + scrollY),
        end: normalize(bounds.bottom + scrollY),
        box: box(bounds),
      };
    });
    const controls = [...document.querySelectorAll(selectors)].map((element) => {
      const bounds = element.getBoundingClientRect();
      return {
        id: identify(element),
        tag: element.localName,
        role: element.getAttribute("role"),
        label: shorten(element.getAttribute("aria-label") ?? element.getAttribute("placeholder") ?? element.textContent),
        type: element.getAttribute("type"),
        href: cleanUrl(element.getAttribute("href")),
        expanded: element.getAttribute("aria-expanded"),
        selected: element.getAttribute("aria-selected"),
        controls: shorten(element.getAttribute("aria-controls")),
        disabled: element.hasAttribute("disabled") || element.getAttribute("aria-disabled") === "true",
        field: element instanceof HTMLInputElement || element instanceof HTMLSelectElement ||
          element instanceof HTMLTextAreaElement ? {
            required: element.required,
            willValidate: element.willValidate,
            validity: {
              valid: element.validity.valid,
              valueMissing: element.validity.valueMissing,
              typeMismatch: element.validity.typeMismatch,
            },
          } : null,
        visible: Boolean(bounds.width && bounds.height && !element.closest("[inert],[aria-hidden=true]") &&
          getComputedStyle(element).visibility !== "hidden"),
      };
    });
    const animations = document.getAnimations().map((animation) => {
      const effect = animation.effect;
      const timing = effect?.getTiming();
      const frameEffect = effect instanceof KeyframeEffect ? effect : null;
      const target = frameEffect?.target instanceof Element ? identify(frameEffect.target) : null;
      return {
        target,
        name: animation instanceof CSSAnimation ? animation.animationName :
          animation instanceof CSSTransition ? animation.transitionProperty : animation.constructor.name,
        currentTime: String(animation.currentTime ?? ""),
        playState: animation.playState,
        timeline: animation.timeline?.constructor.name ?? null,
        timing: timing ? { ...timing, iterations: String(timing.iterations) } : null,
        keyframes: inventory ? frameEffect?.getKeyframes().map((entry) =>
          Object.fromEntries(Object.entries(entry).map(([key, value]) =>
            [key, typeof value === "string" ? clean(value) : value]))) : undefined,
      };
    });
    const assets = [...document.querySelectorAll("img, picture source, video, video source, canvas, svg, iframe, lottie-player, dotlottie-player")].map((element) => {
      const bounds = element.getBoundingClientRect();
      const css = getComputedStyle(element);
      const image = element instanceof HTMLImageElement ? element : null;
      const media = element instanceof HTMLMediaElement ? element : null;
      return {
        id: identify(element),
        tag: element.localName,
        source: cleanUrl(media?.currentSrc || image?.currentSrc || element.getAttribute("src")),
        poster: cleanUrl(element.getAttribute("poster")),
        srcset: element.getAttribute("srcset")?.split(",").map((value) => cleanUrl(value.trim().split(/\s+/)[0] ?? "")) ?? [],
        alt: shorten(element.getAttribute("alt")),
        loading: element.getAttribute("loading"),
        box: box(bounds),
        naturalSize: image ? [image.naturalWidth, image.naturalHeight] : null,
        objectFit: css.objectFit,
        objectPosition: css.objectPosition,
        time: media?.currentTime ?? null,
        paused: media?.paused ?? null,
        loop: media?.loop ?? null,
        autoplay: media?.autoplay ?? null,
        preload: media?.preload ?? null,
      };
    });
    const stylesheets = inventory ? [...document.styleSheets].map((sheet) => {
      const groups: Array<{ type: string; name: string; entries: number }> = [];
      const declarations: Array<{ context: string[]; selector: string; values: Record<string, string> }> = [];
      const walk = (rules: CSSRuleList, context: string[] = []) => {
        for (const rule of rules) {
          let parent = context;
          if (rule instanceof CSSMediaRule || rule instanceof CSSSupportsRule || rule instanceof CSSKeyframesRule) {
            const name = rule instanceof CSSKeyframesRule ? rule.name : rule.conditionText;
            groups.push({
              type: rule.constructor.name,
              name,
              entries: rule.cssRules.length,
            });
            parent = [...context, name];
          }
          if (rule instanceof CSSKeyframeRule || rule instanceof CSSFontFaceRule || rule instanceof CSSStyleRule) {
            const style = rule.style;
            const selector = rule instanceof CSSKeyframeRule ? rule.keyText
              : rule instanceof CSSStyleRule ? rule.selectorText : '@font-face';
            const values = Object.fromEntries([...style]
              .filter(property => rule instanceof CSSKeyframeRule || rule instanceof CSSFontFaceRule
                || /animation|transition|transform|opacity|clip|mask|filter|perspective|scroll|overflow|position|font|color|background|gap|grid|flex/.test(property))
              .map(property => [property, clean(style.getPropertyValue(property))]));
            if (Object.keys(values).length) declarations.push({ context, selector: clean(selector), values });
          }
          if ("cssRules" in rule && rule.cssRules instanceof CSSRuleList) walk(rule.cssRules, parent);
        }
      };
      try {
        const rules = sheet.cssRules;
        walk(rules);
        return { url: cleanUrl(sheet.href), accessible: true, rules: rules.length, groups, declarations };
      } catch {
        return { url: cleanUrl(sheet.href), accessible: false, rules: null, groups, declarations };
      }
    }) : [];
    const resources = inventory ? performance.getEntriesByType("resource").map((entry) => {
      const timing = entry as PerformanceResourceTiming;
      return {
        url: cleanUrl(entry.name), type: timing.initiatorType,
        duration: normalize(entry.duration), bytes: timing.decodedBodySize || null,
      };
    }).filter((resource) => resource.url) : [];
    const links = [...new Set(
      [...document.querySelectorAll("a[href], link[rel=canonical],link[rel=alternate][hreflang]")]
        .map((element) => cleanUrl(element.getAttribute("href")))
        .filter((url): url is string => Boolean(url)),
    )];
    return {
      document: cleanUrl(location.href),
      viewport: [innerWidth, innerHeight],
      width: document.documentElement.scrollWidth,
      height: document.documentElement.scrollHeight,
      y: normalize(scrollY),
      reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
      nodeCount: elements.length,
      nodes,
      sections,
      controls,
      animations,
      assets,
      stylesheets,
      resources,
      fonts: inventory ? [...document.fonts].map(font => ({ family: font.family, weight: font.weight, style: font.style, status: font.status })) : [],
      languages: inventory ? [...document.querySelectorAll('link[rel=alternate][hreflang]')].map(link => ({ locale: link.getAttribute('hreflang'), url: cleanUrl(link.getAttribute('href')) })) : [],
      links,
    };
  }, { properties: visualProperties, selectors: interactiveSelector, inventory: includeInventory });
}

async function inspectControl(page: Page, selector: string) {
  return page.locator(selector).evaluate((element) => {
    const css = getComputedStyle(element);
    const rect = element.getBoundingClientRect();
    const controlledId = element.getAttribute("aria-controls");
    const controlled = controlledId ? document.getElementById(controlledId) :
      element.closest("details") ?? null;
    const panel = controlled ? getComputedStyle(controlled) : null;
    return {
      focused: element === document.activeElement,
      expanded: element.getAttribute("aria-expanded"),
      selected: element.getAttribute("aria-selected"),
      pressed: element.getAttribute("aria-pressed"),
      open: controlled?.hasAttribute("open") ?? null,
      panel: panel ? [panel.display, panel.visibility, panel.opacity] : null,
      panelNodes: controlled?.querySelectorAll("*").length ?? null,
      documentNodes: document.getElementsByTagName("*").length,
      visual: [css.backgroundColor, css.color, css.outline, css.transform, css.opacity],
      size: [rect.width, rect.height],
    };
  });
}

export async function capture(page: Page, outputDir: string, options: CaptureOptions) {
  await mkdir(outputDir, { recursive: true });
  const evidence: EvidenceFile[] = [];
  const gaps: Array<{ reason: string; target?: string }> = [];
  const links = new Set<string>();
  const screenshot = async (label: string, fullPage = false) => {
    const filename = `${label}.png`;
    try {
      await page.screenshot({
        path: join(outputDir, filename), timeout: 10_000, fullPage,
        mask: [page.locator("input,textarea,[contenteditable=true],iframe")],
      });
      evidence.push({ id: label, kind: "screenshot", path: filename });
      return label;
    } catch {
      gaps.push({ reason: "screenshot_failed", target: label });
      return null;
    }
  };
  const move = async (target: number, behavior: ScrollBehavior = "instant") => {
    await page.evaluate(({ top, mode }) => window.scrollTo({ top, behavior: mode }), { top: target, mode: behavior });
    await settle(page);
  };
  await settle(page, 120);
  const installObservers = async () => page.evaluate(() => {
    const counts = { mutations: 0, intersections: 0, resizes: 0 };
    const records: Array<{ event: string; at: number; scroll: number; target: string; value?: number }> = [];
    const add = (event: string, target: Element, value?: number) => {
      if (records.length >= 3000) return;
      records.push({ event, at: Math.round(performance.now()), scroll: Math.round(scrollY), target: target.localName, value });
    };
    const mutations = new MutationObserver((entries) => {
      counts.mutations += entries.length;
      for (const entry of entries) if (entry.target instanceof Element) add(entry.type, entry.target);
    });
    mutations.observe(document.body, {
      subtree: true, childList: true, attributes: true, attributeFilter: ["style", "class", "hidden", "aria-expanded", "aria-selected"],
    });
    const landmarks = document.querySelectorAll("header,nav,main,section,footer,[role=region],h1,h2,h3");
    const intersections = new IntersectionObserver((entries) => {
      counts.intersections += entries.length;
      for (const entry of entries) add("intersection", entry.target, entry.intersectionRatio);
    }, { threshold: [0, 0.25, 0.5, 0.75, 1] });
    const resizes = new ResizeObserver((entries) => {
      counts.resizes += entries.length;
      for (const entry of entries) add("resize", entry.target, Math.round(entry.contentRect.height));
    });
    for (const node of landmarks) {
      intersections.observe(node);
      resizes.observe(node);
    }
    const instrumentedWindow = window as Window & { __experienceObservation?: () => unknown };
    instrumentedWindow.__experienceObservation = () => {
      mutations.disconnect();
      intersections.disconnect();
      resizes.disconnect();
      delete instrumentedWindow.__experienceObservation;
      return { counts, records, capped: records.length >= 3000 };
    };
  });
  await installObservers();
  const initial = await readPage(page, true);
  initial.links.forEach((url) => links.add(url));
  const initialEvidence = await screenshot("initial");
  await settle(page, 380);
  const idleSample = await readPage(page, false);
  const bottom = Math.max(0, initial.height - (initial.viewport[1] ?? 0));
  const stepCount = Math.max(1, options.steps);
  const candidates = initial.sections.filter(({ start }) => start > 0 && start < bottom);
  const checkpoints = new Set<number>([0, bottom]);
  const stride = Math.max(1, Math.ceil(candidates.length / stepCount));
  for (const section of candidates.filter((_, index) => index % stride === 0)) {
    const offset = Math.round((initial.viewport[1] ?? 0) * 0.2);
    checkpoints.add(Math.max(0, Math.round(section.start) - offset));
    checkpoints.add(Math.min(bottom, Math.round(section.start) + offset));
  }
  for (let index = 1; index < stepCount; index++) checkpoints.add(Math.round(bottom * index / stepCount));
  const positions = [...checkpoints].sort((a, b) => a - b);
  const scroll = [];
  for (const [index, target] of positions.entries()) {
    if (target === 0) continue;
    if (index === 1) {
      await page.evaluate((top) => window.scrollTo({ top, behavior: "smooth" }), target);
      await settle(page, 40);
      const snapshot = await readPage(page, false);
      scroll.push({ direction: "slow-intermediate", target, snapshot, evidence: await screenshot("slow-intermediate") });
    }
    await move(target);
    const snapshot = await readPage(page, false);
    snapshot.links.forEach((url) => links.add(url));
    scroll.push({ direction: "forward", target, snapshot, evidence: await screenshot(`forward-${index}`) });
  }
  const actualBottom = await page.evaluate(() => Math.max(0, document.documentElement.scrollHeight - innerHeight));
  if (actualBottom > bottom) {
    await move(actualBottom);
    const snapshot = await readPage(page, false);
    snapshot.links.forEach((url) => links.add(url));
    scroll.push({ direction: "forward", target: actualBottom, snapshot, evidence: await screenshot("deferred-bottom") });
  }
  for (const [index, target] of positions.filter((_, index) => index % 2 === 0).reverse().entries()) {
    await move(target);
    const snapshot = await readPage(page, false);
    scroll.push({ direction: "reverse", target, snapshot, evidence: await screenshot(`reverse-${index}`) });
  }
  const interactions = [];
  const currentControls = (await readPage(page, false)).controls;
  const visibleControls = currentControls.filter((control) => control.visible && !control.disabled);
  const safeToToggle = (control: typeof visibleControls[number]) =>
    control.tag === "summary" || (control.tag === "button" && control.type === "button" &&
      Boolean(control.controls) && Boolean(control.expanded !== null || control.role === "tab"));
  const orderedControls = [...visibleControls].sort((a, b) => Number(safeToToggle(b)) - Number(safeToToggle(a)));
  const maximum = Math.max(0, options.interactionDepth);
  if (orderedControls.length > maximum) gaps.push({
    reason: "interaction_budget", target: `${orderedControls.length - maximum} visible controls`,
  });
  for (const [index, control] of orderedControls.slice(0, maximum).entries()) {
    const locator = page.locator(control.id);
    const original = publicUrl(page.url());
    try {
      const before = await inspectControl(page, control.id);
      await locator.hover({ timeout: 1200 });
      const hover = await inspectControl(page, control.id);
      await locator.focus({ timeout: 1200 });
      const focus = await inspectControl(page, control.id);
      let click = null;
      let keyboard = null;
      let clickEvidence = null;
      if (safeToToggle(control)) {
        const blockMutation = async (route: import("playwright").Route) => {
          if (route.request().isNavigationRequest() || !["GET", "HEAD", "OPTIONS"].includes(route.request().method())) {
            await route.abort();
          } else await route.continue();
        };
        await page.route("**/*", blockMutation);
        try {
          await locator.click({ timeout: 1200 });
          await settle(page, 180);
          click = await inspectControl(page, control.id);
          clickEvidence = await screenshot(`interaction-${index}-activated`);
          const revealed = await page.locator("a[href]").evaluateAll((anchors) =>
            anchors.map((anchor) => (anchor as HTMLAnchorElement).href));
          revealed.map(publicUrl).filter(Boolean).forEach((url) => links.add(url));
          await locator.press("Escape", { timeout: 1200 });
          keyboard = await inspectControl(page, control.id);
        } finally {
          await page.unroute("**/*", blockMutation);
        }
      } else {
        gaps.push({ reason: "click_not_executed", target: control.id });
      }
      interactions.push({
        ...control, before, hover, focus, click, keyboard, original, resultingUrl: publicUrl(page.url()),
        clickEvidence, evidence: await screenshot(`interaction-${index}-settled`),
      });
    } catch {
      gaps.push({ reason: "control_moved_or_not_actionable", target: control.id });
    }
  }
  const final = await readPage(page, true);
  await screenshot("full-page", true);
  const eventObservations = await page.evaluate(() =>
    (window as Window & { __experienceObservation?: () => unknown }).__experienceObservation?.() ?? null,
  );
  final.links.forEach((url) => links.add(url));
  for (const sheet of initial.stylesheets.filter((entry) => !entry.accessible)) {
    gaps.push({ reason: "stylesheet_cssom_inaccessible", target: sheet.url ?? "inline" });
  }
  if (page.frames().length > 1) gaps.push({ reason: "nested_frames_not_inspected" });
  gaps.push({ reason: "remaining_interaction_variants_and_form_submission_not_verified" });
  const filename = "observations.json";
  evidence.push({ id: "observations", kind: "observations", path: filename });
  await writeFile(join(outputDir, filename), JSON.stringify({
    schema_version: "1.0.0", initial, initialEvidence, idleSample, scroll, interactions, final, evidence, gaps, eventObservations,
  }));
  return {
    links: [...links],
    url: publicUrl(page.url()),
    evidence,
    gaps,
    sections: initial.sections.length,
    components: initial.nodeCount,
    interactiveElements: initial.controls.length,
    interactions: interactions.length,
    animations: initial.animations.length,
    scrollSamples: scroll.length,
    assets: final.assets.length,
    viewport: initial.viewport,
    reducedMotion: initial.reducedMotion,
  };
}
