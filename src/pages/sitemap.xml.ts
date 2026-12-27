import { converters } from '../data/converters.js';
import { SITE_URL } from '../../astro.config.mjs';

export function GET() {
  const urls = ['/', '/privacy/', ...converters.map((p) => `/${p.slug}/`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE_URL}${u}</loc></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
