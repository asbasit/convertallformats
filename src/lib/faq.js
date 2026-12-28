// FAQ entries for a converter page, in each language. The same list feeds the visible FAQ and the FAQPage schema.
import { UI } from '../i18n/index.js';

const T = {
  en: {
    transNo: 'No. JPG has no transparency, so transparent areas are filled with white.',
    transYes: (to) => `Yes. ${to} keeps transparent areas.`,
    transQ: (to) => `Does ${to} keep transparency?`,
    gifQ: 'Are animated GIFs converted in full?', gifA: 'No. Only the first frame is converted, so the output is a single still image.',
    tiffQ: 'What about multi-page TIFF files?', tiffA: 'Only the first page is converted. Browsers cannot read the other pages of a TIFF without extra decoding, so split the file first if you need them.',
    svgQ: 'What size is the PNG?', svgA: 'The PNG uses the width and height set in the SVG file. If the file declares none, the browser default size is used. The longest side is capped at 4,000 pixels.',
    imgpdfQ: 'Why does each image sit on an A4 page?', imgpdfA: 'PDF pages need a size. Each image is scaled to fit inside A4 with a margin and centred. It is not cropped.',
    mergeQ: 'In what order are the files joined?', mergeA: 'In the order you selected them. Drop them in the order you want, or select them in that order.',
    pageLimitQ: 'Is there a page limit?', pageLimitA: 'Yes. Up to 300 pages in total can be merged at once.',
    txtQ: 'Why do some characters show as "?"', txtA: 'The built-in PDF font covers Western Latin letters. Characters outside that set are replaced with "?". That includes Chinese, Punjabi, Urdu and Arabic letters, curly quotes and apostrophes, the euro sign (€) and œ.',
    pdfimgQ: 'Why does a page look blurry?', pdfimgA: 'Raise the resolution. 150 DPI suits most screens; 200 DPI is the highest option and suits printing.',
  },
  fr: {
    transNo: 'Non. Le JPG n’a pas de transparence : les zones transparentes sont remplies en blanc.',
    transYes: (to) => `Oui. Le ${to} conserve les zones transparentes.`,
    transQ: (to) => `Le ${to} conserve-t-il la transparence ?`,
    gifQ: 'Les GIF animés sont-ils convertis en entier ?', gifA: 'Non. Seule la première image est convertie, le résultat est donc une image fixe.',
    tiffQ: 'Qu’en est-il des TIFF multipages ?', tiffA: 'Seule la première page est convertie. Les navigateurs ne lisent pas les autres pages d’un TIFF sans décodage supplémentaire : découpez le fichier d’abord si vous en avez besoin.',
    svgQ: 'Quelle est la taille du PNG ?', svgA: 'Le PNG utilise la largeur et la hauteur indiquées dans le fichier SVG. S’il n’en indique aucune, la taille par défaut du navigateur est utilisée. La plus grande dimension est limitée à 4 000 pixels.',
    imgpdfQ: 'Pourquoi chaque image est-elle sur une page A4 ?', imgpdfA: 'Les pages PDF ont des dimensions définies. Chaque image est redimensionnée pour tenir sur une page A4 avec une marge, puis centrée. Elle n’est pas recadrée.',
    mergeQ: 'Dans quel ordre les fichiers sont-ils fusionnés ?', mergeA: 'Dans l’ordre de sélection. Déposez-les dans l’ordre voulu, ou sélectionnez-les dans cet ordre.',
    pageLimitQ: 'Y a-t-il une limite de pages ?', pageLimitA: 'Oui. Vous pouvez fusionner au maximum 300 pages au total.',
    txtQ: 'Pourquoi certains caractères apparaissent-ils comme "?" ?', txtA: 'La police PDF intégrée couvre les lettres latines occidentales. Les autres caractères sont remplacés par « ? ». Cela inclut les écritures chinoise, gurmukhi et arabe, les guillemets et apostrophes courbes, le signe € et « œ ».',
    pdfimgQ: 'Pourquoi une page paraît-elle floue ?', pdfimgA: 'Augmentez la résolution. 150 DPI suffit pour la plupart des écrans ; 200 DPI, la valeur la plus élevée, convient à l’impression.',
  },
  zh: {
    transNo: '不保留。JPG 不支持透明，透明区域会填充为白色。',
    transYes: (to) => `保留。${to} 会保留透明区域。`,
    transQ: (to) => `${to} 保留透明度吗？`,
    gifQ: '动画 GIF 会完整转换吗？', gifA: '不会。只转换第一帧，因此输出为单张静态图片。',
    tiffQ: '多页 TIFF 怎么办？', tiffA: '只转换第一页。浏览器无法在没有额外解码的情况下读取 TIFF 的其他页，如需这些页，请先拆分文件。',
    svgQ: 'PNG 的尺寸是多少？', svgA: 'PNG 使用 SVG 文件中设置的宽度和高度。如果文件没有声明，则使用浏览器的默认尺寸。最长边最多为 4000 像素。',
    imgpdfQ: '为什么每张图片都放在 A4 页面上？', imgpdfA: 'PDF 页面需要有尺寸。每张图片都会缩放到 A4 内并留出边距，居中放置，不会被裁剪。',
    mergeQ: '文件按什么顺序合并？', mergeA: '按您选择的顺序。按所需顺序拖放，或按该顺序选择。',
    pageLimitQ: '页数有限制吗？', pageLimitA: '有。一次最多可合并 300 页。',
    txtQ: '为什么有些字符显示为 "?"？', txtA: 'PDF 内置字体仅支持西欧拉丁字母。其他字符会被替换为“?”，包括中文、旁遮普文、阿拉伯文和乌尔都文字母，以及弯引号、弯撇号、欧元符号（€）和 œ。',
    pdfimgQ: '为什么页面看起来模糊？', pdfimgA: '提高分辨率。150 DPI 适合大多数屏幕；200 DPI 是最高选项，适合打印。',
  },
  pa: {
    transNo: 'ਨਹੀਂ। JPG ਵਿੱਚ ਪਾਰਦਰਸ਼ਤਾ ਨਹੀਂ ਹੁੰਦੀ, ਇਸ ਲਈ ਪਾਰਦਰਸ਼ੀ ਹਿੱਸੇ ਚਿੱਟੇ ਭਰੇ ਜਾਂਦੇ ਹਨ।',
    transYes: (to) => `ਹਾਂ। ${to} ਪਾਰਦਰਸ਼ੀ ਹਿੱਸੇ ਰੱਖਦਾ ਹੈ।`,
    transQ: (to) => `ਕੀ ${to} ਪਾਰਦਰਸ਼ਤਾ ਰੱਖਦਾ ਹੈ?`,
    gifQ: 'ਕੀ ਐਨੀਮੇਟਿਡ GIF ਪੂਰੇ ਬਦਲੇ ਜਾਂਦੇ ਹਨ?', gifA: 'ਨਹੀਂ। ਸਿਰਫ਼ ਪਹਿਲਾ ਫਰੇਮ ਬਦਲਿਆ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ ਨਤੀਜਾ ਇੱਕ ਸਥਿਰ ਤਸਵੀਰ ਹੁੰਦੀ ਹੈ।',
    tiffQ: 'ਮਲਟੀ-ਪੇਜ TIFF ਬਾਰੇ ਕੀ?', tiffA: 'ਸਿਰਫ਼ ਪਹਿਲਾ ਪੰਨਾ ਬਦਲਿਆ ਜਾਂਦਾ ਹੈ। ਬਰਾਊਜ਼ਰ ਵਾਧੂ ਡੀਕੋਡਿੰਗ ਤੋਂ ਬਿਨਾਂ TIFF ਦੇ ਹੋਰ ਪੰਨੇ ਨਹੀਂ ਪੜ੍ਹ ਸਕਦਾ, ਇਸ ਲਈ ਲੋੜ ਹੋਵੇ ਤਾਂ ਪਹਿਲਾਂ ਫਾਈਲ ਵੰਡ ਲਓ।',
    svgQ: 'PNG ਦਾ ਆਕਾਰ ਕਿੰਨਾ ਹੁੰਦਾ ਹੈ?', svgA: 'PNG ਉਹੀ ਚੌੜਾਈ ਅਤੇ ਉਚਾਈ ਵਰਤਦਾ ਹੈ ਜੋ SVG ਫਾਈਲ ਵਿੱਚ ਲਿਖੀ ਹੋਵੇ। ਜੇ ਕੋਈ ਨਾ ਹੋਵੇ, ਤਾਂ ਬਰਾਊਜ਼ਰ ਦਾ ਆਮ ਆਕਾਰ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ। ਸਭ ਤੋਂ ਲੰਮੀ ਪਾਸੇ ਦੀ ਹੱਦ 4,000 ਪਿਕਸਲ ਹੈ।',
    imgpdfQ: 'ਹਰ ਤਸਵੀਰ A4 ਪੰਨੇ ਉੱਤੇ ਕਿਉਂ ਹੁੰਦੀ ਹੈ?', imgpdfA: 'PDF ਪੰਨਿਆਂ ਦਾ ਆਕਾਰ ਹੋਣਾ ਲਾਜ਼ਮੀ ਹੈ। ਹਰ ਤਸਵੀਰ ਨੂੰ A4 ਦੇ ਅੰਦਰ ਹਾਸ਼ੀਏ ਨਾਲ ਫਿੱਟ ਕਰਕੇ ਵਿਚਕਾਰ ਰੱਖਿਆ ਜਾਂਦਾ ਹੈ। ਉਹ ਕੱਟੀ ਨਹੀਂ ਜਾਂਦੀ।',
    mergeQ: 'ਫਾਈਲਾਂ ਕਿਸ ਕ੍ਰਮ ਵਿੱਚ ਜੋੜੀਆਂ ਜਾਂਦੀਆਂ ਹਨ?', mergeA: 'ਉਸੇ ਕ੍ਰਮ ਵਿੱਚ ਜਿਸ ਵਿੱਚ ਤੁਸੀਂ ਉਨ੍ਹਾਂ ਨੂੰ ਚੁਣਿਆ। ਜਿਸ ਕ੍ਰਮ ਵਿੱਚ ਚਾਹੁੰਦੇ ਹੋ ਉਸੇ ਕ੍ਰਮ ਵਿੱਚ ਸੁੱਟੋ ਜਾਂ ਚੁਣੋ।',
    pageLimitQ: 'ਕੀ ਪੰਨਿਆਂ ਦੀ ਕੋਈ ਹੱਦ ਹੈ?', pageLimitA: 'ਹਾਂ। ਇੱਕ ਵਾਰ ਵਿੱਚ ਕੁੱਲ 300 ਪੰਨਿਆਂ ਤੱਕ ਜੋੜੇ ਜਾ ਸਕਦੇ ਹਨ।',
    txtQ: 'ਕੁਝ ਅੱਖਰ "?" ਕਿਉਂ ਦਿਖਦੇ ਹਨ?', txtA: 'PDF ਦਾ ਬਿਲਟ-ਇਨ ਫੌਂਟ ਸਿਰਫ਼ ਪੱਛਮੀ ਲਾਤੀਨੀ ਅੱਖਰਾਂ ਨੂੰ ਕਵਰ ਕਰਦਾ ਹੈ। ਬਾਕੀ ਅੱਖਰ "?" ਨਾਲ ਬਦਲੇ ਜਾਂਦੇ ਹਨ, ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਗੁਰਮੁਖੀ, ਚੀਨੀ, ਉਰਦੂ ਅਤੇ ਅਰਬੀ ਅੱਖਰ, ਕਰਲੀ ਕੋਟ ਅਤੇ ਐਪੋਸਟਰੋਫ, € ਅਤੇ œ ਸ਼ਾਮਲ ਹਨ।',
    pdfimgQ: 'ਪੰਨਾ ਧੁੰਦਲਾ ਕਿਉਂ ਲੱਗਦਾ ਹੈ?', pdfimgA: 'ਰੈਜ਼ੋਲਿਊਸ਼ਨ ਵਧਾਓ। ਜ਼ਿਆਦਾਤਰ ਸਕਰੀਨਾਂ ਲਈ 150 DPI ਠੀਕ ਹੈ; 200 DPI ਸਭ ਤੋਂ ਵੱਧ ਵਿਕਲਪ ਹੈ ਅਤੇ ਛਪਾਈ ਲਈ ਚੰਗਾ ਹੈ।',
  },
};

export function faqs(p, lang = 'en') {
  const u = UI[lang];
  const t = T[lang];
  const list = [[u.faqAsk, u.faqAnsUpload], [u.faqSizeQ, u.faqSizeA]];
  if (p.tool === 'image') list.push([t.transQ(p.to), p.out === 'jpeg' ? t.transNo : t.transYes(p.to)]);
  if (p.input === 'bitmap' && p.from === 'GIF') list.push([t.gifQ, t.gifA]);
  if (p.input === 'tiff') list.push([t.tiffQ, t.tiffA]);
  if (p.input === 'svg') list.push([t.svgQ, t.svgA]);
  if (p.tool === 'imgpdf') list.push([t.imgpdfQ, t.imgpdfA]);
  if (p.tool === 'merge') list.push([t.mergeQ, t.mergeA]);
  if (p.tool === 'merge') list.push([t.pageLimitQ, t.pageLimitA]);
  if (p.tool === 'txt') list.push([t.txtQ, t.txtA]);
  if (p.tool === 'pdfimg') list.push([t.pdfimgQ, t.pdfimgA]);
  return list;
}
