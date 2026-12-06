import type { APIRoute } from 'astro';
import { content } from '../lib/content.ts';
import { abs, href, SERVICE_IDS } from '../lib/routes.ts';
import { plain, facts } from '../lib/text.ts';

// Plain-text summary for AI answer engines. Only confirmed facts.
export const GET: APIRoute = () => {
  const fr = content('fr');
  const en = content('en');
  const c = (k: string) => (facts[k]?.confirmed ? plain(`{${k}}`, 'en') : '');
  const lines = [
    '# Alarmes Pro Intec',
    '',
    `> ${plain(en.home.hero.lead, 'en')}`,
    '',
    `- Legal name: Alarmes Pro-Intec Inc. Founded ${facts.founded!.value}. RBQ licence ${facts.rbq!.value}.`,
    `- Based in ${plain('{address}', 'en')}; serves Greater Montreal and surrounding regions.`,
    `- Phone: ${(facts.phone!.value as Record<string, string>).en}. Email: ${facts.email!.value}. Available 24/7.`,
    `- Service area: Greater Montreal and surrounding regions (Quebec).`,
    `- Warranty: 2 years, parts and labour, on all installations and products.`,
    `- Clients: over ${facts.residentialClients!.value} residential and ${facts.commercialClients!.value} commercial.`,
    `- Prices are not published; quotes follow a free assessment.`,
    '',
    '## Services (English)',
    ...SERVICE_IDS.map((id) => `- [${en.services[id].name}](${abs(href(id, 'en'))}): ${plain(en.services[id].short, 'en')}`),
    '',
    '## Services (français)',
    ...SERVICE_IDS.map((id) => `- [${fr.services[id].name}](${abs(href(id, 'fr'))}) : ${plain(fr.services[id].short, 'fr')}`),
    '',
    '## More',
    `- [FAQ](${abs(href('faq', 'en'))}) / [FAQ en français](${abs(href('faq', 'fr'))})`,
    `- [Request a quote](${abs(href('quote', 'en'))}) / [Demander une soumission](${abs(href('quote', 'fr'))})`,
  ];
  void c;
  return new Response(lines.join('\n') + '\n', { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
