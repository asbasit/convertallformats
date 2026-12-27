import { defineConfig } from 'astro/config';

// The live address. Canonical tags, sitemap.xml and robots.txt all read it.
export const SITE_URL = 'https://convertallformats.com';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'always',
});
