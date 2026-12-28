// Wording for converter names, headings, leads and FAQs in every language.
import { UI } from '../i18n/index.js';


export function converterName(p, lang = 'en') {
  const n = UI[lang].name;
  if (p.tool === 'txt') return n.text;
  if (p.tool === 'merge') return n.merge;
  if (p.tool === 'pdfimg') return n.pdfTo(p.to);
  if (p.tool === 'pdfstrip') return n.long;
  return n.pair(p.from, p.to);
}

export function converterH1(p, lang = 'en') {
  const h = UI[lang].h1;
  if (p.tool === 'txt') return h.text;
  if (p.tool === 'merge') return h.merge;
  if (p.tool === 'pdfimg') return h.pdfTo(p.to);
  if (p.tool === 'pdfstrip') return h.long;
  return h.pair(p.from, p.to);
}

export function converterLead(p, lang = 'en') {
  const u = UI[lang];
  if (p.tool === 'image') return u.leadImage(p.from, p.to);
  if (p.tool === 'imgpdf') return u.leadImgPdf(p.from);
  if (p.tool === 'merge') return u.leadMerge;
  if (p.tool === 'txt') return u.leadTxt;
  if (p.tool === 'pdfstrip') return u.leadStrip;
  return u.leadPdfImg(p.to);
}

export function seoTitle(p, lang = 'en') {
  const h = converterH1(p, lang);
  return UI[lang].seoSuffix(h);
}

export function seoDesc(p, lang = 'en') {
  return UI[lang].seoDesc(converterName(p, lang));
}
