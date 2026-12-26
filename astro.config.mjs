import { routes, catalog } from './src/i18n/catalog.ts';
import { blogPath, postsPerPage } from './src/lib/blog.ts';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';
const site = process.env.SITE_URL || 'https://cuycoders.com';
// Article URLs carry their publication date as <lastmod>; other pages have no
// reliable modification date, so they omit it rather than report build time.
const blogDir = new URL('./src/content/blog/', import.meta.url);
// Astro's built-in pairing only covers identical slugs in each language.
const translations = new Map();
function pair(key, lang, path) {
  const group = translations.get(key) ?? [];
  group.push({ lang, url: new URL(path, site).href });
  translations.set(key, group);
}
for (const locale of ['es', 'en']) {
  for (const [key, path] of Object.entries(routes(locale)))
    pair(key, locale, path);
  for (const service of catalog(locale)) pair(service.id, locale, service.href);
  pair('terms', locale, `/${locale}/hosting/`);
}
const lastmodByPath = new Map(
  readdirSync(blogDir)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const source = readFileSync(new URL(file, blogDir), 'utf8');
      const locale = source.match(/^locale:\s*(\w+)/m)?.[1];
      const published = source.match(/^published:\s*(\S+)/m)?.[1];
      const path = `/${locale}/blog/${file.replace(/\.md$/, '')}/`;
      const key = source.match(/^translationKey:\s*(.+)$/m)?.[1];
      if (key) pair('blog/' + key, locale, path);
      return [path, published];
    }),
);
for (const locale of ['es', 'en']) {
  const count = [...lastmodByPath.keys()].filter((path) =>
    path.startsWith(`/${locale}/`),
  ).length;
  for (let page = 2; page <= Math.ceil(count / postsPerPage); page++)
    pair('blog-page-' + page, locale, blogPath(locale, page));
}
export default defineConfig({
  output: 'static',
  server: { host: '127.0.0.1', port: 4322 },
  site,
  trailingSlash: 'always',
  // Fetch a page when its link is hovered or focused, so navigation feels immediate.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  devToolbar: { enabled: false },
  integrations: site
    ? [
        sitemap({
          filter: (page) => new URL(page).pathname !== '/',

          serialize: (item) => {
            item.links = [...translations.values()].find((group) =>
              group.some((link) => link.url === item.url),
            );
            const published = lastmodByPath.get(new URL(item.url).pathname);
            return published
              ? { ...item, lastmod: new Date(published).toISOString() }
              : item;
          },
        }),
      ]
    : [],
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: true },
  },
  vite: { plugins: [tailwindcss()] },
});
