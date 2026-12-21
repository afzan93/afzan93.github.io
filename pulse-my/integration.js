// Inactive adapters. The demo has no credentials and cannot publish or authorise care.
const Gateway=Object.freeze({
 async request(route,csrf,body){
 if(location.protocol!=='https:'||!['session','references','review','assistant','incidents'].includes(route))throw Error('Secure server required')
 if(body&&!csrf)throw Error('CSRF token required')
 const r=await fetch('/api/v1/'+route,{method:body?'POST':'GET',credentials:'same-origin',redirect:'error',cache:'no-store',headers:{'Content-Type':'application/json','X-CSRF-Token':csrf||''},body:body?JSON.stringify(body):undefined})
 if(!r.ok)throw Error('Service unavailable')
 return r.json()
 },
 // The server must authenticate the reviewer and sign the release. No trust root ships with this demo.
 async replaceReferences(bundle,verifyRelease){
 if(!verifyRelease||await verifyRelease(bundle)!==true)throw Error('Untrusted release')
 const rows=bundle.records
 if(!rows.every(r=>r.status==='Approved'&&['id','title','organisation','revision','effective','reviewed','nextReview','url','reviewer','history'].every(k=>r[k])&&Date.parse(r.effective)<=Date.now()&&Date.parse(r.nextReview)>Date.now()))throw Error('Invalid release')
 const req=indexedDB.open('medassist-public-references',1)
 req.onupgradeneeded=()=>req.result.createObjectStore('records',{keyPath:'id'})
 return new Promise((resolve,reject)=>{req.onerror=()=>reject(req.error);req.onsuccess=()=>{
 const db=req.result,tx=db.transaction('records','readwrite'),s=tx.objectStore('records')
 s.clear();rows.forEach(r=>s.add(r));tx.oncomplete=()=>{db.close();resolve()};tx.onabort=()=>reject(tx.error)
 }})
 }
})
