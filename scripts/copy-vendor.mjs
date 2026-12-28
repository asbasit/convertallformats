// Copies the browser libraries into public/ so the site serves them itself (no third-party CDN).
// pdf.js also fetches character maps, standard fonts and colour profiles at run time.
// Runs before `dev` and `build`. The copies are generated, not committed.
import { cpSync, rmSync, mkdirSync, copyFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const nm = (p) => fileURLToPath(new URL(`../node_modules/${p}`, import.meta.url));
const pub = (p) => fileURLToPath(new URL(`../public/${p}`, import.meta.url));

rmSync(pub('pdfjs'), { recursive: true, force: true });
rmSync(pub('assets/vendor'), { recursive: true, force: true });
mkdirSync(pub('pdfjs'), { recursive: true });
mkdirSync(pub('assets/vendor'), { recursive: true });

copyFileSync(nm('pdf-lib/dist/pdf-lib.min.js'), pub('assets/vendor/pdf-lib.min.js'));
copyFileSync(nm('utif/UTIF.js'), pub('assets/vendor/UTIF.js'));
copyFileSync(nm('docx-preview/dist/docx-preview.min.js'), pub('assets/vendor/docx-preview.min.js'));
copyFileSync(nm('jszip/dist/jszip.min.js'), pub('assets/vendor/jszip.min.js'));
copyFileSync(nm('pdfjs-dist/build/pdf.mjs'), pub('pdfjs/pdf.mjs'));
copyFileSync(nm('pdfjs-dist/build/pdf.worker.mjs'), pub('pdfjs/pdf.worker.mjs'));
for (const dir of ['cmaps', 'standard_fonts', 'iccs']) cpSync(nm('pdfjs-dist/' + dir), pub('pdfjs/' + dir), { recursive: true });
console.log('vendor files copied');
