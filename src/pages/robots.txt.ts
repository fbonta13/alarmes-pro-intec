import type { APIRoute } from 'astro';

// Preview deployments are never indexed; production allows everything except the API.
export const GET: APIRoute = () => {
  const prod = process.env.VERCEL_ENV === 'production';
  const body = prod
    ? `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: https://alarmesprointec.ca/sitemap.xml\n`
    : `User-agent: *\nDisallow: /\n`;
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
