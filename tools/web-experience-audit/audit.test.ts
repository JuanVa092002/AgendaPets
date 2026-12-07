import { createServer } from 'node:http';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { chromium } from 'playwright';
import { capture } from './browser.js';

test('Chromium measures layout, motion and a public navigation link', async () => {
  const fixture = createServer((_req, res) => {
    res.setHeader('Content-Type', 'text/html');
    res.end('<style>@keyframes move{to{transform:translateX(12px)}} h2{animation:move 2s infinite} nav{position:sticky;top:0} section{height:600px}</style><nav>Menu</nav><main><section><h1>Start</h1><a href="/solutions">Solutions</a></section><section><h2>Demo</h2><details><summary>Details</summary>Test</details></section></main><footer>End</footer>');
  });
  await new Promise<void>(done => fixture.listen(0, '127.0.0.1', done));
  const address = fixture.address();
  assert.ok(address && typeof address === 'object');
  const root = await mkdtemp(join(tmpdir(), 'audit-test-'));
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 800, height: 500 } });
    await page.goto(`http://127.0.0.1:${address.port}`);
    const result = await capture(page, root, { steps: 5, interactionDepth: 2 });
    assert.equal(new URL(result.links[0]).pathname, '/solutions');
    assert.ok(result.animations >= 1);
    assert.ok(result.sections >= 2);
    assert.ok(result.scrollSamples >= 3);
    assert.ok(result.interactiveElements >= 2);
    const png = await readFile(join(root, result.evidence.find(file => file.kind === 'screenshot')!.path));
    assert.equal(png.subarray(1, 4).toString(), 'PNG');
    const observations = JSON.parse(await readFile(join(root, 'observations.json'), 'utf8'));
    assert.ok(observations.scroll.length >= 3);
    const keyframe = observations.initial.stylesheets.flatMap((sheet: { declarations: unknown[] }) => sheet.declarations)
      .find((rule: { context: string[]; values: Record<string, string> }) =>
        rule.context.includes('move') && rule.values.transform === 'translateX(12px)');
    assert.ok(keyframe);
    assert.equal(observations.scroll.at(-1).snapshot.y, 0);
  } finally {
    await browser.close();
    fixture.close();
    await rm(root, { recursive: true, force: true });
  }
});
