import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { get } from '@vercel/blob';
import { toW3cDate } from '../src/data/w3cDate.mjs';
import { SAFE_SLUG } from '../src/data/slug.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js');

// Local dev convenience: load .env.local only when the token isn't already in the environment
// (on Vercel the token comes from the build environment, and .env.local does not exist).
if (!process.env.BLOB_READ_WRITE_TOKEN) {
  try {
    process.loadEnvFile(path.join(root, '.env.local'));
  } catch {}
}

// Safe diagnostic: report presence and length ONLY — never print the token value.
// Listing env var names matching /BLOB|TOKEN/ surfaces a misnamed or wrong-scoped variable.
{
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  const matchingNames = Object.keys(process.env)
    .filter((k) => /BLOB|TOKEN/i.test(k))
    .sort();
  console.log(
    `[prerender] BLOB_READ_WRITE_TOKEN present=${Boolean(token)}` +
      (token ? ` length=${token.length}` : '') +
      `; VERCEL=${process.env.VERCEL ?? '(unset)'} VERCEL_ENV=${process.env.VERCEL_ENV ?? '(unset)'}` +
      `; env names matching /BLOB|TOKEN/i: ${matchingNames.join(', ') || '(none)'}`
  );
}

const MAX_TITLE = 60;

// Blob content is optional at build time: without it, static pages still build and lists render empty.
async function readBlobList(key) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return [];
  try {
    const result = await get(key, { access: 'private', useCache: false });
    if (!result || !result.stream) return [];
    const data = await new Response(result.stream).json();
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.warn(`\n[prerender] WARNING: could not read ${key} from Vercel Blob (${err.message}). Building it as empty.\n`);
    return [];
  }
}

if (!process.env.BLOB_READ_WRITE_TOKEN) {
  console.warn(
    '\n[prerender] WARNING: BLOB_READ_WRITE_TOKEN is not set. Static pages will build, but /blog and /case-studies\n' +
      '[prerender] will be prerendered with no posts and no /case-studies/<slug> pages will be generated.\n' +
      '[prerender] Set it in Vercel > Settings > Environment Variables for the Production and Preview builds.\n'
  );
}

// React 19 emits hoisted <title>/<meta>/<link> ahead of the app markup when there is no <head> in the tree.
const HOISTED = /^(?:\s*(?:<title\b[^>]*>[\s\S]*?<\/title>|<meta\b[^>]*>|<link\b[^>]*>))+/;

function splitHead(markup) {
  const match = markup.match(HOISTED);
  if (!match) return { head: '', body: markup };
  return { head: match[0].trim(), body: markup.slice(match[0].length) };
}

function serialize(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

// Flat <route>.html so extensionless URLs resolve in both `vite preview` and Vercel cleanUrls.
const SITE_URL = 'https://socialentities.com';

function newest(items) {
  return items.map((i) => toW3cDate(i.publishedDate)).filter(Boolean).sort().at(-1);
}

function escapeXml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function buildSitemap(entries) {
  const urls = entries.map(({ url, lastmod }) => {
    const loc = url === '/' ? `${SITE_URL}/` : SITE_URL + url;
    const mod = lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : '';
    return `  <url>\n    <loc>${escapeXml(loc)}</loc>${mod}\n  </url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

const ROBOTS_TXT = `User-agent: *
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

function outputFile(route) {
  return route === '/' ? path.join(distDir, 'index.html') : path.join(distDir, `${route.slice(1)}.html`);
}

const { render, getRouteStatus, serviceIds, locationIds, serviceDirectoryData, llmsFacts } = await import(pathToFileURL(ssrEntry).href);
const template = await fs.readFile(path.join(distDir, 'index.html'), 'utf8');
if (!template.includes('<div id="root"></div>')) {
  throw new Error('[prerender] dist/index.html has no empty <div id="root"></div>; was it already prerendered?');
}
await fs.writeFile(path.join(distDir, 'spa-shell.html'), template);

const [blogs, caseStudies] = await Promise.all([
  readBlobList('data/blogs.json'),
  readBlobList('data/case-studies.json'),
]);
const publishedStudies = caseStudies.filter((c) => c.isPublished && SAFE_SLUG.test(c.slug ?? ''));
for (const c of caseStudies) {
  if (c.isPublished && !SAFE_SLUG.test(c.slug ?? '')) {
    console.warn(`[prerender] WARNING: skipping case study with unsafe slug ${JSON.stringify(c.slug)}`);
  }
}

// On-site articles: published posts with a body and a safe, unique slug. LinkedIn-only cards have no page.
const seenBlogSlugs = new Set();
const publishedArticles = blogs.filter((b) => {
  if (!b.isPublished || typeof b.body !== 'string' || !b.body.trim()) return false;
  const slug = (b.slug ?? '').toLowerCase();
  if (!SAFE_SLUG.test(slug)) {
    console.warn(`[prerender] WARNING: skipping blog post with unsafe slug ${JSON.stringify(b.slug)}`);
    return false;
  }
  if (seenBlogSlugs.has(slug)) {
    console.warn(`[prerender] WARNING: skipping blog post with duplicate slug ${JSON.stringify(b.slug)}`);
    return false;
  }
  seenBlogSlugs.add(slug);
  return true;
});

const routes = [
  { url: '/' },
  { url: '/about' },
  { url: '/services' },
  { url: '/contact' },
  { url: '/case-studies', data: { caseStudies }, lastmod: newest(publishedStudies) },
  { url: '/blog', data: { blogs }, lastmod: newest(blogs.filter((b) => b.isPublished)) },
  ...serviceIds.map((id) => ({ url: `/services/${id}` })),
  ...locationIds.map((id) => ({ url: `/locations/${id}` })),
  ...publishedStudies.map((c) => ({
    url: `/case-studies/${c.slug}`,
    data: { caseStudies },
    lastmod: toW3cDate(c.publishedDate),
  })),
  ...publishedArticles.map((b) => ({
    url: `/blog/${b.slug.toLowerCase()}`,
    data: { blogs },
    lastmod: toW3cDate(b.publishedDate),
  })),
  // Any unmatched path renders the NotFound view; Vercel serves this file with status 404.
  { url: '/__not-found', file: path.join(distDir, '404.html') },
];

const longTitles = [];

for (const route of routes) {
  const { url, data = {}, file = outputFile(url) } = route;
  const { head, body } = splitHead(render(url, data));
  const robots = (head.match(/<meta name="robots" content="([^"]*)"/) || [])[1] ?? '';
  if (robots.includes('noindex')) route.sitemap = false;
  const dataScript = Object.keys(data).length
    ? `<script>window.__INITIAL_DATA__=${serialize(data)}</script>`
    : '';
  const html = template
    .replace('</head>', `${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>${dataScript}`);

  const title = (head.match(/<title[^>]*>([\s\S]*?)<\/title>/) || [])[1] ?? '';
  const titleText = title.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"');
  if (titleText.length > MAX_TITLE) longTitles.push(`${url} (${titleText.length}): ${titleText}`);

  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, html);

  const routeStatus = getRouteStatus(url, data);
  console.log(`[prerender] ${url} -> ${path.relative(root, file)} [${routeStatus}]`);
  if (routeStatus === 404) {
    await fs.writeFile(path.join(distDir, '404.html'), html);
  }
}

if (longTitles.length) {
  throw new Error(`[prerender] titles over ${MAX_TITLE} characters:\n  ${longTitles.join('\n  ')}`);
}

const sitemapEntries = routes.filter((r) => r.sitemap !== false);
await fs.writeFile(path.join(distDir, 'sitemap.xml'), buildSitemap(sitemapEntries));
await fs.writeFile(path.join(distDir, 'robots.txt'), ROBOTS_TXT);
console.log(`[prerender] sitemap.xml (${sitemapEntries.length} URLs) and robots.txt written`);

const llmsLines = [
  `# ${llmsFacts.brandName}`,
  '',
  '> Full-service digital marketing agency headquartered in Lahore, Pakistan, offering SEO/AEO/GEO, performance marketing, content, design, influencer marketing, e-commerce and IT solutions.',
  '',
  '## Key facts',
  `- Founder: [${llmsFacts.founderName}](${llmsFacts.siteUrl}about) ([LinkedIn](${llmsFacts.founderLinkedInUrl}))`,
  `- Office: ${llmsFacts.officeAddress}`,
  `- Phone: ${llmsFacts.phoneDisplay}`,
  `- Email: ${llmsFacts.email}`,
  `- Markets served: ${llmsFacts.areasServed.join(', ')}`,
  `- About: ${llmsFacts.stats.clients} clients, ${llmsFacts.stats.years} years, ${llmsFacts.stats.projects} mega projects`,
  '',
  '## Services',
  ...serviceDirectoryData.map((service) =>
    `- [${service.title}](${llmsFacts.siteUrl}services/${service.id}): ${service.description}`
  ),
];

if (publishedStudies.length > 0) {
  llmsLines.push('', '## Proof');
  llmsLines.push(...publishedStudies.map((study) =>
    `- [${study.title}](${llmsFacts.siteUrl}case-studies/${study.slug}): ${study.summary}`
  ));
}

if (publishedArticles.length > 0) {
  llmsLines.push('', '## Articles');
  llmsLines.push(...publishedArticles.map((post) =>
    `- [${post.title}](${llmsFacts.siteUrl}blog/${post.slug.toLowerCase()}): ${post.summary}`
  ));
}

llmsLines.push(
  '',
  '## Company',
  `- [About](${llmsFacts.siteUrl}about), [Contact](${llmsFacts.siteUrl}contact), [Case studies](${llmsFacts.siteUrl}case-studies), [Blog](${llmsFacts.siteUrl}blog)`
);

await fs.writeFile(path.join(distDir, 'llms.txt'), `${llmsLines.join('\n')}\n`);
console.log(`[prerender] llms.txt written (${serviceDirectoryData.length} services, ${publishedStudies.length} published case studies, ${publishedArticles.length} articles)`);

console.log(`[prerender] ${routes.length} routes (${blogs.length} blogs, ${publishedArticles.length} on-site articles, ${publishedStudies.length} published case studies)`);
