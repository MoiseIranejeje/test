import * as pdf from './vendor/pdf.min.mjs';
pdf.GlobalWorkerOptions.workerSrc = new URL('./vendor/pdf.worker.min.mjs', import.meta.url).href;

export function openBook(file) {
  const range = new pdf.PDFDataRangeTransport(file.size, new Uint8Array());
  let task;
  range.requestDataRange = async (begin, end) => {
    try {
      const bytes = await file.slice(begin, end).arrayBuffer();
      range.onDataRange(begin, new Uint8Array(bytes));
    } catch { await task.destroy(); }
  };
  task = pdf.getDocument({range, disableStream:true, disableAutoFetch:true,
    isEvalSupported:false, cMapUrl:'./vendor/cmaps/', cMapPacked:true, standardFontDataUrl:'./vendor/standard_fonts/'});
  task.onPassword = (update) => {
    const password = prompt('Enter the PDF password');
    if (password === null) task.destroy();
    else update(password);
  };
  return task;
}

export function passages(text) {
  const words = text.replace(/(\p{L})-\n(\p{Ll})/gu,'$1$2').split(/\s+/u).filter(Boolean);
  const chunks = [];
  let current = '';
  for (const word of words) {
    if (current && current.length + word.length > 220) { chunks.push(current); current=''; }
    for(let start=0; start<word.length; start+=220){
      if(start>0){chunks.push(current);current='';}
      current += (current?' ':'') + word.slice(start,start+220);
    }
    if (current.length >= 100 && /[.!?][”"]?$/.test(current)) {chunks.push(current);current='';}
  }
  if(current)chunks.push(current);
  return chunks;
}

let worker;
export async function extractPage(doc, number, onScan) {
  const page = await doc.getPage(number);
  try {
    const {items} = await page.getTextContent();
    const text = items.map(item => (item.str || '') + (item.hasEOL?'\n':' ')).join('');
    if (text.trim()) return text.trim();
    onScan();
    const size = page.getViewport({scale:1});
    const viewport = page.getViewport({scale:Math.min(2,2400/Math.max(size.width,size.height))});
    const canvas = document.createElement('canvas');
    canvas.width = Math.ceil(viewport.width); canvas.height = Math.ceil(viewport.height);
    await page.render({canvasContext:canvas.getContext('2d'),viewport}).promise;
    worker ??= Tesseract.createWorker('eng',1,{
      workerPath:new URL('./vendor/worker.min.js',location.href).href,
      corePath:new URL('./vendor/tesseract-core-lstm.wasm.js',location.href).href,
      langPath:new URL('./vendor/',location.href).href});
    try {return (await (await worker).recognize(canvas)).data.text.trim();}
    catch(e){worker=undefined;throw e;}
    finally {canvas.width=canvas.height=0;}
  } finally {page.cleanup();}
}
