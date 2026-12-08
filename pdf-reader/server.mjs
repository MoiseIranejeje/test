import http from 'node:http';
import {readFile, stat} from 'node:fs/promises';
import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=fileURLToPath(new URL('./web/',import.meta.url));
const host='127.0.0.1:49731', origin='http://'+host;
function launch(){
  if(process.platform==='win32') spawn('rundll32.exe',['url.dll,FileProtocolHandler',origin],{detached:true,stdio:'ignore'}).unref();
}
const server=http.createServer(async(req,res)=>{
  function send(code,body,type='text/plain'){
    res.writeHead(code,{'Content-Type':type,'X-Content-Type-Options':'nosniff','Cache-Control':'no-store'});
    res.end(body);
  }
  try{
    if(req.headers.host!==host) return send(403,'Invalid host');
    if(req.method==='POST' && req.url==='/speech'){
      if(req.headers.origin!==origin || req.headers['content-type']!=='application/json') return send(403,'Invalid origin');
      let body='';
      for await(const chunk of req){body+=chunk;if(body.length>16000)return send(413,'Request too large');}
      const {endpoint,key,input,model,voice}=JSON.parse(body);
      const url=new URL(endpoint);
      if(url.protocol!=='https:' && !(url.protocol==='http:' && ['127.0.0.1','localhost'].includes(url.hostname))) return send(400,'Use HTTPS or localhost.');
      const upstream=await fetch(url,{method:'POST',redirect:'error',signal:AbortSignal.timeout(90000),
        headers:{'Content-Type':'application/json',...(key?{Authorization:'Bearer '+key}:{})},
        body:JSON.stringify({model,voice,input,response_format:'mp3'})});
      if(!upstream.ok)return send(502,'Speech provider returned HTTP '+upstream.status);
      const type=upstream.headers.get('content-type')||'';
      if(!/^(audio\/|application\/octet-stream)/i.test(type))return send(502,'Provider did not return audio.');
      const chunks=[];let size=0;
      for await(const part of upstream.body){size+=part.length;if(size>16*1024*1024)return send(502,'Audio response too large');chunks.push(part);}
      return send(200,Buffer.concat(chunks),type);
    }
    if(req.method!=='GET')return send(405,'Unsupported method');
    if(req.url==='/identity')return send(200,'Page Reader 1');
    const name=decodeURIComponent(new URL(req.url,origin).pathname).slice(1)||'index.html';
    const file=path.resolve(root,name);
    if(!file.startsWith(path.resolve(root)+path.sep) || !(await stat(file)).isFile())return send(404,'Missing file');
    const types={'.html':'text/html','.mjs':'text/javascript','.js':'text/javascript','.css':'text/css'};
    send(200,await readFile(file),types[path.extname(file)]||'application/octet-stream');
  }catch(error){send(req.method==='POST'?502:404,req.method==='POST'?'Speech request failed. Check your endpoint and connection.':'Missing file');}
});
server.on('error',async error=>{
  try{if(error.code==='EADDRINUSE' && await (await fetch(origin+'/identity')).text()==='Page Reader 1'){launch();return;}}catch{}
  console.error('Page Reader could not start:',error.message);process.exitCode=1;
});
server.listen(49731,'127.0.0.1',launch);
