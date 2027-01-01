// Studio browser diagnostic. Show ordinary fabric on either side of a stop.
// These projected samples test drawing coverage, not pedestrian connectivity.
module.exports=function streetViews({ids,time}){
 if(typeof cam==='undefined'||typeof shift!=='function'||typeof paint!=='function')return null
 const cv=document.getElementById('view'),w=390,h=244,gap=4
 const out=document.createElement('canvas'),g=out.getContext('2d')
 out.width=3*w+2*gap;out.height=(h+gap)*ids.length-gap
 g.fillStyle='#223042';g.fillRect(0,0,out.width,out.height)
 const rows=[]
 for(const [i,id] of ids.entries()){
   atlas.seek(id,time,0,1.75)
   const origin=atlas.state(),cx=origin.L+origin.W/2,cy=origin.T+origin.H/2
   const place=PLAN.places.find(p=>p.id===id)
   const [a,b,z]=place.at,[dx,dy]=place.aim||[0,0]
   const centers=[]
   for(const [j,k] of [-1,0,1].entries()){
     // Aim at street level in the side views, even if the main shot frames a tower.
     const x=k?a-b+k*origin.W*.74:cx
     const y=k?(a+b)/2-z-40:cy
     shift(x-cam.x,y-cam.y);paint()
     const s=atlas.state()
     centers.push([Math.round(s.L+s.W/2),Math.round(s.T+s.H/2)])
     g.drawImage(cv,j*(w+gap),i*(h+gap),w,h)
   }
   rows.push({id,aim:[dx,dy],centers})
 }
 return {image:out.toDataURL().split(',')[1],rows}
}
