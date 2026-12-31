const People=(()=>{
// Pixel puppets. Screen-space silhouettes with a projected foot rig. Each
// side has its own lighting, so travelling west never mirrors sunlight.
const {min,max,abs,round,floor,sin,cos,PI,sqrt}=Math
const ink=0x261f37,ivory=0xfff5de,teal=0x157970
function tint(a,b,t){
 let x=0
 for(let k of [0,8,16])x|=round((a>>k&255)*(1-t)+(b>>k&255)*t)<<k
 return x
}
const dark=(a,t=.34)=>tint(a,0x231837,t),hi=(a,t=.36)=>tint(a,0xffefc1,t)
const skin=[0xffce95,0xc77749,0xffdab0,0x96513c,0xe99e67,0xb96543]
const hair=[0x433045,0xbe6032,0x30263d,0x745039,0x973e33,0x492838,0xefac50,0xb2a8ab,0x315363]
const shirts=[0xf4a72e,0x158776,0x3883ca,0xf5e6c8,0x8e70c9,0xe35752,0x3276a2,0x269485,0xffb93e,0x354369,0xf2ead1,0xb23a5f,0xe3d7b8,0x125e68,0xe86142,0x699ee9,0x7273af,0xb2d759,0xf4906f,0x437c6c,0x426caa,0xffc942,0x1c848a,0xe87697]
const pants=[0x435481,0x34364d,0xa66b3a,0x473352,0x333355,0x385e85,0x975146,0x674055,0x655082,0x446892,0x45415c,0x304965]
const heads=['tail','cap','curl','bob','part','bun','bob','crop','plait','part','cap','afro','crop','wave','curl','bob','tail','headset','wave','bun','headset','brim','curl','brim','cap','crop','part','afro','tail','wave','headset','bun','crop','brim','plait','part','afro','cap','wave','bob']
const colors=[0,2,2,3,0,1,0,7,4,2,3,0,7,6,3,0,2,2,6,3,8,4,0,2,3,7,5,0,3,6,2,4,7,0,4,8,0,6,5,1]
const roles=['pack','zip','bag','stripe','glasses','camera','scarf','glasses','skirt','pack','bag','zip','vest','stripe','zip','skirt','pack','stripe','bag','apron','hood','skirt','jersey','camera','apron','scarf','glasses','pack','hood','vest','zip','bag','glasses','stripe','hood','camera','bag','jersey','skirt','pack']
const count=heads.length,frames=12
function pose(id,row,frame,look){
 const p=new Uint32Array(4096)
 // Two extra rows support seated passengers. Keep the knees and
 // hands in their original seat while rotating the head or blinking.
 const seatedView=row===12||row===13,blink=seatedView&&frame>=8
 const turn=!seatedView||blink?0:row===12?-1:1
 if(seatedView){
   const dir=blink?(row-12)*4+frame-8:frame
   row=8+(dir>>2);frame=8+(dir&3)
 }
 // A dedicated wave row leaves all twelve existing action cells available.
 const waveStep=row===14?frame:-1
 if(waveStep>=0){row=11;frame=look?.portrait?7:2}
 // Reuse spare cells for passengers. Idle rows 8/9, columns 8–11
 // hold seated views 0–3/4–7. Row 10, columns 7–11 hold the
 // corresponding crouch on the way to the seat, mirrored for views 5–7.
 const seat=(row===8||row===9)&&frame>=8
 const lower=row===10&&frame>=7,counter=row===10&&frame>=3&&!lower
 const still=row>=8,sit=row===10||seat,act=row===11
 const dir=seat?(row-8)*4+frame-8:lower?frame-7:counter?3:act&&frame>=4?[5,5,5,0,3,3,3,1][frame-4]:still?(sit||act?1:frame):row,dir8=dir%8
 const dx=[0,1,1,1,0,-1,-1,-1][dir8],side=abs(dx),back=dir8>=3&&dir8<=5,profile=dir8===2||dir8===6
 const phase=(frame/frames)*PI*2,walk=still?0:cos(phase),bob=still?0:round(Math.sin(phase)**2*1.8)
 const kind=look?.hair??heads[id],role=look?.role??roles[id],sk=skin[look?.tone??[0,4,3,2,1,0,4,0,1,4,2,3,1,4,2,0,4,1,2,3,1,4,3,0][id%24]],hc=hair[look?.dye??colors[id]]
 const shirt=look?.coat??shirts[(id+floor(id/24)*7)%24],leg=look?.leg??pants[id%12],accent=look?.trim??[0xdf4938,0xe65436,0xffbf30,0x208588,0xe4be70,0x25858d,0xf47b51,0x4471aa][id%8]
 const shoe=look?.shoe??(id%4===1?0xa95730:id%3===0?0x374c71:0xffefc6)
 const R=(x,y,w,d,c)=>{
   x=round(x);y=round(y)
   for(let j=max(0,y);j<min(y+d,64);j++)for(let i=max(0,x);i<min(x+w,64);i++)p[i+64*j]=c
 }
 const dot=(x,y,c)=>R(x,y,1,1,c)
 function disk(x,y,w,d,c){
  x=round(x);y=round(y)
  for(let j=-d;j<=d;j++){let v=floor((w+.36)*sqrt(1-j*j/(d+.37)**2));R(x-v,y+j,2*v+1,1,c)}
 }
 function ball(x,y,w,d,c){
   disk(x,y,w,d,dark(c,.53));disk(x-1,y-1,w-1,d-1,c)
   if(w>3&&d>3){disk(x-2,y-2,w-3,d-3,hi(c,.21));R(x-w+2,y-d+2,min(4,w-1),1,hi(c,.45))}
 }
 function bar(x,y,a,b,w,c){
   let n=max(1,abs(round(x-a)),abs(round(y-b)))
   for(let i=0;i<=n;i++)disk(x+(a-x)*i/n,y+(b-y)*i/n,w,w,c)
 }
 function limb(x,y,a,b,w,c){
    bar(x,y,a,b,w,dark(c,.56));bar(x-.6,y-.6,a-.6,b-.6,w-1,c)
    if(w>2)bar(x-w*.39,y-1,a-w*.39,b-1,0,hi(c,.34))
 }
 function patch(x,y,w,d,c){
   R(x+1,y,w-2,d,c);R(x,y+1,w,d-2,c)
 }
 // The torso rises once per support step. Project feet separately so that
 // each planted foot travels backwards linearly through the camera plane.
 const sway=round(walk),chest=[-1,0,1,0,0,0,1,-1][id%8]
 const rise=lower?3:sit?6:act&&frame===9?8:(id%5===0?1:id%5===2?-1:0)-round(bob*.55)
 const X=32+(lower?dx*3:0)+(still?0:round(sin(phase)*.57)),Y=rise
 const q=profile?1:side ? .86 : 0,depth=profile?0:back?-.62:.62
 const near=dx===0?(walk*depth>=0?1:-1):back?dx:-dx,far=-near
 // Cross sections taper from seam to cuff with local cloth highlights.
 function fabric(x,y,u,v,a,b,c){
   const count=max(1,abs(round(v-y)),abs(round(u-x)))
   for(let i=0;i<=count;i++){
     const t=i/count,l=round(x+(u-x)*t),k=round(y+(v-y)*t),w=round(a+(b-a)*t)
     R(l-w,k,2*w+1,1,dark(c,.48));R(l-w,k,w*2-1,1,c)
     R(l-w,k,1,1,hi(c,.24))
     if(w>2)R(l+w-1,k,1,1,dark(c,.24))
   }
 }
 // Project the leg on the ground first. Over the loaded half of each
 // stride the sole must move backwards at a constant rate. On the return
 // stroke it rolls off the toe, tucks under the knee and extends again.
 const lateral=profile?0:side?3:4
 const along=profile?11:side?8:0
 const slope=profile?0:back?-1:1
 const crouch=act&&frame===9
 function legAt(s){
   const load=s===near, swing=still?0:max(0,-sin(phase)*s)
   const stride=swing>0?s*walk:Math.asin(s*walk)*2/PI
   const lift=round((profile?5:4)*swing*(1-stride*.36))
   const hip=32+s*lateral,hy=seat?42:lower?38:crouch?40:Y+33
   const feet=seat?11:lower?6:sit?8:0
   const advance=feet?feet:stride*along
   const foot=round(hip+dx*advance+(sit&&!side?s*2:0))
   const ground=57+(side?(load?1:-1):0)
   const fy=round(ground+(sit?slope*(seat?3:1):stride*slope*3-lift))
   const bend=sit?(lower?5:3):crouch?6:1+swing*4
   const knee=round(sit?foot+dx*bend+(!side?s:0):(foot+hip)*.5+dx*bend)
   const ky=round(sit?hy+3+slope*(seat?2:1):(hy+fy)*.5-swing*2)
   const c=load?leg:dark(leg,.27)
   const short=role==='skirt'||role==='jersey',calf=short?(load?sk:dark(sk,.26)):c
   if(sit)limb(hip,hy,knee,ky,3,c)
   else fabric(hip,hy,knee,ky,3,2.45,c)
   fabric(knee,ky,foot,fy-3,2.45,1.77,calf)
   R(knee-2,ky-2,4,1,dark(c,.35))
   R(knee-1,ky-1,3,1,hi(c,.21))
   if(sit&&!side)R(knee-2,ky-3,4,2,hi(c,.24))
   if(!short)R(knee+1,ky+1,2,1,dark(c,.52))
   R(foot-2,fy-5,5,1,hi(calf,.25))
   R(foot-2,fy-4,5,1,short?ivory:dark(c,.52))

   // Heel and toe point toward the walking direction. Hide laces from
   // behind and roll the shoe forward while it leaves the ground.
   const d=dx||s,sole=load?0xfbf1d6:0xb7b4b8
   const leather=load?shoe:dark(shoe,.24)
   const tilt=round(swing*(1-stride)*1.6),toe=profile?5:side?4:3
   const toeY=fy+tilt
   patch(foot-2,fy-4,5,5,dark(leather,.46))
   R(foot-2,fy-3,4,3,leather)
   for(let j=-2;j<=toe;j++){
     const x=foot+j*d,y=j<1?fy:fy+round(tilt*j/toe)
     const h=j<=1?3:j===toe?1:2
     R(x,y-h,1,h,j>1?leather:dark(leather,.15))
     dot(x,y,j===toe?dark(sole,.19):sole)
     dot(x,y+1,dark(leather,.75))
   }
   if(back&&!profile){
     R(foot-2,fy-2,4,2,dark(leather,.22))
     R(foot-1,fy-2,2,1,hi(leather,.55))
   }else{
     R(foot-1+d,fy-3,3,1,hi(leather,.55))
     dot(foot+2*d,fy-2,hi(leather,.66))
     dot(foot+d*(toe-1),toeY-1,hi(leather,.35))
   }
 }
 const wide=profile?5:6+chest
 const cx=X+dx*(profile?4:3)
 const ty=Y+19
 const shortSleeve=['jersey','apron','bag','camera'].includes(role)
 const jacket=['zip','pack','vest','hood','glasses'].includes(role)
 function arm(s){
   const x=X+(profile?s*2:side?s*(wide-1):s*wide),y=ty+2-s*dx
   let fx=round(x+s*2+dx*(1-q*walk*s*7)),fy=ty+17-s*dx-round(walk*s*depth+abs(walk)*1.2)
   if(sit){
     fx=seat||lower?X+dx*6+s*(profile?2:back&&!side?7:5):X+6+s*5
     fy=ty+12+(seat?slope:0)
   }
   if(counter&&s===1){
     fx=X+[13,12,10,12][frame-3];fy=Y+[27,22,17,21][frame-3]
   }
   if((act&&frame===0||sit&&frame===1)&&s===-1){fx=X+6;fy=Y+17}
   if(act&&frame===1){fx=X+5+s*5;fy=Y+14}
   // Raise a camera in three steps, turn for a photo, or use a dispenser.
   if(act&&frame>=4&&frame<=6){
     fx=X-7+s*5
     fy=Y+27-(frame-4)*6
   }
   if(act&&frame>=8&&frame<=10&&s===1){
     fx=X+[14,12,11][frame-8];fy=Y+[22,43,30][frame-8]
   }
   if(act&&frame===11&&s===-1){fx=X+6;fy=Y+21}
   const wave=act&&(frame===2||frame===7)&&s===1
   if(wave){
     fx=X+(waveStep<0?13:[15,17,15,10][waveStep])
     fy=Y+(waveStep<0?8:[25,15,8,7][waveStep])
   }
   if(act&&frame===3&&s===-1){fx=X+7;fy=Y+25}
   const ex=wave?X+(waveStep===0?11:13):round((x+fx)*.5-dx*2+s)
   const ey=min(ty+13,round((y+fy)*.5+3-max(0,-dx*walk*s)*2))
   const c=s===far?dark(shirt,.19):shirt,fore=shortSleeve?sk:c
   disk(x,y+2,2,3,c)
   if(ey-y<5)limb(x,y+1,ex,ey,2,c)
   else fabric(x,y+1,ex,ey,2.35,2,c)
   R(x-2,y,3,1,hi(c,.38));R(ex-2,ey-2,4,1,dark(c,.42))
   R(ex-1,ey-1,3,1,hi(c,.2))
   if(fy<ey+4)limb(ex,ey,fx,fy,2,fore)
   else fabric(ex,ey,fx,fy-1,2,1.2,fore)
   // Stitch at the end of a sleeve and the lit corner of a wristwatch.
   if(shortSleeve){
     R(ex-2,ey-1,4,1,role==='jersey'?ivory:hi(c,.32))
     R(ex-2,ey,5,1,dark(c,.46))
   }
   if(fy>ey){
     const band=shortSleeve&&id%2
     R(fx-1,fy-2,3,1,band?ink:dark(c,.42))
     if(band)dot(fx,fy-2,ivory)
     if(!shortSleeve)R(fx-2,fy-3,3,1,hi(c,.23))
   }
   patch(fx-2,fy-1,4,5,dark(sk,.46));patch(fx-2,fy-1,3,4,sk)
   dot(fx-1,fy,hi(sk));dot(fx+s,fy+1,dark(sk,.22))
   if(wave){
     R(fx-2,fy-3,3,4,sk);R(fx-4,fy-1,2,2,sk);R(fx-1,fy-3,1,2,hi(sk))
     R(fx,fy-2,1,2,dark(sk,.21));dot(fx+1,fy-1,sk)
   }
   if(role==='bag'&&s===(back?1:-1)&&!act&&(!sit||seat||lower)){
     bar(fx-3,fy+5,fx,fy+2,0,ink);bar(fx+3,fy+5,fx,fy+2,0,ink)
     if(id===2||id===31||look?.tie){
       // A short rigid case with a flap and brass catch.
       const leather=id===2?0x865046:0x384965
       patch(fx-6,fy+4,13,9,dark(leather,.55));R(fx-5,fy+5,10,7,leather)
       R(fx-5,fy+5,10,2,hi(leather,.24));R(fx-5,fy+7,10,1,dark(leather))
       R(fx-1,fy+7,2,2,0xffcb68)
     }else{
       const cloth=id===10?0xf29a49:id===18?0x368b82:0xe3c595
       patch(fx-4,fy+4,10,10,dark(cloth,.57));R(fx-4,fy+4,8,9,cloth);R(fx-3,fy+5,6,7,hi(cloth,.28))
       R(fx-4,fy+5,8,1,ivory);R(fx+4,fy+6,1,6,dark(cloth,.28));dot(fx,fy+8,ivory)
     }
   }
 }
 function pack(){
   let x=X-dx*(profile?7:back?3:6),y=ty+8
   const c=[0xb56732,0x2b5d88,0xb83c46][id%3],w=profile?4:6
   ball(x,y-1,w,7,c)
   patch(x-w,y-3,2*w+1,11,dark(c,.48));patch(x-w,y-3,2*w-1,9,c)
   patch(x-w+1,y+1,2*w-2,6,dark(c,.28));R(x-w+1,y+2,2*w-3,3,hi(c,.1))
   R(x-w+1,y+1,2*w-2,1,0xf8bb63);R(x-2,y-4,4,2,ivory)
   R(x+2,y+1,1,2,0xf8ca75)
   R(x+w-1,y-1,2,5,0x34334b)
   R(x+w-1,y-1,1,3,0x73aab2)
   dot(x+w-1,y-2,ivory)
 }
 if(!sit){legAt(far);legAt(near)}
 if(role==='pack'&&!back)pack()
 arm(far)
 const base=role==='apron'?0xffedc7:shirt
 disk(X,ty+15,wide,3,dark(leg,.27))
 for(let j=0;j<17;j++){
   const w=wide+(j<2?j-2:j>=10&&j<14?-1:0),l=X-w
   const c=j===16?dark(base,.42):j===15?dark(base,.18):base
   R(l,ty+j,w*2+1,1,dark(c,.43));R(l,ty+j,w*2-2,1,c)
   R(l,ty+j,j<7?2:1,1,hi(c,.24));R(l+2*w-2,ty+j,1,1,dark(c,.19))
   if(role==='stripe'&&j>3&&j%4<2){
     const stripe=id%2?0xfef0cd:0x245579
     R(l,ty+j,w*2,1,stripe);R(l+w+2,ty+j,w-2,1,dark(stripe,.28))
   }
 }
 R(X-4,ty+2,5,1,hi(base,.2))
 R(X-3,ty+13,5,1,dark(base,.23));R(X-5,ty+14,4,1,hi(base,.21))
 R(X+1,ty+11,4,1,dark(base,.2));R(X+3,ty+10,2,1,dark(base,.17))
 disk(X,ty+1,4,2,dark(base,.53));R(X-2,ty-4,5,6,dark(sk,.33))
 if(!back)R(X-2,ty-1,4,3,sk)
 if(role==='skirt'||role==='apron'){
   const c=role==='apron'?teal:leg
   for(let j=0;j<(sit?4:9);j++){
     const w=wide+floor(j/3)
     R(X-w,ty+15+j,w*2+1,1,j===8?dark(c):c)
     for(let d of [-1,0,1])R(X+d*(w-2),ty+15+j,2,1,dark(c,.24))
   }
   if(role==='apron'){
     if(back){
       for(let i of [-1,1])bar(X+i*4,ty+2,X-i*4,ty+14,0,c)
       R(X-5,ty+14,11,2,dark(c,.3))
       R(X-2,ty+14,5,1,hi(c,.35))
     }else if(!profile){
       R(cx-4,ty+5,9,11,c)
       R(cx-3,ty+10,6,1,ivory)
       R(cx-4,ty+15,8,1,dark(c,.38))
       R(cx-4,ty+16,8,1,hi(c,.25))
       dot(cx-2,ty+6,0xffc775);dot(cx+2,ty+6,0xffc775)
       for(let i of [-1,1])bar(X+i*4,ty+2,cx+i*3,ty+6,0,c)
     }
   }else{
     const belt=dark(c,.49)
     R(X-wide,ty+14,2*wide+1,2,belt)
     R(X-wide+1,ty+14,2*wide-2,1,hi(belt,.31))
     if(!back)R(cx-1,ty+14,2,2,0xffd16b)
     if(!sit)for(let i of [-1,0,1])R(X+i*5-1,ty+19,1,3,hi(c,.19))
   }
 }
 if(jacket&&!back&&!profile){
   const w=role==='vest'?3:1
   R(cx-w,ty+3,w*2,12,ivory);R(cx,ty+5,1,9,dark(shirt,.45))
   for(let d of [-1,1])bar(X+d*3,ty,cx+d,ty+5,1,hi(base,.32))
   R(cx-5,ty+7,3,2,ivory);R(cx-5,ty+7,3,1,accent)
 }
 if(look?.tie&&!back&&!profile){
   for(let j=0;j<12;j++){
     const w=4-min(4,floor(j*.55))
     R(cx-w,ty+2+j,w*2+1,1,ivory)
     if(j>1)R(cx-1,ty+2+j,j===2||j===11?2:3,1,j===3?ink:accent)
   }
   R(cx-5,ty+8,3,1,hi(shirt,.6))
 }
 if(look?.coatLength){
   const len=look.coatLength
   for(let j=0;j<len;j++){
     const w=wide+1+floor(j/4)
     R(X-w,ty+15+j,w*2+1,1,j===len-1?dark(shirt,.62):dark(shirt,.21))
     R(X-w+1,ty+15+j,w+2,1,j===len-1?dark(shirt,.35):shirt)
     if(!back)dot(cx,ty+15+j,dark(shirt,.54))
   }
   if(!back)for(let j of [7,11,15])R(cx-1,ty+j,2,1,accent)
   R(X-wide,ty+12,wide*2,1,dark(shirt,.53))
   R(X-wide+1,ty+13,wide*2-3,1,hi(shirt,.2))
 }
 if(back&&role!=='pack'){
   // Shoulder yoke, central seam and the slight fold above a tucked hem.
   const edge=role==='stripe'?base:dark(base,.28)
   if(jacket||look?.tie){
     R(X-wide+1,ty+5,2*wide-2,1,edge)
     R(X-1,ty+6,2,2,dark(base,.17))
     R(X,ty+6,1,6,hi(base,.14))
   }
   if(role!=='apron'&&role!=='stripe')R(X-4,ty+14,7,1,hi(base,.14))
 }
 if(role==='jersey'){
   R(X-wide+1,ty+14,wide*2-1,1,ivory)
   if(!profile){
     const logo=back?X:cx-3
     R(logo-1,ty+5,3,1,ivory);R(logo+1,ty+6,1,2,ivory)
     R(logo,ty+8,1,2,ivory)
   }
 }
 if(role==='bag'&&!look?.tie&&!back&&!profile){
   // Short placket and a small chest pocket.
   R(cx,ty+3,1,5,dark(shirt,.36))
   dot(cx,ty+4,ivory);dot(cx,ty+7,ivory)
   R(cx-5,ty+7,3,3,dark(shirt,.18));R(cx-5,ty+7,3,1,hi(shirt,.32))
 }
 if(role==='pack')for(let s of [-1,1]){
   bar(X+s*4,ty+1,X+s*4,ty+10,1,0x583648)
   R(X+s*4-1,ty+3,1,6,0x99624b)
   R(X+s*4-1,ty+8,3,1,0xf0cc85)
 }
 if(role==='camera'&&!back&&!profile&&!(act&&frame===1)){
   bar(X-4,ty,cx,ty+9,0,ink);bar(X+4,ty,cx,ty+10,0,ink)
   patch(cx-5,ty+9,10,6,ink);disk(cx+1,ty+11,2,2,0x5f94b6);dot(cx,ty+10,ivory)
 }
 if(role==='scarf'){
   patch(X-wide,ty-1,wide*2,5,dark(accent));R(X-wide,ty,wide*2-1,2,accent)
   R(X-wide+1,ty+1,wide,1,hi(accent,.28))
   const tip=cx-3-dx*2
   for(let j=0;j<9;j++){
     const m=tip+round((sway-dx)*j/7)
     R(m-1,ty+2+j,4,1,dark(accent,.48));R(m-1,ty+2+j,3,1,j===6?ivory:accent)
   }
 }else if(role==='hood'){
   if(back||profile){
     const u=X-dx*4
     disk(u,ty+3,6,5,dark(base,.45))
     disk(u-1,ty+2,5,4,base)
     R(u-3,ty+3,7,1,hi(base,.23));R(u-1,ty+6,5,1,dark(base,.22))
   }else{
     for(let i of [-1,1]){
       bar(X+i*4,ty+1,cx+i,ty+4,1,accent)
       R(cx+i*2,ty+4,1,4,ivory)
     }
     R(cx-3,ty+11,7,1,dark(base,.39));R(cx-3,ty+12,7,1,hi(base,.18))
   }
 }
 if(sit){
   legAt(far);legAt(near)
   if(!side){
     // From straight ahead the knees cover the seat edge. Facing away,
     // the hips occlude both upper legs before the seat back is drawn.
     if(back)patch(X-7,ty+14,15,7,dark(leg,.2))
     else{
       R(X-4,ty+17,9,2,dark(leg,.65))
     }
   }
   // Seated pleats travel along the thigh, and stay clear of the feet.
   if(role==='skirt'||role==='apron'){
     const c=role==='apron'?teal:leg
     const extent=side?seat?8:lower?6:5:0
     for(let i=-7;i<=7+extent;i++){
       const u=32+i*(dx||1),h=ty+16+round(max(0,i)*slope*.18)
       const trim=i===-7||i===7+extent?1:0
       R(u,h-1+trim,1,6-trim*2,dark(c,.42))
       R(u,h-1+trim,1,4-trim,i%5?c:dark(c,.22))
       if(i%5===1)R(u,h,1,3,hi(c,.18))
     }
   }
   if(!side&&!back)arm(far)
 }
 if(back&&role==='pack')pack()
 arm(near)
 // Each haircut is built around the same skull. All head features share
 // the chest lift, with only the free ends of the hair lagging a step.
 paintHead((dir8+turn+8)%8)
 function paintHead(heading){
   const dx=[0,1,1,1,0,-1,-1,-1][heading],side=abs(dx)
   const back=heading>=3&&heading<=5,profile=heading===2||heading===6
   const x=X+(crouch?4:still?0:dx),y=Y+11
   const d=dx||1,ear=profile?-1:side?-4:-7
   const long=kind==='bob'||kind==='wave',curl=kind==='curl'||kind==='afro'
   const cap=kind==='cap'||kind==='brim'
   const low=dark(hc,.55),mid=dark(hc,.24),sheen=hi(hc,.22),shine=hi(hc,.38)
   const cheek=tint(sk,0xc95854,.31),shade=tint(sk,0x832f42,.37)
   // Horizontal spans are expressed from the nape towards the nose.
   function span(a,b,v,c){R(x+(d>0?a:-b),y+v,b-a+1,1,c)}
   function lock(u,v,w,h,c=hc){
     const i=x+d*u,j=max(h+2,y+v)
     disk(i,j,w,h,low)
     disk(i,j-1,w-1,h-1,c)
     R(i-w+1,j-h+2,1,max(1,h-2),hi(c,.2))
   }
   function plait(u){
     if(kind==='tail'){
       const tip=u-(back?0:1)+sway
       lock(tip,6,4,6)
       lock(u,2,4,4)
       span(u-2,u+2,0,accent)
       span(u-2,u-1,1,hi(accent))
       span(tip-2,tip-1,7,sheen)
       span(tip-3,tip-2,11,mid)
     }
     if(kind==='plait'){
       for(let j=0;j<5;j++)lock(u+(j%2)+(j>2?sway:0),1+3*j,2,3)
       span(u-1+sway,u+2+sway,12,accent)
       span(u-1+sway,u+sway,13,hi(accent))
     }
   }
   if(!back)plait(side?-8:-7)
   if(long){
     for(let i of [-1,1])lock(i*6,3,3,kind==='wave'?7:6)
     if(back)patch(x-7,y,15,9,mid)
   }
   disk(x,y-1,7,min(8,y-3),low)
   disk(x-1,y-2,6,min(7,y-4),hc)
   if(!back){
     // Brow, cheeks and jaw narrow separately, including the much shorter
     // far cheek in a three-quarter view.
     const face=profile?4:side?2:0,w=profile?3:side?5:6
     for(let j=-4;j<=8;j++){
       const trim=j===8?3:j===7?2:j===6||j===-4?1:0
       const l=face-w+trim,r=face+w-min(trim,profile?1:trim)
       span(l,r,j,shade)
       if(j<8&&r>l){
         const a=l+(d<0?1:0),b=r-(d>0?1:0)
         span(a,b,j,j<0?cheek:sk)
         if(j>1&&j<=5)span(d>0?a:b-1,d>0?a+1:b,j,hi(sk,.19))
       }
     }
     for(const i of (side?[ear]:[-7,7])){
       disk(x+i*d,y+3,1,2,shade)
       span(i-1,i,2,sk);span(i-1,i-1,3,sk)
       if(kind==='bob'||kind==='wave'||kind==='bun')span(i,i,5,0xffdd89)
     }
     const nose=profile?7:side?3:0
     if(profile)span(7,7,4,shade)
     span(nose,nose,3,hi(sk,.5))
     span(nose-1,nose,4,shade)
     if(!look&&[7,25,35,9,22].includes(id)){
       const beard=tint(sk,hc,.68)
       span(ear+1,face+w-1,6,beard)
       span(face-w+1,face+w-2,7,beard)
       span(face-2,face+1,8,mid)
       span(ear+1,ear+1,5,beard)
     }
     if(!profile){span(nose-1,nose,6,tint(sk,0x872b48,.48));span(nose-1,nose,7,hi(sk,.21))}
     const closed=blink||row===9&&!seat||act&&frame===2
     const eyes=profile?[4]:side?[-1,5]:[-4,3]
     for(const u of eyes){
       const iris=[0x654246,0x395761,0x4b3756,0x64414b][id%4]
       span(u,u+1,0,shade)
       if(closed)span(u,u+1,2,ink)
       else{
         span(u,u+1,1,ink)
         span(u,u+1,2,ink)
         span(u,u+1,3,iris)
         span(u,u,1,ivory)
       }
       span(u-1,u,4,cheek)
       if(role==='glasses'){
         span(u-1,u+2,0,0x402d40)
         span(u-1,u+2,4,0x674b56)
         for(let j=1;j<=3;j++){span(u-1,u-1,j,0x5b4352);span(u+2,u+2,j,0x503748)}
         span(u-1,u-1,1,0xb4faf2)
       }
     }
     if(role==='glasses'){
       span(ear,eyes[0]-2,1,ink)
       if(!profile)span(eyes[0]+3,eyes[1]-2,1,ink)
     }
   }else{
     // Shape the nape, hairline, and just the visible ear.
     if(side&&!long){span(6,7,2,shade);span(6,7,3,sk);span(6,6,4,shade)}
     for(let i=-5;i<=5;i++){
       const bottom=(long?8:5)-floor(abs(i)*.45)+(i%3===0?1:0)
       R(x+i,y-1,1,bottom+1,i%3?mid:hc)
       dot(x+i,y+bottom,low)
     }
     span(-4,4,-1,hc)
   }
   // Crown silhouette. A rounded, asymmetric hair mass and clustered
   // streaks read even at the navigator's smallest zoom.
   const top=max(2,y-9)
   const right=kind==='part'?2:kind==='wave'?0:-2
   const offset=kind==='crop'?1:0
   for(let j=top+offset;j<=y-1;j++){
     const t=j-top-offset
     const w=[3,5,6,7,7,8,8,8,7][t]??7
     const w2=kind==='crop'||profile?min(w,7):w
     const l=x-w2,r=x+w2
     R(l,j,2*w2+1,1,mid)
     R(l,j,2*w2-1,1,hc)
     if(t<4)R(l,j,2*w2-4,1,sheen)
     if(t===1)R(l+2,j,4,1,shine)
     if(t>=3&&t<=5)R(r-1,j,2,1,low)
   }
   if(!back){
     const fringe=kind==='crop'?1:kind==='part'?2:kind==='headset'?3:4
     for(let j=0;j<fringe;j++){
       const shift=round((fringe-j)*.5)
       span(-6,-6+shift,-2+j,mid)
       if(!profile&&kind!=='crop')span(7,7,-2+j,low)
     }
     if(kind!=='crop'){
       span(-5,3,-2,mid);span(-4,2,-2,hc)
       span(-4,0,-1,mid);span(2,3,-1,hc)
       span(side?-4:-5,side?-3:-5,0,hc)
       if(!profile&&kind!=='part')span(side?3:1,side?4:2,0,mid)
     }
   }
   if(long){
     for(let i of [-1,1]){
       if(i>0&&side&&!back)continue
       const u=i*(i===-1&&side&&!back?6:7)
       span(u-1,u+1,-1,hc)
       for(let j=0;j<7;j++)span(u-1,u,j,j===0?mid:hc)
       span(u-1,u+1,1,sheen);span(u,u,2,shine)
       if(kind==='wave')lock(u+i+sway,7,2,4)
       else span(u-1,u,7,low)
     }
   }
   if(curl){
     for(let j=0;j<8;j++){
        let u=round(cos(PI*j/7)*7),v=round(-4*sin(PI*j/7)-1)
        if(!back&&profile&&j===0)continue
        if(!back&&side&&!profile&&j===0)u++
        lock(u,v,kind==='afro'?3:2,3)
     }
     if(!back)for(let i=-1;i<=1;i++)lock(i*4,-4+abs(i),3,2)
   }else{
     // Keep the sunlit temple on the screen-left side as the actor turns.
     const h=max(top+2,y-5)
     R(x-6,h,4,1,sheen);R(x-5,h,2,1,shine)
     R(x-3,h+1,3,1,sheen)
     R(x+1,h,2,1,sheen)
     if(kind!=='crop'&&!cap){
       span(right,right+2,-6,mid)
       span(right-1,right,-5,hc)
       span(right-3,right-2,-4,sheen)
       span(right-5,right-3,-3,mid)
     }
     if(kind==='part'){
       span(1,2,-6,low);span(0,1,-5,mid);span(-2,-1,-4,sheen)
       span(-4,-2,-3,sheen);span(-5,-4,-2,sheen)
       span(3,5,-5,sheen);span(5,6,-4,mid)
     }
     if(kind==='crop'){
       for(let i=-5;i<=4;i+=3)span(i,i+1,-2+abs(i)%2,mid)
       span(-3,-1,-5,sheen);span(1,2,-6,sheen)
     }
     if(kind==='wave'){
       span(-6,-5,-2,sheen);span(-5,-4,-3,sheen)
       span(-1,2,-5,sheen);span(1,3,-4,shine)
       span(1,4,-3,mid);span(4,5,-2,hc)
     }
     if(kind==='bun'){
       const u=back?-1:-5,v=top-y+4
       lock(u,v,4,4)
       span(u-2,u+2,v+2,accent);span(u-1,u,v+1,hi(accent))
     }
     if(long||kind==='plait'){span(-7,-5,-2,accent);span(-6,-6,-2,ivory)}
   }
   if(kind==='headset'){
     for(let i=-7;i<=7;i++)R(x+i,max(2,y-1-round(sqrt(49-i*i))),1,2,0x253854)
     for(let i of [-1,1])if(!side||i===-dx){
       ball(x+7*i,y+2,3,4,0x2e79c6)
       R(x+7*i-1,y+1,2,3,ivory);R(x+7*i-1,y+1,1,1,0x5fa5dd)
     }
   }
   if(cap){
     const c=kind==='brim'?0xffc755:accent
     for(let j=top;j<=y-2;j++){
       const t=j-top,w=[3,5,6,7,7,7,7,7][t]??7
       R(x-w,j,2*w+1,1,dark(c,.38))
       R(x-w,j,2*w-2,1,c)
       R(x-w+1,j,2,1,hi(c,.25))
       if(t===1)R(x-w+1,j,5,1,hi(c,.5))
     }
     if(!back){
       const bx=x+dx*4
       R(bx-6,y-2,14,2,dark(c,.6));R(bx-6,y-2,13,1,c)
       R(x+dx*3-1,y-6,3,3,ivory);dot(x+dx*3,y-5,c)
       R(bx-6,y-2,4,1,hi(c,.42))
     }else{
       R(x-3,y-4,7,3,mid);R(x-3,y-2,7,1,c);dot(x-2,y-2,ivory)
     }
     if(kind==='brim'){R(x-7,y-4,15,2,0xc75a23);R(x-10,y-2,21,2,0xfda33e);R(x-9,y-2,19,1,0xffeea3)}
   }
   if(back)plait(-dx*3)
 }
 if(sit&&frame===2){
   // Rest the open book in both palms. Two distinct slopes make the
   // spine readable even when only the upper half clears a bench arm.
   patch(X-7,Y+28,18,9,0x254967)
   for(let j=-7;j<=7;j++){
     const v=Y+28+floor((7-abs(j))/3)
     R(X+1+j,v,1,5,j<0?0xe4ce9d:j>0?ivory:0xae7f59)
     if(abs(j)>1&&abs(j)<6)for(let i of [1,3])dot(X+1+j,v+i,0xad865f)
   }
   for(let i of [-1,1])R(X+7*i,Y+32,2,3,sk)
 }
 if(counter){
   // Chopsticks follow the right hand from bowl to mouth. Only a sliver
   // of the cheek and ear is visible from the street side of the counter.
   const i=frame-3,fx=X+[13,12,10,12][i],fy=Y+[27,22,17,21][i]
   const tip=[11,10,7,9][i]
   for(const q of [-1,1])bar(fx+4,fy-5+q,X+tip,fy+3+q,0,0xe0be7f)
   if(i===1||i===2){
     R(X+tip,fy+3,1,6,0xffe68d)
     R(X+tip+2,fy+4,1,3,0xe5ab58)
   }
   R(X+4,Y+12,2,4,sk)
 }
 if(sit&&frame<2||act&&frame===0){
   let u=frame===1&&sit||act?X+5:X-1,v=frame===1&&sit||act?Y+16:Y+27
   R(u,v,6,6,ivory);R(u+1,v+6,4,1,0xf1cf9d)
   R(u,v+2,6,3,teal);R(u+1,v+2,2,2,0x52ae8a)
   R(u+5,v,1,5,0x997254)
   R(u-1,v-1,8,2,0x553537);R(u,v-1,4,1,0xbb8770)
   R(u-1,v+4,3,2,sk);dot(u,v+4,hi(sk,.36))
 }
 if(act&&frame>=4&&frame<=6){
   const ax=X-7,ay=Y+27-(frame-4)*6
   patch(ax-6,ay-3,13,8,0x191d36);R(ax-5,ay-4,5,2,0x596782)
   R(ax-5,ay-2,8,5,0x5095ac);R(ax-4,ay-1,6,2,0x9becd9)
   R(ax-2,ay,2,2,0x295f76);R(ax+3,ay+1,2,1,0x67929f)
   R(ax+4,ay-1,1,1,0xff664a)
   for(let i of [-1,1])R(ax+i*6,ay,2,3,sk)
 }
 if(act&&frame===7){
   // Only the still portrait holds a fixed V sign. Wave fingers travel with the wrist.
   if(waveStep<0){
     R(X+11,Y+3,1,4,sk);R(X+14,Y+3,1,4,sk);R(X+11,Y+6,4,3,hi(sk,.13))
   }
   R(X-2,Y+16,4,1,dark(sk,.65));R(X-1,Y+17,2,1,0xd6555c)
 }
 if(act&&(frame===10||frame===11)){
   const sip=frame===11,u=sip?X+5:X+11,v=sip?Y+16:Y+25
   for(let j=0;j<9;j++){
     const off=sip?round(j*.68):0
     R(u-2+off,v+j,5,1,ink)
     R(u-2+off,v+j,4,1,j===0||j===8?ivory:j===3||j===4?0xe0e5c0:0x109bbc)
     if(j===1||j===2)dot(u-1+off,v+j,0x79e7e7)
   }
   R(u-2+(sip?2:0),v+5,4,2,sk)
 }
 if(act&&frame===1){
   patch(X-1,Y+10,13,8,ink);R(X+1,Y+10,9,1,0x8998af)
   disk(X+6,Y+14,3,3,0x5b85a4);disk(X+6,Y+14,2,2,0x1e354f)
   R(X+5,Y+12,2,1,ivory);dot(X+4,Y+13,0xa0e1ed)
   R(X-1,Y+14,2,3,sk);R(X+10,Y+14,2,3,sk)
 }
 if(act&&frame===3){
   patch(X+3,Y+23,6,9,ink);R(X+4,Y+24,4,6,0x83d9ea)
   R(X+4,Y+24,4,2,0x3693aa);R(X+5,Y+27,3,1,ivory)
   dot(X+6,Y+30,ivory);R(X+3,Y+27,2,2,sk)
 }
 const out=p.slice()
 for(let j=1;j<63;j++)for(let i=1;i<63;i++){
   let k=j*64+i
   if(!p[k]&&(p[k-1]||p[k+1]||p[k+64]||p[k-64]))out[k]=ink
 }
 return out
}
return {pose,count,frames}
})()
