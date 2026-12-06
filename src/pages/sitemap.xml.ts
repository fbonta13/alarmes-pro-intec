import type { APIRoute } from 'astro';
import { ROUTES, ROUTE_IDS, abs } from '../lib/routes.ts';

const PRIORITY: Record<string, string> = { home: '1.0', services: '0.9', upgrade: '0.9', quote: '0.8', design: '0.7', privacy: '0.2', terms: '0.2' };

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = ROUTE_IDS.flatMap((id) =>
    (['fr', 'en'] as const).map((l) => `  <url>
    <loc>${abs(ROUTES[id][l])}</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>${PRIORITY[id] ?? '0.6'}</priority>
    <xhtml:link rel="alternate" hreflang="fr-CA" href="${abs(ROUTES[id].fr)}"/>
    <xhtml:link rel="alternate" hreflang="en-CA" href="${abs(ROUTES[id].en)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(ROUTES[id].fr)}"/>
  </url>`),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
};
