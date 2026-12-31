const Vehicles=(()=>{
// Body stations run from the tail to the nose. Keep both the front and
// rear views in world coordinates, so lighting and depth stay consistent.
const {face,line,dark,lit,neon,ink,box,wall}=Pixel
const {sin,cos,PI}=Math
const rubber=0x202035,chrome=0xdbe6ec
// Roofline, belt height, rear and front glazing, roof length and pillars.
const profiles={
  sedan:[39,24,-37,25,-20,9,-4],
  sport:[35,22,-41,23,-20,5,-7],
  hatch:[41,25,-45,27,-33,10,-4],
  suv:[46,28,-46,26,-37,11,-4],
  van:[54,28,-47,32,-43,20,0],
  pickup:[45,28,-14,22,-11,9,1]
}
const models=['suv','sport','sedan','hatch','pickup','van','sedan','suv','hatch','sport','sedan','van']
function car(c,reverse,id){
 const model=models[id]
 const [roof,belt,rear,front,back,top,post]=profiles[model]
 const suv=model==='suv',van=model==='van',truck=model==='pickup',sport=model==='sport'
 const tall=van||truck||suv,sgn=reverse?-1:1,wt=van?17:15
 const nose=belt-(tall?4:6),tail=belt-2,rock=tall?8:6
 const paint=dark(c,.12),shade=dark(c,.32),litEdge=lit(c,.48)
 const P=([x,y,z])=>[x*sgn,y,z],F=(verts,t)=>face(verts.map(P),t)
 const L=(a,b,t,w=1)=>line(P(a),P(b),t,w)
 const panel=(l,r,b,t,y,k)=>F([[l,y,b],[r,y,b],[r,y,t],[l,y,t]],k)
 // Cross-sections give the bumpers a tapered footprint and separate the
 // bright character line, the doors, the lower sill and the bevelled hood.
 const sections=[[-50,15,tail],[-47,20,tail+1],[-40,21,belt],[-24,21,belt],[20,21,belt],[32,21,belt-1],[43,20,nose+2],[49,17,nose],[50,13,nose-1]]
 const section=([x,w,h])=>[[x,w-2,rock],[x,w,rock+2],[x,w,h-7],[x,w,h-3],[x,w-1,h-1],[x,w-4,h],[x,0,h+1]]
 const far=([x,y,z])=>[x,-y,z]
 for(let i=1;i<sections.length;i++){
   const a=section(sections[i-1]),b=section(sections[i])
   const colors=[rubber,shade,paint,c,lit(c,.33),lit(c,.18)]
   for(let j=0;j<colors.length;j++){
     const points=[a[j],b[j],b[j+1],a[j+1]]
     const col=colors[j]
     F(points,i===1||i===8?dark(col,.23):col)
     F(points.map(far),j===5?lit(c,.26):dark(col,.23))
   }
 }
 for(const i of [0,sections.length-1]){
   const end=section(sections[i])
   F([...end,...end.slice().reverse().map(far)],shade)
 }
 // Underside and the far tires seen below the bumper.
 for(const x of [-32,31]){
   for(const y of [-16,19])wheel(x*sgn,y,tall?9:8,false)
 }
 panel(-37,37,5,10,13,rubber)
 for(let s of [-1,1]){
   L([front,s*12,belt+1],[44,s*11,nose+3],litEdge)
   L([front,s*13,belt+1],[44,s*12,nose+3],dark(c,.1))
 }
 // The bed of a pickup sits below its two raised side rails.
 if(truck){
   F([[-46,-17,29],[-13,-17,29],[-13,17,29],[-46,17,29]],rubber)
   for(let y=-13;y<14;y+=5)L([-43,y,29],[-14,y,29],0x494856,2)
   for(const s of [-1,1])L([-46,17*s,30],[-13,17*s,30],litEdge,2)
 }
 // Windows. Interpolate both sill width and roof rake on the sloping panes.
 const glass=0x214363,sky=0x578ba9
 for(const end of [0,1]){
   const lo=end?front:rear,hi=end?top:back
   const pos=(s,t)=>[lo+(hi-lo)*t,s*(19+(wt-19)*t),belt+(roof-belt)*t]
   const band=(a,b,t,u,col)=>F([pos(a,t),pos(b,t),pos(b,u),pos(a,u)],col)
   band(-1,1,0,1,c)
   band(-.94,.94,.02,.98,rubber)
   band(-.86,.86,.12,.91,end?0x325d7b:glass)
   band(-.86,.86,.58,.91,end?sky:0x366681)
   for(let s of [-.54,-.30,.55]){
     const w=s===-.54?.16:.05
     F([pos(s,.13),pos(s+w,.13),pos(s+.23+w,.9),pos(s+.23,.9)],end?0x93c6d8:0x5e91a9)
   }
   if(end)L(pos(-.73,.15),pos(.24,.15),0x253750)
   if(!end&&(suv||van))L(pos(-.54,.2),pos(.15,.24),0x1e2d41,2)
 }
 // Side glass, individual door frames, swept A and C pillars.
 const side=(x,t)=>[x,19.6+(wt-19.6)*t,belt+(roof-belt)*t]
 const pane=(a,b,d,e,t,u,k)=>{
   const A=v=>side(a+(d-a)*v,v),B=v=>side(b+(e-b)*v,v)
   F([A(t),B(t),B(u),A(u)],k)
 }
 pane(rear,front,back,top,0,1,c)
 pane(rear+3,front-2,back+2,top-2,.04,.96,rubber)
 const left=rear+5,lTop=back+4,right=front-4,rTop=top-3
 for(const [a,b,d,e] of [[left,post-2,lTop,post-2],[post+1,right,post+1,rTop]]){
   pane(a,b,d,e,.14,.86,glass)
   pane(a,b,d,e,.58,.86,0x397190)
   pane(a,b,d,e,.77,.86,sky)
   pane(a+1,a+4,d+5,d+8,.16,.83,0x5087a1)
 }
 if(van||suv)L(side(-25,.08),side(-25,.9),rubber,2)
 L(side(back,.98),side(top,.98),litEdge)
 L([rear,20,belt-1],[front,20,belt-1],litEdge)
 for(let x of [post,19,...(truck?[-13]:[-23])]){
   panel(x,x+1,rock+2,belt-1,21.5,shade)
 }
 panel(-19,19,rock+2,rock+4,21.25,tall?ink:shade)
 for(const x of (sport||truck?[post+3]:[post+3,-22])){
   panel(x,x+5,belt-6,belt-4,21.4,dark(c,.56))
   L([x,22,belt-4],[x+4,22,belt-4],chrome)
 }
 // Crown and panoramic glass, or fluted van roof.
 F([[back,-wt,roof],[top,-wt,roof],[top,wt,roof],[back,wt,roof]],lit(c,.29))
 F([[back+3,-wt+2,roof+1],[top-2,-wt+2,roof+1],[top-2,wt-2,roof+1],[back+3,wt-2,roof+1]],lit(c,.18))
 if(suv||sport||id===6){
   F([[back+5,-12,roof+2],[top-2,-12,roof+2],[top-2,12,roof+2],[back+5,12,roof+2]],rubber)
   F([[back+6,-11,roof+2],[top-4,-11,roof+2],[top-4,11,roof+2],[back+6,11,roof+2]],0x30506b)
   L([back+7,10,roof+2],[top-5,-4,roof+2],0x54728a,2)
 }
 if(suv)for(let y of [-14,14]){
   L([back+4,y,roof+2],[top-5,y,roof+2],rubber,2)
   L([back+5,y,roof+3],[top-6,y,roof+3],chrome)
 }
 if(van)for(let y of [-12,-6,0,6,12])L([back+5,y,roof+2],[top-8,y,roof+2],litEdge)
 for(const s of [-1,1]){
   L([front-8,16*s,belt+1],[front-6,24*s,belt+5],ink,2)
   box((front-6)*sgn-3,23*s-2,belt+3,6,4,4,lit(c,.4),paint,reverse?sky:shade)
 }
 // Bumper, license plate recess, lights wrapping around both corners.
 const h=reverse?tail:nose
 const trim=(l,r,z,w,col,x=50.35)=>wall(1,x,-l,z,r-l,w,col)
 trim(-16,16,rock,3,0x28293a)
 trim(-12,12,rock+3,3,rubber)
 if(!reverse){
   trim(-9,9,h-6,5,ink)
   trim(-8,8,h-5,1,0x738493)
   trim(-2,2,h-5,3,chrome)
 }else{
   trim(-12,12,h-5,2,dark(c,.57))
   trim(-2,2,h-3,2,chrome)
 }
 for(let d of [-1,1]){
   // The visible fascia already faces the camera, independent of travel.
   const at=(x,y,z)=>[x,d*y,z]
   const lamp=reverse?0xe52526:0xfdf8cf
   const cover=(lo,hi,z,t,k)=>{
     face([at(51,lo,z),at(49,hi,z),at(49,hi,t),at(51,lo,t)],k)
     if(d>0)face([at(49,hi,z),at(44,20,z+2),at(44,20,t+2),at(49,hi,t)],k)
   }
   cover(8,18,h-7,h,rubber)
   cover(9,18,h-6,h-1,lamp|neon)
   cover(9,18,h-3,h-2,(reverse?0xff9f77:0xffffff)|neon)
   if(!reverse&&d>0)face([at(47,20,h-5),at(44,21,h-4),at(44,21,h),at(47,20,h-1)],neon|0xffb23c)
 }
 trim(-5,5,rock+3,4,0xe3e5dc,51)
 trim(-3,3,rock+4,1,0x607486,51)
 // Separate arches and machined wheel faces.
 for(const x of [-32,31])wheel(x*sgn,21.4,tall?9:8,true,paint)
}
function wheel(x,y,r,near,paint){
 const h=r*1.17
 function oval(rx,ry,delta,c,top=false){
   const p=[]
   for(let k=0;k<(top?13:24);k++)p.push([x+rx*cos(k*PI/12),y+delta,h+ry*sin(k*PI/12)])
   face(p,c)
 }
 if(!near){oval(r,h,0,rubber);return}
 oval(r+2.4,h+2.4,0,dark(paint,.45),true)
 oval(r+1.5,h+1.5,.5,rubber,true)
 oval(r,h,1,0x303143)
 oval(r-1,h-1,1.2,0x1d1e2c)
 oval(r-2.6,h-3,1.6,0xaabac4)
 oval(r-3.6,h-4,1.8,0x465062)
 for(let k=0;k<5;k++){
   let t=2*PI*k/5
   line([x,y+2,h],[x+(r-3)*cos(t),y+2,h+(h-3)*sin(t)],chrome)
 }
 oval(2.1,2.4,2.2,0xc5d0d9)
}
return {car,models}
})()

const Fleet=(()=>{
const {seed,r,int,pick,clamp,rgb,mix,dark,lit,bulb,neon,cold,wave,ink,wstate,init,plot,proj,dot,poly,face,line,flat,wall,box,ellipse,disk,cyl,shade,sprite,letters,label,tau}=Pixel
const {sin,cos,PI,abs,min,max,floor,round,ceil,sqrt}=Math
const {facade}=Buildings
const reds=0xe43e39, white=0xfff6dd
function tire(x,y,c=0x242337){
 for(let [w,h,k] of [[11,12,c],[7,8,0xa7b6c1],[4,5,0x51627a],[2,2,0xf6f2dd]]){
 for(let i=-w;i<=w;i++){
   let m=round(h*sqrt(1-i*i/(w*w)))
   wall(0,x+i,y,12-m,1,m*2+1,k)
 }}
}
const {car}=Vehicles
function transit(train,reverse,coach=false){
 let len=train?244:179,a=-len/2,d=train?52:49,b=-d/2,h=train?115:79
 const f=facade(0,a,-b),g=facade(1,-a,-b)
 let red=train?reds:0x158f9c,base=train?0xe5ded5:0xf9edd4
 box(a+4,b+1,5,len-8,d-2,13,ink)
 box(a,b,12,len,d,h-14,base,base,dark(base,.2))
 f.panel(0,13,len,11,red);f.panel(0,14,len,3,train?0xaa2738:0x1969a2)
 for(let k of train?[22,len-27]:[27,len-42])tire(a+k,-b+1)
 let top=train?[39,78]:[32]
 for(let z of top){
   f.panel(0,z,len,26,ink)
   for(let i=4;i<len-14;i+=20){
    f.panel(i,z+3,16,19,pick([0x336382,0x224870,0x24496a])|bulb)
    f.panel(i+2,z+16,10,4,0x6893a8|bulb)
    f.panel(i+12,z+3,1,14,0x43849e)
   }
 }
 for(let i of train?[28,len-56]:reverse?[]:[67,len-29]){
   f.panel(i,14,26,h-21,red)
   f.panel(i+2,19,22,44,ink)
   for(let j of [3,14]){
    f.panel(i+j,20,10,42,dark(red,.09));f.panel(i+j+1,36,8,22,bulb|0x1c4359)
   }
 }
 if(train){
  f.panel(69,47,100,28,0xe6e3d9)
  f.panel(68,49,104,24,reds)
  f.text(68,54,104,PLAN.railLabel||'',2,white)
 }else{f.panel(0,24,len,4,0x3b75bf);if(PLAN.busLabel)f.text(reverse?47:94,60,56,PLAN.busLabel,2,0x2e6189)}
 box(a-1,b,h-3,len+2,d,4,0xf3ede0,red,red)
 for(let i of [27,len-69])box(a+i,b+10,h+1,42,24,6,0xbec3c4,0x8e9398)
 if(train)for(let i=0;i<12;i++)flat(a+31+i*3,b+12,2,20,h+7,0x6d7583)
 g.panel(0,14,d,h-17,red)
 g.panel(3,32,d-6,h-41,0x233047)
 g.panel(6,36,d-12,h-56,0x305273)
 g.panel(9,h-18,d-18,5,neon|0xffb735)
 g.panel(14,19,d-28,3,white)
 for(let k of [4,d-10])g.panel(k,22,7,4,neon|(reverse?reds:0xfff19f))
 if(!train){
   // A bus has a shaded windshield and mirrors at one end, the engine
   // grille and tail lamps at the other. The doors are on the curb side.
   const P=g.panel
   P(0,10,d,4,ink)
   P(1,13,d-2,2,0x607180)
   P(16,16,d-32,5,0xe3e5d9)
   P(18,18,d-36,1,0x758091)
   for(const i of [27,len-69]){
     for(let x=0;x<7;x++)flat(a+i+3+5*x,b+13,2,18,h+7,0x798491)
     flat(a+i+3,b+13,35,2,h+7,0xe6e7de)
   }
   if(reverse){
     P(1,27,d-2,h-31,0xdadccd)
     P(4,29,d-8,22,0x2e495a)
     for(let j=0;j<5;j++)P(6,31+4*j,d-12,2,0x64808a)
     P(5,54,d-10,18,ink)
     P(14,57,d-28,12,0x142839)
     g.text(15,60,19,PLAN.busLine||'',1,neon|0xffc45a)
     for(const u of [3,d-8]){
       P(u,15,5,13,ink)
       P(u+1,16,3,4,neon|0xff473b)
       P(u+1,22,3,4,neon|0xff9b3f)
     }
     for(let k=0;k<5;k++)f.panel(len-21,57+k*3,17,1,0x607b86)
   }else{
     P(2,26,d-4,48,0x1d2a40)
     P(4,29,d-8,31,0x386387)
     P(4,51,d-8,9,0x507e9b)
     P(24,29,1,31,ink)
     for(let j of [7,28]){
       line(g.point(j,32,1),g.point(j+10,41,1),ink,2)
       line(g.point(j+5,52,1),g.point(j+8,57,1),0x82adc0)
     }
     g.text(5,64,d-10,PLAN.busLine||'',1,neon|0xffc34c)
     for(let i of [4,d-12])P(i,18,8,5,neon|0xfff19f)
     for(let side of [0,d]){
       const y=side?d+4:-4
       line(g.point(side,59),g.point(y,59,3),ink,2)
       g.slab(y-2,47,4,13,4,ink)
     }
   }
 }
 if(coach)g.panel(0,4,d,h-2,ink)
}
function cycle(rev,frame){
 // Side-on bicycle coordinates: distance along the road, height, lateral offset.
 const dir=rev?-1:1,t=frame*tau/8
 const project=([x,h,k=0])=>[dir*x-k,(dir*x+k)/2-h]
 const dot=(x,y,c)=>plot(x,y,110,c)
 function disk(p,w,h,c){
   const [x,y]=project(p)
   for(let j=-h;j<=h;j++){
     const m=floor((w+.35)*sqrt(1-(j/(h+.28))**2))
     for(let i=-m;i<=m;i++)dot(x+i,y+j,c)
   }
 }
 function stroke(p,q,r,c){
   const [x,y]=project(p),[u,v]=project(q),steps=max(1,ceil(max(abs(x-u),abs(y-v))))
   for(let i=0;i<=steps;i++){
     const a=x+(u-x)*i/steps,b=y+(v-y)*i/steps
     for(let k=-r;k<=r;k++)for(let j=-r;j<=r;j++)if(k*k+j*j<=r*r+.15)dot(a+k,b+j,c)
   }
 }
 const white=0xfff5db,metal=0x9cb4bb,steel=0x596c84,rubber=0x2b293d
 const framePaint=rev?0x3ad5c9:0xff5f38,skin=rev?0xb36b44:0xf7b476
 const jersey=rev?0x2a8baf:0xe5922a,panel=rev?0x62c4cb:0xffcf54
 const front=[15,10],rear=[-15,10],seat=[-5,24],pedal=[0,10],stem=[11,21]
 // Spokes, rim, tires and a rotating reflector. The wheel is sheared into
 // the road's projection while the helmet stays round.
 for(const [x] of [rear,front]){
    for(let i=0;i<6;i++){
      const a=t*.5+i*tau/6
      stroke([x,10],[x+cos(a)*8,10+sin(a)*8.5],0,0x718396)
    }
    for(const [r,c] of [[10,rubber],[9,rubber],[8,metal]]){
      for(let j=0;j<100;j++){
        const b=tau*j/100
        const [u,v]=project([x+r*.91*cos(b),10+r*sin(b)])
        dot(u,v,c)
      }
    }
    disk([x,10],2,2,steel);disk([x,10],1,1,white)
    disk([x+cos(t*.75)*7,10+sin(t*.75)*7],1,1,0xffb738)
 }
 const bob=sin(2*t)*.6
 function leg(d){
   const hip=[-4,26+bob,d*2.5],ankle=[-1+d*cos(t)*4,12-d*sin(t)*4,d*3.2]
   const dx=ankle[0]-hip[0],dy=ankle[1]-hip[1],len=Math.hypot(dx,dy)
   const bend=sqrt(max(0,10.7**2-len*len*.25))
   const knee=[hip[0]+dx/2-dy/len*bend,hip[1]+dy/2+dx/len*bend,3*d]
   const toe=[ankle[0]+4,ankle[1]-1.3,ankle[2]]
   stroke(hip,knee,3,ink);stroke(knee,ankle,2,ink)
   stroke(hip,knee,2,d<0?0x334259:0x485c7c)
   stroke(knee,ankle,1,d<0?0x334259:0x577699)
   stroke(ankle,toe,2,rubber);stroke(ankle,toe,1,d<0?metal:white)
   stroke(pedal,[toe[0]-2,toe[1]-1,d*2],0,steel)
 }
 leg(-1)
 for(const [p,q] of [[rear,seat],[rear,pedal],[pedal,seat],[seat,stem],[pedal,stem],[stem,front]]){
   stroke(p,q,1,ink);stroke(p,q,0,framePaint)
 }
 stroke(seat,[-6,27],1,steel);stroke([-9,27],[-2,27],1,ink)
 disk(pedal,3,3,rubber);disk(pedal,2,2,metal);disk(pedal,1,1,ink)
 stroke(stem,[13,30],1,steel)
 stroke([13,30,-6],[13,30,6],1,rubber)
 disk([15,28],1,1,neon|0xffefa1);disk([-8,24],1,1,neon|0xe83a39)
 const shoulder=[3,38+bob],hand=[13,30,5]
 stroke([3,38,-3],[12,30,-5],3,ink)
 stroke([3,38,-3],[12,30,-5],2,jersey)
 disk([13,30,-5],2,2,rubber)
 stroke([13,30,-6],[13,30,-2],1,steel)
 stroke([-4,28],shoulder,6,ink);stroke([-4,28],shoulder,5,jersey)
 stroke([-2,31],[4,38+bob],3,panel)
 stroke([-7,30],[-2,40+bob],4,ink)
 stroke([-7,30],[-2,40+bob],3,rev?0xbd503b:0x346780)
 stroke([-7,32],[-4,38+bob],1,rev?0xe68146:0x5293a4)
 stroke([-6,34,2],[-4,34,3],0,white)
 leg(1)
 stroke([5,39+bob,3],[7,32,4],3,ink);stroke([7,32,4],hand,2,ink)
 stroke([5,39+bob,3],[7,32,4],2,jersey);stroke([7,32,4],hand,1,skin)
 disk(hand,1,1,rubber)
 const n=47+bob
 stroke([5,40+bob],[6,n-1],2,skin)
 disk([7,n],6,7,ink);disk([7,n],5,6,0x603e37)
 disk([9,n-1,1],4,5,skin);disk([6,n-1,3],1,2,skin)
 if(!rev){
   stroke([7,n+1],[13,n],1,0x252a41)
   stroke([10,n+1],[12,n+1],0,0x95e0fb)
   disk([13,n-2],1,1,skin);stroke([10,n-4],[11,n-4],0,0x873a32)
 }else disk([6,n],5,5,0x593231)
 disk([7,n+4],7,5,ink);disk([7,n+4],6,4,rev?0xf09d2d:0xed5741)
 disk([6,n+6],5,2,white)
 for(let k of [-1,2])stroke([6+k,n+7],[7+k,n+5],0,steel)
 stroke([2,n+4],[14,n+3],1,rubber);stroke([2,n+5],[13,n+4],0,white)
}
function generate(all){
 function save(name,fn){
  const W=370,H=270,X=W/2,Y=185
  init(W,H,-X,-Y);fn()
  let {pic,Z}=wstate,l=W,t=H,w=0,h=0
  for(let i=0;i<pic.length;i++)if(pic[i]){l=min(l,i%W);w=max(w,i%W);t=min(t,floor(i/W));h=max(h,floor(i/W))}
  const width=w-l+1,height=h-t+1
  const data=new Uint32Array(width*height),map=new Uint16Array(data.length)
  for(let y=t;y<=h;y++)for(let x=l;x<=w;x++){
    const i=x+y*W,p=(y-t)*width+x-l
    if(!pic[i])continue
    data[p]=color(!pic[i+1]||!pic[i-1]||!pic[i+W]||!pic[i-W]?0x252940:pic[i])
    const elev=name.startsWith('bike')?max(0,round(Y-y+(x-X)/2)):Z[i]
    map[p]=elev|((pic[i]>>>24)<<8)
  }
  all[name]={x:X-l,y:Y-t,w:width,h:height,data,map}
 }
 for(let j=0;j<16;j++)save('bike'+j,()=>cycle(j>=8,j%8))
 const colors=[0xf8f3e5,0xef443e,0x3683d2,0xfcb536,0x227a80,0x504d68,0xf9eede,0xbcced6,0xa5d0c8,0xfe7c42,0x354976,0xe8e3e0]
 for(let rev of [0,1]){
  colors.forEach((c,i)=>save('c'+(i+12*rev),()=>car(c,rev,i)))
  save('b'+rev,()=>transit(false,rev))
  save('taxi'+rev,()=>{
    car(PLAN.taxiColor??0xffb716,rev,2)
    box(-10,-5,39,20,10,8,0xffcc52,0x212336,ink)
    label(0,-10,5,39,20,'TAXI',1,bulb|white)
  })
 }
}
return {generate,cycle,transit}
})()
