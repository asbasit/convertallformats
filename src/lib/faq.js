// FAQ entries for a converter page. The same list feeds the visible FAQ and the FAQPage schema.
export function faqs(p) {
  const list = [
    ['Are my files uploaded?', 'No. The file is read and converted on your device. Nothing is sent to a server, so private documents stay with you.'],
    ['Is there a file size limit?', 'No fixed limit. Very large files depend on your device memory, so split huge files if the browser slows down.'],
  ];
  if (p.tool === 'docx') {
    list.push(['Are pictures and tables included?', 'Yes, pictures and tables that sit in the text are kept. Text boxes, floating shapes and complex page layouts can shift or be left out, so check the PDF before you share it.']);
    list.push(['How do I save the PDF?', 'After the file is read, your browser opens its print window. Set the destination to Save as PDF and choose Save.']);
    list.push(['Can I convert old .doc files?', 'Only .docx (Word 2007 and newer). Save an old .doc as .docx in Word first.']);
    list.push(['Does Arabic or Urdu text work?', 'Yes, if the font is installed on the computer you print from. The browser uses that font, so the letters join and read as they do in Word. Without the font, your computer uses its own Arabic or Urdu font, which may look different.']);
  }
  if (p.tool === 'image') {
    list.push([`Does ${p.to} keep transparency?`, p.out === 'jpeg'
      ? 'No. JPG has no transparency, so transparent areas are filled with white.'
      : `Yes. ${p.to} keeps transparent areas.`]);
  }
  if (p.input === 'bitmap' && p.from === 'GIF') {
    list.push(['Are animated GIFs converted in full?', 'No. Only the first frame is converted, so the output is a single still image.']);
  }
  if (p.input === 'tiff') {
    list.push(['What about multi-page TIFF files?', 'Only the first page is converted. Browsers cannot read the other pages of a TIFF without extra decoding, so split the file first if you need them.']);
  }
  if (p.input === 'svg') {
    list.push(['What size is the PNG?', 'The PNG uses the width and height set in the SVG file. If the file declares none, the browser default size is used.']);
  }
  if (p.tool === 'imgpdf') {
    list.push(['Why does each image sit on an A4 page?', 'PDF pages need a size. Each image is scaled to fit inside A4 with a margin and centred. It is not cropped.']);
  }
  if (p.tool === 'merge') {
    list.push(['In what order are the files joined?', 'In the order you selected them. Drop them in the order you want, or select them in that order.']);
  }
  if (p.tool === 'txt') {
    list.push(['Why do some characters show as "?"', 'The built-in PDF font covers Western Latin letters. Characters outside that set, such as many non-Latin scripts, are replaced with "?".']);
  }
  if (p.tool === 'pdfimg') {
    list.push(['Why does a page look blurry?', 'Raise the resolution. 150 DPI suits most screens; 200 DPI or more suits printing.']);
  }
  return list;
}
