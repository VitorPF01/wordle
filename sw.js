self.addEventListener("install", e=>{
  e.waitUntil(
    caches.open("wordle-cache").then(cache=>{
      return cache.addAll(["./"]);
    })
  );
});
