import assert from 'node:assert/strict';
import { test } from 'node:test';
import { discover } from './discovery.js';

test('discovery follows sitemap indexes, respects robots rules, and leaves budget gaps explicit', async t => {
  const seed = 'https://example.com/es';
  const publicPages: Record<string, string> = {
    '/robots.txt': 'User-agent: *\nDisallow: /es/products/private\nSitemap: https://example.com/sitemap.xml',
    '/sitemap.xml': '<sitemapindex><sitemap><loc>https://example.com/public.xml</loc></sitemap></sitemapindex>',
    '/public.xml': '<urlset><url><loc>https://example.com/es/products/private</loc></url><url><loc>https://example.com/es/products/a</loc></url><url><loc>https://example.com/en/products/a</loc></url></urlset>',
  };
  t.mock.method(globalThis, 'fetch', async (url: string) => {
    const body = publicPages[new URL(url).pathname];
    return new Response(body, { status: body === undefined ? 404 : 200 });
  });
  const visited: string[] = [];
  const result = await discover(seed, {
    maxPages: 2,
    async visit(url) {
      visited.push(url);
      return {
        url,
        blocked: false,
        links: url === seed
          ? ['/es/products/private', '/es/pricing/?utm_source=x', '/es/pricing#plans', '/es/signup', '/es/unclassified']
          : [],
      };
    },
  });
  const classifications = new Map(result.routes.map(route => [route.url, route.classification]));
  assert.deepEqual(visited, [seed, 'https://example.com/es/pricing']);
  assert.equal(classifications.get('https://example.com/es/products/private'), 'BLOCKED');
  assert.equal(classifications.get('https://example.com/en/products/a'), 'OUT_OF_SCOPE');
  assert.equal(classifications.get('https://example.com/es/signup'), 'OUT_OF_SCOPE');
  assert.deepEqual(new Set(result.pending), new Set([
    'https://example.com/es/products/a',
    'https://example.com/es/unclassified',
  ]));
});
