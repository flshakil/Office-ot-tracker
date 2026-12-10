// File reading for Auto Import: CSV/TSV/TXT, Excel (.xlsx) and screenshot OCR.
// Libraries are loaded on demand from this site's own files (no CDN): exceljs from the bundle,
// tesseract.js from the bundle, and its worker / WASM core / English data from /tesseract/.
import { createImporter } from './importer.js';

export const MAX_FILE_BYTES = 15 * 1024 * 1024;
const TXT = /\.(csv|tsv|txt)$/, XLSX = /\.xlsx$/, OLD = /\.(xls|ods)$/, IMG = /\.(png|jpe?g|webp|bmp)$/;

const localFromUTC = (d) => new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), d.getUTCHours(), d.getUTCMinutes(), d.getUTCSeconds());
function cellVal(v) {
  if (v == null) return '';
  if (v instanceof Date) return isNaN(v.getTime()) ? '' : localFromUTC(v);
  if (typeof v === 'object') {
    if ('result' in v) return cellVal(v.result);
    if (Array.isArray(v.richText)) return v.richText.map((t) => t.text).join('');
    if ('text' in v) return String(v.text);
    return '';
  }
  return v;
}

/** First sheet of an .xlsx as { grid, red } where red[i] marks rows with red text/fill (same idea as the original). */
export async function readExcel(buffer, imp) {
  const ExcelJS = (await import('exceljs')).default;
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.load(buffer);
  const ws = wb.worksheets[0];
  if (!ws) return { grid: [], red: {} };
  const cols = Math.min(ws.columnCount || 0, 60), rows = Math.min(ws.rowCount || 0, 5000), grid = [], redAll = [];
  for (let r = 1; r <= rows; r++) {
    const row = ws.getRow(r), out = []; let red = false;
    for (let c = 1; c <= cols; c++) {
      const cell = row.getCell(c); out.push(cellVal(cell.value));
      const fc = cell.font && cell.font.color && cell.font.color.argb;
      const bg = cell.fill && ((cell.fill.fgColor && cell.fill.fgColor.argb) || (cell.fill.bgColor && cell.fill.bgColor.argb));
      if (imp.isRedHex(fc) || imp.isRedHex(bg)) red = true;
    }
    grid.push(out); redAll.push(red);
  }
  let first = 0; while (first < grid.length && grid[first].every((x) => x === '')) first++; // drop leading blank rows (the parser only looks at the first 12)
  const red = {}; redAll.forEach((v, i) => { if (v && i >= first) red[i - first] = true; });
  return { grid: grid.slice(first), red };
}

/** Scales and cleans a screenshot like the original (grayscale/contrast copy for OCR + colour copy for red-line detection). */
export function preprocessImage(file) {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      const scale = img.width < 1400 ? Math.min(2, 1600 / img.width) : (img.width > 2200 ? 1800 / img.width : 1);
      const w = Math.round(img.width * scale), h = Math.round(img.height * scale);
      const col = document.createElement('canvas'); col.width = w; col.height = h;
      const cctx = col.getContext('2d'); cctx.fillStyle = '#fff'; cctx.fillRect(0, 0, w, h); cctx.drawImage(img, 0, 0, w, h);
      const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
      const ctx = cv.getContext('2d'); ctx.filter = 'grayscale(100%) contrast(135%) brightness(105%)'; ctx.drawImage(col, 0, 0); ctx.filter = 'none';
      resolve({ src: cv, col });
    };
    img.onerror = () => { URL.revokeObjectURL(url); resolve({ src: file, col: null }); };
    img.src = url;
  });
}

async function makeWorker(onLog) {
  const { createWorker } = await import('tesseract.js');
  // absolute URL, so it also works when the app is hosted in a sub-folder (e.g. GitHub Pages) and inside the worker
  const base = new URL((import.meta.env.BASE_URL || '/').replace(/\/?$/, '/') + 'tesseract', document.baseURI).href;
  return createWorker('eng', 1, { workerPath: base + '/worker.min.js', corePath: base, langPath: base + '/lang', workerBlobURL: false, logger: onLog });
}

/**
 * Reads files and returns { rows, ym, err, raw, src }.
 * opts: { cfg, existing: [rows] | null, hintYM, onProgress(pct, text), ocr?: (file, onLog) => Promise<{text, lines}> }
 */
export async function importFiles(files, opts) {
  const imp = createImporter(opts.cfg), map = {}, errs = [], total = files.length;
  let hint = opts.hintYM || '', raw = '', worker = null;
  (opts.existing || []).forEach((r) => { map[r.date] = r; });
  const prog = opts.onProgress || (() => {});
  try {
    for (let i = 0; i < total; i++) {
      const file = files[i], name = file.name.toLowerCase(), basePct = Math.round((i / total) * 100), span = Math.max(1, Math.round(100 / total)), tag = total > 1 ? ' (' + (i + 1) + '/' + total + ')' : '';
      try {
        if (file.size > MAX_FILE_BYTES) throw new Error('"' + file.name + '" is larger than 15 MB.');
        if (TXT.test(name) || file.type === 'text/csv' || file.type === 'text/plain') {
          prog(basePct + Math.round(span * 0.4), 'Reading file' + tag + '…');
          hint = imp.parseRowsInto(imp.csvGrid(await file.text()), null, map, hint) || hint;
        } else if (XLSX.test(name)) {
          prog(basePct + Math.round(span * 0.25), 'Loading Excel reader' + tag + '…');
          const { grid, red } = await readExcel(await file.arrayBuffer(), imp);
          prog(basePct + Math.round(span * 0.6), 'Reading Excel' + tag + '…');
          hint = imp.parseRowsInto(grid, red, map, hint) || hint;
        } else if (OLD.test(name)) {
          throw new Error('Old .xls/.ods files are not supported. Open it and use Save As .xlsx (or CSV).');
        } else if ((file.type || '').indexOf('image/') === 0 || IMG.test(name)) {
          prog(basePct + Math.round(span * 0.15), 'Loading OCR engine' + tag + '…');
          const onLog = (m) => { if (m && m.status === 'recognizing text' && typeof m.progress === 'number') { const p = Math.min(99, basePct + Math.round(span * (0.25 + m.progress * 0.75))); prog(p, 'Reading screenshot' + tag + '… ' + p + '%'); } };
          if (!worker) worker = opts.makeWorker ? await opts.makeWorker(onLog) : await makeWorker(onLog);
          prog(basePct + Math.round(span * 0.25), 'Scanning screenshot' + tag + '…');
          const { src, col } = await (opts.preprocess || preprocessImage)(file);
          const res = await worker.recognize(src);
          const txt = (res && res.data && res.data.text) || '';
          raw += (raw ? '\n---\n' : '') + txt;
          let lObjs = null;
          if (res && res.data && Array.isArray(res.data.words) && res.data.words.length) lObjs = imp.groupWords(res.data.words, col);
          if ((!lObjs || !lObjs.length) && res && res.data && Array.isArray(res.data.lines) && res.data.lines.length) lObjs = res.data.lines.map((ln) => ({ text: String(ln.text || '').trim(), red: imp.lineHasRed(col, ln.bbox) })).filter((x) => !!x.text);
          hint = imp.parseTextInto(txt, lObjs, map, hint) || hint;
        } else throw new Error('Unsupported file: ' + file.name);
      } catch (e) { errs.push(e && e.message ? e.message : 'Could not read ' + file.name); }
    }
  } finally { if (worker) { try { await worker.terminate(); } catch { /* already stopped */ } } }
  const out = imp.finalize(map, hint);
  if (!out.rows.length && errs.length) out.err = errs[0];
  else if (errs.length && out.rows.length) out.err = 'Some files skipped: ' + errs[0];
  return { ...out, raw };
}
