import type { APIRoute } from 'astro';
import { services } from '../data/services';
import { site } from '../data/site';
import { langs, lp } from '../i18n';

const pages = ['/', '/services', ...services.map((s) => `/${s.slug}`), '/doctors', '/about-us', '/reviews', '/contact'];
const abs = (p: string) => site.url + (p === '/' ? '/' : p);
const priority = (p: string) => (p === '/' ? '1.0' : p === '/services' ? '0.9' : '0.8');

export const GET: APIRoute = () => {
  const urls = pages.flatMap((p) =>
    langs.map((lang) => {
      const alt = langs
        .map((code) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${abs(lp(code, p))}"/>`)
        .join('\n');
      return `  <url>
    <loc>${abs(lp(lang, p))}</loc>
${alt}
    <changefreq>monthly</changefreq>
    <priority>${priority(p)}</priority>
  </url>`;
    }),
  );
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
