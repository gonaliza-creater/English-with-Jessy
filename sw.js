const PREFIX='jessy-english:'+encodeURIComponent(self.registration.scope)+':';
const REVISION='g200-native-scenes-r1';
const CACHE=PREFIX+REVISION;
const ASSETS=['./','./index.html','./jessy-category-scenes.webp','./jessy-native-scenes-v8.css','./manifest.webmanifest','./icon.svg','./jessy-icon-192.png','./jessy-icon-512.png','./travel.js','./travel-02.js','./travel-03.js','./travel-04.js','./travel-05.js','./travel-06.js','./grammar-01.js','./grammar-02.js','./travel-07.js','./travel-08.js','./grammar-03.js','./beginner-01.js','./beginner-02.js','./grammar-04.js','./beginner-03.js','./grammar-05.js','./beginner-04.js','./grammar-06.js','./beginner-05.js','./grammar-07.js','./beginner-06.js','./grammar-08.js','./beginner-07.js','./grammar-09.js','./beginner-08.js','./grammar-10.js','./beginner-09.js','./grammar-11.js','./beginner-10.js','./grammar-12.js','./beginner-11.js','./grammar-13.js','./grammar-14.js','./beginner-12.js','./grammar-15.js','./grammar-16.js','./beginner-13.js','./grammar-17.js','./grammar-18.js','./beginner-14.js','./grammar-19.js','./grammar-20.js','./beginner-15.js','./grammar-21.js','./grammar-22.js','./beginner-16.js','./grammar-23.js','./grammar-24.js','./beginner-17.js','./grammar-25.js','./beginner-18.js','./grammar-26.js','./grammar-27.js','./grammar-28.js','./grammar-29.js','./grammar-30.js','./grammar-31.js','./grammar-32.js','./grammar-33.js','./grammar-34.js','./grammar-35.js','./grammar-36.js','./grammar-37.js','./grammar-38.js','./grammar-39.js','./grammar-40.js','./grammar-41.js','./grammar-42.js','./grammar-43.js','./grammar-44.js','./grammar-45.js','./grammar-46.js','./grammar-47.js','./grammar-48.js','./grammar-49.js','./grammar-50.js','./grammar-51.js','./travel-09.js','./travel-10.js','./grammar-52.js','./grammar-53.js','./grammar-54.js','./grammar-55.js','./grammar-56.js','./grammar-57.js','./grammar-58.js','./grammar-59.js','./grammar-60.js','./grammar-61.js','./grammar-62.js','./grammar-63.js','./grammar-64.js','./grammar-65.js','./grammar-66.js','./grammar-67.js','./grammar-68.js','./grammar-69.js','./grammar-70.js','./grammar-71.js','./grammar-72.js','./grammar-73.js','./grammar-74.js','./grammar-75.js','./grammar-76.js','./grammar-77.js','./grammar-78.js','./grammar-79.js','./grammar-80.js','./grammar-81.js','./grammar-82.js','./grammar-83.js','./grammar-84.js','./grammar-85.js','./grammar-86.js','./grammar-87.js','./grammar-88.js','./grammar-89.js','./grammar-90.js','./grammar-91.js','./grammar-92.js','./grammar-93.js','./grammar-94.js','./grammar-95.js','./grammar-96.js','./grammar-97.js','./grammar-98.js','./grammar-99.js','./grammar-100.js','./grammar-101.js','./grammar-102.js','./grammar-103.js','./grammar-104.js','./grammar-105.js','./grammar-106.js','./grammar-107.js','./grammar-108.js','./grammar-109.js','./grammar-110.js','./grammar-111.js','./grammar-112.js','./grammar-113.js','./grammar-114.js','./grammar-115.js','./grammar-116.js','./grammar-117.js','./grammar-118.js','./grammar-119.js','./grammar-120.js','./grammar-121.js','./grammar-122.js','./grammar-123.js','./grammar-124.js','./grammar-125.js','./grammar-126.js','./grammar-127.js','./grammar-128.js','./grammar-129.js','./grammar-130.js','./grammar-131.js','./grammar-132.js','./grammar-133.js','./grammar-134.js','./grammar-135.js','./grammar-136.js','./grammar-137.js','./grammar-138.js','./grammar-139.js','./grammar-140.js','./grammar-141.js','./grammar-142.js','./grammar-143.js','./grammar-144.js','./grammar-145.js','./grammar-146.js','./grammar-147.js','./grammar-148.js','./grammar-149.js','./grammar-150.js','./grammar-151.js','./grammar-152.js','./grammar-153.js','./grammar-154.js','./grammar-155.js','./grammar-156.js','./grammar-157.js','./grammar-158.js','./grammar-159.js','./grammar-160.js','./grammar-161.js','./grammar-162.js','./grammar-163.js','./grammar-164.js','./grammar-165.js','./grammar-166.js','./grammar-167.js','./grammar-168.js','./grammar-169.js','./grammar-170.js','./grammar-171.js','./grammar-172.js','./grammar-173.js','./grammar-174.js','./grammar-175.js','./grammar-176.js','./grammar-177.js','./grammar-178.js','./grammar-179.js','./grammar-180.js','./grammar-181.js','./grammar-182.js','./grammar-183.js','./grammar-184.js','./grammar-185.js','./grammar-186.js','./grammar-187.js','./grammar-188.js','./grammar-189.js','./grammar-190.js','./grammar-191.js','./grammar-192.js','./grammar-193.js','./grammar-194.js','./grammar-195.js','./grammar-196.js','./grammar-197.js','./grammar-198.js','./grammar-199.js','./grammar-200.js','./greetings.js'];
// Install the whole revision before moving clients to it. Bypass the HTTP cache.
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 try{await cache.addAll(ASSETS.map(path=>new Request(path,{cache:'reload'})));}
 catch(error){await caches.delete(CACHE);throw error;}
 // Defer activation until every old controlled client is closed.
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const keys=await caches.keys();
 await Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  if(request.mode==='navigate'){
   const shell=await cache.match('./index.html');
   if(shell)return shell;
  }
  const cached=await cache.match(request);
  if(cached)return cached;
  try{return await fetch(request)}catch(error){return new Response('Offline: resource unavailable',{status:503,statusText:'Offline'});}
 })());
});

// Read-only identity of the worker actually controlling this client.
self.addEventListener('message',event=>{if(event.data?.type==='JESSY_WORKER_REVISION'&&event.ports?.[0])event.ports[0].postMessage({revision:REVISION});});
