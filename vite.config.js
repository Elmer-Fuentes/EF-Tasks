import {defineConfig} from 'vite';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
export default defineConfig({build:{assetsInlineLimit:0},plugins:[{
 name:'ef-offline',apply:'build',enforce:'post',
 /**
  * Genera el service worker con los recursos producidos por Vite y verifica la inclusión del binario WASM.
  * @author Elmer Fuentes
  * @date 2026-12-07
  */
 generateBundle:{order:'post',handler(_,bundle){
  const publicFiles=['manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
  const files=[...new Set(['/','/index.html',...publicFiles.map(f=>'/'+f),...Object.keys(bundle).map(f=>'/'+f)])];
  if(!files.some(f=>f.endsWith('.wasm')))throw new Error('SQLite WASM no está incluido en la compilación');
  const hash=createHash('sha256');
  for(const [name,item] of Object.entries(bundle)){hash.update(name);hash.update(item.type==='chunk'?item.code:item.source);}
  for(const f of publicFiles)hash.update(readFileSync(new URL('./public/'+f,import.meta.url)));
  const source=`const CACHE='ef-tasks-sqlite-${hash.digest('hex').slice(0,16)}';
const FILES=${JSON.stringify(files)};
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll(FILES.map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('ef-tasks-')&&key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  if(request.mode==='navigate')return (await cache.match('/index.html'))||fetch(request);
  // Los recursos estáticos del precaché son iguales para cualquier Origin.
  if(FILES.includes(new URL(request.url).pathname)){
   const cached=await cache.match(request,{ignoreVary:true});
   if(cached)return cached;
  }
  return fetch(request);
 })());
});`;
  this.emitFile({type:'asset',fileName:'sw.js',source});
 }}
}]});
