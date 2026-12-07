import type { APIRoute } from 'astro';
import { services } from '../data/services';
import { site } from '../data/site';

const pages = ['/', '/services', ...services.map((s) => `/${s.slug}`), '/doctors', '/about-us', '/reviews', '/contact'];

export const GET: APIRoute = () => {
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (p) => `  <url><loc>${site.url}${p === '/' ? '/' : p}</loc><changefreq>monthly</changefreq><priority>${p === '/' ? '1.0' : p === '/services' ? '0.9' : '0.8'}</priority></url>`,
  )
  .join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
