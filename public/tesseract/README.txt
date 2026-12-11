Self-hosted OCR files for "Auto Import" (screenshots). Nothing is loaded from a CDN.

  worker.min.js                     tesseract.js 5.1.1 (Apache-2.0)        node_modules/tesseract.js/dist/
  tesseract-core-lstm.wasm.js       tesseract.js-core 5.1.1 (Apache-2.0)   node_modules/tesseract.js-core/
  tesseract-core-simd-lstm.wasm.js  tesseract.js-core 5.1.1 (Apache-2.0)
  lang/eng.traineddata.gz           @tesseract.js-data/eng 1.0.0, folder 4.0.0_best_int (Apache-2.0)

SHA-256 of every file is in SHA256SUMS.txt. To update: bump tesseract.js in package.json, copy the same files again.
