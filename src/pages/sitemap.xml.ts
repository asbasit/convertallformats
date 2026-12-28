import { converters } from '../data/converters.js';
import { SITE_URL } from '../../astro.config.mjs';
import { LANGS, HREFLANG, href } from '../i18n/index.js';

export function GET() {
  // Each localized page lists its alternates so search engines pair the language versions.
  const pages = ['/', ...converters.map((p) => `/${p.slug}/`), '/coming-soon/'];
  const entry = (path) => {
    const alts = LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${HREFLANG[l]}" href="${SITE_URL}${href(l, path)}"/>`).join('\n');
    return LANGS.map((l) => `  <url><loc>${SITE_URL}${href(l, path)}</loc>\n${alts}\n  </url>`).join('\n');
  };
  const privacy = `  <url><loc>${SITE_URL}/privacy/</loc></url>`;
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages.map(entry).join('\n')}
${privacy}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
