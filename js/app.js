const TOOLS = [
  { id: 'jpg-to-pdf', name: 'Images to PDF', icon: '🖼️', cat: 'pdf', desc: 'Combine images into a PDF document.', tag: 'Convert JPG, PNG, or WebP images to PDF.', keywords: 'image jpg png webp convert', run: jpgToPdfRun },
  { id: 'pdf-to-jpg', name: 'PDF to Images', icon: '📄', cat: 'pdf', desc: 'Render PDF pages as downloadable images.', tag: 'Export PDF pages as JPG or PNG.', keywords: 'pdf jpg png export pages', run: pdfToJpgRun },
  { id: 'merge-pdf', name: 'Merge PDF', icon: '📚', cat: 'pdf', desc: 'Join multiple PDFs in a chosen order.', tag: 'Combine PDF files into one document.', keywords: 'combine join merge', run: mergePdfRun },
  { id: 'split-pdf', name: 'Split PDF', icon: '✂️', cat: 'pdf', desc: 'Extract pages or ranges into a new PDF.', tag: 'Keep selected pages from a PDF.', keywords: 'extract pages ranges', run: splitPdfRun },
  { id: 'compress-pdf', name: 'Compress PDF', icon: '🗜️', cat: 'pdf', desc: 'Optimize a PDF and compare output size.', tag: 'Reduce PDF file size.', keywords: 'optimize reduce size', run: compressPdfRun },
  { id: 'rotate-pdf', name: 'Rotate PDF', icon: '🔄', cat: 'pdf', desc: 'Rotate all or selected PDF pages.', tag: 'Turn pages by 90, 180, or 270 degrees.', keywords: 'turn orientation pages', run: rotatePdfRun },
  { id: 'organize-pdf', name: 'Organize PDF', icon: '📑', cat: 'pdf', desc: 'Reorder, rotate, or remove PDF pages.', tag: 'Manage pages with a visual preview.', keywords: 'reorder remove pages', run: organizePdfRun },
  { id: 'page-numbers', name: 'Add Page Numbers', icon: '🔢', cat: 'pdf', desc: 'Add numbered labels to PDF pages.', tag: 'Choose placement and numbering style.', keywords: 'number footer header', run: pageNumbersRun },
  { id: 'watermark-pdf', name: 'Watermark PDF', icon: '💧', cat: 'pdf', desc: 'Stamp text onto PDF pages.', tag: 'Add a custom text watermark.', keywords: 'stamp mark text', run: watermarkPdfRun },
  { id: 'pdf-to-text', name: 'PDF to Text', icon: '📝', cat: 'pdf', desc: 'Extract selectable text from a PDF.', tag: 'Download extracted text as TXT.', keywords: 'extract copy txt', run: pdfToTextRun },
  { id: 'sign-pdf', name: 'Sign PDF', icon: '✍️', cat: 'pdf', desc: 'Draw and place a signature on a PDF.', tag: 'Add a handwritten signature.', keywords: 'signature sign draw', run: signPdfRun },
  { id: 'text-to-pdf', name: 'Text to PDF', icon: '📃', cat: 'doc', desc: 'Turn plain text into a formatted PDF.', tag: 'Set page size, margins, and font.', keywords: 'plain text document', run: textToPdfRun },
  { id: 'image-converter', name: 'Image Converter', icon: '🎨', cat: 'image', desc: 'Convert images between supported formats.', tag: 'Convert PNG, JPG, and WebP.', keywords: 'png jpg webp format', run: imageConverterRun },
  { id: 'image-compress', name: 'Compress Image', icon: '🖼️', cat: 'image', desc: 'Adjust image quality and dimensions.', tag: 'Reduce image file size.', keywords: 'compress optimize quality', run: imageCompressRun },
  { id: 'resize-image', name: 'Resize Image', icon: '↔️', cat: 'image', desc: 'Resize an image to exact dimensions.', tag: 'Set width and height in pixels.', keywords: 'scale dimensions', run: resizeImageRun },
  { id: 'rotate-image', name: 'Rotate Image', icon: '🔃', cat: 'image', desc: 'Rotate an image by 90 or 180 degrees.', tag: 'Change image orientation.', keywords: 'turn orientation', run: rotateImageRun },
  { id: 'crop-image', name: 'Crop Image', icon: '✂️', cat: 'image', desc: 'Select and crop an image region.', tag: 'Crop freely or to a set aspect ratio.', keywords: 'trim aspect ratio', run: cropImageRun },
  { id: 'grayscale', name: 'Grayscale Image', icon: '◐', cat: 'image', desc: 'Convert an image to grayscale.', tag: 'Create a monochrome image.', keywords: 'black white monochrome', run: grayscaleRun },
  { id: 'remove-metadata', name: 'Remove Image Metadata', icon: '🧹', cat: 'image', desc: 'Re-encode an image without EXIF metadata.', tag: 'Strip GPS location and camera details.', keywords: 'exif gps privacy clean', run: removeMetadataRun },
  { id: 'csv-to-xlsx', name: 'CSV to Excel', icon: '📊', cat: 'sheet', desc: 'Convert a CSV file into an XLSX workbook.', tag: 'Create an Excel spreadsheet from CSV.', keywords: 'spreadsheet excel workbook', run: csvToXlsxRun },
  { id: 'xlsx-to-csv', name: 'Excel to CSV', icon: '📈', cat: 'sheet', desc: 'Export the first worksheet as CSV.', tag: 'Convert XLSX worksheets to CSV.', keywords: 'spreadsheet export', run: xlsxToCsvRun },
  { id: 'merge-csv', name: 'Merge CSV Files', icon: '📚', cat: 'sheet', desc: 'Combine CSV files with matching columns.', tag: 'Merge rows and skip repeated headers.', keywords: 'combine join rows', run: mergeCsvRun },
  { id: 'zip-create', name: 'Create ZIP', icon: '🗜️', cat: 'util', desc: 'Bundle files into a ZIP archive.', tag: 'Create an archive locally in your browser.', keywords: 'archive compress bundle', run: zipCreateRun },
  { id: 'unzip', name: 'Extract ZIP', icon: '📂', cat: 'util', desc: 'Inspect and download files from a ZIP archive.', tag: 'Unsafe paths and oversized entries are blocked.', keywords: 'extract archive', run: unzipRun },
  { id: 'file-size', name: 'File Size Converter', icon: '📐', cat: 'util', desc: 'Convert between binary file-size units.', tag: 'Convert B, KB, MB, GB, and TB.', keywords: 'bytes units', run: fileSizeConvRun },
  { id: 'qr-generator', name: 'QR Code Generator', icon: '▦', cat: 'util', desc: 'Create a downloadable QR code.', tag: 'Set content, size, colors, and error correction.', keywords: 'barcode url code', run: qrRun },
  { id: 'ocr-image-to-text', name: 'Image to Text (OCR)', icon: '🔎', cat: 'image', desc: 'Recognize text in an image locally.', tag: 'Extract text from photos and scans.', keywords: 'ocr recognize scan', run: ocrRun }
];
window.addEventListener('DOMContentLoaded', boot, { once: true });
/* ============================================================
   FileEase — client-side file tools engine
   Tools run locally in the browser. No file ever leaves the
   device unless a tool is explicitly marked "server engine".
   ============================================================ */
'use strict';

if (window.pdfjsLib) {
  pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
}

const MAX_FILE_SIZE = (window.FILEEASE_CONFIG && window.FILEEASE_CONFIG.MAX_FILE_SIZE) || 100 * 1024 * 1024;
const state = { q: '' };

/* ---------------- tiny DOM helpers ---------------- */
const $  = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
function el(tag, cls, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  return e;
}
function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); return node; }
function fmtSize(b) {
  if (b == null || isNaN(b)) return '';
  const u = ['B','KB','MB','GB']; let i = 0;
  while (b >= 1024 && i < 3) { b /= 1024; i++; }
  return (i === 0 ? b : b.toFixed(1)) + ' ' + u[i];
}
function download(blob, name) {
  const a = el('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 5000);
}
function toast(msg, type) {
  let holder = $('#toasts');
  if (!holder) { holder = el('div'); holder.id = 'toasts'; document.body.appendChild(holder); }
  const t = el('div', 'toast ' + (type || ''), msg);
  holder.appendChild(t);
  setTimeout(() => t.remove(), 4200);
}
function loadImage(url) {
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => res(img);
    img.onerror = () => rej(new Error('Could not decode image file.'));
    img.src = url;
  });
}
function canvasToBlob(canvas, type, q) {
  return new Promise((res, rej) => canvas.toBlob(b => b ? res(b) : rej(new Error('Image encoding failed.')), type, q));
}
async function loadScript(src) {
  return new Promise((res, rej) => {
    const s = el('script'); s.src = src;
    s.onload = res; s.onerror = () => rej(new Error('Failed to load ' + src));
    document.head.appendChild(s);
  });
}
function rgb(hex) { const n = parseInt(hex.slice(1), 16); return { r: (n >> 16) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255 }; }
function safeName(name) { return name.replace(/[^\w.\- ]+/g, '_').slice(0, 120) || 'file'; }

/* ---------------- file type sniffing (never trust extensions) ---------------- */
async function sniffKind(file) {
  const b = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const str = (o, l) => String.fromCharCode(...b.slice(o, o + l));
  if (b[0] === 0x25 && b[1] === 0x50 && b[2] === 0x44 && b[3] === 0x46) return 'pdf';
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4E && b[3] === 0x47) return 'png';
  if (b[0] === 0xFF && b[1] === 0xD8 && b[2] === 0xFF) return 'jpg';
  if (str(0, 4) === 'RIFF' && str(8, 4) === 'WEBP') return 'webp';
  if (b[0] === 0x50 && b[1] === 0x4B) return 'zip';
  if (str(0, 4) === '8BPS') return 'psd';
  return 'bin';
}
async function validateFile(file, expect) {
  if (!file) throw new Error('No file selected.');
  if (file.size === 0) throw new Error('"' + file.name + '" is empty.');
  if (file.size > MAX_FILE_SIZE) throw new Error('"' + file.name + '" exceeds the 100 MB limit.');
  if (expect) {
    const kind = await sniffKind(file);
    const ok = Array.isArray(expect) ? expect.includes(kind) : expect === kind;
    if (!ok) throw new Error('"' + file.name + '" is not a valid ' + (Array.isArray(expect) ? expect.join('/') : expect).toUpperCase() + ' file (detected: ' + kind + ').');
  }
  return file;
}

/* ---------------- shared UI components ---------------- */
function btn(label, cls, onclick) {
  const b = el('button', 'btn ' + (cls || 'btn-outline'), label);
  if (onclick) b.onclick = onclick;
  return b;
}
function progress() {
  const wrap = el('div', 'progress-wrap hidden');
  wrap.innerHTML = '<div class="progress"><div class="progress-bar"></div></div><p class="progress-text muted small"></p>';
  const bar = $('.progress-bar', wrap), txt = $('.progress-text', wrap);
  return {
    el: wrap,
    show() { wrap.classList.remove('hidden'); },
    set(p, label) { bar.style.width = Math.min(100, p * 100).toFixed(1) + '%'; if (label != null) txt.textContent = label; },
    done(label) { bar.style.width = '100%'; txt.textContent = label || 'Done'; },
    fail(label) { bar.style.width = '100%'; txt.textContent = label || 'Failed'; wrap.classList.add('error'); },
    hide() { wrap.classList.add('hidden'); }
  };
}
function resultArea() {
  const box = el('div', 'result hidden');
  box.innerHTML = '<h3>✅ Result</h3><div class="result-body"></div>';
  const body = $('.result-body', box);
  return {
    el: box,
    show(node, title) {
      clear(body);
      if (title != null) $('h3', box).textContent = title;
      if (typeof node === 'string') body.innerHTML = node; else if (node) body.appendChild(node);
      box.classList.remove('hidden'); box.classList.remove('error');
      box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    },
    error(msg) {
      clear(body); $('h3', box).textContent = '❌ Something went wrong';
      body.appendChild(el('p', 'muted', msg));
      box.classList.remove('hidden'); box.classList.add('error');
    },
    addDownload(blob, name, label) {
      body.appendChild(btn(label || ('⬇ Download ' + name), 'btn-primary', () => download(blob, name)));
    }
  };
}
function dropzone(opts) {
  const wrap = el('div', 'dropzone');
  wrap.setAttribute('role', 'button'); wrap.tabIndex = 0;
  wrap.innerHTML = '<div class="dz-inner"><div class="dz-icon">📂</div>' +
    '<p><strong>Drag & drop ' + (opts.text || (opts.multiple ? 'files' : 'a file')) + ' here</strong></p>' +
    '<p class="muted small">or</p></div>';
  const browse = el('span', 'btn btn-primary', 'Browse files');
  $('.dz-inner', wrap).appendChild(browse);
  const input = el('input');
  input.hidden = true; input.type = 'file'; input.accept = opts.accept || ''; input.multiple = !!opts.multiple;
  wrap.appendChild(input);
  const fire = files => {
    const list = Array.from(files || []);
    if (!list.length) return;
    for (const f of list) {
      if (f.size > MAX_FILE_SIZE) { toast('"' + f.name + '" exceeds the 100 MB limit and was skipped.', 'error'); return; }
    }
    opts.onFiles(list);
  };
  wrap.addEventListener('click', e => { if (e.target !== input) input.click(); });
  wrap.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); input.click(); } });
  input.addEventListener('change', () => { fire(input.files); input.value = ''; });
  ['dragenter', 'dragover'].forEach(ev => wrap.addEventListener(ev, e => { e.preventDefault(); wrap.classList.add('drag'); }));
  ['dragleave', 'drop'].forEach(ev => wrap.addEventListener(ev, e => { e.preventDefault(); wrap.classList.remove('drag'); }));
  wrap.addEventListener('drop', e => fire(e.dataTransfer.files));
  return wrap;
}
function settingsForm(fields) {
  const form = el('div', 'settings card');
  fields.forEach(f => {
    const row = el('label', 'field');
    row.appendChild(el('span', 'field-label', f.label));
    let input;
    if (f.type === 'select') {
      input = el('select');
      f.options.forEach(o => { const op = el('option', '', o[1]); op.value = o[0]; input.appendChild(op); });
    } else if (f.type === 'textarea') {
      input = el('textarea'); input.rows = f.rows || 5; input.placeholder = f.placeholder || '';
    } else {
      input = el('input'); input.type = f.type || 'text';
      ['min', 'max', 'step', 'placeholder', 'list'].forEach(k => { if (f[k] != null) input.setAttribute(k, f[k]); });
    }
    if (f.value != null) input.value = f.value;
    input.dataset.key = f.key;
    row.appendChild(input);
    if (f.hint) row.appendChild(el('span', 'hint', f.hint));
    form.appendChild(row);
  });
  form.getValues = () => {
    const v = {};
  $$('[data-key]', form).forEach(i => {
      v[i.dataset.key] = (i.type === 'number' || i.type === 'range') ? (i.value === '' ? null : +i.value) : i.value;
    });
    return v;
  };
  return form;
}
function fileList(opts) {
  opts = opts || {};
  const wrap = el('div', 'file-list');
  let items = [];
  const icons = { pdf: '📄', png: '🖼', jpg: '🖼', webp: '🖼', zip: '🗜', bin: '📁' };
  function render() {
    clear(wrap);
    if (!items.length) {
      wrap.appendChild(el('div', 'empty-state', 'No files added yet. Add files using the drop zone above.'));
      return;
    }
    items.forEach((it, i) => {
      const row = el('div', 'file-item');
      if (it.preview) {
        const img = el('img'); img.src = it.preview; img.alt = ''; row.appendChild(img);
      } else {
        row.appendChild(el('div', 'fi-icon', icons[it.kind] || icons.bin));
      }
      const info = el('div');
      info.appendChild(el('div', 'fi-name', it.file.name));
      info.appendChild(el('div', 'fi-size', fmtSize(it.file.size) + (it.extra ? ' · ' + it.extra : '')));
      row.appendChild(info);
      const act = el('div', 'fi-actions');
      if (opts.reorder) {
        const up = el('button', 'icon-mini', '↑'); up.title = 'Move up'; up.disabled = i === 0;
        up.onclick = () => { items.splice(i - 1, 0, items.splice(i, 1)[0]); render(); };
        const dn = el('button', 'icon-mini', '↓'); dn.title = 'Move down'; dn.disabled = i === items.length - 1;
        dn.onclick = () => { items.splice(i + 1, 0, items.splice(i, 1)[0]); render(); };
        act.appendChild(up); act.appendChild(dn);
      }
      const rm = el('button', 'icon-mini', '✕'); rm.title = 'Remove'; rm.setAttribute('aria-label', 'Remove file');
      rm.onclick = () => { items.splice(i, 1); render(); if (opts.onChange) opts.onChange(items); };
      act.appendChild(rm);
      row.appendChild(act);
      wrap.appendChild(row);
    });
  }
  render();
  return {
    el: wrap,
    add(files) {
      files.forEach(f => items.push(f));
      render(); if (opts.onChange) opts.onChange(items);
    },
    get: () => items.slice(),
    clear() { items = []; render(); }
  };
}

/* ---------------- generic tool page factories ---------------- */
function toolShell(root, tool) {
  root.appendChild(el('a', 'back-link', '← Back to All Tools')).href = '#/tools';
  const head = el('div', 'tool-head');
  head.appendChild(el('div', 't-icon', tool.icon));
  const ht = el('div');
  ht.appendChild(el('h1', '', tool.name));
  ht.appendChild(el('p', 'desc', tool.desc));
  const badges = el('div', 'chip-row');
  badges.appendChild(el('span', 'badge ' + (tool.server ? 'badge-server' : 'badge-client'), tool.server ? '⚙ Requires server engine' : '⚡ Runs in your browser'));
  badges.appendChild(el('span', 'badge badge-cat', CATS[tool.cat]));
  ht.appendChild(badges);
  head.appendChild(ht);
  root.appendChild(head);
  const body = el('div', 'tool-body');
  root.appendChild(body);
  return body;
}

function imageToolPage(root, cfg) {
  root.appendChild(el('p', 'muted small', '🔒 Files are processed locally in your browser. Nothing is uploaded.'));
  const dz = dropzone({ accept: 'image/*', multiple: !!cfg.multiple, onFiles: async files => {
    for (const f of files) {
      try { await validateFile(f, ['png', 'jpg', 'webp']); }
      catch (e) { toast(e.message, 'error'); continue; }
      const isImg = /^image\//.test(f.type);
      list.add([{ file: f, preview: isImg ? URL.createObjectURL(f) : null, kind: await sniffKind(f) }]);
    }
  }});
  root.appendChild(dz);
  const list = fileList({ reorder: !!cfg.reorder });
  root.appendChild(list.el);
  const st = settingsForm(cfg.fields || []);
  if (cfg.fields && cfg.fields.length) root.appendChild(st);
  const run = btn(cfg.runLabel || 'Convert', 'btn-primary btn-lg');
  root.appendChild(run);
  const pr = progress(); root.appendChild(pr.el);
  const res = resultArea(); root.appendChild(res.el);
  run.onclick = async () => {
    const files = list.get();
    if (!files.length) { toast('Add at least one image first.', 'error'); return; }
    run.disabled = true; pr.show(); res.el.classList.add('hidden');
    try {
      const values = st.getValues ? st.getValues() : {};
      if (cfg.multiple) {
        const out = await cfg.processAll(files, values, pr);
        finish(out);
      } else {
        const img = await loadImage(files[0].preview);
        const out = await cfg.process(img, files[0].file, values, pr);
        finish(out);
      }
    } catch (e) {
      console.error(e); pr.fail('Failed'); res.error(e.message || 'Conversion failed.');
    } finally { run.disabled = false; }
  };
  function finish(out) {
    pr.done('Done');
    if (!out) { res.show('<p class="muted">Nothing to download.</p>'); return; }
    const node = el('div');
    if (out.previewUrl) { const im = el('img', 'preview'); im.src = out.previewUrl; node.appendChild(im); }
    if (out.stats) {
      const s = el('div', 'result-stats');
      out.stats.forEach(([l, v]) => {
        const d = el('div', 'stat'); d.appendChild(el('div', 'stat-v', v)); d.appendChild(el('div', 'stat-l', l)); s.appendChild(d);
      });
      node.appendChild(s);
    }
    res.show(node);
    res.addDownload(out.blob, out.filename);
    if (cfg.after) cfg.after(out);
  }
}

async function pdfBytesForOutput(doc) { return doc.save({ useObjectStreams: true }); }

function pdfToolPage(root, cfg) {
  root.appendChild(el('p', 'muted small', '🔒 Files are processed locally in your browser. Nothing is uploaded.'));
  const dz = dropzone({ accept: cfg.accept || 'application/pdf', multiple: !!cfg.multiple, text: cfg.dropText || (cfg.multiple ? 'PDF files' : 'a PDF file'), onFiles: async files => {
    for (const f of files) {
      try { await validateFile(f, cfg.expect || 'pdf'); }
      catch (e) { toast(e.message, 'error'); continue; }
      list.add([{ file: f, kind: 'pdf', extra: cfg.extra ? await cfg.extra(f) : '' }]);
    }
  }});
  root.appendChild(dz);
  const list = fileList({ reorder: !!cfg.reorder });
  root.appendChild(list.el);
  const st = settingsForm(cfg.fields || []);
  if (cfg.fields && cfg.fields.length) root.appendChild(st);
  const run = btn(cfg.runLabel || 'Process PDF', 'btn-primary btn-lg');
  root.appendChild(run);
  const pr = progress(); root.appendChild(pr.el);
  const res = resultArea(); root.appendChild(res.el);
  run.onclick = async () => {
    const files = list.get();
    if (!files.length) { toast('Add at least one PDF first.', 'error'); return; }
    run.disabled = true; pr.show(); res.el.classList.add('hidden');
    try {
      const values = st.getValues ? st.getValues() : {};
      const out = await cfg.process(files, values, pr);
      pr.done('Done');
      const node = el('div');
      if (out.stats) {
        const s = el('div', 'result-stats');
        out.stats.forEach(([l, v]) => { const d = el('div', 'stat'); d.appendChild(el('div', 'stat-v', v)); d.appendChild(el('div', 'stat-l', l)); s.appendChild(d); });
        node.appendChild(s);
      }
      res.show(node);
      res.addDownload(out.blob, out.filename, out.label);
      if (cfg.after) cfg.after(out);
    } catch (e) {
      console.error(e); pr.fail('Failed'); res.error(e.message || 'Processing failed.');
    } finally { run.disabled = false; }
  };
}

/* ---------------- PDF helpers ---------------- */
async function loadPdfDoc(file) {
  const bytes = await file.arrayBuffer();
  try {
    return await PDFLib.PDFDocument.load(bytes, { ignoreEncryption: true, updateMetadata: false });
  } catch (e) {
    throw new Error('Could not read "' + file.name + '" — it may be corrupted or password-protected (unlock requires the server engine).');
  }
}
async function pdfPageCount(file) {
  try {
    const buf = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: buf }).promise;
    const n = pdf.numPages;
    pdf.destroy();
    return n + (n === 1 ? ' page' : ' pages');
  } catch { return ''; }
}
async function renderPdfPage(pdf, pageNum, scale) {
  const page = await pdf.getPage(pageNum);
  const vp = page.getViewport({ scale: scale });
  const canvas = el('canvas');
  canvas.width = Math.ceil(vp.width); canvas.height = Math.ceil(vp.height);
  await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
  return canvas;
}
/* convert any image file to embeddable PNG/JPG bytes for pdf-lib */
async function imageBytesForPdf(file) {
  const buf = await file.arrayBuffer();
  const b = new Uint8Array(buf);
  if (b[0] === 0x89 && b[1] === 0x50) return { bytes: buf, kind: 'png' };
  if (b[0] === 0xFF && b[1] === 0xD8) return { bytes: buf, kind: 'jpg' };
  const url = URL.createObjectURL(file);
  try {
    const img = await loadImage(url);
    const c = el('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
    c.getContext('2d').drawImage(img, 0, 0);
    const blob = await canvasToBlob(c, 'image/png');
    return { bytes: await blob.arrayBuffer(), kind: 'png' };
  } finally { URL.revokeObjectURL(url); }
}
function drawWrapped(page, text, x, y, maxWidth, lineHeight, font, size, color) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (font.widthOfTextAtSize(test, size) > maxWidth && line) {
      page.drawText(line, { x, y, size, font, color });
      y -= lineHeight; line = w;
    } else line = test;
  }
  if (line) { page.drawText(line, { x, y, size, font, color }); y -= lineHeight; }
  return y;
}

/* ---------------- image canvas helpers ---------------- */
function newCanvas(w, h) { const c = el('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }
function mimeFor(fmt, originalMime) {
  if (fmt === 'png') return 'image/png';
  if (fmt === 'webp') return 'image/webp';
  if (fmt === 'same') return originalMime === 'image/webp' ? 'image/png' : (originalMime || 'image/jpeg');
  return 'image/jpeg';
}
function extFor(mime, fallback) {
  if (mime === 'image/png') return 'png';
  if (mime === 'image/webp') return 'webp';
  if (mime === 'image/jpeg') return 'jpg';
  return fallback || 'bin';
}
async function reencode(img, mime, quality, w, h) {
  const c = newCanvas(w || img.naturalWidth, h || img.naturalHeight);
  const ctx = c.getContext('2d');
  if (mime === 'image/jpeg') { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); }
  ctx.drawImage(img, 0, 0, c.width, c.height);
  return canvasToBlob(c, mime, quality);
}
function baseName(file) { return file.name.replace(/\.[^.]+$/, ''); }

/* ============================================================
   Pages & routing
   ============================================================ */
const CATS = {
  pdf: 'PDF Tools', image: 'Image Tools', doc: 'Document Tools',
  sheet: 'Spreadsheet Tools', util: 'Everyday Utilities'
};
const CAT_ICONS = { pdf: '📄', image: '🖼️', doc: '📝', sheet: '📊', util: '🧰' };

function setMeta(title, desc) {
  document.title = title ? title + ' — FileEase' : 'FileEase — All Your Files, One Place';
  const m = document.querySelector('meta[name="description"]');
  if (m && desc) m.setAttribute('content', desc);
}

/* ---------------- Home ---------------- */
function renderHome(root) {
  const hero = el('section', 'hero container');
  const intro = el('div', 'intro');
  intro.appendChild(el('div','eyebrow','FileEase &nbsp; / &nbsp; ' + TOOLS.length + ' browser tools'));
  intro.appendChild(el('h1', '', 'Every File Task, <span class="grad-text">Made Simple.</span>'));
  intro.appendChild(el('p', 'subtitle', 'Merge PDFs, resize images and convert spreadsheets. Your files stay on this device.'));
  const dz = dropzone({ multiple: true, text: 'files', onFiles: async files => {
    clear(sug);
    sug.appendChild(el('h3', '', 'Suggested tools for your file' + (files.length > 1 ? 's' : '')));
    const grid = el('div', 'tool-grid');
    const seen = new Set();
    sug.appendChild(grid);
    const kinds = await Promise.all(files.slice(0, 4).map(suggestionKind));
    for (const kind of kinds) {
      for (const t of suggestTools(kind).slice(0, 4)) {
        if (!seen.has(t.id)) grid.appendChild(toolCard(t));
        seen.add(t.id);
      }
    }
    if (!seen.size) grid.appendChild(el('p','muted','No direct match. Browse all tools below.'));
    if (!grid.isConnected || !seen.size) return;
    sug.appendChild(el('p', 'muted small', 'Tip: open a suggested tool and drop your file there to convert it.'));
  }});
  intro.appendChild(el('a','btn btn-primary','Explore all tools &rarr;')).href = '#/tools';
  hero.appendChild(intro);
  $('.dz-icon',dz).innerHTML = '<svg width="116" height="84" viewBox="0 0 116 84" aria-hidden="true"><g transform="rotate(-14 54 46)"><rect x="17" y="13" width="48" height="60" rx="7" fill="#ffb98d"/><path d="M27 27h24m-24 8h16" stroke="#914526" stroke-width="3"/></g><g transform="rotate(13 70 42)"><rect x="50" y="6" width="48" height="62" rx="7" fill="#94dacc"/><circle cx="84" cy="21" r="6" fill="white"/></g><rect x="33" y="19" width="49" height="62" rx="8" fill="#09665d"/><path d="M58 64V36m-11 11 11-11 11 11" stroke="white" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  $('.dz-inner strong',dz).textContent = 'Drop files to find a tool';
  $('.dz-inner .muted',dz).textContent = 'Up to 100 MB per file';
  hero.appendChild(dz);
  const sug = el('div', '', ''); sug.style.maxWidth = '860px'; sug.style.margin = '24px auto 0'; hero.appendChild(sug);
  sug.className = 'suggestions';
  root.appendChild(hero);

  /* popular tools */
  const pop = el('section', 'section alt');
  pop.appendChild(el('div', 'container', '')).innerHTML =
    '<div class="section-head"><h2>Popular tools</h2><p><a href="#/tools">View all tools &rarr;</a></p></div>';
  const pc = $('.container', pop);
  const grid = el('div', 'tool-grid');
  ['jpg-to-pdf', 'pdf-to-jpg', 'merge-pdf', 'compress-pdf', 'image-converter', 'organize-pdf', 'pdf-to-text', 'qr-generator']
    .forEach(id => { const t = TOOLS.find(x => x.id === id); if (t) grid.appendChild(toolCard(t)); });
  pc.appendChild(grid);
  root.appendChild(pop);

  /* categories */
  const cat = el('section', 'section');
  const cc = el('div', 'container');
  cc.appendChild(el('div', 'section-head', '<h2>Browse by category</h2><p>Browse the available PDF, image, document, spreadsheet, and utility tools.</p>'));
  const cg = el('div', 'cat-grid');
  Object.keys(CATS).forEach(c => {
    const n = TOOLS.filter(t => t.cat === c).length;
    const a = el('a', 'card cat-card');
    a.href = '#/tools?cat=' + c;
    a.innerHTML = '<div class="cat-icon">' + CAT_ICONS[c] + '</div><h3>' + CATS[c] + '</h3><p class="count">' + n + ' tools</p>';
    cg.appendChild(a);
  });
  cc.appendChild(cg);
  cat.appendChild(cc);
  root.appendChild(cat);

  /* how it works */
  const how = el('section', 'section alt');
  const hc = el('div', 'container');
  hc.appendChild(el('div', 'section-head', '<h2>How it works</h2><p>Three steps. No installs, no accounts, no waiting rooms.</p>'));
  const steps = el('div', 'steps');
  [['1', 'Choose your file', 'Drag & drop or browse. Files load straight into your browser — nothing is sent to a server.'],
   ['2', 'Choose your settings', 'Page size, quality, format, ranges — every tool exposes the options that matter.'],
   ['3', 'Convert & download', 'Watch real progress, preview the result, and download instantly.']]
    .forEach(([n, t, d]) => { const s = el('div', 'card step'); s.innerHTML = '<div class="step-n">' + n + '</div><h3>' + t + '</h3><p>' + d + '</p>'; steps.appendChild(s); });
  hc.appendChild(steps);
  how.appendChild(hc);
  root.appendChild(how);

  /* privacy */
  const priv = el('section', 'section');
  const pvc = el('div', 'container');
  pvc.appendChild(el('div', 'section-head', '<h2>Private by design</h2><p>Your documents deserve discretion. Here is exactly how FileEase handles them.</p>'));
  const pg = el('div', 'tool-grid');
  [['🔒', 'Processed locally', 'Every tool marked “Runs in your browser” executes on your device. Files never leave it, and closing the tab removes everything.'],
  ['🧾', 'Optional server starter', 'The included API starter does not process files. All 27 currently available tools run locally in your browser; no documents are uploaded.'],
   ['🛡️', 'Safe by default', 'File types are verified by content signatures, not extensions. Archives are extracted with path-traversal guards, and size limits protect against decompression bombs.']]
    .forEach(([i, t, d]) => { const c = el('div', 'card'); c.innerHTML = '<div class="t-icon" style="font-size:1.6rem">' + i + '</div><h3>' + t + '</h3><p class="muted" style="font-size:.92rem">' + d + '</p>'; pg.appendChild(c); });
  pvc.appendChild(pg);
  priv.appendChild(pvc);
  root.appendChild(priv);

  /* FAQ teaser */
  const fq = el('section', 'section alt');
  const fc = el('div', 'container');
  fc.appendChild(el('div', 'section-head', '<h2>Questions, answered</h2><p>Read the full <a href="#/faq">FAQ</a> for details.</p>'));
  [['Are my files uploaded to a server?', 'No. All currently available tools process files locally. The optional server starter does not accept or store files.'],
   ['Is there a file size limit?', 'Yes — 100 MB per file in this build, which protects browser memory. Larger files are best handled by the server engine.'],
  ['Does the optional server perform conversions?', 'No. It currently exposes a health endpoint and a placeholder response; conversion adapters and browser integration are not implemented.']]
    .forEach(([q, a]) => fc.appendChild(faqItem(q, a)));
  fq.appendChild(fc);
  root.appendChild(fq);
}

function faqItem(q, a) {
  const item = el('div', 'faq-item');
  const b = el('button', 'faq-q', '<span>' + q + '</span><span class="chev">▾</span>');
  b.setAttribute('aria-expanded', 'false');
  b.onclick = () => {
    const open = item.classList.toggle('open');
    b.setAttribute('aria-expanded', String(open));
  };
  item.appendChild(b);
  item.appendChild(el('div', 'faq-a', '<p>' + a + '</p>'));
  return item;
}

const favorites = new Set();
try {
  const saved = JSON.parse(localStorage.getItem('fileease-favorites'));
  if (Array.isArray(saved)) TOOLS.forEach(t => { if (saved.includes(t.id)) favorites.add(t.id); });
} catch { /* Use session-only favorites when storage is unavailable. */ }

function toggleFavorite(id) {
  if (favorites.has(id)) favorites.delete(id);
  else favorites.add(id);
  try { localStorage.setItem('fileease-favorites', JSON.stringify([...favorites])); }
  catch { toast('Favorites will last for this session only.'); }
}

function toolCard(t) {
  const tile = el('div','tile');
  const a = el('a', 'tool-card');
  a.dataset.category = t.cat;
  a.href = '#/tool/' + t.id;
  a.innerHTML = '<div class="t-icon">' + t.icon + '</div><h3>' + t.name + '</h3><p>' + t.tag + '</p>';
  const star = el('button','favorite');
  star.dataset.id = t.id;
  star.setAttribute('aria-label', 'Favorite ' + t.name);
  function paint(button) {
    const saved = favorites.has(t.id);
    button.setAttribute('aria-pressed', String(saved));
    button.title = saved ? 'Remove from favorites' : 'Add to favorites';
    button.innerHTML = saved ? '&#9733;' : '&#9734;';
  }
  paint(star);
  star.onclick = () => {
    toggleFavorite(t.id);
    if (parseHash().params.get('cat') === 'favorites') {
      tile.remove();
      if (!document.querySelector('.tile')) $('.tool-grid').appendChild(el('p','muted','No matching favorites. Star a tool in All to save it here.'));
      $('.chip.active').focus();
    } else {
      $('.favorite').filter(b => b.dataset.id === t.id).forEach(paint);
    }
  };
  tile.append(a, star);
  return tile;
}

// Extension hints are only used for recommendations, never validation.
async function suggestionKind(file) {
  try {
    const kind = await sniffKind(file);
    if (kind === 'zip' && /\.xlsx$/i.test(file.name)) return 'xlsx';
    if (kind === 'bin' && /\.(csv|txt)$/i.test(file.name)) return file.name.split('.').pop().toLowerCase();
    return kind;
  } catch { return 'bin'; }
}

function suggestTools(kind) {
  const map = {
    pdf: ['merge-pdf', 'compress-pdf', 'pdf-to-jpg', 'pdf-to-text', 'organize-pdf', 'split-pdf', 'pdf-to-word'],
    png: ['jpg-to-pdf', 'image-converter', 'image-compress', 'ocr-image-to-text', 'remove-metadata'],
    jpg: ['jpg-to-pdf', 'image-converter', 'image-compress', 'ocr-image-to-text', 'grayscale'],
    webp: ['image-converter', 'jpg-to-pdf', 'image-compress'],
    zip: ['unzip', 'zip-create'],
    csv: ['csv-to-xlsx', 'merge-csv'],
    xlsx: ['xlsx-to-csv'],
    txt: ['text-to-pdf'],
    bin: []
  };
  return (map[kind] || []).map(id => TOOLS.find(t => t.id === id)).filter(Boolean);
}

/* ---------------- All tools directory ---------------- */
function renderTools(root, cat, q) {
  const wrap = el('div', 'page');
  wrap.style.maxWidth = '1060px';
  wrap.appendChild(el('h1', '', 'All Tools'));
  wrap.appendChild(el('p', 'muted', TOOLS.length + ' tools available. Every current tool runs entirely in your browser.'));
  const chips = el('div', 'chip-row');
  const allChip = el('button', 'chip' + (!cat ? ' active' : ''), 'All');
  allChip.onclick = () => { location.hash = '#/tools'; };
  chips.appendChild(allChip);
  const saved = el('button', 'chip' + (cat === 'favorites' ? ' active' : ''), '&#9733; Favorites');
  saved.onclick = () => { location.hash = '#/tools?cat=favorites'; };
  chips.appendChild(saved);
  Object.keys(CATS).forEach(c => {
    const b = el('button', 'chip' + (cat === c ? ' active' : ''), CATS[c]);
    b.onclick = () => { location.hash = '#/tools?cat=' + c; };
    chips.appendChild(b);
  });
  wrap.appendChild(chips);
  const searchRow = el('div', 'field-row');
  const sf = el('input','directory-search');
  sf.type = 'search'; sf.placeholder = 'Filter tools…'; sf.value = q || state.q || '';
  sf.setAttribute('aria-label', 'Filter tools');
  searchRow.appendChild(sf);
  wrap.appendChild(searchRow);
  const grid = el('div', 'tool-grid');
  wrap.appendChild(grid);
  function apply() {
    const query = sf.value.trim().toLowerCase();
    state.q = sf.value;
    $('#searchInput').value = sf.value;
    clear(grid);
    const list = TOOLS.filter(t => (!cat || t.cat === cat || (cat === 'favorites' && favorites.has(t.id))) &&
      (!query || (t.name + ' ' + t.tag + ' ' + t.keywords).toLowerCase().includes(query)));
    if (!list.length) { grid.appendChild(el('div', 'empty-state', cat === 'favorites' && !favorites.size ? 'Star a tool in All to save it here.' : 'No tools match your filter. Try a different search term.')); return; }
    list.forEach(t => grid.appendChild(toolCard(t)));
  }
  sf.addEventListener('input', apply);
  apply();
  root.appendChild(wrap);
}

/* ---------------- Server-required tool page ---------------- */
function renderServerTool(body, tool) {
  const n = el('div', 'notice warn');
  n.innerHTML = '<div class="n-icon">⚙️</div><div><p><strong>This conversion needs the processing server.</strong><br>' +
    tool.server.reason + '</p>' +
    '<p style="margin-top:10px">The page, validation, and API contract are ready — deploy the engine below and this tool goes live. We would rather show you this honestly than fake a conversion.</p></div>';
  body.appendChild(n);
  body.appendChild(el('h3', '', 'How to enable'));
  const steps = el('ol');
  steps.style.paddingLeft = '20px';
  ['Deploy the conversion engine (Docker image with LibreOffice headless + qpdf + Tesseract) — see README.md.',
   'Set <span class="mono">FILEEASE_API_URL</span> in <span class="mono">js/config.js</span> (or a <span class="mono">window.FILEEASE_API</span> global) to your API base URL.',
   'The tool will automatically switch from this notice to the live upload → progress → download flow.']
    .forEach(s => steps.appendChild(el('li', 'muted', s)));
  body.appendChild(steps);
  body.appendChild(el('h3', '', 'API contract (already implemented client-side)'));
  const code = el('div', 'code');
  code.textContent =
    'POST {API}/tools/' + tool.id + '\n' +
    '  Content-Type: multipart/form-data\n' +
    '  files[] : File[]          # validated by content signature server-side\n' +
    '  options : JSON string     # per-tool settings, zod-validated\n' +
    '\n' +
    'Response 200: application/octet-stream  (result file)\n' +
    'Response 4xx: { "error": "readable, safe message" }\n' +
    '\n' +
    'Server duties: size/time limits, rate limiting, safe temp\n' +
    'filenames, no content logging, auto-delete temp files (default 1h).';
  body.appendChild(code);
  if (tool.server.alt) {
    const a = el('div', 'notice info');
    a.innerHTML = '<div class="n-icon">💡</div><p><strong>Alternative available now:</strong> ' + tool.server.alt + '</p>';
    body.appendChild(a);
  }
  const related = el('div');
  related.appendChild(el('h3', '', 'Related in-browser tools'));
  const g = el('div', 'tool-grid');
  TOOLS.filter(t => !t.server && t.cat === tool.cat && t.id !== tool.id).slice(0, 3)
    .forEach(t => g.appendChild(toolCard(t)));
  related.appendChild(g);
  body.appendChild(related);
}

/* ---------------- Static pages ---------------- */
function renderStatic(root, title, html) {
  setMeta(title);
  const p = el('div', 'page card');
  p.innerHTML = '<h1>' + title + '</h1>' + html;
  root.appendChild(p);
}
const STATIC = {
  about: ['About Us',
    '<p>FileEase started with a simple frustration: why should merging two PDFs require creating an account, sitting through ads, or uploading private documents to a stranger\'s server?</p>' +
    '<h2>What we believe</h2><ul><li><strong>Local first.</strong> If a task can run on your device, it should. Every in-browser tool here does exactly that.</li>' +
    '<li><strong>Honest limits.</strong> Tools that genuinely need a server engine are labeled, never faked.</li>' +
    '<li><strong>Respect for your files.</strong> Documents are private. We verify file types by content, cap sizes, and never log contents.</li></ul>' +
    '<h2>The team</h2><p>FileEase is built and maintained by a small team of developers and designers who care about craft. Have an idea or a bug report? <a href="#/contact">Contact us</a>.</p>'],
  contact: ['Contact Us',
    '<p>Questions, feedback, or bug reports — we read everything.</p>' +
    '<div class="settings" style="grid-template-columns:1fr"><label class="field"><span class="field-label">Your name</span><input type="text" id="cName" placeholder="Jane Doe"></label>' +
    '<label class="field"><span class="field-label">Email</span><input type="email" id="cEmail" placeholder="you@example.com"></label>' +
    '<label class="field"><span class="field-label">Message</span><textarea id="cMsg" rows="6" placeholder="How can we help?"></textarea></label></div>' +
    '<div class="btn-row"><button class="btn btn-primary" id="cSend">Send message</button></div>' +
    '<p class="muted small" style="margin-top:12px">This demo build stores nothing — submitting shows a confirmation locally. In production this posts to a contact endpoint with rate limiting and spam protection.</p>'],
  faq: ['Frequently Asked Questions',
    '<div id="faqList"></div>'],
  privacy: ['Privacy Policy',
    '<p><em>Last updated: October 2026.</em></p>' +
    '<h2>1. The short version</h2><p>All tools currently in the catalog process files on your device. They are not sent to a FileEase processing server. Closing the tab clears the app’s in-memory file data.</p>' +
    '<h2>2. Optional server starter</h2><p>The included API starter does not accept or store files and has no active conversion adapters. The current browser app does not send files to that API.</p>' +
    '<h2>3. What we collect</h2><p>This static build does not include analytics or a backend contact form. File contents are handled in the browser and are not sent to FileEase.</p>' +
    '<h2>4. Security measures</h2><ul><li>Supported formats are checked using file signatures where available.</li><li>A 100 MB limit per file helps protect browser memory.</li><li>ZIP extraction blocks unsafe paths and oversized entries.</li><li>Production deployments should use HTTPS and appropriate security headers.</li></ul>' +
    '<h2>5. Your choices</h2><p>Use only the in-browser tools and no file of yours will ever leave your device. Contact us with any privacy question via the <a href="#/contact">contact page</a>.</p>'],
  terms: ['Terms of Service',
    '<p><em>Last updated: October 2026.</em></p>' +
    '<h2>1. The service</h2><p>FileEase provides browser-based file-conversion and document utilities. The optional API starter currently offers health status only; conversion processing is not enabled.</p>' +
    '<h2>2. Acceptable use</h2><ul><li>Only convert files you own or are authorized to process, including password-protected documents you have the right to open.</li><li>Do not attempt to disrupt the service, bypass limits, or upload unlawful content.</li><li>Respect the 100 MB per-file limit and posted rate limits.</li></ul>' +
    '<h2>3. No warranty</h2><p>Conversions are provided on a best-effort basis. Formatting preservation depends on the conversion engine. Always review output before relying on it, and keep originals — we never modify or delete your source files.</p>' +
    '<h2>4. Limitation of liability</h2><p>To the maximum extent permitted by law, FileEase is not liable for indirect or consequential damages arising from use of the service.</p>'],
  error: ['Something went wrong',
    '<p>The application hit an unexpected error. Your files are unaffected — everything runs locally.</p><div class="btn-row"><a class="btn btn-primary" href="#/">Back to Home</a></div>'],
  maintenance: ['Down for maintenance',
    '<p>We are performing scheduled maintenance. Please check back shortly — no data is lost, because we never store your files.</p>']
};
const FAQS = [
  ['Are my files uploaded anywhere?', 'No. All currently available tools process files locally, and the optional server starter does not accept or store files.'],
  ['Which tools run without a server?', 'All 27 tools in the current catalog run locally in your browser, including PDF and image tools, spreadsheet conversion, ZIP utilities, QR generation, OCR, and file-size conversion.'],
  ['Which tools need the server engine?', 'None in the current catalog. The optional server folder is only a starter and does not process files.'],
  ['Is there a file size limit?', '100 MB per file in this build. That protects browser memory; larger files belong on the server engine.'],
  ['Does compression always shrink my PDF?', 'Not guaranteed. Compression rebuilds the PDF with object-stream compression and drops dead weight; scans and already-optimized files may barely change. We always show before/after sizes so you can judge.'],
  ['Why do you ask for authorization on unlock tools?', 'Removing a password is only lawful for documents you own or are explicitly authorized to open. The tool itself runs on the server engine and requires the correct password — it does not crack encryption.'],
  ['Can I use FileEase offline?', 'Partially. Once the page and its libraries are cached, in-browser tools work without a network connection.']
];

/* ---------------- 404 ---------------- */
function render404(root) {
  setMeta('Page not found');
  const p = el('div', 'page');
  p.style.textAlign = 'center';
  p.innerHTML = '<h1 style="font-size:4rem" class="grad-text">404</h1><h2>We could not find that page</h2><p class="muted">It may have been moved, or the link is wrong.</p>';
  const r = el('div', 'btn-row'); r.style.justifyContent = 'center';
  r.appendChild(el('a', 'btn btn-primary', 'Browse all tools')).href = '#/tools';
  r.appendChild(el('a', 'btn btn-outline', 'Go home')).href = '#/';
  p.appendChild(r);
  root.appendChild(p);
}

/* ---------------- Tool page ---------------- */
function renderTool(root, id) {
  const tool = TOOLS.find(t => t.id === id);
  if (!tool) { render404(root); return; }
  setMeta(tool.name, tool.tag);
  const page = el('div', 'container');
  const body = toolShell(page, tool);
  if (tool.server) renderServerTool(body, tool);
  else tool.run(body);
  root.appendChild(page);
  return tool.name;
}

/* ---------------- Router ---------------- */
function parseHash() {
  const h = location.hash.replace(/^#\/?/, '');
  const qi = h.indexOf('?');
  const path = qi === -1 ? h : h.slice(0, qi);
  const params = new URLSearchParams(qi === -1 ? '' : h.slice(qi + 1));
  return { parts: path.split('/').filter(Boolean), params };
}
function bindNav(parts, params) {
  let active = parts[0] || '';
  if (active === 'tools' && params.get('cat')) active = 'cat-' + params.get('cat');
  $$('.nav a').forEach(a => a.classList.toggle('active', a.dataset.r === active));
}
function route() {
  const app = clear($('#app'));
  window.scrollTo(0, 0);
  const { parts, params } = parseHash();
  let title = null, desc = null;
  try {
    if (!parts.length) { renderHome(app); desc = 'Convert, compress, merge, and manage documents in seconds.'; }
    else if (parts[0] === 'tools') { renderTools(app, params.get('cat'), params.get('q')); title = 'All Tools'; }
    else if (parts[0] === 'tool' && parts[1]) { title = renderTool(app, parts[1]); }
    else if (STATIC[parts[0]]) {
      renderStatic(app, STATIC[parts[0]][0], STATIC[parts[0]][1]);
      title = STATIC[parts[0]][0];
      if (parts[0] === 'faq') FAQS.forEach(([q, a]) => $('#faqList', app).appendChild(faqItem(q, a)));
      if (parts[0] === 'contact') bindContactForm(app);
    }
    else render404(app);
  } catch (e) {
    console.error(e);
    clear(app);
    renderStatic(app, STATIC.error[0], STATIC.error[1]);
  }
  setMeta(title, desc);
  bindNav(parts, params);
  $('#nav').classList.remove('open');
  $('#navToggle').setAttribute('aria-expanded', 'false');
}
function bindContactForm(root) {
  const send = $('#cSend', root);
  if (!send) return;
  send.onclick = () => {
    const n = $('#cName', root).value.trim(), e = $('#cEmail', root).value.trim(), m = $('#cMsg', root).value.trim();
    if (!n || !e || !m) { toast('Please fill in all fields.', 'error'); return; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)) { toast('Please enter a valid email address.', 'error'); return; }
    $('#cName', root).value = ''; $('#cEmail', root).value = ''; $('#cMsg', root).value = '';
    toast('Thanks, ' + n + '! Your message has been noted. (Demo build — nothing was sent.)', 'success');
  };
}

/* ---------------- Boot, theme, nav ---------------- */
function applyTheme(dark) {
  document.documentElement.classList.toggle('dark', dark);
  try { localStorage.setItem('fileease-theme', dark ? 'dark' : 'light'); } catch { /* Session only */ }
  $('#themeToggle').textContent = dark ? '☀️' : '🌙';
}
function boot() {
  let dark = false;
  try { dark = localStorage.getItem('fileease-theme') === 'dark'; } catch { /* Storage unavailable */ }
  applyTheme(dark);
  $('#themeToggle').onclick = () => applyTheme(!document.documentElement.classList.contains('dark'));
  $('#navToggle').onclick = () => {
    const nav = $('#nav');
    nav.classList.toggle('open');
    $('#navToggle').setAttribute('aria-expanded', String(nav.classList.contains('open')));
  };
  const si = $('#searchInput');
  si.value = state.q || '';
  si.addEventListener('input', () => {
    state.q = si.value;
    const { parts } = parseHash();
    if (parts[0] === 'tools') {
      const field = $('.page input[type=search]', $('#app'));
      if (field) { field.value = si.value; field.dispatchEvent(new Event('input')); }
    }
  });
  si.addEventListener('keydown', e => {
    if (e.key === 'Enter') location.hash = '#/tools';
  });
  window.addEventListener('hashchange', route);
  route();
}

/* ============================================================
   Tool implementations — PDF engine
   ============================================================ */
const PRIVACY_NOTE = '🔒 Files are processed locally in your browser. Nothing is uploaded.';

function parseRanges(str, max) {
  const out = new Set();
  String(str || '').split(',').forEach(part => {
    part = part.trim();
    if (!part) return;
    const m = part.match(/^(\d+)(?:\s*[-\u2013]\s*(\d+))?$/);
    if (!m) throw new Error('Invalid page range: "' + part + '". Use formats like 1-3, 5, 8-10.');
    let a = +m[1], b = m[2] ? +m[2] : a;
    if (a < 1 || b > max || a > b) throw new Error('Range "' + part + '" is outside 1-' + max + '.');
    for (let i = a; i <= b; i++) out.add(i);
  });
  if (!out.size) throw new Error('No pages selected.');
  return Array.from(out, i => i - 1);
}

/* ---- JPG/PNG/WebP → PDF ---- */
function jpgToPdfRun(root) {
  root.appendChild(el('p', 'muted small', PRIVACY_NOTE));
  let files = [];
  const dz = dropzone({ accept: 'image/*', multiple: true, text: 'JPG, PNG or WebP images', onFiles: async list => {
    for (const f of list) {
      try { await validateFile(f, ['png', 'jpg', 'webp']); } catch (e) { toast(e.message, 'error'); continue; }
      files.push({ file: f, preview: URL.createObjectURL(f) }); renderList();
    }
  }});
  root.appendChild(dz);
  const fl = el('div', 'file-list'); root.appendChild(fl);
  function renderList() {
    clear(fl);
    if (!files.length) { fl.appendChild(el('div', 'empty-state', 'No images added yet.')); return; }
    files.forEach((it, i) => {
      const row = el('div', 'file-item');
      const img = el('img'); img.src = it.preview; row.appendChild(img);
      const info = el('div');
      info.appendChild(el('div', 'fi-name', it.file.name));
      info.appendChild(el('div', 'fi-size', fmtSize(it.file.size)));
      row.appendChild(info);
      const act = el('div', 'fi-actions');
      const mv = (d) => { const j = i + d; if (j < 0 || j >= files.length) return; [files[i], files[j]] = [files[j], files[i]]; renderList(); };
      const up = el('button', 'icon-mini', '↑'); up.onclick = () => mv(-1); up.disabled = i === 0;
      const dn = el('button', 'icon-mini', '↓'); dn.onclick = () => mv(1); dn.disabled = i === files.length - 1;
      const rm = el('button', 'icon-mini', '✕'); rm.onclick = () => { files.splice(i, 1); renderList(); };
      act.appendChild(up); act.appendChild(dn); act.appendChild(rm);
      row.appendChild(act);
      fl.appendChild(row);
    });
  }
  renderList();
  const st = settingsForm([
    { key: 'size', label: 'Page size', type: 'select', value: 'a4', options: [['a4', 'A4'], ['letter', 'Letter'], ['fit', 'Fit to image']] },
    { key: 'orient', label: 'Orientation', type: 'select', value: 'auto', options: [['auto', 'Auto (per image)'], ['portrait', 'Portrait'], ['landscape', 'Landscape']] },
    { key: 'margin', label: 'Margins', type: 'select', value: 'normal', options: [['none', 'None'], ['small', 'Small'], ['normal', 'Normal'], ['large', 'Large']] },
    { key: 'name', label: 'Output file name', type: 'text', value: 'converted.pdf' }
  ]);
  root.appendChild(st);
  const run = btn('Create PDF', 'btn-primary btn-lg'); root.appendChild(run);
  const pr = progress(); root.appendChild(pr.el);
  const res = resultArea(); root.appendChild(res.el);
  run.onclick = async () => {
    if (!files.length) { toast('Add at least one image first.', 'error'); return; }
    run.disabled = true; pr.show(); res.el.classList.add('hidden');
    try {
      const v = st.getValues();
      const doc = await PDFLib.PDFDocument.create();
      const margins = { none: 0, small: 18, normal: 36, large: 72 };
      const m = margins[v.margin] != null ? margins[v.margin] : 36;
      const base = v.size === 'letter' ? [612, 792] : [595.28, 841.89];
      for (let i = 0; i < files.length; i++) {
        pr.set(i / files.length, 'Adding ' + files[i].file.name + '…');
        const { bytes, kind } = await imageBytesForPdf(files[i].file);
        const emb = kind === 'jpg' ? await doc.embedJpg(bytes) : await doc.embedPng(bytes);
        let pw, ph;
        if (v.size === 'fit') { pw = Math.min(emb.width, 2000); ph = emb.height * (pw / emb.width); }
        else {
          const landscape = v.orient === 'landscape' || (v.orient === 'auto' && emb.width > emb.height);
          pw = landscape ? Math.max(base[0], base[1]) : Math.min(base[0], base[1]);
          ph = landscape ? Math.min(base[0], base[1]) : Math.max(base[0], base[1]);
        }
        const page = doc.addPage([pw, ph]);
        const bw = pw - m * 2, bh = ph - m * 2;
        const s = Math.min(bw / emb.width, bh / emb.height);
        const w = emb.width * s, hgt = emb.height * s;
        page.drawImage(emb, { x: (pw - w) / 2, y: (ph - hgt) / 2, width: w, height: hgt });
      }
      pr.set(0.95, 'Saving PDF…');
      const bytes = await doc.save({ useObjectStreams: true });
      const name = (v.name || 'converted.pdf').replace(/\.pdf$/i, '') + '.pdf';
      pr.done('Done');
      res.show('<p class="muted">' + files.length + ' image' + (files.length > 1 ? 's' : '') + ' combined into one PDF.</p>');
      res.addDownload(new Blob([bytes], { type: 'application/pdf' }), safeName(name));
    } catch (e) { console.error(e); pr.fail('Failed'); res.error(e.message || 'Conversion failed.'); }
    finally { run.disabled = false; }
  };
}

/* ---- PDF → JPG/PNG ---- */
function pdfToJpgRun(root) {
  pdfToolPage(root, {
    fields: [
      { key: 'fmt', label: 'Output format', type: 'select', value: 'jpg', options: [['jpg', 'JPG'], ['png', 'PNG']] },
      { key: 'scale', label: 'Render quality', type: 'select', value: '2', options: [['1', 'Standard'], ['2', 'High (2×)'], ['3', 'Ultra (3×)']], hint: 'Higher = sharper, larger files' },
      { key: 'q', label: 'JPG quality', type: 'range', value: 85, min: 40, max: 100 }
    ],
    runLabel: 'Convert pages',
    extra: pdfPageCount,
    process: async (files, v, pr) => {
      const buf = await files[0].file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: buf }).promise;
      const n = pdf.numPages;
      const zip = new JSZip();
      let firstBlob = null, firstName = '';
      for (let p = 1; p <= n; p++) {
        pr.set((p - 1) / n, 'Rendering page ' + p + ' of ' + n + '…');
        const canvas = await renderPdfPage(pdf, p, +v.scale);
        const blob = await canvasToBlob(canvas, v.fmt === 'png' ? 'image/png' : 'image/jpeg', v.q / 100);
        const nm = baseName(files[0].file) + '-' + p + '.' + v.fmt;
        if (n === 1) { firstBlob = blob; firstName = nm; }
        else zip.file(nm, blob);
      }
      pdf.destroy();
      pr.set(0.97, 'Finishing…');
      if (n === 1) return { blob: firstBlob, filename: firstName, stats: [['Pages', '1']] };
      const blob = await zip.generateAsync({ type: 'blob' }, meta => pr.set(0.97 + meta.percent / 100 * 0.03, 'Packing ZIP… ' + Math.round(meta.percent) + '%'));
      return { blob, filename: baseName(files[0].file) + '-pages.zip', stats: [['Pages', String(n)], ['Format', v.fmt.toUpperCase()]] };
    }
  });
}

/* ---- Merge ---- */
function mergePdfRun(root) {
  pdfToolPage(root, {
    multiple: true, reorder: true, dropText: 'PDF files (2 or more)',
    runLabel: 'Merge PDFs',
    extra: pdfPageCount,
    process: async (files, v, pr) => {
      if (files.length < 2) throw new Error('Add at least 2 PDF files to merge.');
      const out = await PDFLib.PDFDocument.create();
      for (let i = 0; i < files.length; i++) {
        pr.set(i / files.length, 'Merging ' + files[i].file.name + '…');
        const src = await loadPdfDoc(files[i].file);
        (await out.copyPages(src, src.getPageIndices())).forEach(p => out.addPage(p));
      }
      const bytes = await out.save({ useObjectStreams: true });
      return { blob: new Blob([bytes], { type: 'application/pdf' }), filename: 'merged.pdf', stats: [['Files', String(files.length)]] };
    }
  });
}

/* ---- Split / extract ---- */
function splitPdfRun(root) {
  pdfToolPage(root, {
    fields: [
      { key: 'ranges', label: 'Pages to extract', type: 'text', value: '1-3', placeholder: 'e.g. 1-3, 5, 8-10', hint: 'Ranges are 1-based, relative to the original file' },
      { key: 'name', label: 'Output file name', type: 'text', value: 'extracted.pdf' }
    ],
    runLabel: 'Extract pages',
    extra: pdfPageCount,
    process: async (files, v, pr) => {
      const src = await loadPdfDoc(files[0].file);
      const n = src.getPageCount();
      const idx = parseRanges(v.ranges, n);
      pr.set(0.5, 'Copying ' + idx.length + ' page' + (idx.length > 1 ? 's' : '') + '…');
      const out = await PDFLib.PDFDocument.create();
      (await out.copyPages(src, idx)).forEach(p => out.addPage(p));
      const bytes = await out.save({ useObjectStreams: true });
      return { blob: new Blob([bytes], { type: 'application/pdf' }), filename: safeName(v.name || 'extracted.pdf'), stats: [['Pages kept', idx.length + ' of ' + n]] };
    }
  });
}

/* ---- Compress ---- */
function compressPdfRun(root) {
  root.appendChild(el('p', 'muted small', PRIVACY_NOTE + ' Compression rebuilds the PDF with object-stream compression; heavily scanned or already-optimized files may not shrink much. Compare the sizes below.'));
  pdfToolPage(root, {
    runLabel: 'Compress PDF',
    extra: pdfPageCount,
    process: async (files, v, pr) => {
      const before = files[0].file.size;
      pr.set(0.3, 'Rebuilding PDF structure…');
      const doc = await loadPdfDoc(files[0].file);
      doc.setTitle(''); doc.setAuthor(''); doc.setSubject(''); doc.setKeywords([]); doc.setProducer('FileEase'); doc.setCreator('FileEase');
      const bytes = await doc.save({ useObjectStreams: true });
      const after = bytes.length;
      const saved = before > 0 ? Math.round((1 - after / before) * 100) : 0;
      return {
        blob: new Blob([bytes], { type: 'application/pdf' }),
        filename: baseName(files[0].file) + '-compressed.pdf',
        stats: [['Before', fmtSize(before)], ['After', fmtSize(after)], [saved >= 0 ? 'Saved' : 'Change', (saved >= 0 ? saved : -saved) + '% ' + (saved >= 0 ? 'smaller' : 'larger')]]
      };
    }
  });
}

/* ---- Rotate ---- */
function rotatePdfRun(root) {
  pdfToolPage(root, {
    fields: [
      { key: 'angle', label: 'Rotation', type: 'select', value: '90', options: [['90', '90° clockwise'], ['-90', '90° counter-clockwise'], ['180', '180°']] },
      { key: 'pages', label: 'Pages', type: 'text', value: 'all', placeholder: 'all  or  e.g. 1, 3-4', hint: 'Leave "all" to rotate every page' }
    ],
    runLabel: 'Rotate pages',
    extra: pdfPageCount,
    process: async (files, v, pr) => {
      const doc = await loadPdfDoc(files[0].file);
      const n = doc.getPageCount();
      const idx = String(v.pages).trim().toLowerCase() === 'all' ? doc.getPageIndices() : parseRanges(v.pages, n);
      const angle = +v.angle;
      idx.forEach((i, k) => {
        pr.set((k + 1) / idx.length, 'Rotating page ' + (i + 1) + '…');
        const page = doc.getPage(i);
        const cur = page.getRotation().angle;
        page.setRotation(PDFLib.degrees(((cur + angle) % 360 + 360) % 360));
      });
      const bytes = await doc.save({ useObjectStreams: true });
      return { blob: new Blob([bytes], { type: 'application/pdf' }), filename: baseName(files[0].file) + '-rotated.pdf', stats: [['Pages rotated', idx.length + ' of ' + n]] };
    }
  });
}

/* ---- Organize (reorder / delete) ---- */
function organizePdfRun(root) {
  root.appendChild(el('p', 'muted small', PRIVACY_NOTE));
  const stage = el('div'); root.appendChild(stage);
  let items = [], srcDoc = null, srcFile = null;
  const dz = dropzone({ accept: 'application/pdf', text: 'a PDF file', onFiles: async list => {
    try { await validateFile(list[0], 'pdf'); } catch (e) { toast(e.message, 'error'); return; }
    srcFile = list[0];
    stage.innerHTML = '';
    const pr = progress(); stage.appendChild(pr.el); pr.show();
    try {
      pr.set(0.05, 'Loading PDF…');
      const buf = await srcFile.arrayBuffer();
      srcDoc = await PDFLib.PDFDocument.load(buf, { ignoreEncryption: true });
      const pdf = await pdfjsLib.getDocument({ data: buf }).promise;
      const n = pdf.numPages;
      items = [];
      const grid = el('div', 'thumb-grid'); stage.appendChild(grid);
      function render() {
        const grid2 = $('.thumb-grid', stage);
        clear(grid2);
        items.forEach(it => {
          it.cell.classList.toggle('deleted', it.deleted);
          $('img', it.cell).style.opacity = it.deleted ? .35 : 1;
          grid2.appendChild(it.cell);
        });
      }
      for (let p = 1; p <= n; p++) {
        pr.set(p / n * 0.9, 'Rendering thumbnail ' + p + ' of ' + n + '…');
        const canvas = await renderPdfPage(pdf, p, 0.25);
        const cell = el('div', 'thumb-cell');
        const img = el('img'); img.src = canvas.toDataURL(); img.alt = 'Page ' + p; img.draggable = false;
        cell.appendChild(img);
        const acts = el('div', 'tc-actions');
        const mk = (t, fn, title) => { const b = el('button', 'icon-mini', t); b.title = title; b.onclick = fn; return b; };
        const it = { idx: p - 1, deleted: false, cell };
        acts.appendChild(mk('◀', () => { const i = items.indexOf(it); if (i > 0) { items.splice(i - 1, 0, items.splice(i, 1)[0]); render(); } }, 'Move left'));
        acts.appendChild(mk('✕', () => { it.deleted = !it.deleted; render(); }, 'Delete / restore'));
        acts.appendChild(mk('▶', () => { const i = items.indexOf(it); if (i < items.length - 1) { items.splice(i + 1, 0, items.splice(i, 1)[0]); render(); } }, 'Move right'));
        cell.appendChild(acts);
        cell.appendChild(el('div', 'fi-size', 'Page ' + p));
        items.push(it);
        grid.appendChild(cell);
      }
      pdf.destroy();
      pr.done('Ready — reorder or delete pages, then save.');
      const saveBtn = btn('💾 Save PDF', 'btn-primary btn-lg');
      stage.appendChild(saveBtn);
      const pr2 = progress(); stage.appendChild(pr2.el);
      saveBtn.onclick = async () => {
        const keep = items.filter(i => !i.deleted);
        if (!keep.length) { toast('All pages are marked for deletion — keep at least one.', 'error'); return; }
        saveBtn.disabled = true; pr2.show();
        try {
          pr2.set(0.4, 'Building new PDF…');
          const out = await PDFLib.PDFDocument.create();
          (await out.copyPages(srcDoc, keep.map(i => i.idx))).forEach(p => out.addPage(p));
          pr2.set(0.9, 'Saving…');
          const bytes = await out.save({ useObjectStreams: true });
          pr2.done('Done');
          download(new Blob([bytes], { type: 'application/pdf' }), baseName(srcFile) + '-organized.pdf');
          toast('Saved ' + keep.length + ' of ' + items.length + ' pages.', 'success');
        } catch (e) { console.error(e); pr2.fail('Failed'); toast(e.message || 'Failed to save PDF.', 'error'); }
        finally { saveBtn.disabled = false; }
      };
    } catch (e) { console.error(e); toast(e.message || 'Could not load PDF.', 'error'); }
  }});
  root.appendChild(dz);
}

/* ---- Page numbers ---- */
function pageNumbersRun(root) {
  pdfToolPage(root, {
    fields: [
      { key: 'start', label: 'Start numbering at', type: 'number', value: 1, min: 0 },
      { key: 'pos', label: 'Position', type: 'select', value: 'bc', options: [['bc', 'Bottom center'], ['br', 'Bottom right'], ['bl', 'Bottom left'], ['tc', 'Top center']] },
      { key: 'size', label: 'Font size', type: 'number', value: 12, min: 6, max: 72 },
      { key: 'prefix', label: 'Prefix (optional)', type: 'text', value: '', placeholder: 'e.g. Page ' }
    ],
    runLabel: 'Add page numbers',
    extra: pdfPageCount,
    process: async (files, v, pr) => {
      const doc = await loadPdfDoc(files[0].file);
      const font = await doc.embedFont(PDFLib.StandardFonts.Helvetica);
      const size = v.size || 12, start = v.start || 0;
      const color = PDFLib.rgb(0.2, 0.2, 0.25);
      doc.getPages().forEach((page, i) => {
        pr.set((i + 1) / doc.getPageCount(), 'Numbering page ' + (i + 1) + '…');
        const { width, height } = page.getSize();
        const text = (v.prefix || '') + (start + i);
        const w = font.widthOfTextAtSize(text, size);
        const y = v.pos[0] === 'b' ? 28 : height - 28 - size;
        const x = v.pos[1] === 'c' ? (width - w) / 2 : v.pos[1] === 'r' ? width - 40 - w : 40;
        page.drawText(text, { x, y, size, font, color });
      });
      const bytes = await doc.save({ useObjectStreams: true });
      return { blob: new Blob([bytes], { type: 'application/pdf' }), filename: baseName(files[0].file) + '-numbered.pdf', stats: [['Pages', String(doc.getPageCount())]] };
    }
  });
}

/* ---- Watermark ---- */
function watermarkPdfRun(root) {
  pdfToolPage(root, {
    fields: [
      { key: 'text', label: 'Watermark text', type: 'text', value: 'CONFIDENTIAL' },
      { key: 'size', label: 'Font size', type: 'number', value: 48, min: 8, max: 200 },
      { key: 'opacity', label: 'Opacity', type: 'range', value: 0.2, min: 0.05, max: 0.8, step: 0.05 },
      { key: 'color', label: 'Color', type: 'color', value: '#888888' }
    ],
    runLabel: 'Add watermark',
    extra: pdfPageCount,
    process: async (files, v, pr) => {
      if (!v.text) throw new Error('Enter the watermark text.');
      const doc = await loadPdfDoc(files[0].file);
      const font = await doc.embedFont(PDFLib.StandardFonts.HelveticaBold);
      const c = rgb(v.color || '#888888');
      doc.getPages().forEach((page, i) => {
        pr.set((i + 1) / doc.getPageCount(), 'Stamping page ' + (i + 1) + '…');
        const { width, height } = page.getSize();
        const size = v.size || 48, t = v.text;
        const w = font.widthOfTextAtSize(t, size);
        page.drawText(t, {
          x: width / 2 - w / 2, y: height / 2 - size / 3, size, font,
          color: PDFLib.rgb(c.r, c.g, c.b), opacity: +(v.opacity || 0.2),
          rotate: PDFLib.degrees(45)
        });
      });
      const bytes = await doc.save({ useObjectStreams: true });
      return { blob: new Blob([bytes], { type: 'application/pdf' }), filename: baseName(files[0].file) + '-watermarked.pdf' };
    }
  });
}

/* ---- PDF → text ---- */
function pdfToTextRun(root) {
  pdfToolPage(root, {
    fields: [{ key: 'sep', label: 'Insert page separators', type: 'select', value: 'yes', options: [['yes', 'Yes'], ['no', 'No']] }],
    runLabel: 'Extract text',
    extra: pdfPageCount,
    process: async (files, v, pr) => {
      const buf = await files[0].file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: buf }).promise;
      let out = '';
      for (let p = 1; p <= pdf.numPages; p++) {
        pr.set((p - 1) / pdf.numPages, 'Reading page ' + p + ' of ' + pdf.numPages + '…');
        const page = await pdf.getPage(p);
        const tc = await page.getTextContent();
        let line = '';
        tc.items.forEach(it => {
          if (it.hasEOL) { out += line + (line ? ' ' : '') + it.str + '\n'; line = ''; }
          else line += (line ? ' ' : '') + it.str;
        });
        if (line) out += line + '\n';
        if (v.sep === 'yes' && p < pdf.numPages) out += '\n----- Page ' + (p + 1) + ' -----\n\n';
      }
      pdf.destroy();
      out = out.replace(/\n{3,}/g, '\n\n').trim();
      if (!out) throw new Error('No extractable text found — this PDF may consist only of scanned images. Try the OCR tool on exported page images.');
      return { blob: new Blob([out], { type: 'text/plain' }), filename: baseName(files[0].file) + '.txt', label: '⬇ Download TXT', stats: [['Characters', out.length.toLocaleString()]] };
    }
  });
}

/* ---- Sign PDF ---- */
function signPdfRun(root) {
  root.appendChild(el('p', 'muted small', PRIVACY_NOTE + ' Draw your signature, drag it onto the document, then apply.'));
  let pdfFile = null, rendered = null;
  const row = el('div', 'field-row');
  const pgField = el('label', 'field');
  pgField.innerHTML = '<span class="field-label">Page to sign</span>';
  const pg = el('input'); pg.type = 'number'; pg.value = 1; pg.min = 1; pg.style.maxWidth = '110px';
  pgField.appendChild(pg);
  row.appendChild(pgField);
  const renderBtn = btn('Render page', 'btn-outline');
  row.appendChild(renderBtn);
  root.appendChild(row);
  const stage = el('div'); stage.style.marginTop = '14px'; root.appendChild(stage);

  const sigWrap = el('div', 'card'); sigWrap.style.marginTop = '14px';
  sigWrap.appendChild(el('h3', '', 'Draw your signature'));
  const pad = el('canvas', 'sig-pad'); pad.width = 520; pad.height = 160;
  sigWrap.appendChild(pad);
  const padCtx = pad.getContext('2d');
  padCtx.lineWidth = 3; padCtx.lineCap = 'round'; padCtx.strokeStyle = '#111';
  let drawing = false, hasInk = false;
  const pos = e => { const r = pad.getBoundingClientRect(); return { x: (e.clientX - r.left) * pad.width / r.width, y: (e.clientY - r.top) * pad.height / r.height }; };
  pad.addEventListener('pointerdown', e => { drawing = true; pad.setPointerCapture(e.pointerId); const p = pos(e); padCtx.beginPath(); padCtx.moveTo(p.x, p.y); });
  pad.addEventListener('pointermove', e => { if (!drawing) return; const p = pos(e); padCtx.lineTo(p.x, p.y); padCtx.stroke(); hasInk = true; });
  pad.addEventListener('pointerup', () => drawing = false);
  const sigBtns = el('div', 'btn-row');
  const clearBtn = btn('Clear', 'btn-outline', () => { padCtx.clearRect(0, 0, pad.width, pad.height); hasInk = false; });
  const placeBtn = btn('Place on document →', 'btn-primary');
  sigBtns.appendChild(clearBtn); sigBtns.appendChild(placeBtn);
  sigWrap.appendChild(sigBtns);
  root.appendChild(sigWrap);
  let sigImg = null;

  renderBtn.onclick = async () => {
    if (!pdfFile) { toast('Add a PDF file first.', 'error'); return; }
    try {
      stage.innerHTML = '';
      const buf = await pdfFile.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: buf }).promise;
      const p = Math.min(Math.max(1, +pg.value || 1), pdf.numPages);
      pg.value = p;
      const canvas = await renderPdfPage(pdf, p, 1.5);
      const holder = el('div', 'sign-stage');
      holder.appendChild(canvas);
      stage.appendChild(holder);
      rendered = { pdf, page: p, canvas, holder };
      pdf.destroy();
      toast('Page ' + p + ' rendered. Now place your signature.', 'success');
    } catch (e) { console.error(e); toast(e.message || 'Could not render page.', 'error'); }
  };
  placeBtn.onclick = () => {
    if (!rendered) { toast('Render a PDF page first.', 'error'); return; }
    if (!hasInk) { toast('Draw your signature first.', 'error'); return; }
    if (sigImg) sigImg.remove();
    sigImg = el('img', 'sign-sig');
    sigImg.src = pad.toDataURL('image/png');
    sigImg.style.width = '180px';
    const holder = rendered.holder;
    holder.appendChild(sigImg);
    sigImg.style.left = (holder.clientWidth / 2 - 90) + 'px';
    sigImg.style.top = (holder.clientHeight / 2 - 40) + 'px';
    let drag = null;
    sigImg.addEventListener('pointerdown', e => {
      e.preventDefault();
      sigImg.setPointerCapture(e.pointerId);
      drag = { x: e.clientX, y: e.clientY, l: parseFloat(sigImg.style.left), t: parseFloat(sigImg.style.top) };
    });
    sigImg.addEventListener('pointermove', e => {
      if (!drag) return;
      const maxL = holder.clientWidth - sigImg.offsetWidth, maxT = holder.clientHeight - sigImg.offsetHeight;
      sigImg.style.left = Math.max(0, Math.min(maxL, drag.l + e.clientX - drag.x)) + 'px';
      sigImg.style.top = Math.max(0, Math.min(maxT, drag.t + e.clientY - drag.y)) + 'px';
    });
    sigImg.addEventListener('pointerup', () => drag = null);
  };
  const applyBtn = btn('✍ Apply signature & download', 'btn-primary btn-lg');
  applyBtn.style.marginTop = '14px';
  root.appendChild(applyBtn);
  applyBtn.onclick = async () => {
    if (!rendered || !sigImg) { toast('Render a page and place your signature first.', 'error'); return; }
    applyBtn.disabled = true;
    try {
      const doc = await loadPdfDoc(pdfFile);
      const page = doc.getPage(rendered.page - 1);
      const dims = page.getSize();
      const holder = rendered.holder;
      const rx = dims.width / holder.clientWidth, ry = dims.height / holder.clientHeight;
      const w = sigImg.offsetWidth * rx, h = sigImg.offsetHeight * ry;
      const x = sigImg.offsetLeft * rx;
      const yTop = holder.clientHeight - sigImg.offsetTop - sigImg.offsetHeight;
      const y = yTop * ry;
      const png = await doc.embedPng(await (await canvasToBlob(pad, 'image/png')).arrayBuffer());
      page.drawImage(png, { x, y, width: w, height: h });
      const bytes = await doc.save({ useObjectStreams: true });
      download(new Blob([bytes], { type: 'application/pdf' }), baseName(pdfFile) + '-signed.pdf');
      toast('Signature applied.', 'success');
    } catch (e) { console.error(e); toast(e.message || 'Failed to apply signature.', 'error'); }
    finally { applyBtn.disabled = false; }
  };
  const dz = dropzone({ accept: 'application/pdf', text: 'a PDF file', onFiles: async list => {
    try { await validateFile(list[0], 'pdf'); } catch (e) { toast(e.message, 'error'); return; }
    pdfFile = list[0];
    const n = await pdfPageCount(pdfFile);
    toast('Loaded "' + pdfFile.name + '" (' + n + '). Render the page you want to sign.', 'success');
    stage.innerHTML = '';
    rendered = null;
  }});
  root.insertBefore(dz, root.children[1] || null);
}

/* ---- Text → PDF ---- */
function textToPdfRun(root) {
  root.appendChild(el('p', 'muted small', PRIVACY_NOTE));
  const st = settingsForm([
    { key: 'title', label: 'Title (optional)', type: 'text', value: '' },
    { key: 'size', label: 'Font size', type: 'number', value: 12, min: 8, max: 24 },
    { key: 'page', label: 'Page size', type: 'select', value: 'a4', options: [['a4', 'A4'], ['letter', 'Letter']] },
    { key: 'name', label: 'Output file name', type: 'text', value: 'document.pdf' }
  ]);
  root.appendChild(st);
  const ta = el('textarea', 'output'); ta.placeholder = 'Type or paste your text here…';
  ta.style.minHeight = '280px'; ta.style.marginTop = '14px';
  root.appendChild(ta);
  const or = el('p', 'muted small', '— or —'); root.appendChild(or);
  const up = btn('Upload a .txt file', 'btn-outline');
  up.onclick = () => {
    const inp = el('input'); inp.type = 'file'; inp.accept = '.txt,text/plain';
    inp.onchange = async () => {
      if (!inp.files[0]) return;
      ta.value = await inp.files[0].text();
      if (!$('[data-key="name"]', st).value) $('[data-key="name"]', st).value = baseName(inp.files[0]) + '.pdf';
    };
    inp.click();
  };
  root.appendChild(up);
  const run = btn('Create PDF', 'btn-primary btn-lg'); run.style.marginTop = '14px'; root.appendChild(run);
  const pr = progress(); root.appendChild(pr.el);
  run.onclick = async () => {
    if (!ta.value.trim()) { toast('Enter some text first.', 'error'); return; }
    run.disabled = true; pr.show();
    try {
      const v = st.getValues();
      const doc = await PDFLib.PDFDocument.create();
      const font = await doc.embedFont(PDFLib.StandardFonts.Helvetica);
      const bold = await doc.embedFont(PDFLib.StandardFonts.HelveticaBold);
      const W = v.page === 'letter' ? 612 : 595.28, H = v.page === 'letter' ? 792 : 841.89;
      const M = 56, size = v.size || 12, lh = size * 1.55;
      const dark = PDFLib.rgb(0.1, 0.12, 0.2), acc = PDFLib.rgb(0.31, 0.27, 0.9);
      let page = doc.addPage([W, H]), y = H - M;
      if (v.title) {
        page.drawText(v.title, { x: M, y: y - size, size: size + 8, font: bold, color: acc });
        y -= lh * 2.2;
      }
      pr.set(0.2, 'Laying out text…');
      const words = ta.value.replace(/\r/g, '').split(/(\s+)/);
      let line = '';
      const flush = () => {
        if (y < M) { page = doc.addPage([W, H]); y = H - M; }
        page.drawText(line, { x: M, y, size, font, color: dark });
        y -= lh; line = '';
      };
      for (const w of words) {
        if (w === '\n' || /\n/.test(w)) {
          const parts = w.split('\n');
          parts.forEach((seg, i) => {
            if (seg) { line += seg; flush(); } else if (i < parts.length - 1) flush();
          });
          continue;
        }
        if (/\s/.test(w)) { line += ' '; continue; }
        const test = line + w;
        if (font.widthOfTextAtSize(test, size) > W - M * 2 && line.trim()) { flush(); line = w; }
        else line = test;
      }
      if (line.trim()) flush();
      pr.set(0.9, 'Saving…');
      const bytes = await doc.save({ useObjectStreams: true });
      pr.done('Done');
      download(new Blob([bytes], { type: 'application/pdf' }), safeName(v.name || 'document.pdf'));
      toast('PDF created.', 'success');
    } catch (e) { console.error(e); pr.fail('Failed'); toast(e.message || 'Failed to create PDF.', 'error'); }
    finally { run.disabled = false; }
  };
}

/* ============================================================
   Tool implementations — image engine
   ============================================================ */
function imageConverterRun(root) {
  imageToolPage(root, {
    fields: [
      { key: 'fmt', label: 'Convert to', type: 'select', value: 'png', options: [['png', 'PNG'], ['jpg', 'JPG'], ['webp', 'WebP']] },
      { key: 'q', label: 'Quality (JPG/WebP)', type: 'range', value: 92, min: 10, max: 100 }
    ],
    runLabel: 'Convert image',
    process: async (img, file, v) => {
      const mime = mimeFor(v.fmt, file.type);
      const blob = await reencode(img, mime, v.q / 100);
      return { blob, filename: baseName(file) + '.' + extFor(mime), previewUrl: URL.createObjectURL(blob), stats: [['Original', fmtSize(file.size)], ['Converted', fmtSize(blob.size)]] };
    }
  });
}
function imageCompressRun(root) {
  imageToolPage(root, {
    fields: [
      { key: 'q', label: 'Quality', type: 'range', value: 70, min: 5, max: 95 },
      { key: 'fmt', label: 'Format', type: 'select', value: 'same', options: [['same', 'Keep original'], ['jpg', 'JPG'], ['png', 'PNG'], ['webp', 'WebP']] },
      { key: 'maxw', label: 'Max width (px, optional)', type: 'number', value: '', min: 16, placeholder: 'original size' }
    ],
    runLabel: 'Compress image',
    process: async (img, file, v) => {
      const mime = mimeFor(v.fmt, file.type === 'image/webp' ? 'image/png' : file.type);
      let w = img.naturalWidth, h = img.naturalHeight;
      if (v.maxw && v.maxw < w) { h = Math.round(h * v.maxw / w); w = v.maxw; }
      const blob = await reencode(img, mime, v.q / 100, w, h);
      const saved = file.size > 0 ? Math.round((1 - blob.size / file.size) * 100) : 0;
      return {
        blob, filename: baseName(file) + '-compressed.' + extFor(mime),
        previewUrl: URL.createObjectURL(blob),
        stats: [['Original', fmtSize(file.size)], ['Compressed', fmtSize(blob.size)], ['Change', (saved >= 0 ? saved : -saved) + '% ' + (saved >= 0 ? 'smaller' : 'larger')]]
      };
    }
  });
}
function resizeImageRun(root) {
  imageToolPage(root, {
    fields: [
      { key: 'w', label: 'Width (px)', type: 'number', value: '', min: 1, placeholder: 'auto' },
      { key: 'h', label: 'Height (px)', type: 'number', value: '', min: 1, placeholder: 'auto' },
      { key: 'lock', label: 'Keep aspect ratio', type: 'select', value: 'yes', options: [['yes', 'Yes'], ['no', 'No']] }
    ],
    runLabel: 'Resize image',
    process: async (img, file, v) => {
      const aw = img.naturalWidth, ah = img.naturalHeight;
      let w = v.w, h = v.h;
      if (w && !h && v.lock === 'yes') h = Math.round(ah * w / aw);
      if (h && !w && v.lock === 'yes') w = Math.round(aw * h / ah);
      if (!w && !h) throw new Error('Enter a width or a height (or both).');
      if (!w) w = Math.round(aw * h / ah);
      if (!h) h = Math.round(ah * w / aw);
      const mime = file.type === 'image/webp' ? 'image/png' : (file.type || 'image/jpeg');
      const blob = await reencode(img, mime, 0.95, w, h);
      return { blob, filename: baseName(file) + '-' + w + 'x' + h + '.' + extFor(mime), previewUrl: URL.createObjectURL(blob), stats: [['Dimensions', w + ' × ' + h + ' px']] };
    }
  });
}
function rotateImageRun(root) {
  imageToolPage(root, {
    fields: [{ key: 'angle', label: 'Rotation', type: 'select', value: '90', options: [['90', '90° clockwise'], ['-90', '90° counter-clockwise'], ['180', '180°']] }],
    runLabel: 'Rotate image',
    process: async (img, file, v) => {
      const a = +v.angle, w = img.naturalWidth, h = img.naturalHeight;
      const swap = Math.abs(a) === 90;
      const c = newCanvas(swap ? h : w, swap ? w : h);
      const ctx = c.getContext('2d');
      ctx.translate(c.width / 2, c.height / 2);
      ctx.rotate(a * Math.PI / 180);
      ctx.drawImage(img, -w / 2, -h / 2);
      const mime = file.type === 'image/webp' ? 'image/png' : (file.type || 'image/jpeg');
      const blob = await canvasToBlob(c, mime, 0.95);
      return { blob, filename: baseName(file) + '-rotated.' + extFor(mime), previewUrl: URL.createObjectURL(blob) };
    }
  });
}
function cropImageRun(root) {
  root.appendChild(el('p', 'muted small', PRIVACY_NOTE + ' Drag on the image to draw a crop region, then apply.'));
  let img = null, file = null, r = null, url = null;
  const dz = dropzone({ accept: 'image/*', text: 'an image', onFiles: async list => {
    try { await validateFile(list[0], ['png', 'jpg', 'webp']); } catch (e) { toast(e.message, 'error'); return; }
    file = list[0]; url = URL.createObjectURL(file);
    img = await loadImage(url);
    buildStage();
  }});
  root.appendChild(dz);
  const st = settingsForm([{ key: 'ratio', label: 'Aspect ratio', type: 'select', value: 'free', options: [['free', 'Free'], ['1', '1:1'], ['1.333', '4:3'], ['1.777', '16:9'], ['0.75', '3:4']] }]);
  root.appendChild(st);
  const stage = el('div'); stage.style.marginTop = '14px'; root.appendChild(stage);
  const res = resultArea(); root.appendChild(res.el);
  function buildStage() {
    stage.innerHTML = '';
    const wrap = el('div', 'crop-stage');
    const im = el('img'); im.src = url; im.alt = 'Image to crop';
    const rect = el('div', 'crop-rect');
    rect.appendChild(el('div', 'handle'));
    wrap.appendChild(im); wrap.appendChild(rect);
    stage.appendChild(wrap);
    r = null;
    let start = null;
    const loc = e => { const b = im.getBoundingClientRect(); return { x: Math.max(0, Math.min(b.width, e.clientX - b.left)), y: Math.max(0, Math.min(b.height, e.clientY - b.top)) }; };
    im.addEventListener('pointerdown', e => {
      e.preventDefault(); im.setPointerCapture(e.pointerId);
      start = loc(e); r = { x: start.x, y: start.y, w: 0, h: 0 };
      draw();
    });
    im.addEventListener('pointermove', e => {
      if (!start) return;
      const p = loc(e);
      r.x = Math.min(start.x, p.x); r.y = Math.min(start.y, p.y);
      r.w = Math.abs(p.x - start.x); r.h = Math.abs(p.y - start.y);
      const ratio = parseFloat(st.getValues().ratio);
      if (ratio && r.w > 0) r.h = r.w / ratio;
      draw();
    });
    im.addEventListener('pointerup', () => {
      start = null;
      if (r && r.w < 8 && r.h < 8) { r = null; draw(); }
    });
    function draw() {
      if (!r) { rect.style.display = 'none'; return; }
      rect.style.display = 'block';
      rect.style.left = r.x + 'px'; rect.style.top = r.y + 'px';
      rect.style.width = r.w + 'px'; rect.style.height = r.h + 'px';
    }
  }
  const run = btn('✂ Apply crop', 'btn-primary btn-lg'); root.appendChild(run);
  run.onclick = async () => {
    if (!img || !r) { toast('Add an image and drag a crop region first.', 'error'); return; }
    run.disabled = true;
    try {
      const disp = $('img', stage);
      const sx = img.naturalWidth / disp.clientWidth, sy = img.naturalHeight / disp.clientHeight;
      const c = newCanvas(r.w * sx, r.h * sy);
      c.getContext('2d').drawImage(img, r.x * sx, r.y * sy, r.w * sx, r.h * sy, 0, 0, c.width, c.height);
      const mime = file.type === 'image/webp' ? 'image/png' : (file.type || 'image/jpeg');
      const blob = await canvasToBlob(c, mime, 0.95);
      res.show((() => { const p = el('img', 'preview'); p.src = URL.createObjectURL(blob); return p; })());
      res.addDownload(blob, baseName(file) + '-cropped.' + extFor(mime));
    } catch (e) { console.error(e); res.error(e.message || 'Crop failed.'); }
    finally { run.disabled = false; }
  };
}
function grayscaleRun(root) {
  imageToolPage(root, {
    fields: [],
    runLabel: 'Convert to grayscale',
    process: async (img, file) => {
      const c = newCanvas(img.naturalWidth, img.naturalHeight);
      const ctx = c.getContext('2d');
      ctx.filter = 'grayscale(1)';
      ctx.drawImage(img, 0, 0);
      const mime = file.type === 'image/webp' ? 'image/png' : (file.type || 'image/jpeg');
      const blob = await canvasToBlob(c, mime, 0.95);
      return { blob, filename: baseName(file) + '-grayscale.' + extFor(mime), previewUrl: URL.createObjectURL(blob) };
    }
  });
}
function removeMetadataRun(root) {
  root.appendChild(el('p', 'muted small', PRIVACY_NOTE + ' Re-encoding strips EXIF metadata (GPS location, camera, timestamps). PNG output is lossless; JPEG is re-compressed at 92% quality.'));
  imageToolPage(root, {
    fields: [],
    runLabel: 'Strip metadata',
    process: async (img, file) => {
      const mime = file.type === 'image/webp' ? 'image/png' : (file.type || 'image/jpeg');
      const blob = await reencode(img, mime, 0.92);
      return { blob, filename: baseName(file) + '-clean.' + extFor(mime), previewUrl: URL.createObjectURL(blob), stats: [['Metadata', 'Removed (EXIF/GPS stripped)']] };
    }
  });
}

/* ============================================================
   Tool implementations — spreadsheet engine (SheetJS)
   ============================================================ */
function csvToXlsxRun(root) {
  pdfToolPage(root, {
    accept: '.csv,text/csv', expect: null, dropText: 'a CSV file', runLabel: 'Convert to XLSX',
    fields: [{ key: 'name', label: 'Output file name', type: 'text', value: 'converted.xlsx' }],
    process: async (files, v) => {
      const text = await files[0].file.text();
      if (text.includes('')) throw new Error('This does not look like a text-based CSV file.');
      const wb = XLSX.read(text, { type: 'string' });
      const bytes = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
      const name = safeName((v.name || 'converted.xlsx').replace(/\.xlsx$/i, '') + '.xlsx');
      return { blob: new Blob([bytes], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), filename: name, stats: [['Rows', String((text.match(/\n/g) || []).length + 1)]] };
    }
  });
}
function xlsxToCsvRun(root) {
  pdfToolPage(root, {
    accept: '.xlsx,.xls', expect: null, dropText: 'an Excel file (.xlsx)', runLabel: 'Convert to CSV',
    fields: [{ key: 'name', label: 'Output file name', type: 'text', value: '', placeholder: 'defaults to file name' }],
    process: async (files, v) => {
      const buf = await files[0].file.arrayBuffer();
      let wb;
      try { wb = XLSX.read(buf, { type: 'array' }); }
      catch { throw new Error('Could not read this Excel file. Legacy .xls (binary) support is limited in-browser — try the server engine for .xls files.'); }
      const ws = wb.Sheets[wb.SheetNames[0]];
      if (!ws) throw new Error('The workbook has no sheets.');
      const csv = XLSX.utils.sheet_to_csv(ws);
      const name = safeName(v.name || (baseName(files[0].file) + '.csv'));
      return { blob: new Blob([csv], { type: 'text/csv' }), filename: name, stats: [['Sheet', wb.SheetNames[0]]] };
    }
  });
}
// Keep embedded newlines and escaped quotes inside a single record.
function csvRecords(text) {
  text = text.replace(/^\uFEFF/, '');
  const rows = [];
  let start = 0, quoted = false;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '"') {
      if (quoted && text[i + 1] === '"') i++;
      else quoted = !quoted;
    } else if (!quoted && (text[i] === '\r' || text[i] === '\n')) {
      const row = text.slice(start, i);
      if (row.trim()) rows.push(row);
      start = i + 1;
    }
  }
  if (quoted) throw new Error('Unclosed quoted field in CSV.');
  if (text.slice(start).trim()) rows.push(text.slice(start));
  return rows;
}
function parseCsvLine(line) {
  const out = []; let cur = '', q = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (q) {
      if (ch === '"') { if (line[i + 1] === '"') { cur += '"'; i++; } else q = false; }
      else cur += ch;
    } else if (ch === '"') q = true;
    else if (ch === ',') { out.push(cur); cur = ''; }
    else cur += ch;
  }
  out.push(cur);
  return out;
}
function mergeCsvRun(root) {
  pdfToolPage(root, {
    accept: '.csv,text/csv', multiple: true, reorder: true, expect: null, dropText: 'CSV files with identical columns', runLabel: 'Merge CSV files',
    fields: [{ key: 'headers', label: 'Every file has a header row', type: 'select', value: 'yes', options: [['yes', 'Yes — skip repeated headers'], ['no', 'No — treat all rows as data']] }],
    process: async (files, v, pr) => {
      if (files.length < 2) throw new Error('Add at least 2 CSV files.');
      let header = null, rows = [];
      for (let i = 0; i < files.length; i++) {
        pr.set(i / files.length, 'Reading ' + files[i].file.name + '…');
        const lines = csvRecords(await files[i].file.text());
        if (!lines.length) continue;
        const first = parseCsvLine(lines[0]);
        if (header === null) {
          header = first;
          if (v.headers === 'yes') rows.push(lines[0]);
        }
        if (v.headers === 'yes' && (first.length !== header.length || first.some((name, j) => name !== header[j]))) {
          throw new Error('Column names or order differ in ' + files[i].file.name);
        }
        for (let j = v.headers === 'yes' ? 1 : 0; j < lines.length; j++) {
          if (parseCsvLine(lines[j]).length !== header.length) throw new Error('Column count mismatch in ' + files[i].file.name + ', record ' + (j + 1));
          rows.push(lines[j]);
        }
      }
      if (!rows.length) throw new Error('No data rows found.');
      const blob = new Blob([rows.join('\n')], { type: 'text/csv' });
      return { blob, filename: 'merged.csv', stats: [['Files', String(files.length)], ['Rows', String(rows.length - (v.headers === 'yes' ? 1 : 0))]] };
    }
  });
}

/* ============================================================
   Tool implementations — ZIP utilities
   ============================================================ */
function zipCreateRun(root) {
  root.appendChild(el('p', 'muted small', PRIVACY_NOTE + ' Archiving happens locally with a safe ZIP library.'));
  const list = fileList({ reorder: true });
  const dz = dropzone({ multiple: true, text: 'any files to archive', onFiles: files => list.add(files.map(f => ({ file: f, kind: 'bin' }))) });
  root.appendChild(dz); root.appendChild(list.el);
  const st = settingsForm([{ key: 'name', label: 'Archive name', type: 'text', value: 'archive.zip' }]);
  root.appendChild(st);
  const run = btn('🗜 Create ZIP', 'btn-primary btn-lg'); root.appendChild(run);
  const pr = progress(); root.appendChild(pr.el);
  run.onclick = async () => {
    const files = list.get();
    if (!files.length) { toast('Add at least one file.', 'error'); return; }
    run.disabled = true; pr.show();
    try {
      const zip = new JSZip();
      const used = new Set();
      files.forEach((it, i) => {
        pr.set(i / files.length, 'Adding ' + it.file.name + '…');
        let nm = safeName(it.file.name);
        while (used.has(nm)) nm = nm.replace(/(\.[^.]+)?$/, (m, ext) => '-' + i + (ext || ''));
        used.add(nm);
        zip.file(nm, it.file);
      });
      const blob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE' }, meta => pr.set(0.9 + meta.percent / 1000, 'Compressing… ' + Math.round(meta.percent) + '%'));
      pr.done('Done');
      const nm = safeName((st.getValues().name || 'archive.zip').replace(/\.zip$/i, '') + '.zip');
      download(blob, nm);
      toast('ZIP created (' + fmtSize(blob.size) + ').', 'success');
    } catch (e) { console.error(e); pr.fail('Failed'); toast(e.message || 'Failed to create ZIP.', 'error'); }
    finally { run.disabled = false; }
  };
}
function unzipRun(root) {
  root.appendChild(el('p', 'muted small', PRIVACY_NOTE + ' Potentially unsafe entries (absolute paths, ".." traversal, oversized bombs) are flagged and blocked.'));
  const out = el('div'); root.appendChild(out);
  const dz = dropzone({ accept: '.zip,application/zip', text: 'a ZIP archive', onFiles: async list => {
    try { await validateFile(list[0], 'zip'); } catch (e) { toast(e.message, 'error'); return; }
    out.innerHTML = '';
    const pr = progress(); out.appendChild(pr.el); pr.show();
    try {
      pr.set(0.1, 'Reading archive…');
      let zip;
      try { zip = await JSZip.loadAsync(await list[0].arrayBuffer()); }
      catch { throw new Error('Could not read this archive — it may be corrupted or not a ZIP file.'); }
      const entries = Object.values(zip.files).filter(f => !f.dir);
      if (!entries.length) { pr.done('Archive is empty.'); return; }
      const UNSAFE_LIMIT = 500 * 1024 * 1024;
      const tbl = el('table', 'form-table');
      tbl.innerHTML = '<thead><tr><th>File</th><th>Size</th><th>Status</th><th></th></tr></thead>';
      const tb = el('tbody'); tbl.appendChild(tb);
      let i = 0;
      for (const entry of entries) {
        i++;
        pr.set(0.1 + 0.5 * i / entries.length, 'Inspecting ' + i + ' of ' + entries.length + '…');
        const unsafe = entry.name.startsWith('/') || entry.name.split('/').includes('..') || entry.name.includes('\\');
        const big = entry._data && entry._data.uncompressedSize > UNSAFE_LIMIT;
        const tr = el('tr');
        tr.appendChild(el('td', '', '<span class="mono small">' + entry.name + '</span>'));
        const sz = (entry._data && entry._data.uncompressedSize != null) ? fmtSize(entry._data.uncompressedSize) : '—';
        tr.appendChild(el('td', 'muted small', sz));
        tr.appendChild(el('td', '', unsafe || big ? '<span class="badge badge-server">Blocked</span>' : '<span class="badge badge-client">Safe</span>'));
        const dl = el('td');
        if (!unsafe && !big) {
          dl.appendChild(btn('Download', 'btn-sm btn-outline', async () => {
            const blob = await entry.async('blob');
            download(blob, safeName(entry.name.split('/').pop() || 'file'));
          }));
        }
        tr.appendChild(dl);
        tb.appendChild(tr);
      }
      pr.done('Extracted listing — ' + entries.length + ' file' + (entries.length > 1 ? 's' : '') + ' found.');
      out.appendChild(tbl);
    } catch (e) { console.error(e); pr.fail('Failed'); toast(e.message || 'Failed to read archive.', 'error'); }
  }});
  root.appendChild(dz);
}

/* ============================================================
   Everyday utilities
   ============================================================ */
function fileSizeConvRun(root) {
  const UNITS = [['B', 1], ['KB', 1024], ['MB', 1024 ** 2], ['GB', 1024 ** 3], ['TB', 1024 ** 4]];
  const wrap = el('div', 'card');
  const row = el('div', 'field-row');
  const val = el('input'); val.type = 'number'; val.value = 1; val.min = 0;
  const from = el('select'), to = el('select');
  UNITS.forEach(([u]) => { from.appendChild(el('option', '', u)); to.appendChild(el('option', '', u)); });
  from.value = 'MB'; to.value = 'GB';
  row.appendChild(val); row.appendChild(from); row.appendChild(to);
  wrap.appendChild(row);
  const out = el('div', 'stat'); out.style.marginTop = '16px';
  out.innerHTML = '<div class="stat-v" style="font-size:2rem">—</div><div class="stat-l">Result</div>';
  wrap.appendChild(out);
  const note = el('p', 'muted small', 'Uses binary units (1 KB = 1024 B), the convention for file sizes.');
  wrap.appendChild(note);
  root.appendChild(wrap);
  const calc = () => {
    const v = parseFloat(val.value);
    if (isNaN(v) || v < 0) { $('.stat-v', out).textContent = '—'; return; }
    const fu = UNITS.find(u => u[0] === from.value)[1], tu = UNITS.find(u => u[0] === to.value)[1];
    const r = v * fu / tu;
    $('.stat-v', out).textContent = (r >= 100 ? r.toFixed(1) : r.toPrecision(4).replace(/\.?0+$/, '')) + ' ' + to.value;
  };
  [val, from, to].forEach(i => i.addEventListener('input', calc));
  calc();
}
function qrRun(root) {
  root.appendChild(el('p', 'muted small', PRIVACY_NOTE + ' QR codes are generated locally — works offline once loaded.'));
  const st = settingsForm([
    { key: 'text', label: 'Content (URL, text, Wi-Fi…)', type: 'textarea', value: 'https://fileease.example.com', rows: 3 },
    { key: 'size', label: 'Size (px)', type: 'select', value: '256', options: [['128', '128'], ['256', '256'], ['512', '512'], ['1024', '1024']] },
    { key: 'fg', label: 'Foreground', type: 'color', value: '#1e1b4b' },
    { key: 'bg', label: 'Background', type: 'color', value: '#ffffff' },
    { key: 'level', label: 'Error correction', type: 'select', value: 'H', options: [['L', 'L (7%)'], ['M', 'M (15%)'], ['Q', 'Q (25%)'], ['H', 'H (30%)']], hint: 'Higher = readable when damaged or printed small' }
  ]);
  root.appendChild(st);
  const out = el('div', 'result'); out.style.display = 'block';
  out.innerHTML = '<h3>Preview</h3><div class="result-body qr-out"></div>';
  root.appendChild(out);
  const body = $('.result-body', out);
  const canvas = el('canvas');
  body.appendChild(canvas);
  const dl = btn('⬇ Download PNG', 'btn-primary');
  body.appendChild(dl);
  let qr;
  const render = () => {
    const v = st.getValues();
    if (!v.text.trim()) { toast('Enter some content for the QR code.', 'error'); return; }
    try {
      qr = new QRious({ element: canvas, value: v.text, size: +v.size, level: v.level, foreground: v.fg, background: v.bg });
    } catch (e) { toast('Content is too long for a QR code.', 'error'); }
  };
  st.addEventListener('input', render);
  dl.onclick = () => {
    if (!qr || !qr.value) { toast('Enter content first.', 'error'); return; }
    canvas.toBlob(b => download(b, 'qrcode.png'), 'image/png');
  };
  render();
}
async function ocrRun(root) {
  root.appendChild(el('p', 'muted small', '🔒 The OCR engine (Tesseract.js) downloads once, then runs entirely on your device. Recognition happens in your browser — nothing is uploaded.'));
  let file = null, url = null;
  const dz = dropzone({ accept: 'image/*', text: 'an image with text (photo, scan, screenshot)', onFiles: async list => {
    try { await validateFile(list[0], ['png', 'jpg', 'webp']); } catch (e) { toast(e.message, 'error'); return; }
    file = list[0]; url = URL.createObjectURL(file);
    info.textContent = 'Loaded "' + file.name + '" (' + fmtSize(file.size) + '). Choose a language and start OCR.';
  }});
  root.appendChild(dz);
  const st = settingsForm([{ key: 'lang', label: 'Language', type: 'select', value: 'eng', options: [['eng', 'English'], ['spa', 'Spanish'], ['fra', 'French'], ['deu', 'German'], ['por', 'Portuguese'], ['hin', 'Hindi'], ['ara', 'Arabic'], ['chi_sim', 'Chinese (Simplified)'], ['jpn', 'Japanese']] }]);
  root.appendChild(st);
  const info = el('p', 'muted small', 'No image loaded yet.');
  root.appendChild(info);
  const run = btn('🔍 Extract text', 'btn-primary btn-lg'); root.appendChild(run);
  const pr = progress(); root.appendChild(pr.el);
  const res = resultArea(); root.appendChild(res.el);
  run.onclick = async () => {
    if (!file) { toast('Add an image first.', 'error'); return; }
    run.disabled = true; pr.show(); res.el.classList.add('hidden');
    try {
      if (!window.Tesseract) {
        pr.set(0.02, 'Downloading OCR engine (one-time)…');
        await loadScript('https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js');
      }
      pr.set(0.04, 'Loading language data…');
      const result = await Tesseract.recognize(file, st.getValues().lang, {
        logger: m => {
          if (m.status === 'recognizing text') pr.set(0.05 + (m.progress || 0) * 0.93, 'Recognizing… ' + Math.round((m.progress || 0) * 100) + '%');
          else pr.set(0.05, m.status + '…');
        }
      });
      const text = (result.data.text || '').trim();
      if (!text) throw new Error('No text detected. Try a sharper image with good contrast.');
      pr.done('Done');
      const ta = el('textarea', 'output'); ta.value = text; ta.readOnly = true;
      res.show(ta);
      const row = el('div', 'btn-row');
      row.appendChild(btn('⬇ Download TXT', 'btn-primary', () => download(new Blob([text], { type: 'text/plain' }), baseName(file) + '.txt')));
      row.appendChild(btn('📋 Copy to clipboard', 'btn-outline', async () => { await navigator.clipboard.writeText(text); toast('Copied.', 'success'); }));
      $('.result-body', res.el).appendChild(row);
      if (url) { const p = el('img', 'preview'); p.src = url; $('.result-body', res.el).prepend(p); }
    } catch (e) { console.error(e); pr.fail('Failed'); res.error(e.message || 'OCR failed.'); }
    finally { run.disabled = false; }
  };
}