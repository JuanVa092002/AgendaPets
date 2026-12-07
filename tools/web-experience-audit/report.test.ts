import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { report } from './report.js';

test('coverage links validated evidence and reports missing, corrupt and tampered captures', async () => {
  const root = await mkdtemp(join(tmpdir(), 'experience-report-test-'));
  try {
    const site = join(root, 'calendly');
    const view = join(site, 'view');
    await mkdir(view, { recursive: true });
    const url = 'https://calendly.com/';
    const capture = JSON.stringify({
      evidence: [
        { id: 'observations', kind: 'observations', path: 'observations.json' },
        { id: 'broken', kind: 'screenshot', path: 'broken.png' },
      ],
    });
    const observations = {
      initial: {
        viewport: [390, 844],
        width: 390,
        height: 1600,
        sections: [{ id: '#hero' }],
        nodes: [{ id: '#hero', tag: 'section', inViewport: true, styles: { 'font-size': '20px' } }],
        assets: [{ id: '#banner', tag: 'img' }],
      },
      final: {},
      scroll: [{ direction: 'forward', target: 450, snapshot: { y: 450, nodes: [] }, evidence: 'broken' }],
      interactions: [],
    };
    await Promise.all([
      writeFile(join(view, 'obs-summary.json'), capture),
      writeFile(join(view, 'observations.json'), JSON.stringify(observations)),
      writeFile(join(view, 'broken.png'), 'this is not a png'),
      writeFile(join(site, 'state.json'), JSON.stringify({
        site: 'calendly', seed: url, expectedViewports: ['390x844', '768x1024', '1920x1080'],
        routes: [{ url, classification: 'IN_SCOPE', reason: 'seed' }], pending: [],
        pages: {
          home: {
            url,
            views: {
              '390x844': { evidence: 'calendly/view/obs-summary.json', sha256: createHash('sha256').update(capture).digest('hex') },
              '768x1024': { evidence: 'calendly/view/obs-summary.json', sha256: '0'.repeat(64) },
            },
          },
        },
      })),
    ]);
    const result = await report(root);
    assert.equal(result.status, 'PARTIAL');
    assert.deepEqual(result.checkpointErrors, []);
    const [coverage] = result.sites;
    assert.equal(coverage.pages, 1);
    assert.equal(coverage.views, 1);
    assert.equal(coverage.inventory.Component, 1);
    assert.equal(coverage.inventory.Asset, 1);
    assert.equal(coverage.evidence, 2);
    assert.ok(coverage.gaps.some((entry) => entry.reason.includes('Invalid screenshot signature')));
    assert.ok(coverage.gaps.some((entry) => entry.reason.includes('Referencia visual ausente')));
    assert.ok(coverage.gaps.some((entry) => entry.reason.includes('SHA-256 difiere')));
    assert.ok(coverage.gaps.some((entry) => entry.subject.includes('1920x1080')));
    const tokens = JSON.parse(await readFile(join(site, 'visual', 'design-tokens.json'), 'utf8'));
    assert.deepEqual(tokens.samples[0].values['font-size'], [{ value: '20px', count: 1 }]);
    const registry = JSON.parse(await readFile(join(site, 'evidence', 'registry.json'), 'utf8'));
    const [summary, observed] = registry;
    assert.equal(summary.sha256, createHash('sha256').update(capture).digest('hex'));
    assert.deepEqual(observed.evidence_ids, [summary.id]);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
