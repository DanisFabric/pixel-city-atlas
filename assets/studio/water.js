'use strict'
// Fixed palette slots let one lossless daylight plate carry all three skies.
// Groups are the harbor, park lakes, tidal flats, ponds and reflected lights.
const Water=(()=>{
 const palettes=[
  [0x1e7098,0x237ca0,0x288aa6,0x2d99ad,0x35aab4,0x4ebdb9,0x72ccc0,0x418f9c,0x23647d,0x185574,
   0x238890,0x2a999a,0x33a69e,0x47b4a2,0x64c3ac,0x4b9b8d,0x317778,0x235f6b,
   0x247eac,0x2892b5,0x30a5ba,0x39babe,0x53ccc1,0x74d6c2,0x9ddfbe,0x408384,
   0x3a9387,0x58bfc5,0xe9cb86,0x8ccbd0,0x4e9b94,0x96b6a1],
  [0x41557e,0x4a6089,0x566d94,0x697998,0x8389a3,0x9b93a0,0xbd9e9c,0x79677b,0x524d69,0x323e61,
   0x526984,0x5e788f,0x6b8593,0x87969a,0xa69f96,0x827979,0x536373,0x3c5064,
   0x4c5c8d,0x596997,0x68799d,0x7d86a0,0x96919f,0xbca09e,0xe1b795,0x6b677b,
   0x65797c,0xa0908e,0xffb55e,0xa9def0,0x779494,0xaa8388],
  [0x10264c,0x122e56,0x153660,0x193f68,0x1e4971,0x255779,0x306481,0x203e61,0x122947,0x0e2040,
   0x102e50,0x12395c,0x174265,0x1c4a69,0x24586e,0x173e59,0x122e49,0x0c2036,
   0x132d59,0x163560,0x184167,0x1b4a70,0x265579,0x326488,0x437891,0x193853,
   0x153e54,0x397296,0xffb757,0x81c8ed,0x54aca7,0x334667]
 ]
 const {abs,max,min,sin,cos,PI,floor,round,imul}=Math
 const pack=c=>(255<<24)|(c>>>16)|(c&0xff00)|((c&255)<<16)
 const inks=palettes.map(a=>a.map(pack))
 function blend(c,d,k){
   // Integer coverage 0..256, in the compositor's native ABGR order.
   k|=0
   const r=c&0xff00ff,g=c&0xff00
   return 0xff000000|((r+((((d&0xff00ff)-r)*k)>>8))&0xff00ff)|((g+((((d&0xff00)-g)*k)>>8))&0xff00)
 }
 function light(c,slot,m){
   const other=inks[m][slot]
   if(slot===28||slot===29)return blend(other,inks[m][4],m===2?63:112)
   if(slot===30)return blend(inks[m][0],other,m===2?129:104)
   if(slot===31)return blend(c,other,m===2?220:138)
   const base=inks[0][slot]
   if((base|0)===(c|0))return other
   const r=c&255,g=c>>8&255,b=c>>16&255
   const k=m===1?.59:.35
   const ch=(v,n)=>min(255,max(0,(other>>n&255)+k*(v-(base>>n&255))))
   return 0xff000000|ch(r,0)|(ch(g,8)<<8)|(ch(b,16)<<16)
 }
 // A tile indexes its wet intervals once. Dry blocks have no wave cost.
 function chart(tile,size){
   if(tile.wet)return tile.wet
   const starts=new Uint32Array(size+1),edges=[]
   for(let y=0;y<size;y++){
     starts[y]=edges.length
     let start=-1,calm=0
     for(let x=0,p=y*size;x<size;x++,p++){
       const wet=(tile.light[p]&7)===4
       const slow=wet&&tile.z[p]>=3?1:0
       if(start>=0&&(!wet||slow!==calm)){
         edges.push(start,x,calm)
         start=-1
       }
       if(wet&&start<0){start=x;calm=slow}
     }
     if(start>=0)edges.push(start,size,calm)
   }
   starts[size]=edges.length
   return tile.wet={starts,edges:Uint16Array.from(edges)}
 }
 function hash(x,y){
   let n=imul(x,0x1f1f1f1f)^imul(y,0x35a3f455)
   n=imul(n^(n>>>16),0x7feb352d)
   n=imul(n^(n>>>15),0x846ca68b)
   return (n^(n>>>16))>>>0
 }
 // Two superposed currents at different scales. Tables are periodic in
 // world space, so camera motion and tile changes never reset their phases.
 const NX=1024,NY=512
 function field(octaves,seed){
   const grid=new Float32Array(NX*NY)
   for(const [w,h,weight] of octaves){
     const r=NX/w,s=NY/h,noise=new Float32Array((r+1)*(s+1))
     for(let y=0;y<=s;y++)for(let x=0;x<=r;x++)
       noise[y*(r+1)+x]=(hash(x%r+seed,y%s+seed)/2147483648-1)*weight
     for(let y=0,j=0;y<NY;y++){
       const f=(y%h)/h,q=f*f*(3-2*f),row=floor(y/h)*(r+1)
       for(let k=0;k<r;k++){
         const a=noise[row+k]*(1-q)+noise[row+r+1+k]*q
         const b=noise[row+k+1]*(1-q)+noise[row+r+2+k]*q
         for(let i=0;i<w;i++){
           const v=i/w
           grid[j++]+=a+(b-a)*v*v*(3-2*v)
         }
       }
     }
   }
   return Int8Array.from(grid,v=>round(v))
 }
 let swell,chop
 function prepare(){
   if(swell)return
   swell=field([[64,32,24],[32,8,21],[16,4,18],[8,2,12],[4,1,9]],491)
   chop=field([[32,16,14],[16,4,15],[8,2,15],[8,1,13],[4,1,13]],192)
 }
 const colorSets=[
  [0x11446d,0x70d9d8,0xaeefe5,0xfffddb,0xafe4ca],
  [0x303566,0xe2a2a2,0xffbb86,0xffefb5,0xff955d],
  [0x070f32,0x497fb0,0x74afcf,0xd6f1ff,0x6396bc]
 ].map(a=>a.map(pack))
 function stroke(dst,mask,x,y,n,w,h,c,f){
   if(y<0||y>=h||x>=w||x+n<=0)return
   for(let i=y*w+max(0,x),end=y*w+min(w,x+n);i<end;i++)
     if((mask[i]&7)===4)dst[i]=blend(dst[i],c,f)
 }
 function paint(frame,t,m,scene){
   const {dst,src,mask,spans,w,h,l,top}=frame
   if(!spans.length)return
   prepare()
   const [dark,pale,foam,spark,gold]=colorSets[m]
   const x0=scene.sunX??0
   const phase=t*.92
   const pitch=w*h>4600000?8:4
   for(let n=0;n<spans.length;n+=4){
     const y=spans[n],lo=spans[n+1],end=spans[n+2],wy=y+top
     const line=y*w,band=wy>>1,calm=spans[n+3]
     const a=phase*(calm?2.6:4.4)+2*sin(wy*.021+t*.37)
     const b=phase*(calm?1.4:2.9)+1.8*cos(wy*.039-t*.34)
     const a0=floor(a),b0=floor(b),fa=a-a0,fb=b-b0
     const i=(band&511)<<10,j=((band+39)&511)<<10
     const skew=round((sin(band*.68+phase*1.72)*4+sin(band*.26-phase*1.07)*4+sin(wy*.84+phase*2)*1.9)*(calm?.54:1))
     const sun=x0+104*sin(wy*.008)+24*sin(wy*.24+t*.9)+87*cos(wy*.003)
     for(let x=lo;x<end;){
       const X=x+l,k=X>>2,u=k+a0,v=k-b0
       const p=swell[i+(u&1023)],q=chop[j+(v&1023)]
       const f=p+(swell[i+((u+1)&1023)]-p)*fa
       const g=q+(chop[j+((v-1)&1023)]-q)*fb
       const value=f+g,off=skew+((g*.13)|0)
       const idx=line+x+off
       let c=src[(x+off>=0&&x+off<w&&(mask[idx]&7)===4)?idx:line+x]
       const amp=calm?.69:1
       if(value< -14)c=blend(c,dark,amp*(value< -49?65:value< -33?41:22))
       else if(value>10)c=blend(c,pale,amp*(value>53?70:value>35?41:value>23?25:12))
       const focal=abs(X-sun)
       if(m===1&&focal<850){
         const k=1-focal/850
         const amount=k*k*min(168,max(0,79+g*1.85+f))
         c=blend(c,gold,amount)
         if(value+56*k>66)c=blend(c,spark,min(223,(value+56*k-66)*4))
       }
       if(g>27&&value>27){
         const k=min(178,(g-27)*3+(value>52?30:0))
         c=blend(c,foam,k*amp)
       }
       const z=min(end,x+pitch-(X&(pitch-1)))
       for(let e=line+x;e<line+z;e++)dst[e]=c
       x=z
     }
   }
   // Broken wind crests. A wavelet grows sideways, briefly catches light,
   // then shrinks. The small companion crests move at the same speed.
   for(let cy=floor((top-12)/19);cy<=floor((top+h+12)/19);cy++){
     for(let cx=floor((l-56)/64);cx<=floor((l+w+56)/64);cx++){
       const s=hash(cx,cy),x=cx*64+(s&63)-l,y=cy*19+(s>>>6)%19-top
       if(y< -7||y>h+7)continue
       const tag=mask[min(h-1,max(0,y))*w+min(w-1,max(0,x))]
       if((tag&7)!==4)continue
       const kind=tag>>3,calm=kind>=10&&kind<=17||kind===26
       const k=sin(t*(.83+(s>>16&15)*.043)+(s>>>13&1023)*.043)
       if(k< -.18)continue
       const power=(k+.18)*.84
       const X=x+round(sin(t*.83+(s&1023))*9),d=2+round((6+(s>>>18&15))*power)
       const opacity=power*(calm?99:m===2?91:149)
       stroke(dst,mask,X-(d>>1),y,d,w,h,foam,opacity)
       stroke(dst,mask,X-2,y+1,d>>1,w,h,dark,opacity*.68)
       if((s&7)<4){
         stroke(dst,mask,X+(d>>1)+3,y-1,1+(d>>2),w,h,foam,opacity*.91)
         stroke(dst,mask,X-d,y+4,d>>1,w,h,pale,opacity*.8)
       }
       if((s&31)===4&&power>.57){
         const f=(power-.57)*2.32
         stroke(dst,mask,X-3,y,7,w,h,spark,233*f)
         if(f>.65&&!calm){
           for(let j=-3;j<=3;j++)stroke(dst,mask,X,y+j,2,w,h,spark,193*f)
           stroke(dst,mask,X-1,y-1,3,w,h,spark,200*f)
         }
       }
     }
   }
   if(m)lamps(frame,t,m,scene)
 }
 function lamps({dst,mask,w,h,l,top},t,m,scene){
   const gold=pack(0xff9c38),sun=pack(0xffda76),cream=pack(0xfff5bb)
   for(const lamp of scene.lights){
     const [a,b,r,type,z]=lamp
     if(type!==0||z<35)continue
     const x=round(a-l),y=round(b+2*z-top)
     if(x< -68||x>w+68||y< -145||y>h+145)continue
     const torch=scene.torch&&a===scene.torch[0]&&b===scene.torch[1]
     if(torch&&r<80)continue
     const len=torch?137:min(79,z*.86),radius=torch?26:12
     for(let j=-floor(len*.64);j<=len;j++){
       const Y=y+j
       if(Y<0||Y>=h)continue
       const f=max(0,1-abs(j<0?j*1.56:j)/len)
       const ripple=sin(j*.31+a+t*1.8)+.52*sin(j*1.07+t*2.4)
       const u=x+round(ripple*(5+(1-f)*9)+sin(j*.093-t)*6)
       const q=f*(m===1?.54:1)*(torch?1:.81)
       const half=round(radius*(.84+.27*ripple+.3*f))
       for(let i=-half;i<=half;i++){
         const X=u+i
         if(X<0||X>=w)continue
         const p=Y*w+X
         if((mask[p]&7)!==4)continue
         const k=(1-abs(i)/half)*q
         dst[p]=blend(dst[p],gold,k*(ripple>0?159:84))
       }
       if(j%3===0&&ripple>-.79){
         const n=round(half*(.43+.4*sin(j*2+t)+.48*f))
         stroke(dst,mask,u-(n>>1),Y,n,w,h,ripple>.5?cream:sun,min(253,304*q))
       }
     }
   }
 }
 // Read the visible hull column by column, after it has been depth-tested.
 // Project down from the waterline, splitting the reflection into moving
 // horizontal bands. No offscreen buffer or duplicate boat model is needed.
 function hull({dst,mask,w,h,l,top},z,terrain,x,y,t,m,speed){
   const mid=round(y),left=max(0,round(x)-196),right=min(w,round(x)+196)
   const bottom=min(h-1,mid+103),low=max(0,mid-96)
   const shade=pack(m===2?0x07122b:0x0c3d56)
   const edge=pack(m===2?0x77a2bc:m?0xffdb9e:0xc0fff1)
   for(let u=left;u<right;u++){
     let v=bottom
     while(v>=low){
       const at=v*w+u
       if(z[at]>terrain[at]&&z[at]<36)break
       v--
     }
     if(v<low)continue
     const swell=sin((u+l)*.15+t*3.1)+cos((u+l)*.059-t*2.7)
     const length=min(h-v-1,round(93+swell*9))
     for(let j=1;j<=length;j++){
       const row=v+j,phase=row+top
       const i=row*w+u
       if((mask[i]&7)!==4||z[i]>terrain[i])continue
       const q=sin(.61*phase+t*2.2)+.52*cos(1.43*phase-t*2.8)
       const d=round(q*(2+j*.12)+sin(phase*.29-t)*4)
       const sy=v-round(j*1.27+q*(1+j*.076)),sx=u+d
       const src=sy*w+sx
       let c=dst[i]
       if(j<26)c=blend(c,shade,(1-j/26)*(142+13*swell))
       if(sy>=0&&sy<h&&sx>=0&&sx<w&&z[src]>terrain[src]){
         const tone=dst[src]
         const lamp=m&&((tone&255)>180||(tone>>8&255)>154)
         const f=1-j/(length+1)
         const strength=(lamp?175:109)*(.78+.21*q)*f
         c=blend(c,tone,strength)
       }
       if(j<3&&swell>.26)c=blend(c,edge,(swell-.26)*(27+speed*83))
       dst[i]=c
     }
   }
 }
 // Foam is shed from both quarters and carried outwards along the
 // historical course. Waves keep drifting once the ship has slowed down.
 function wake({dst,mask,w,h,l,top},pose,t,m){
   const bright=pack(m===2?0x81b8d8:m===1?0xffebc6:0xe2fff6)
   const sea=pack(m===2?0x4d8db2:m===1?0xe4bdad:0x70d6d7)
   const wash=pack(m===2?0x39618c:m===1?0xc29d92:0x45aebc)
   const previous=[]
   for(let j=0;j<=117;j++){
     const f=j/117,age=2.48*f,s=pose(t-age)
     const speed=min(1,s.speed/138)
     if(speed<.018)continue
     const u=cos(s.heading),v=sin(s.heading),a=s.a-u*110,b=s.b-v*110
     const strength=speed*(1-f)*(1-f*.46)
     const trail=age-t
     for(let k=0;k<9;k++){
       const side=k&1?-1:1,n=k>>1
       const chop=sin(trail*13+k*33+f*6)+cos(trail*27-k*7)
       const crest=n<2
       const width=crest?35+f*125*speed-n*(13+21*f):n===2?27+f*26:n===3?14+f*9:0
       const r=side*width+chop*(2+f*4)+sin(trail*68+k*7)*(crest?3:9)
       const x=a-b-(u+v)*r-l,y=(a+b+(u-v)*r)*.5-top
       const prev=previous[k]||[x,y]
       const count=min(10,max(1,round(max(abs(x-prev[0])/5,abs(y-prev[1])/2))))
       const power=clamp01(.56+.29*chop+.17*sin(f*78+k))
       for(let i=1;i<=count;i++){
         const px=round(prev[0]+(x-prev[0])*i/count),py=round(prev[1]+(y-prev[1])*i/count)
         const extent=round((crest?10:16)+5*power)
         for(let h0=-2;h0<=2;h0++)stroke(dst,mask,px-extent,py+h0,extent*2,w,h,wash,strength*(crest?56:37))
         stroke(dst,mask,px-7,py,14,w,h,sea,strength*(crest?128:90))
         if(power>.21)stroke(dst,mask,px-4,py-1,round(2+10*power),w,h,bright,strength*power*(crest?230:162))
         // Short-lived foam fragments drift across the smoother wake.
         const fleck=hash(floor(trail*46),k)
         for(let b=0;b<3;b++){
           const bits=fleck>>>(b*9)
           stroke(dst,mask,px+(bits&15)-8,py+((bits>>4)&15)-7,2+(bits>>8&3),w,h,bright,strength*(crest?156:113))
         }
       }
       previous[k]=[x,y]
     }
   }
 }
 function clamp01(x){return max(0,min(1,x))}
 // Three receding fronts with a bright lip and a quieter trailing trough.
 // Keep the origin in world space. A wake is clipped at the real shoreline.
 function ripple({dst,mask,w,h},x,y,t,m,radius){
   if(t<0||t>2.25)return
   const [dark,,crest,spark]=colorSets[m]
   for(let n=0;n<3;n++){
     const age=(t-n*.18)/1.83
     if(age<0||age>=1)continue
     const strength=(1-age)**1.24*(1-.18*n)
     const r=3+radius*(1.45*age-.45*age*age)
     const steps=round(22+r*2.3)
     for(let j=0;j<steps;j++){
       const a=j*2*PI/steps
       const q=sin(9*a+t*2)+cos(16*a-t*3)
       if(q+1.1<age*1.85)continue
       const d=r+q*age*1.1
       const u=round(x+cos(a)*d),v=round(y+sin(a)*d*.49)
       const light=q>.6?spark:crest
       stroke(dst,mask,u-1,v+1,3,w,h,dark,93*strength)
       stroke(dst,mask,u-1,v,3,w,h,light,175*strength)
     }
   }
   if(t<.45){
     const f=t/.45
     for(let k=0;k<7;k++){
       const a=k*2.4
       const u=round(x+cos(a)*f*21),v=round(y+sin(a)*f*9-(8+k*2)*sin(PI*f))
       stroke(dst,mask,u,v,2,w,h,spark,221*(1-f))
       stroke(dst,mask,u,v+1,2,w,h,crest,148*(1-f))
     }
   }
 }
 return {palettes,light,chart,paint,blend,stroke,hull,wake,ripple}
})()
