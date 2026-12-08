import {openBook, extractPage, passages} from './book.mjs';
const el=id=>document.getElementById(id);
const status=message=>{el('status').textContent=message;};
let book, task, id, number=1, index=0, generation=0, chunks=[], cancelAudio;
let loading=Promise.resolve();
const localVoices=()=>speechSynthesis.getVoices().filter(v=>v.localService && /^en(?:-|_|$)/i.test(v.lang));
window.speechSynthesis?.getVoices();
function stop(){
  generation++;
  cancelAudio?.();
  cancelAudio=undefined;
  window.speechSynthesis?.cancel();
  el('stop').disabled=true;
  el('read').disabled=!book;
}
function save(){localStorage.setItem(id,JSON.stringify({number,index}));}
async function loadPage(token){
  el('page').value=number;
  status('Opening page '+number+'…');
  const text=await extractPage(book,number,()=>{if(token===generation)status('Recognizing English text on page '+number+'…');});
  if(token!==generation)return;
  chunks=passages(text);
  el('preview').textContent=text;
  status(chunks.length?'Ready on page '+number+'.':'No readable text on page '+number+'.');
}
function queuePage(token){
  chunks=[];
  el('preview').textContent='';
  loading=loading.catch(()=>{}).then(()=>token===generation?loadPage(token):undefined);
  return loading;
}
el('file').onchange=async()=>{
  stop();const token=generation;
  book=undefined;chunks=[];el('preview').textContent='';el('read').disabled=true;
  const previous=task;
  try{
    await previous?.destroy();
    const file=el('file').files[0];
    if(!file || generation!==token)return;
    task=openBook(file);
    const doc=await task.promise;
    if(token!==generation)return;
    book=doc;id='page-reader:'+doc.fingerprints[0]+':'+file.size;
    const mark=JSON.parse(localStorage.getItem(id)||'{}');
    number=Math.min(doc.numPages,Math.max(1,mark.number||1));index=mark.index||0;
    el('page').max=doc.numPages;el('total').textContent='of '+doc.numPages;
    await queuePage(token);
    if(token===generation)el('read').disabled=false;
  }catch(e){if(token===generation)status('Could not open this book. '+e.message);}
};
el('page').onchange=async()=>{
  if(!book)return;
  stop();const token=generation;
  number=Math.min(book.numPages,Math.max(1,Math.floor(+el('page').value||1)));index=0;save();
  try{await queuePage(token);}catch(e){if(token===generation)status(e.message);}
};
el('stop').onclick=()=>{stop();status('Paused on page '+number+'.');};
el('mode').onchange=()=>{if(!el('stop').disabled)stop();el('remote').hidden=el('mode').value!=='api';};
async function speak(text,token){
  const speed=+el('rate').value;
  if(el('mode').value==='local'){
    const voice=localVoices()[0];
    if(!voice)throw Error('Install an English Windows speech voice or choose a Kokoro API in Voice settings.');
    return new Promise((resolve,reject)=>{
      const utterance=new SpeechSynthesisUtterance(text);
      utterance.voice=voice;utterance.rate=speed;
      cancelAudio=resolve;
      utterance.onend=resolve;utterance.onerror=e=>reject(Error('Speech stopped: '+e.error));
      speechSynthesis.speak(utterance);
    });
  }
  const endpoint=el('endpoint').value.trim(), model=el('model').value.trim(), voice=el('voice').value.trim();
  if(!endpoint)throw Error('Enter the full speech endpoint in Voice settings.');
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify([endpoint,model,voice,text])));
  const cacheKey='/clips/'+Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join('');
  const cache=await caches.open('page-reader-audio');
  let result=await cache.match(cacheKey);
  if(!result){
    if(token!==generation)return;
    const controller=new AbortController();
    cancelAudio=()=>controller.abort();
    result=await fetch('/speech',{method:'POST',headers:{'Content-Type':'application/json'},signal:controller.signal,
      body:JSON.stringify({endpoint,model,voice,key:el('key').value,input:text})});
    if(!result.ok)throw Error(await result.text());
    await cache.put(cacheKey,result.clone());
    const keys=await cache.keys();
    for(const old of keys.slice(0,Math.max(0,keys.length-128)))await cache.delete(old);
  }
  const blob=await result.blob();
  if(token!==generation)return;
  const url=URL.createObjectURL(blob), audio=new Audio(url);
  try{
    audio.playbackRate=speed;
    await new Promise((resolve,reject)=>{
      cancelAudio=()=>{audio.pause();resolve();};
      audio.onended=resolve;audio.onerror=()=>reject(Error('Could not play provider audio.'));
      audio.play().catch(reject);
    });
  }finally{URL.revokeObjectURL(url);}
}
el('read').onclick=async()=>{
  stop();const token=generation;
  el('stop').disabled=false;el('read').disabled=true;
  try{
    await loading;
    if(token!==generation)return;
    if(!chunks.length)await queuePage(token);
    if(number===book.numPages && index>=chunks.length)index=0;
    while(token===generation){
      while(index<chunks.length && token===generation){
        status('Reading page '+number+' of '+book.numPages);
        await speak(chunks[index],token);
        if(token!==generation)return;
        index++;save();
      }
      if(token!==generation)return;
      if(number===book.numPages){status('Finished the book.');break;}
      number++;index=0;save();await queuePage(token);
    }
  }catch(e){if(token===generation)status(e.message);}
  finally{if(token===generation)stop();}
};
