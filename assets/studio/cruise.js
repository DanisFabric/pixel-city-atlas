'use strict'
// A harbor circuit in simulation seconds. Positions, ramp, passenger exchange,
// wake, sound and follow camera all sample this one clock, including on pause.
const Harbor=(()=>{
 const {sin,cos,PI,atan2,min,max,hypot,floor,round}=Math
 const clamp=x=>min(1,max(0,x)),mod=(t,p)=>((t%p)+p)%p
 const dwell=18,times=[0,36,72],cycle=times[2]
 // Two south-facing berths. The hatch must face the pier on arrival.
 function circuit(stops){
   const [[l,y],[r,z]]=stops.map(([a,b])=>[a-94,b])
   return [
     [[l,y],[l+245,y],[(l+r)/2,(y+z)/2+120],[r-200,z],[r,z]],
     [[r,z],[r+178,z],[r+318,z+35],[r+485,z+209],[r+200,z+390],[l-220,y+390],[l-360,y+175],[l-200,y],[l,y]]
   ]
 }
 // Resample the spline by distance so denser waypoints around a bend
 // don't make the boat lurch or cut across the shoreline.
 function position(route,u){
   const j=min(floor(u),route.length-2),q=u-j
   const a=route[max(0,j-1)],b=route[j],c=route[j+1],d=route[min(route.length-1,j+2)]
   const xy=[],tangent=[]
   for(let k=0;k<2;k++){
     const m=(c[k]-a[k])*.5,n=(d[k]-b[k])*.5,v=c[k]-b[k]
     xy.push(b[k]+q*(m+q*((3*v-2*m-n)+q*(m+n-2*v))))
     tangent.push(m+q*(2*(3*v-2*m-n)+q*3*(m+n-2*v)))
   }
   return {xy,tangent}
 }
 function sample(route){
   const dist=[0]
   let prev=route[0]
   for(let j=1;j<=(route.length-1)*40;j++){
     const {xy}=position(route,j/40)
     dist.push(dist[j-1]+hypot(xy[0]-prev[0],xy[1]-prev[1]))
     prev=xy
   }
   return {route,dist}
 }
 let cached,routes
 function pose(stops,t){
   if(stops!==cached){cached=stops;routes=circuit(stops).map(sample)}
   const now=mod(t,cycle),i=now<times[1]?0:1,dt=now-times[i]
   const duration=times[i+1]-times[i]-dwell
   const f=clamp((dt-dwell)/duration),{route,dist}=routes[i]
   const length=dist[dist.length-1],h=.21
   const distance=length*(f<h?f*f/(2*h):f>1-h?1-h-(1-f)**2/(2*h):f-h/2)/(1-h)
   let j=1
   while(j<dist.length-1&&dist[j]<distance)j++
   const u=(j-1+(distance-dist[j-1])/(dist[j]-dist[j-1]))/40
   const {xy,tangent}=position(route,max(0,min(route.length-1,u)))
   const speed=length*clamp(min(f,1-f)/h)/(duration*(1-h))
   const ramp=clamp(min((dt-.36)/1.12,(17.04-dt)/1.12))
   const gate=clamp(min((dt-1.5)*3,(15.86-dt)*3))
   return {a:xy[0],b:xy[1],heading:atan2(tangent[1],tangent[0]),i,dt,now,speed,ramp,gate,
     horn:clamp(min(dt-16.28,17.74-dt)*3),moored:dt<dwell,stop:stops[i],next:stops[(i+1)%2]}
 }
 // At each landing the arriving trio splits left and the waiting line
 // advances on the right. Crossing the hinged section requires a fully
 // extended ramp and a fully retracted gate.
 function passengers(stops,t){
   const list=[]
   for(let i=0;i<stops.length;i++){
     const [a,b,length]=stops[i],age=mod(t-times[i]+20,cycle)-20
     const [end,street,width]=[a+148,b-81-length-58,10]
     for(let j=0;j<3;j++)for(let boarding of [false,true]){
       const clock=boarding?13.1+j*1.12-age:age-(1.95+j*1.09)
       if(clock< -30/39)continue
       const dist=clock*39
       const side=boarding?1:-1
       const pauseAt=150+36*j
       const wait=boarding?min(5,max(0,clock-pauseAt/39)):0
       const d=dist-wait*39
       // Start well inside the cabin, line up with its center door and
       // take a quarter circle to the ramp, walking at constant speed.
       const bend=clamp((d-18)/(11*PI))*PI/2
       const travel=2+22*(1-cos(bend))+max(0,d-18-11*PI)
       const split=clamp((travel-82)/39)
       const lane=side*(15+3*clamp((travel-135)/50))
       const approach=street+side*width,radius=16
       const run=travel-(b-approach-radius),turn=clamp(run/(radius*PI/2))*PI/2
       const x=a-40+min(d,18)+22*sin(bend)+lane*split*split*(3-2*split)
          +radius*(1-cos(turn))+max(0,run-radius*PI/2)
       if(x>end)continue
       const y=b-travel+max(0,run)-radius*sin(turn)
       const z=25-3*clamp((travel-40)/41)-11*clamp((travel-81-length)/40)
       const row=1+round((bend-turn)*4/PI)-side*(split>.19&&split<.81?1:0)
       const id=2+mod(i+(boarding?1:0),2)*10+j*3
       const threshold=d-16
       list.push({a:x,b:y,z,id,i,j,boarding,waiting:wait>0&&wait<5,
         dist:threshold,light:clamp((168-d)/100),inside:threshold<0,
         crossing:b-y>40&&b-y<81,step:floor((boarding?-d:d)*12/32+2400)%12,
         row:mod(row+(boarding?4:0),8)})
     }
   }
   return list
 }
 // Coordinates in a rotating hull frame. The center of the forward
 // boarding platform is 94 units from the center of the hull.
 function local(ship,x,y,z){
   const c=cos(ship.heading),s=sin(ship.heading)
   return [ship.a+x*c-y*s,ship.b+x*s+y*c,z]
 }
 const rim=[[-131,-21],[-112,-43],[96,-43],[128,-27],[142,0],[128,27],[96,43],[-112,43],[-131,21]]
 function model(ship,quad){
   const P=(x,y,z)=>local(ship,x,y,z)
   const cream=0xfff5dd,white=0xf9f3da,iron=0x273347,navy=0x23354d,
    glass=0x346981,red=0xdf4634,blue=0x1486a2,yellow=0xffc65a
   const box=(x,y,z,w,d,h,c,k=0)=>{
     const p=(s,t,l)=>P(x+w*s,y+d*t,z+h*l)
     let A=p(0,0,0),B=p(1,0,0),C=p(1,1,0),D=p(0,1,0),U=p(0,0,1),V=p(1,0,1),W=p(1,1,1),X=p(0,1,1)
     if(A[0]+A[1]<D[0]+D[1])quad([D,C,W,X],c,k,.88)
     else quad([A,B,V,U],c,k,.86)
     if(A[0]+A[1]<B[0]+B[1])quad([B,C,W,V],c,k,.74)
     else quad([A,D,X,U],c,k,.74)
     quad([U,V,W,X],c,k)
   }

   // Trace the guard rail all the way
   // around the tapered bow. Leave a gangway opening only on the pier side.
   for(let i=0;i<rim.length;i++){
     const [x,y]=rim[i],[u,v]=rim[(i+1)%rim.length]
     const n=Math.ceil(hypot(u-x,v-y)/14)
     for(let j=0;j<n;j++){
       const ax=x+(u-x)*j/n,ay=y+(v-y)*j/n
       const bx=x+(u-x)*(j+1)/n,by=y+(v-y)*(j+1)/n
       const mid=P((ax+bx)/2,(ay+by)/2,0)
       if(ship.gate>.2&&mid[1]<ship.b&&Math.abs(mid[0]-ship.stop[0])<20)continue
       box(ax-1,ay-1,23,2,2,17,navy)
       for(const [z,c] of [[31,0x868e94],[40,cream]]){
         quad([P(ax,ay,z),P(bx,by,z),P(bx,by,z+2),P(ax,ay,z+2)],c)
         quad([P(ax,ay,z+2),P(bx,by,z+2),P(bx*.977,by*.96,z+2),P(ax*.977,ay*.96,z+2)],c)
       }
     }
   }
   for(let [z,h,c,r,R] of [[1,11,iron,.92,.97],[12,5,navy,.97,1],[17,6,white,1,1]]){
     for(let i=0;i<rim.length;i++){
       const [x,y]=rim[i],[u,v]=rim[(i+1)%rim.length]
       quad([P(x*r,y*r,z),P(u*r,v*r,z),P(u*R,v*R,z+h),P(x*R,y*R,z+h)],c,0,i<4?.82:.92)
       if(z===17)quad([P(0,0,23),P(x,y,23),P(u,v,23)],0xc9b39a)
     }
   }
   for(let z of [23,58]){
     box(-68,-35,z,127,70,33,white)
     for(let s of [-1,1]){
       for(let i=0;i<9;i++){
         const on=(i+z)%3!==0?1:3
         box(-65+i*13.5,s*36-1,z+6,11,2,16,glass,on)
         box(-65+i*13.5,s*36-1,z+20,11,2,2,navy)
       }
       const x=s<0?-69:58
       for(let j of [-1,1])box(x,j*24-7,z+4,2,14,25,glass,1)
       if(z===23){
         // A full-height vestibule gives pixel passengers the
         // same head clearance as on the pier, including under the eaves.
         const open=ship.moored&&s*cos(ship.heading)>0?ship.gate:0
         const door=s>0?68:-80
         box(s>0?59:door,-16,23,12,32,62,white)
         box(door+s,-14,23,2,28,59,navy)
         for(let j of [-1,1]){
           const start=(j<0?-13:0)+j*open*13
           box(door+s*2,start,24,2,13,57,white)
           box(door+s*3,start+1,35,2,11,42,glass,3)
           box(door+s*3,start+1,27,2,11,4,blue)
         }
         box(door+s*2,-15,81,3,30,3,open>.98?0x56e0ab:navy,open>.98?2:0)
       }
       box(-69,s*38-1,z+27,131,2,3,blue)
     }
     box(-77,-41,z+32,144,82,4,cream)
   }
   // Upper deck, wheelhouse, navigation lights and safety floats.
   box(-18,-25,94,57,50,27,white)
   for(let s of [-1,1]){
     for(let j=0;j<4;j++){
       box(-15+j*13,s*26-1,101,11,2,14,glass,3)
       box(s>0?39:-19,-23+j*12,101,2,10,14,glass,3)
     }
     for(let x of [-48,-35,-22,13,26,39])box(x,s*34-2,94,10,6,6,red,0)
     for(let k=1;k<10;k++)box(-74+14*k,s*40-1,92,2,2,16,iron)
     box(-74,s*40-1,108,140,2,2,white)
     // Return rails close both ends of the observation deck.
     const rail=s<0?-74:64
     for(let k=-40;k<=40;k+=16)box(rail,k-1,94,2,2,14,iron)
     box(rail,-40,108,2,80,2,cream)
     box(33,s*25-1,121,5,4,4,s===1?0x00e391:0xef4134,2)
     // Cleats and forward mooring bitts.
     box(113,s*19-3,23,7,6,8,navy)
     box(111,s*19-4,30,11,8,2,iron)
     box(-115,s*17-2,23,7,5,7,navy)
     for(let k of [-54,0,50])box(k,s*43-1,5,5,3,22,iron)
   }
   box(-22,-29,119,66,58,4,white)
   box(4,0,123,3,3,43,iron);box(-7,0,144,25,2,2,cream)
   box(3,-1,165,5,5,3,cream,2)
   for(let k=0;k<8;k++)box(-20+2*k,0,150+k,24-2*k,2,16-k*2,k>3?white:blue)
   box(-46,-10,94,14,20,26,navy);box(-46,-10,110,14,20,6,red)
 }
 // A hinged gangway and two sliding leaves at the pier entrance.
 function gangway(ship,quad){
   const [a,b]=ship.stop,angle=(1-ship.ramp)*PI/2
   const pt=(x,y,z)=>[a+x,b-81+y*cos(angle),21+z+y*(sin(angle)+.073)]
   const f=(l,r,u,v,h,c,k=0)=>quad([pt(l,u,h),pt(r,u,h),pt(r,v,h),pt(l,v,h)],c,k)
   f(-18,18,0,44,0,0x78828e)
   for(let y=0;y<44;y+=5)f(-18,18,y,y+2,1,0xb8c3c1)
   for(let s of [-1,1]){
     f(s*17-1,s*17+1,0,44,2,0xffc15a)
     quad([pt(17*s,0,15),pt(17*s,44,15),pt(17*s,44,17),pt(17*s,0,17)],0xffde94)
     for(let y of [0,21,42])quad([pt(17*s,y,1),pt(17*s,y+2,1),pt(17*s,y+2,16),pt(17*s,y,16)],0x334760)
     const x=s*(18+ship.gate*18)
     quad([pt(x,0,3),pt(x-s*18,0,3),pt(x-s*18,0,18),pt(x,0,18)],ship.gate>.95?0x378577:0xba4938)
   }
 }
 return {rim,pose,passengers,cycle,dwell,times,local,model,gangway}
})()
