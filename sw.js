var C="mido-v9";
self.addEventListener("install",function(e){self.skipWaiting();});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim());});
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET"){return;}
  e.respondWith(
    caches.match(e.request).then(function(hit){
      var net=fetch(e.request).then(function(res){
        if(res&&res.status===200&&res.type==="basic"){
          var cp=res.clone();
          caches.open(C).then(function(c){c.put(e.request,cp);});
        }
        return res;
      }).catch(function(){return hit||caches.match("./index.html");});
      return hit||net;
    })
  );
});
