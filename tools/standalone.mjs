// Pack the normal site and the default light renderer into one offline document.
// No service worker, local HTTP server, CDNs or installation needed.
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('../dist/',import.meta.url))
const out=path.resolve(process.argv[2]||'standalone/飞越九寨沟.html')
const read=k=>fs.readFileSync(path.join(root,k));
const text=k=>read(k).toString('utf8');
const types={'.bin':'application/octet-stream','.wasm':'application/wasm','.json':'application/json','.svg':'image/svg+xml','.woff2':'font/woff2','.webp':'image/webp','.jpg':'image/jpeg','.txt':'text/plain;charset=UTF-8'};
const mime=k=>types[path.extname(k)]
const encode=k=>read(k).toString('base64')
const uri=k=>'data:'+mime(k)+';base64,'+encode(k);
const embed=s=>s
 .replace(/url\(['"]?(assets\/[^'")]+)['"]?\)/g,(_,k)=>'url("'+uri(k)+'")')
 .replace(/src="((?:wordmark|mark)\.svg)"/g,(_,k)=>'src="'+uri(k)+'"')
 .replace('href="favicon.svg"','href="'+uri('favicon.svg')+'"')
const css=embed(text('style.css'))
const data={}
for(let file of fs.readdirSync(path.join(root,'assets'))){
 if(!/\.(bin|wasm|webp|json)$/.test(file)||file==='terminal.webp'||/^view\d+\.webp$/.test(file))continue;
 const key='assets/'+file;
 data[key]=[mime(key),encode(key)]
}
const gallery=Array.from({length:20},(_,i)=>uri('assets/view'+i+'.webp'));
const aux=embed(text('sources.html'))
 .replace('href="./"', 'href="#" onclick="window.close();return false"')
 .replace(/href="(assets\/(?:.*?\.txt|valley\.json)|wordmark\.svg)"( download=".*?")?/g,
  (_,file,download)=>'href="'+uri(file)+'"'+(download||' download="'+path.basename(file)+'"'))
function useSceneData(data){
 const nativeFetch=self.fetch.bind(self)
 self.fetch=async(path,...args)=>{
  const key=typeof path==='string'?path.replace(/^\.\//,''):'';
  if(!Object.hasOwn(data,key))return nativeFetch(path,...args);
  const [mime,encoded]=data[key],bytes=atob(encoded);
  const buffer=new Uint8Array(bytes.length);
  for(let i=0;i<bytes.length;i++)buffer[i]=bytes.charCodeAt(i);
  return new Response(buffer,{headers:{'Content-Type':mime}});
 };
}
const music={};
for(const file of fs.readdirSync(path.join(root,'music')).sort()){
 if(file.endsWith('.mp3'))music['music/'+file]=encode('music/'+file);
}
function standalone(data,images,worker,source,music){
 // Keep the entire score out of the 3D worker. Only unpack the current song.
 let songURL;
 globalThis.__musicURL=path=>{
   const bytes=atob(music[path]),buffer=new Uint8Array(bytes.length);
   for(let i=0;i<bytes.length;i++)buffer[i]=bytes.charCodeAt(i);
   if(songURL)URL.revokeObjectURL(songURL);
   return songURL=URL.createObjectURL(new Blob([buffer],{type:'audio/mpeg'}));
 };
 useSceneData(data);
 globalThis.__previews=images;
 globalThis.__createSceneWorker=()=>{
   const rendererData={...data};
   delete rendererData['assets/relief.webp'];
   const prelude='('+useSceneData.toString()+')('+JSON.stringify(rendererData)+');\n';
   const link=URL.createObjectURL(new Blob([prelude,worker],{type:'text/javascript'}));
   try{
    const thread=new Worker(link);
    thread.addEventListener('message',()=>URL.revokeObjectURL(link),{once:true});
    return thread;
   }catch(error){URL.revokeObjectURL(link);throw error}
 };
 const anchor=document.querySelector('a.licenses');
 anchor.href=URL.createObjectURL(new Blob([source],{type:'text/html;charset=utf-8'}));
}
const boot=useSceneData.toString()+'\n('+standalone.toString()+')('+
  [data,gallery,text('render.js'),aux,music].map(k=>JSON.stringify(k)).join(',')+');\n';
const code=(boot+text('app.js')).replace(/<\/script/gi,'<\\/script');
const base=embed(text('index.html')
 .replace(/^\s*<meta property="og:image".*$/m,'')
 .replace(/^\s*<link rel="preload".*$/gm,'')
 .replace(/<script src="app\.js" defer><\/script>/,''))
 .replace(/<link rel="stylesheet" href="style\.css">/,()=>'<style>'+css+'</style>')
 .replace('</body>',()=>'<script>'+code+'\n</script>\n</body>');
fs.mkdirSync(path.dirname(out),{recursive:true});
fs.writeFileSync(out,base);
console.log(path.basename(out),Math.round(Buffer.byteLength(base)/1024)+' KiB',Object.keys(data).length+' built-in assets',gallery.length+' previews')
