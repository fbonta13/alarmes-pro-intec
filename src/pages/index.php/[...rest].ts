import type { APIRoute } from 'astro';

export const prerender = false;

// Old theme demo URLs (The7) are permanently removed: 410 tells search engines to drop them.
const body = `<!doctype html><html lang="fr-CA"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Page supprimée | Alarmes Pro Intec</title></head><body style="font-family:system-ui,sans-serif;padding:2rem;max-width:40rem"><h1>Cette page a été supprimée</h1><ul><li><a href="/">Accueil</a></li><li><a href="/services/">Services</a></li><li><a href="/soumission/">Demander une soumission</a></li></ul><p lang="en-CA">This page has been removed. <a href="/en/">Home</a></p></body></html>`;

// Brief: these The7 demo paths (all under /index.php) return 410. Redirects for the
// real old pages are in vercel.json and run before this function.
const GONE = [
  /^elements_list(\/|$)/, /^team(\/|$)/, /^the7_team(\/|$)/, /^the7_project(\/|$)/, /^project(\/|$)/,
  /^clients(\/|$)/, /^services_2(\/|$)/, /^our_services(\/|$)/, /^services-2\/?$/, /^about-1\/?$/,
  /^agency/, /^portfolio-1\/?$/, /^contact__old\/?$/, /^blog(\/|$)/, /^services-alarmes\/service(\/|$)/,
];

export const ALL: APIRoute = ({ params }) => {
  const rest = (params.rest ?? '').replace(/^\/+/, '');
  const gone = GONE.some((re) => re.test(rest));
  if (!gone) return new Response(null, { status: 301, headers: { location: '/' } });
  return new Response(body, {
    status: 410,
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=86400', 'x-robots-tag': 'noindex' },
  });
};
