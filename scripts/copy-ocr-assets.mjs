// Copies self-hosted OCR assets (tesseract worker, wasm core, English model) into public/ocr/
// so screenshot import works offline and never depends on a third-party CDN at runtime.
import { mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const nm = (p) => join(root, 'node_modules', p);
const out = join(root, 'public', 'ocr');
mkdirSync(join(out, 'lang'), { recursive: true });

const files = [
  [nm('tesseract.js/dist/worker.min.js'), join(out, 'worker.min.js')],
  [nm('tesseract.js-core/tesseract-core-simd-lstm.wasm.js'), join(out, 'tesseract-core-simd-lstm.wasm.js')],
  [nm('tesseract.js-core/tesseract-core-lstm.wasm.js'), join(out, 'tesseract-core-lstm.wasm.js')],
  [nm('@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz'), join(out, 'lang', 'eng.traineddata.gz')],
];
for (const [src, dst] of files) {
  if (!existsSync(src)) throw new Error('Missing OCR asset: ' + src + ' (run npm install)');
  copyFileSync(src, dst);
}
console.log('OCR assets copied to public/ocr');
