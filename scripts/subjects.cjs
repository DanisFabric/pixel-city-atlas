// Browser-side probes. These test physical evidence, never artistic merit.
module.exports=function subjects({places,checks}){
 const landmarks=[],traffic=[],problems=[]
 for(const site of places){
   if(!site.witness)continue
   atlas.seek(site.id,0,0,1)
   const [a,b,z]=site.witness,x=Math.round(a-b-L),y=Math.round((a+b)/2-z-T)
   let matches=0
   // Check a small patch of the final static depth surface at the named
   // feature. A taller foreground wall is also a failed sightline.
   for(let j=y-3;j<=y+3;j++)for(let i=x-3;i<=x+3;i++){
     if(i>=0&&i<W&&j>=0&&j<H&&Math.abs(heights[j*W+i]-z)<=10)matches++
   }
   landmarks.push({id:site.id,witness:site.witness,matches})
   if(matches<4)problems.push(site.id+' landmark witness missing or obscured. Check height, projection and sightline.')
 }
 const moving=new Set(),required=new Set(),seen=new Set()
 let legacy=false
 for(const q of checks){
   const kinds=q.expect.filter(k=>k==='car'||k==='bus')
   if(!kinds.length)continue
   const prior=new Map()
   for(const k of kinds)required.add(k)
   // A car can wait through a signal. Compare the same ID at the two
   // ends of short intervals near several phases, in ground coordinates.
   for(const dt of [0,.35,2.5,2.85,5.8,6.15,8.5,8.85]){
     atlas.seek(q.place,q.time+dt,0,q.zoom,q.camera)
     const {fleet}=atlas.inspect()
     if(!fleet){legacy=true;break}
     for(const c of fleet){
       if(!kinds.includes(c.kind)||c.score<.7)continue
       const token=c.kind+'/'+c.id
       const last=prior.get(token)
       prior.set(token,{...c,dt})
       const model=c.model||c.kind
       if(c.kind==='car'&&(!c.edgeOn&&!c.contact||c.roof<25||c.tones<10)){
         const failure=q.place+' '+model+' lacks tire contact, roof height or material separation. Inspect vehicle construction.'
         if(!problems.includes(failure))problems.push(failure)
       }
       if(!last||dt-last.dt>.5)continue
       const distance=Math.hypot(c.a-last.a,c.b-last.b)
       if(distance<1||distance>160||last.model!==c.model)continue
       moving.add(c.kind)
       if(seen.has(q.place+'/'+model))continue
       seen.add(q.place+'/'+model)
       traffic.push({place:q.place,kind:c.kind,id:c.id,model,from:[last.a,last.b],to:[c.a,c.b],times:[q.time+last.dt,q.time+dt],distance})
     }
     if(dt>0&&kinds.every(k=>moving.has(k)))break
   }
 }
 if(!legacy)for(const k of required)if(!moving.has(k))problems.push('No moving '+k+' tracked across frames. Check clock, stable IDs, signal and visibility.')
 return {landmarks,traffic,legacy,problems}
}
