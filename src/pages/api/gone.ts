import type { APIRoute } from 'astro';

export const prerender = false;

// Old theme demo URLs (The7) are permanently removed: 410 tells search engines to drop them.
const body = `<!doctype html><html lang="fr-CA"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Page supprimée | Alarmes Pro Intec</title></head><body style="font-family:system-ui,sans-serif;padding:2rem;max-width:40rem"><h1>Cette page a été supprimée</h1><ul><li><a href="/">Accueil</a></li><li><a href="/services/">Services</a></li><li><a href="/soumission/">Demander une soumission</a></li></ul><p lang="en-CA">This page has been removed. <a href="/en/">Home</a></p></body></html>`;

export const ALL: APIRoute = () =>
  new Response(body, { status: 410, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=86400', 'x-robots-tag': 'noindex' } });
