import {cpSync, mkdirSync} from 'node:fs';
const vendor = 'web/vendor/';
mkdirSync(vendor, {recursive:true});
for (const [pkg, files] of Object.entries({
  'pdfjs-dist':['build/pdf.min.mjs','build/pdf.worker.min.mjs','cmaps','standard_fonts','LICENSE'],
  'tesseract.js':['dist/tesseract.min.js','dist/worker.min.js','dist/worker.min.js.LICENSE.txt','dist/tesseract.min.js.LICENSE.txt','LICENSE.md'],
  'tesseract.js-core':['tesseract-core-lstm.wasm.js','LICENSE'],
  '@tesseract.js-data/eng':['4.0.0_best_int/eng.traineddata.gz']
})) {
  for (const file of files) cpSync('node_modules/'+pkg+'/'+file, vendor+(file.startsWith('LICENSE')?pkg+'-LICENSE':file.split('/').pop()), {recursive:true});
}
