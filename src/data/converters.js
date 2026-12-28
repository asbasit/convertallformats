// One entry per converter page. Pages, sitemap and the hub are generated from this list.
// tool:  image | imgpdf | merge | txt | pdfimg | pdfstrip | docx
// input: bitmap (browser-decoded images) | tiff | svg   (image tool only)
// out:   jpeg | png | webp  (image and pdfimg tools)
export const converters = [
  { slug: 'jpg-to-png', group: 'Images', from: 'JPG', to: 'PNG', tool: 'image', input: 'bitmap', out: 'png', accept: 'image/jpeg' },
  { slug: 'png-to-jpg', group: 'Images', from: 'PNG', to: 'JPG', tool: 'image', input: 'bitmap', out: 'jpeg', accept: 'image/png' },
  { slug: 'jpg-to-webp', group: 'Images', from: 'JPG', to: 'WebP', tool: 'image', input: 'bitmap', out: 'webp', accept: 'image/jpeg' },
  { slug: 'png-to-webp', group: 'Images', from: 'PNG', to: 'WebP', tool: 'image', input: 'bitmap', out: 'webp', accept: 'image/png' },
  { slug: 'webp-to-jpg', group: 'Images', from: 'WebP', to: 'JPG', tool: 'image', input: 'bitmap', out: 'jpeg', accept: 'image/webp' },
  { slug: 'webp-to-png', group: 'Images', from: 'WebP', to: 'PNG', tool: 'image', input: 'bitmap', out: 'png', accept: 'image/webp' },
  { slug: 'bmp-to-jpg', group: 'Images', from: 'BMP', to: 'JPG', tool: 'image', input: 'bitmap', out: 'jpeg', accept: 'image/bmp,.bmp' },
  { slug: 'bmp-to-png', group: 'Images', from: 'BMP', to: 'PNG', tool: 'image', input: 'bitmap', out: 'png', accept: 'image/bmp,.bmp' },
  { slug: 'bmp-to-webp', group: 'Images', from: 'BMP', to: 'WebP', tool: 'image', input: 'bitmap', out: 'webp', accept: 'image/bmp,.bmp' },
  { slug: 'gif-to-jpg', group: 'Images', from: 'GIF', to: 'JPG', tool: 'image', input: 'bitmap', out: 'jpeg', accept: 'image/gif' },
  { slug: 'gif-to-png', group: 'Images', from: 'GIF', to: 'PNG', tool: 'image', input: 'bitmap', out: 'png', accept: 'image/gif' },
  { slug: 'gif-to-webp', group: 'Images', from: 'GIF', to: 'WebP', tool: 'image', input: 'bitmap', out: 'webp', accept: 'image/gif' },
  { slug: 'tiff-to-jpg', group: 'Images', from: 'TIFF', to: 'JPG', tool: 'image', input: 'tiff', out: 'jpeg', accept: 'image/tiff,.tif,.tiff' },
  { slug: 'tiff-to-png', group: 'Images', from: 'TIFF', to: 'PNG', tool: 'image', input: 'tiff', out: 'png', accept: 'image/tiff,.tif,.tiff' },
  { slug: 'png-to-tiff', group: 'Images', from: 'PNG', to: 'TIFF', tool: 'image', input: 'bitmap', out: 'tiff', accept: 'image/png' },
  { slug: 'svg-to-png', group: 'Images', from: 'SVG', to: 'PNG', tool: 'image', input: 'svg', out: 'png', accept: 'image/svg+xml,.svg' },
  { slug: 'jpg-to-pdf', group: 'PDF', from: 'JPG', to: 'PDF', tool: 'imgpdf', accept: 'image/jpeg' },
  { slug: 'png-to-pdf', group: 'PDF', from: 'PNG', to: 'PDF', tool: 'imgpdf', accept: 'image/png' },
  { slug: 'pdf-to-jpg', group: 'PDF', from: 'PDF', to: 'JPG', tool: 'pdfimg', out: 'jpeg', accept: 'application/pdf' },
  { slug: 'pdf-to-png', group: 'PDF', from: 'PDF', to: 'PNG', tool: 'pdfimg', out: 'png', accept: 'application/pdf' },
  { slug: 'pdf-to-long-image', group: 'PDF', from: 'PDF', to: 'Long image', tool: 'pdfstrip', accept: 'application/pdf' },
  { slug: 'merge-pdf', group: 'PDF', from: 'PDF', to: 'PDF', tool: 'merge', accept: 'application/pdf' },
  { slug: 'text-to-pdf', group: 'Text', from: 'Text', to: 'PDF', tool: 'txt' },
  { slug: 'word-to-pdf', group: 'Documents', from: 'Word', to: 'PDF', tool: 'docx', accept: '.docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document' },
];

export const groups = ['Images', 'PDF', 'Text', 'Documents'];

export const converterName = (p) =>
  p.tool === 'txt' ? 'Text to PDF'
    : p.tool === 'merge' ? 'Merge PDF'
    : p.tool === 'pdfimg' ? `PDF to ${p.to}`
    : p.tool === 'pdfstrip' ? 'PDF to long image'
    : `${p.from} to ${p.to}`;

export const converterH1 = (p) =>
  p.tool === 'txt' ? 'Text to PDF converter'
    : p.tool === 'merge' ? 'Merge PDF files'
    : p.tool === 'pdfimg' ? `PDF to ${p.to} converter`
    : p.tool === 'pdfstrip' ? 'PDF to long image converter'
    : `${p.from} to ${p.to} converter`;

export const converterLead = (p) => {
  if (p.tool === 'image') return `Convert ${p.from} to ${p.to} in your browser. Choose one or several files, and each converted file downloads as soon as it is ready.`;
  if (p.tool === 'imgpdf') return `Combine ${p.from} images into one PDF. Each image gets its own A4 page, fitted and centred.`;
  if (p.tool === 'merge') return 'Join several PDF files into one, in the order you choose. Your PDFs stay on your device.';
  if (p.tool === 'txt') return 'Paste text and get a PDF. Lines wrap automatically, and nothing leaves your device.';
  if (p.tool === 'docx') return 'Convert a Word (.docx) file to PDF in your browser. Text, tables and pictures are kept, but complex layouts can differ from Word. Your browser opens its print window: choose Save as PDF. Arabic and Urdu use the fonts installed on your computer.';
  if (p.tool === 'pdfstrip') return 'Stack the pages you choose into one tall JPG or PNG, top to bottom. Pick all pages, a range, or a set number of pages per image. Very long results are split automatically so the browser can handle them.';
  return `Export each page of a PDF as a ${p.to} image. Choose a resolution, then download one file per page.`;
};
