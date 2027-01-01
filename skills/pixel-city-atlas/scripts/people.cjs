// Executed in the offline page by capture.cjs. Read the project's actual
// pose cache, including local wardrobe overrides and the live wrist rig.
module.exports=function inspectPeople(){
 if(typeof People==='undefined'||!People.posture||typeof poseSprite!=='function')return null
 const problems=[],count=People.count
 let poses=0,wrists=0
 const fail=(id,row,f,reason)=>{
   if(problems.length<12)problems.push('Person '+id+', row '+row+', frame '+f+' — '+reason)
 }
 // Comparing idle with blink locates the eyes without knowing the palette.
 // Each eye occupies a separate group of adjacent columns.
 function eyes(id,d){
   const a=poseSprite(id,8,d).data,b=poseSprite(id,9,d).data,spans=[]
   for(let x=0;x<64;x++)for(let k=x;k<a.length;k+=64){
     if(a[k]===b[k])continue
     const last=spans.at(-1),y=k>>6
     if(!last||x>last.x+1)spans.push({x,top:y,bottom:y})
     else{
       last.x=x
       last.top=Math.min(y,last.top)
       last.bottom=Math.max(y,last.bottom)
     }
   }
   if(spans.length!==[2,2,1,0,0,0,1,2][d])fail(id,9,d,'check occluded eyes or stray blink pixels')
   if(spans.length===2&&(spans[0].top!==spans[1].top||spans[0].bottom!==spans[1].bottom))
     fail(id,9,d,'uneven eyes')
 }
 function attached(p){
   const first=p.findIndex(Boolean)
   if(first<0)return false
   const seen=new Uint8Array(p.length),stack=[first]
   seen[first]=1
   while(stack.length){
     const k=stack.pop()
     for(const offset of [-65,-64,-63,-1,1,63,64,65]){
       const q=k+offset
       if(p[q]&&!seen[q]){seen[q]=1;stack.push(q)}
     }
   }
   return !p.some((c,i)=>c&&!seen[i])
 }
 for(let id=0;id<count;id++){
   for(let d=0;d<8;d++)eyes(id,d)
   for(let r=0;r<=14;r++)for(let f=0;f<(r===14?4:People.frames);f++){
     const p=poseSprite(id,r,f).data
     poses++
     let area=0,foot=0,edge=false
     for(let k=0;k<p.length;k++)if(p[k]){
       area++
       foot=k>>6
       if(!foot||foot===63||(k&63)===0||(k&63)===63)edge=true
     }
     if(!area||edge||foot<56)fail(id,r,f,'check clipping and foot placement')
     else if(r===14&&!attached(p))fail(id,r,f,'detached wave pixels')
     if(r<8)for(const hand of [-1,1]){
       const {fx,fy,s,dx,back}=handAt(32,58,id,r,f,false,hand)
       if(dx&&s!==(back?dx:-dx))continue
       wrists++
       if(!p[fx+(fy+1)*64])fail(id,r,f,'empty wrist anchor')
     }
   }
 }
 // A native contact sheet makes chin shape, expression, costume and
 // spacing visible even when a street is too busy for a clean inspection.
 const sheet=document.createElement('canvas')
 sheet.width=10*42
 sheet.height=Math.ceil(count/10)*64+4*30
 const ctx=sheet.getContext('2d'),im=ctx.createImageData(sheet.width,sheet.height)
 const pixels=new Uint32Array(im.data.buffer)
 function cell(col,top,h,id,row,f){
   const p=poseSprite(id,row,f).data
   for(let y=0;y<h;y++)for(let x=0;x<42;x++){
     const c=p[y*64+x+11]||color((col+Math.floor(top/30))%2?0xf7edda:0xe8decb)
     pixels[(top+y)*sheet.width+42*col+x]=c
   }
 }
 for(let id=0;id<count;id++)cell(id%10,64*Math.floor(id/10),64,id,8,id%2?7:1)
 const ids=Array.from({length:count},(_,i)=>i)
 const lead=ids.find(id=>CITY.wardrobe?.[id]?.portrait)
 const samples=[...new Set([lead??3,7,17,25,3])].slice(0,4)
 for(const [i,id] of samples.entries()){
   if(id>=count)continue
   const top=sheet.height-120+30*i
   for(let d=0;d<8;d++)cell(d,top,30,id,8,d)
   cell(8,top,30,id,9,0)
   cell(9,top,30,id,14,2)
 }
 ctx.putImageData(im,0,0)
 const large=document.createElement('canvas')
 large.width=sheet.width*3;large.height=sheet.height*3
 const view=large.getContext('2d')
 view.imageSmoothingEnabled=false
 view.drawImage(sheet,0,0,large.width,large.height)
 return {count,poses,wrists,samples,problems,image:large.toDataURL().split(',')[1]}
}
