// convertallformats.com: every conversion runs in the visitor's browser. No file is uploaded.
const body = document.body;
const tool = body.dataset.tool;     // image | imgpdf | merge | txt | pdfimg
const input = body.dataset.input;   // bitmap | tiff | svg (image tool)
const out = body.dataset.out;       // jpeg | png | webp
const $ = (s) => document.querySelector(s);
const statusEl = $('#status');

const EXT = { jpeg: 'jpg', png: 'png', webp: 'webp', tiff: 'tif' };
const MIME = { jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', tiff: 'image/tiff' };
const PDFJS = '/pdfjs/pdf.mjs';
const PDFJS_WORKER = '/pdfjs/pdf.worker.mjs';
const UTIF_URL = '/assets/vendor/UTIF.js';
const DOCX_PREVIEW_URL = '/assets/vendor/docx-preview.min.js';
const JSZIP_URL = '/assets/vendor/jszip.min.js';
const A4 = [595.28, 841.89];
const MERGE_PAGE_LIMIT = 300;
const SVG_MAX_SIDE = 4000;

const setStatus = (m) => { if (statusEl) statusEl.textContent = m; };
const baseName = (n) => n.replace(/\.[^.]+$/, '') || 'converted';
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
const quality = () => Number($('#quality')?.value || 90) / 100;

function download(blob, name) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 1000);
}

function toBlob(canvas, type, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob || blob.type !== type) reject(new Error(`this browser cannot save ${type}`));
      else resolve(blob);
    }, type, quality);
  });
}

// Browsers cannot save TIFF, so the bundled UTIF library encodes the pixels itself.
async function encodeTiff(canvas) {
  const UTIF = await loadUTIF();
  const { data } = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height);
  return new Blob([UTIF.encodeImage(new Uint8Array(data.buffer), canvas.width, canvas.height)], { type: 'image/tiff' });
}

// ---- Decoders: each returns something drawable (ImageBitmap or canvas) with width and height.

async function decodeBitmap(file) {
  try {
    return await createImageBitmap(file);
  } catch {
    throw new Error(`cannot read ${file.name}. Use a JPG, PNG, WebP, GIF or BMP file`);
  }
}

let utifLoad;
function loadUTIF() {
  if (window.UTIF) return Promise.resolve(window.UTIF);
  utifLoad ??= new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = UTIF_URL;
    s.onload = () => (window.UTIF ? resolve(window.UTIF) : reject(new Error('the TIFF decoder did not start')));
    s.onerror = () => reject(new Error('the TIFF decoder could not be loaded. Check your connection'));
    document.head.append(s);
  });
  return utifLoad;
}

async function decodeTiff(file) {
  const UTIF = await loadUTIF();
  const buffer = await file.arrayBuffer();
  const ifds = UTIF.decode(buffer);
  if (!ifds.length) throw new Error(`cannot read ${file.name}`);
  const first = ifds[0];
  UTIF.decodeImage(buffer, first);
  const rgba = UTIF.toRGBA8(first);
  const c = document.createElement('canvas');
  c.width = first.width;
  c.height = first.height;
  c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(rgba), c.width, c.height), 0, 0);
  return c;
}

async function decodeSvg(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    let w = img.naturalWidth || 1024;
    let h = img.naturalHeight || 1024;
    const k = Math.min(1, SVG_MAX_SIDE / Math.max(w, h));
    w = Math.round(w * k);
    h = Math.round(h * k);
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    c.getContext('2d').drawImage(img, 0, 0, w, h);
    return c;
  } catch {
    throw new Error(`cannot read ${file.name}. The SVG may be damaged or use features browsers cannot draw`);
  } finally {
    URL.revokeObjectURL(url);
  }
}

const DECODERS = { bitmap: decodeBitmap, tiff: decodeTiff, svg: decodeSvg };

// Draw a decoded source onto a canvas. JPG has no alpha, so flatten onto white for it.
function paint(source, flatten) {
  const c = document.createElement('canvas');
  c.width = source.width;
  c.height = source.height;
  const ctx = c.getContext('2d');
  if (flatten) {
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, c.width, c.height);
  }
  ctx.drawImage(source, 0, 0);
  source.close?.();
  return c;
}

// ---- Converters

async function convertImages(files) {
  const decode = DECODERS[input] || decodeBitmap;
  for (const [i, f] of files.entries()) {
    setStatus(`Converting ${i + 1} of ${files.length}: ${f.name}`);
    const canvas = paint(await decode(f), out === 'jpeg');
    const blob = out === 'tiff'
      ? await encodeTiff(canvas)
      : await toBlob(canvas, MIME[out], out === 'png' ? undefined : quality());
    download(blob, `${baseName(f.name)}.${EXT[out]}`);
    await pause(300);
  }
  setStatus(`Done. ${files.length} file(s) converted. Check your downloads.`);
}

async function imagesToPdf(files) {
  const { PDFDocument } = window.PDFLib;
  const pdf = await PDFDocument.create();
  const m = 36;
  for (const [i, f] of files.entries()) {
    setStatus(`Adding image ${i + 1} of ${files.length}: ${f.name}`);
    const canvas = paint(await decodeBitmap(f), true);
    const jpg = await toBlob(canvas, 'image/jpeg', 0.92);
    const img = await pdf.embedJpg(new Uint8Array(await jpg.arrayBuffer()));
    const [pw, ph] = img.width > img.height ? [A4[1], A4[0]] : A4;
    const s = Math.min((pw - 2 * m) / img.width, (ph - 2 * m) / img.height);
    const w = img.width * s;
    const h = img.height * s;
    const page = pdf.addPage([pw, ph]);
    page.drawImage(img, { x: (pw - w) / 2, y: (ph - h) / 2, width: w, height: h });
  }
  download(new Blob([await pdf.save()], { type: 'application/pdf' }), 'images.pdf');
  setStatus(`Done. ${files.length} image(s) in one PDF.`);
}

async function mergePdfs(files) {
  const { PDFDocument } = window.PDFLib;
  const merged = await PDFDocument.create();
  let total = 0;
  for (const [i, f] of files.entries()) {
    setStatus(`Adding ${i + 1} of ${files.length}: ${f.name}`);
    let src;
    try {
      src = await PDFDocument.load(await f.arrayBuffer());
    } catch {
      throw new Error(`cannot read ${f.name}. Password-protected or damaged PDFs cannot be merged`);
    }
    total += src.getPageCount();
    if (total > MERGE_PAGE_LIMIT) throw new Error(`these files have more than ${MERGE_PAGE_LIMIT} pages in total`);
    const pages = await merged.copyPages(src, src.getPageIndices());
    pages.forEach((p) => merged.addPage(p));
  }
  download(new Blob([await merged.save()], { type: 'application/pdf' }), 'merged.pdf');
  setStatus(`Done. ${merged.getPageCount()} page(s) in one PDF.`);
}

async function textToPdf(text, name = 'text') {
  const { PDFDocument, StandardFonts } = window.PDFLib;
  // Standard PDF fonts only cover Western Latin characters, so anything else becomes "?".
  const clean = text.replace(/\t/g, '    ').replace(/[^\r\n\x20-\x7E\xA0-\xFF]/g, '?');
  if (!clean.trim()) throw new Error('paste some text first');

  const pdf = await PDFDocument.create();
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const size = 11;
  const lead = 15;
  const m = 54;
  const maxW = A4[0] - 2 * m;
  let page = pdf.addPage(A4);
  let y = A4[1] - m;

  for (const para of clean.split(/\r?\n/)) {
    const lines = [];
    let line = '';
    for (const word of para.split(' ')) {
      const test = line ? `${line} ${word}` : word;
      if (line && font.widthOfTextAtSize(test, size) > maxW) {
        lines.push(line);
        line = word;
      } else {
        line = test;
      }
    }
    lines.push(line);
    for (const l of lines) {
      if (y < m + lead) {
        page = pdf.addPage(A4);
        y = A4[1] - m;
      }
      if (l) page.drawText(l, { x: m, y, size, font });
      y -= lead;
    }
  }
  download(new Blob([await pdf.save()], { type: 'application/pdf' }), `${name}.pdf`);
  setStatus(`Done. ${pdf.getPageCount()} page(s) in your PDF.`);
}

const scriptLoads = new Map();
function loadScript(url, globalName) {
  if (!scriptLoads.has(url)) {
    scriptLoads.set(url, new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = url;
      s.onload = () => resolve(window[globalName]);
      s.onerror = () => reject(new Error('the Word reader could not load'));
      document.head.appendChild(s);
    }));
  }
  return scriptLoads.get(url);
}

// Word stores page size in twips (1/1440 inch). The first section's size is used for every page.
async function docxPageSize(JSZip, buffer) {
  const zip = await JSZip.loadAsync(buffer);
  const xml = await zip.file('word/document.xml')?.async('string');
  const m = xml && xml.match(/<w:pgSz\b[^>]*>/);
  const w = Number(m?.[0].match(/w:w="(\d+)"/)?.[1]) || 12240;
  const h = Number(m?.[0].match(/w:h="(\d+)"/)?.[1]) || 15840;
  return { width: (w / 1440).toFixed(3), height: (h / 1440).toFixed(3) };
}

// The browser draws Arabic and Urdu with the fonts installed on the device, so the file is
// rendered into the page and sent to the print dialog, where the visitor picks Save as PDF.
async function docxToPdf(file) {
  setStatus('Reading Word file');
  const buffer = await file.arrayBuffer();
  // docx-preview reads the global JSZip when it runs, so JSZip has to be in place first.
  const JSZip = await loadScript(JSZIP_URL, 'JSZip');
  const docx = await loadScript(DOCX_PREVIEW_URL, 'docx');
  const size = await docxPageSize(JSZip, buffer);

  setStatus('Preparing the page');
  const host = document.createElement('div');
  host.id = 'docx-print-host';
  document.body.appendChild(host);
  const style = document.createElement('style');
  style.textContent = `
    @page { size: ${size.width}in ${size.height}in; margin: 0; }
    #docx-print-host { display: none; }
    body.docx-printing > :not(#docx-print-host) { display: none !important; }
    body.docx-printing #docx-print-host { display: block; }
    body.docx-printing { background: #fff !important; }
  `;
  document.head.appendChild(style);

  const cleanup = () => {
    document.body.classList.remove('docx-printing');
    host.remove();
    style.remove();
    window.removeEventListener('afterprint', cleanup);
  };
  try {
    await docx.renderAsync(buffer, host, null, {
      inWrapper: false, breakPages: true, renderHeaders: true, renderFooters: true,
    });
    if (!host.textContent.trim() && !host.querySelector('img')) throw new Error('no text found in this file');
    await Promise.all([...host.querySelectorAll('img')].map((img) =>
      img.complete ? null : new Promise((done) => { img.onload = img.onerror = done; })));
  } catch (err) {
    cleanup();
    throw err;
  }

  window.addEventListener('afterprint', cleanup);
  document.body.classList.add('docx-printing');
  setStatus('Choose "Save as PDF" as the destination in the print window.');
  window.print();
}

async function pdfToImages(file) {
  const lib = await import(PDFJS);
  lib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER;
  const doc = await lib.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
  const scale = Number($('#dpi').value) / 72;
  for (let n = 1; n <= doc.numPages; n++) {
    setStatus(`Rendering page ${n} of ${doc.numPages}`);
    const page = await doc.getPage(n);
    const vp = page.getViewport({ scale });
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(vp.width);
    canvas.height = Math.round(vp.height);
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport: vp }).promise;
    const blob = await toBlob(canvas, MIME[out], out === 'png' ? undefined : 0.92);
    download(blob, `${baseName(file.name)}-page-${n}.${EXT[out]}`);
    page.cleanup();
    await pause(300);
  }
  setStatus(`Done. ${doc.numPages} page(s) exported. Check your downloads.`);
}

function parsePages(spec, count) {
  const text = (spec || '').trim();
  if (!text) return Array.from({ length: count }, (_, i) => i + 1);
  const picked = new Set();
  for (const part of text.split(',')) {
    const m = part.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    if (!m) throw new Error(`"${part.trim()}" is not a page number or range`);
    const a = Number(m[1]);
    const b = m[2] ? Number(m[2]) : a;
    if (a < 1 || b > count || a > b) throw new Error(`pages must be between 1 and ${count}`);
    for (let n = a; n <= b; n++) picked.add(n);
  }
  return [...picked].sort((x, y) => x - y);
}

// Browsers refuse canvases past these sizes, so long results are split before drawing.
const STRIP_MAX_SIDE = 15000;
const STRIP_MAX_AREA = 16e6;

async function pdfStrip(file) {
  const lib = await import(PDFJS);
  lib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER;
  const doc = await lib.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
  const pages = parsePages($('#pages')?.value, doc.numPages);
  const perImage = Number($('#perImage')?.value || 0);
  const scale = Number($('#dpi')?.value || 150) / 72;
  const type = $('#format')?.value === 'png' ? 'png' : 'jpeg';

  const sizes = new Map();
  for (const n of pages) {
    const vp = (await doc.getPage(n)).getViewport({ scale });
    const w = Math.round(vp.width);
    const h = Math.round(vp.height);
    if (h > STRIP_MAX_SIDE || w * h > STRIP_MAX_AREA) throw new Error(`page ${n} is too large at this resolution, so pick a lower DPI`);
    sizes.set(n, { w, h });
  }

  const groups = [];
  let cur = [];
  let curH = 0;
  let curW = 0;
  for (const n of pages) {
    const { w, h } = sizes.get(n);
    const nextH = curH + h;
    const nextW = Math.max(curW, w);
    const full = cur.length && ((perImage && cur.length >= perImage) || nextH > STRIP_MAX_SIDE || nextH * nextW > STRIP_MAX_AREA);
    if (full) {
      groups.push(cur);
      cur = [];
      curH = 0;
      curW = 0;
    }
    cur.push(n);
    curH += h;
    curW = Math.max(curW, w);
  }
  if (cur.length) groups.push(cur);

  for (let i = 0; i < groups.length; i++) {
    const group = groups[i];
    setStatus(`Building image ${i + 1} of ${groups.length}`);
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(...group.map((n) => sizes.get(n).w));
    canvas.height = group.reduce((t, n) => t + sizes.get(n).h, 0);
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    let y = 0;
    for (const n of group) {
      const page = await doc.getPage(n);
      const vp = page.getViewport({ scale });
      const tmp = document.createElement('canvas');
      tmp.width = Math.round(vp.width);
      tmp.height = Math.round(vp.height);
      await page.render({ canvasContext: tmp.getContext('2d'), viewport: vp }).promise;
      ctx.drawImage(tmp, 0, y);
      y += tmp.height;
      page.cleanup();
      tmp.width = 0;
      tmp.height = 0;
    }
    const label = group.length === 1 ? `page-${group[0]}` : `pages-${group[0]}-${group[group.length - 1]}`;
    const blob = await toBlob(canvas, MIME[type], type === 'png' ? undefined : 0.92);
    download(blob, `${baseName(file.name)}-${label}.${EXT[type]}`);
    canvas.width = 0;
    canvas.height = 0;
    await pause(300);
  }
  setStatus(`Done. ${pages.length} page(s) in ${groups.length} image(s). Check your downloads.`);
}

async function run(files) {
  if (!files.length) return;
  try {
    if (tool === 'image') await convertImages(files);
    if (tool === 'imgpdf') await imagesToPdf(files);
    if (tool === 'merge') await mergePdfs(files);
    if (tool === 'pdfimg') await pdfToImages(files[0]);
    if (tool === 'docx') await docxToPdf(files[0]);
    if (tool === 'pdfstrip') await pdfStrip(files[0]);
  } catch (err) {
    setStatus(`Could not convert: ${err.message}.`);
  }
}

const fileInput = $('#file');
fileInput?.addEventListener('change', () => run([...fileInput.files]));

const drop = $('#drop');
if (drop) {
  for (const ev of ['dragenter', 'dragover']) {
    drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add('on'); });
  }
  for (const ev of ['dragleave', 'drop']) {
    drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove('on'); });
  }
  drop.addEventListener('drop', (e) => run([...e.dataTransfer.files]));
}

$('#go')?.addEventListener('click', async () => {
  try {
    await textToPdf($('#text').value);
  } catch (err) {
    setStatus(`Could not create PDF: ${err.message}.`);
  }
});
