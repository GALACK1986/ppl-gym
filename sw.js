const CACHE="galactico-app-v5-7";
const CORE=["./", "./index.html", "./rutina-bombeo.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./assets/exercises/Alternate_Incline_Dumbbell_Curl.jpg", "./assets/exercises/Barbell_Curl.jpg", "./assets/exercises/Barbell_Hip_Thrust.jpg", "./assets/exercises/Butterfly.jpg", "./assets/exercises/Cable_Crunch.jpg", "./assets/exercises/Cable_Rope_Overhead_Triceps_Extension.jpg", "./assets/exercises/Dumbbell_Bench_Press.jpg", "./assets/exercises/Dumbbell_Incline_Row.jpg", "./assets/exercises/Face_Pull.jpg", "./assets/exercises/Incline_Dumbbell_Press.jpg", "./assets/exercises/Leg_Extensions.jpg", "./assets/exercises/Leg_Press.jpg", "./assets/exercises/Leverage_Shoulder_Press.jpg", "./assets/exercises/Lying_Leg_Curls.jpg", "./assets/exercises/Machine_Bench_Press.jpg", "./assets/exercises/Reverse_Machine_Flyes.jpg", "./assets/exercises/Rope_Straight-Arm_Pulldown.jpg", "./assets/exercises/Seated_Cable_Rows.jpg", "./assets/exercises/Seated_Leg_Curl.jpg", "./assets/exercises/Side_Lateral_Raise.jpg", "./assets/exercises/Split_Squat_with_Dumbbells.jpg", "./assets/exercises/Standing_Biceps_Cable_Curl.jpg", "./assets/exercises/Standing_Calf_Raises.jpg", "./assets/exercises/Stiff-Legged_Dumbbell_Deadlift.jpg", "./assets/exercises/Triceps_Pushdown.jpg", "./assets/exercises/V-Bar_Pulldown.jpg", "./assets/exercises/Wide-Grip_Lat_Pulldown.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("galactico-app-")&&k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET")return;
 const u=new URL(e.request.url);
 if(u.origin!==self.location.origin)return;
 if(u.pathname.includes("/assets/exercises/")){
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}return r})));return;
 }
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(()=>{});}return r}).catch(()=>caches.match(e.request).then(hit=>hit||(e.request.mode==="navigate"?caches.match("./index.html"):Response.error()))));
});
