/* Add COOP/COEP to successful same-origin responses only. No caching and no
   credentials are stored. The game payload is encrypted. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
  if(req.cache==='only-if-cached'&&req.mode!=='same-origin')return;
  event.respondWith((async()=>{
    const response=await fetch(req);
    if(!response.ok||response.type==='opaque'||response.redirected)return response;
    const headers=new Headers(response.headers);
    headers.set('Cross-Origin-Opener-Policy','same-origin');
    headers.set('Cross-Origin-Embedder-Policy','require-corp');
    headers.set('Cross-Origin-Resource-Policy','same-origin');
    return new Response(response.body,{status:response.status,statusText:response.statusText,headers});
  })());
});
