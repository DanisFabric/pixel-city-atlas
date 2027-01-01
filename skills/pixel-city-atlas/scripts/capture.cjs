#!/usr/bin/env node
// Optional screenshot pass for a trusted local project made with the offline kit.
// Resolve Playwright from the project or NODE_PATH, so the skill stays portable.
'use strict'
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
const need=(v,message)=>{if(!v)throw new Error(message)}
async function main(){
 const [src,out,when='1.86',focus]=process.argv.slice(2)
 need(src && out && Number.isFinite(+when),'Usage: node capture.cjs PROJECT NEW_OUTPUT_DIRECTORY [SECONDS] [FOCUS_ID]')
 const root=path.resolve(src),target=path.resolve(out)
 const url=pathToFileURL(path.join(root,'index.html')).href
 const data=JSON.parse(fs.readFileSync(path.join(root,'plan.json'),'utf8'))
 const {chromium}=require(require.resolve('playwright',{paths:[root,process.cwd(),__dirname]}))
 const options={headless:true}
 if(process.env.CHROME)options.executablePath=process.env.CHROME
 fs.mkdirSync(target)
 const browser=await chromium.launch(options)
 try{
   const page=await browser.newPage({viewport:{width:1280,height:800}})
   const errors=[],files=[]
   page.on('pageerror',e=>errors.push(e.message))
   await page.route(/^https?:/,route=>{errors.push('Network request '+route.request().url());return route.abort()})
   if(data.engine==='studio')await page.emulateMedia({reducedMotion:'reduce'})
   await page.goto(url)
   need(!errors.length,errors.join('\n'))
   await page.waitForFunction(()=>typeof atlas!=='undefined'&&!!atlas.seek,null,{timeout:20000})
   const baked=await page.evaluate(()=>PLAN)
   need(JSON.stringify(baked)===JSON.stringify(data),'Source plan changed. Build again before review.')
   const entries=[],streets=[]
   if(focus){
     need(data.engine==='studio'&&data.places.some(p=>p.id===focus),'Choose an existing Studio stop ID')
     // Filter after comparing the complete baked plan. A local pass cannot
     // substitute for release coverage, even in a one-stop scene.
     data.places=data.places.filter(p=>p.id===focus)
     data.checks=(data.checks||[]).filter(q=>q.place===focus)
     data.actionChecks=(data.actionChecks||[]).filter(q=>q.place===focus)
   }
   // Capture the actual startup camera before seek changes its zoom or location.
   if(data.engine==='studio'){
     for(const [width,height] of [[1280,800],[390,844]]){
       if(width!==1280){
         await page.setViewportSize({width,height})
         await page.reload()
         await page.waitForFunction(()=>window.atlas&&atlas.seek,null,{timeout:20000})
       }
       const file='entry-'+width+'.png'
       const state=await page.evaluate(()=>{
         const {id,time,mood,L,T,W,H,scale}=atlas.state()
         return {id,time,mood,L,T,W,H,scale}
       })
       await page.screenshot({path:path.join(target,file)})
       entries.push({file,...state})
     }
     await page.setViewportSize({width:1280,height:800})
     for(let i=0;i<data.places.length;i+=6){
       const ids=data.places.slice(i,i+6).map(p=>p.id)
       const strip=await page.evaluate(require('./streets.cjs'),{ids,time:+when})
       if(!strip)break
       const file='streets-'+String(1+i/6).padStart(2,'0')+'.png'
       fs.writeFileSync(path.join(target,file),Buffer.from(strip.image,'base64'))
       streets.push({file,rows:strip.rows})
     }
     console.log('Inspect the two entry images and '+streets.length+' street sheets with the full captures.')
   }
   for(let [width,height] of [[1280,800],[390,844]]){
     await page.setViewportSize({width,height})
     for(let [i,p] of data.places.entries())for(let mood of (focus?[0,2]:[0,1,2])){
       const file=width+'-'+String(i+1).padStart(2,'0')+'-'+['day','sunset','night'][mood]+'.png'
       const status=await page.evaluate(([id,t,m])=>{
         atlas.seek(id,t,m)
         const cv=document.getElementById('view')
         const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data
         const colors=new Set()
         for(let k=0;k<d.length;k+=116)colors.add(d[k]*65536+d[k+1]*256+d[k+2])
         const clipped=Array.from(document.querySelectorAll('header,nav')).some(el=>{
           const r=el.getBoundingClientRect()
           return r.left<-.5 || r.right>innerWidth+.5 || r.bottom>innerHeight+.5 || r.top<-.5
         })
         return {count:colors.size,visible:colors.size>32,clipped,location:document.getElementById('stops').value}
       },[p.id,+when,mood])
       if(status.clipped||!status.visible||status.location!==p.id)errors.push(file+' '+JSON.stringify(status))
       await page.screenshot({path:path.join(target,file)})
       files.push({file,id:p.id,mood,time:+when})
     }
   }
   const details=[]
   if(data.engine==='studio'){
     await page.setViewportSize({width:1366,height:800})
     for(const [i,q] of (data.checks||[]).entries()){
       const key='detail-'+String(i+1).padStart(2,'0')
       const result=await page.evaluate(q=>{
         const cv=document.getElementById('view')
         function frame(sec){
           atlas.seek(q.place,sec,0,q.zoom,q.camera)
           return cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data
         }
         const first=frame(q.time)
         const info=atlas.inspect()
         const next=frame(q.time+.72)
         const second=atlas.inspect().sample
         const repeat=frame(q.time)
         let changed=0,unstable=0
         for(let i=0;i<first.length;i+=4){
           changed+=Number(first[i]!==next[i]||first[i+1]!==next[i+1]||first[i+2]!==next[i+2])
           unstable+=Number(first[i]!==repeat[i]||first[i+1]!==repeat[i+1]||first[i+2]!==repeat[i+2])
         }
         return {...info,second,changed,unstable,state:atlas.state()}
       },q)
       const {sample,water,doors,ferry,passengers,changed,unstable}=result
       const full=(k,axis,min)=>sample[k]?.score>=.7&&sample[k][axis]>=min
       const pair=(k,h)=>full(k,'h',h)&&result.second[k]?.score>=.7&&result.second[k].h>=h
       const car=sample.car
       // Projected length shrinks near head-on. Measure against chassis
       // dimensions and heading, independently of the raster being tested.
       const carFloor=car?.span ? Math.max(42,car.span*.78) : 105
       const ok={
         person:full('person','h',47),car:full('car','w',carFloor),bus:full('bus','w',174),
         rider:pair('rider',52),seated:pair('seated',37),
         door:doors.length>0,water:water>500,ferry:!!ferry,passenger:passengers>0,motion:changed>64
       }
       if(unstable)errors.push(key+' seek drift '+unstable+' px')
       for(const expected of q.expect)if(!ok[expected])errors.push(key+' did not show '+expected)
       if(!ok.motion)errors.push(key+' scene did not move')
       for(const [suffix,dt] of [['a',0],['b',.72]]){
         if(dt)await page.evaluate(q=>atlas.seek(q.place,q.time+.72,0,q.zoom,q.camera),q)
         await page.screenshot({path:path.join(target,key+'-'+suffix+'.png')})
       }
       details.push({key,check:q,...result})
     }
   }
   // A car at the edge of the frame says nothing about a hand near a counter.
   // Sample a fixed world-space square before, during and after the action.
   const actions=[]
   if(data.engine==='studio')for(const [i,q] of (data.actionChecks||[]).entries()){
     const file='action-'+String(i+1).padStart(2,'0')+'.png'
     const result=await page.evaluate(q=>{
       const [a,b,z]=q.at,r=q.radius??64,side=r*2
       if(!Number.isInteger(r)||r<12||r>160||!Array.isArray(q.times)||q.times.length<3||q.times.length>5)throw Error('Review the actionChecks plan first')
       const cv=document.getElementById('view'),sheet=document.createElement('canvas')
       sheet.width=(side*2+4)*q.times.length-4;sheet.height=side*2
       const ctx=sheet.getContext('2d')
       ctx.imageSmoothingEnabled=false
       function sample(sec,i){
         atlas.seek(q.place,sec,0,q.zoom??1.6)
         const {L,T}=atlas.state()
         const u=Math.round(a-b-L)-r,v=Math.round((a+b)/2-z-T)-r
         if(u<0||v<0||u+side>cv.width||v+side>cv.height)throw Error('Action outside view at '+q.place+'. Check at, aim and zoom.')
         if(i>=0)ctx.drawImage(cv,u,v,side,side,i*(side*2+4),0,side*2,side*2)
         return new Uint32Array(cv.getContext('2d').getImageData(u,v,side,side).data.buffer)
       }
       const diff=(a,b)=>{let k=0;for(let i=0;i<a.length;i++)if(a[i]!==b[i])k++;return k}
       const frames=q.times.map(sample)
       return {image:sheet.toDataURL().split(',')[1],changes:frames.slice(1).map((f,i)=>diff(f,frames[i])),drift:diff(frames[0],sample(q.times[0],-1))}
     },q)
     const {image,changes,drift}=result
     fs.writeFileSync(path.join(target,file),Buffer.from(image,'base64'))
     actions.push({file,check:q,changes,drift})
     if(changes.includes(0))errors.push(file+' unchanged action region. Inspect the target and times.')
     if(drift)errors.push(file+' seek drift '+drift+' px')
   }
   const simulation=data.engine!=='studio'?null:await page.evaluate(()=>{
     const audit={doorSamples:0,pinched:0}
     for(const d of CITY.doors)for(let i=0;i<300;i++){
       const {actors,open}=visitAt(d,i/10)
       if(actors.some(u=>Math.abs(u.dist)<3)){
         audit.doorSamples++
         if(open<.9)audit.pinched++
       }
     }
     if(!CITY.cruise)return audit
     const {stops}=CITY.cruise,{rim,cycle}=Harbor
     const sea={seconds:cycle,blocked:0,crossings:0,unsafe:0,movingOpen:0}
     audit.harbor=sea
     // Older projects and standing-room boats may have no assigned seats.
     const assigned=typeof Harbor.deckParty==='function'&&Harbor.deckSeats?.length
     const trips=stops.map(()=>({board:new Set(),seated:new Set(),exit:new Set()}))
     let peak=0,peakAt=0
     if(assigned)Object.assign(sea,{duplicate:0,missedSeat:0,crowded:0})
     for(let i=0;i<cycle*20;i++){
       const t=i/20,s=Harbor.pose(stops,t)
       if(s.speed>peak){peak=s.speed;peakAt=t}
       if(s.speed>0&&(s.gate>0||s.ramp>0))sea.movingOpen++
       const shore=Harbor.passengers(stops,t)
       for(const p of shore){
         if(!p.crossing)continue
         sea.crossings++
         trips[p.i][p.boarding?'board':'exit'].add(p.id)
         if(!s.moored||s.gate<.99||s.ramp<.99||s.i!==p.i)sea.unsafe++
       }
       if(assigned){
         const deck=Harbor.deckParty(s),ids=new Set(shore.map(p=>p.id))
         for(const p of deck){
           if(ids.has(p.id))sea.duplicate++
           ids.add(p.id)
           if(deck.some(q=>q!==p&&Math.hypot(q.a-p.a,q.b-p.b)<21))sea.crowded++
           if(p.sit!==1)continue
           const onSeat=Harbor.deckSeats.some(([x,y])=>{
             const [a,b]=Harbor.local(s,x,y,0)
             return Math.hypot(p.a-a,p.b-b)<.01
           })
           if(!onSeat)sea.missedSeat++
           trips[s.i].seated.add(p.id)
         }
       }
       // Sweep hull edges against the actual baked water mask. Out of
       // bounds and elevated bridge surfaces require their own clearance test.
       let blocked=false
       for(let j=0;j<rim.length;j++){
         const [x,y]=rim[j],[u,v]=rim[(j+1)%rim.length]
         const count=Math.ceil(Math.hypot(x-u,y-v)/8)
         for(let k=0;k<count;k++){
           const [a,b]=Harbor.local(s,x+(u-x)*k/count,y+(v-y)*k/count,0)
           const X=Math.round(a-b)-CITY.L,Y=Math.round((a+b)/2)-CITY.T
           const tile=tiles.get(Math.floor(X/TS)+'_'+Math.floor(Y/TS))
           if(!tile){blocked=true;continue}
           const idx=(Y%TS)*TS+X%TS
           if((tile.light[idx]&7)!==4&&tile.z[idx]<30)blocked=true
         }
       }
       if(blocked)sea.blocked++
     }
     if(assigned){
       sea.trips=trips.map(({board,seated},i)=>{
         const exit=trips[(i+1)%stops.length].exit
         return {board:[...board],seated:[...seated],exit:[...exit]}
       })
       sea.lost=sea.trips.some(({board,seated,exit})=>!board.length||
         board.length!==seated.length||board.length!==exit.length||
         board.some(id=>!seated.includes(id)||!exit.includes(id)))
     }
     // Isolate the wake from birds, glints and other sources of pixel motion.
     // Use the actual cruise at speed and a synthetic shore fixed in world space.
     if(Water.wakeSeconds){
       const pose=t=>Harbor.pose(stops,t),ship=pose(peakAt)
       const w=640,h=360,base=0xff905524,dx=13
       const left=Math.round(ship.a-ship.b)-w/2,top=Math.round((ship.a+ship.b)/2)-h/2
       const test=(offset,t)=>{
         const dst=new Uint32Array(w*h).fill(base),mask=new Uint8Array(w*h).fill(4)
         for(let i=0;i<mask.length;i++)if((i%w+offset)%53<7)mask[i]=0
         Water.wake({dst,mask,w,h,l:left+offset,top},pose,t,0)
         return dst
       }
       const a=test(0,peakAt),b=test(dx,peakAt)
       const rest=test(0,Water.wakeSeconds+.1)
       sea.wake={pixels:0,land:0,drift:0,atRest:0}
       for(let i=0;i<a.length;i++){
         const x=i%w
         if(a[i]!==base){
           sea.wake.pixels++
           if(x%53<7)sea.wake.land++
         }
         if(x>=dx&&a[i]!==b[i-dx])sea.wake.drift++
         if(Harbor.dwell>Water.wakeSeconds+.1&&rest[i]!==base)sea.wake.atRest++
       }
     }
     return audit
   })
   if(simulation&&data.population!==false){
     const people=await page.evaluate(require('./people.cjs'))
     if(people){
       const {image,...stats}=people
       fs.writeFileSync(path.join(target,'people.png'),Buffer.from(image,'base64'))
       simulation.people=stats
       errors.push(...stats.problems)
     }
   }
   if(simulation?.pinched)errors.push('A visitor passed a closed door')
   if(simulation?.harbor){
     const s=simulation.harbor
     if(s.blocked||s.unsafe||s.movingOpen)errors.push('Harbor clearance or boarding timing '+JSON.stringify(s))
     if(s.lost||s.duplicate||s.crowded||s.missedSeat)errors.push('Passenger continuity or seat alignment '+JSON.stringify(s))
     const w=s.wake
     if(w&&(!w.pixels||w.land||w.drift||w.atRest))errors.push('Wake clipping, pan or decay '+JSON.stringify(w))
   }
   const subjects=data.engine==='studio'?await page.evaluate(require('./subjects.cjs'),data):null
   if(subjects)errors.push(...subjects.problems)
   const sha256=require('node:crypto').createHash('sha256').update(fs.readFileSync(path.join(root,'index.html'))).digest('hex')
   const nb3=await page.evaluate(()=>typeof NB3!=='undefined'&&typeof NB3.unused==='function'?
     {ids:NB3.ids(),unused:NB3.unused()}:null)
   if(nb3?.unused.length)console.warn('NB3 imports not exercised during capture: '+nb3.unused.join(', '))
   const report={files,details,entries,streets,actions,sha256,simulation,subjects,nb3,errors,focus:focus||null}
   if(entries.length===2){
     await require('./board.cjs')(page,target,report)
     console.log('Open board.png first. Check signatures and contact strips against the full frames.')
   }
   fs.writeFileSync(path.join(target,'report.json'),JSON.stringify(report,null,2))
   console.log(files.length+' views, '+details.length+' detail pairs, '+errors.length+' issues. Inspect captures in '+target)
   need(!errors.length,errors.slice(0,5).join('\n'))
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e.message);process.exitCode=1})
