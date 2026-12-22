// Change this release key with every asset update. Wait for previous clients to close.
const prefix = 'tovemiru-02-' + encodeURIComponent(self.registration.scope) + '-';
importScripts('./voice-files.js');
const version = '0.5.0';
const release = prefix + version + '-pages.6';
const files = [
  './','./index.html','./style.css','./manifest.webmanifest','./icon.svg',
  './version.json','./parents/index.html','./voice-files.js','./voice/LICENSE.txt',
  ...self.voiceIds.map(id => './voice/' + id + '.mp3'),
  ...['main','art','scene','state','audio','story','views','water','events','stage','office-scene','world-scenes','fx'].map(name => './js/' + name + '.js')
].map(path => new URL(path, self.registration.scope).href);
self.addEventListener('install', event => {
  event.waitUntil(caches.open(release).then(cache =>
    cache.addAll(files.map(url => new Request(url, {cache:'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith(prefix) && key !== release)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return;
  const url = new URL(req.url);
  url.search = '';
  if (url.pathname.endsWith('/parents/')) url.pathname += 'index.html';
  if (!files.includes(url.href)) return;
  event.respondWith(caches.open(release)
    .then(cache => cache.match(url.href))
    .catch(() => undefined)
    .then(hit => hit ? cachedResponse(hit,req,url) : fetch(req)));
});
async function cachedResponse(hit,req,url) {
 const range = req.headers.get('range')
 if (!range || !url.pathname.endsWith('.mp3')) return hit
 const match = /^bytes=(\d*)-(\d*)$/.exec(range)
 if (!match || (!match[1] && !match[2])) return hit
 const data = await hit.arrayBuffer()
 const size = data.byteLength
 const start = match[1] ? Number(match[1]) : Math.max(0,size-Number(match[2]))
 const end = match[1] && match[2] ? Math.min(Number(match[2]),size-1) : size-1
 if (start>end || start>=size) return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}})
 return new Response(data.slice(start,end+1),{status:206,headers:{
  'Content-Type':'audio/mpeg','Accept-Ranges':'bytes',
  'Content-Length':String(end-start+1),'Content-Range':'bytes '+start+'-'+end+'/'+size
 }})
}
self.addEventListener('message', event => {
 if (!['status','status-detail'].includes(event.data) || !event.ports.length) return
 const report = ready => event.ports[0].postMessage(event.data==='status' ? ready : {ready,version})
 event.waitUntil(caches.open(release)
  .then(cache => cache.keys())
  .then(keys => report(files.every(file => keys.some(key => key.url === file))))
  .catch(() => report(false)))
});
