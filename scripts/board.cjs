// Assemble saved evidence in Chromium. No image library or network required.
const fs=require('node:fs'),path=require('node:path')
module.exports=async function board(page,dir,r){
 const panels=[]
 function add(file,caption,x,y,w,h,crop){
   if(!file)return
   const src=fs.readFileSync(path.join(dir,file)).toString('base64')
   panels.push({src,caption,x,y,w,h,crop})
 }
 const first=r.entries[0]
 add(first.file,'01   Opening',0,0,536,335)
 add(r.entries[1].file,'02   Phone',542,0,155,335)
 const night=r.files.find(v=>v.mood===2&&v.file.startsWith('1280')&&v.id===first.id)||r.files.find(v=>v.mood===2)
 add(night?.file,'03   Night',703,0,536,335)
 // Include a connecting street, away from designated close checks.
 if(r.streets.length)add(r.streets[0].file,'04   Neighbors / threshold / neighbors',0,363,1239,256,[0,0,1178,244])
 let j=0
 for(const kind of ['car','person','bus','seated','rider','passenger']){
   const q=r.details.find(v=>v.check.expect.includes(kind)&&v.sample[kind])
   if(!q||j>=3)continue
   const obj=q.sample[kind],sx=1366/q.state.W,sy=800/q.state.H
   const z=Math.max(obj.w/190,obj.h/95,1)
   const w=Math.min(400,202*z*sx),h=w/2
   const clamp=(v,r)=>Math.max(0,Math.min(v,r))
   const x=clamp((obj.x+obj.w/2)*sx-w/2,1366-w),y=clamp((obj.y+obj.h/2)*sy-h/2,800-h)
   add(q.key+'-a.png',kind+'  /  '+q.check.place,j++*415,646,409,205,[x,y,w,h])
 }
 if(j<3&&r.actions.length)add(r.actions[0].file,'Action / open full strip',j*415,646,1239-j*415,205)
 else if(j===0&&r.details.length)add(r.details[0].key+'-a.png','Close view',0,646,410,205)
 const png=await page.evaluate(async panels=>{
   const canvas=document.createElement('canvas')
   canvas.width=1239;canvas.height=880
   const g=canvas.getContext('2d')
   g.fillStyle='#12232e';g.fillRect(0,0,canvas.width,canvas.height)
   g.font='14px monospace';g.fillStyle='#e2f2db'
   for(const {src,caption,x,y,w,h,crop} of panels){
     const im=new Image()
     im.src='data:image/png;base64,'+src;await im.decode()
     const [u,v,a,b]=crop||[0,0,im.width,im.height],factor=Math.min(w/a,h/b)
     g.imageSmoothingEnabled=factor<1
     g.drawImage(im,u,v,a,b,x+(w-a*factor)/2,y+(h-b*factor)/2,a*factor,b*factor)
     g.fillText(caption,x+4,y+h+18,w-8)
   }
   return canvas.toDataURL().split(',')[1]
 },panels)
 fs.writeFileSync(path.join(dir,'board.png'),Buffer.from(png,'base64'))
}
