import fs from 'fs';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

import { CASES } from './constants';

const SITE = 'https://www.vedantnimbarte.com';
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** After a build: one HTML file per main project, with its own title and
 *  description for search and link previews, plus the sitemap and robots.txt. */
const projectPages = (): Plugin => {
  let out = 'dist';
  return {
    name: 'project-pages',
    apply: 'build',
    configResolved(c) { out = path.resolve(c.root, c.build.outDir); },
    closeBundle() {
      const home = fs.readFileSync(path.join(out, 'index.html'), 'utf8');
      for (const c of CASES) {
        const url = `${SITE}/projects/${c.slug}`;
        const title = esc(`${c.title} | Vedant Nimbarte`);
        const text = esc(`${c.summary} ${c.built}`);
        // Throws if index.html changes shape, rather than shipping wrong tags.
        const swap = (html: string, from: RegExp, to: string) => {
          if (!from.test(html)) throw new Error(`project-pages: ${from} not found in index.html`);
          return html.replace(from, () => to);
        };
        let html = swap(home, /<title>[^<]*<\/title>/, `<title>${title}</title>`);
        html = swap(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`);
        html = swap(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${text}" />`);
        html = swap(html, /<meta property="og:type"[^>]*>/, '<meta property="og:type" content="article" />');
        html = swap(html, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`);
        for (const tag of ['property="og:title"', 'name="twitter:title"']) html = swap(html, new RegExp(`<meta ${tag}[^>]*>`), `<meta ${tag} content="${title}" />`);
        for (const tag of ['property="og:description"', 'name="twitter:description"']) html = swap(html, new RegExp(`<meta ${tag}[^>]*>`), `<meta ${tag} content="${text}" />`);
        const dir = path.join(out, 'projects', c.slug);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, 'index.html'), html);
      }
      const urls = [`${SITE}/`, ...CASES.map((c) => `${SITE}/projects/${c.slug}`)];
      fs.writeFileSync(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}
</urlset>
`);
      fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
    },
  };
};

export default defineConfig({
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
  plugins: [react(), tailwindcss(), projectPages()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    }
  }
});
