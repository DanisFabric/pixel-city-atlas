#!/usr/bin/env node
// Run on a trusted Studio project. Geometry sweep with no screenshot tokens.
const {resolve}=require('node:path')
const {fleet,sprite}=require(resolve(process.argv[2]||'.','road-cars.js'))
const assert=require('node:assert/strict')
const tested=new Set()
let cases=0
for(const [i,model] of fleet.entries()){
 if(tested.has(model.type))continue
 tested.add(model.type)
 for(let angle=0;angle<360;angle++){
   const theta=angle*Math.PI/180,dx=Math.cos(theta),dy=Math.sin(theta)
   const {data,map,w,h}=sprite(i,theta),label=model.type+' at '+angle+' degrees'
   const span=2*(model.l*Math.abs(dx-dy)+model.w*Math.abs(dx+dy))
   const colors=new Set()
   let contact=0,roof=0,l=w,r=0
   for(let k=0;k<data.length;k++)if(data[k]){
     const z=map[k]&255,x=k%w
     if(z<=2)contact++
     roof=Math.max(roof,z)
     colors.add(data[k])
     l=Math.min(l,x);r=Math.max(r,x)
     assert(k>=w&&k<data.length-w&&x>0&&x<w-1,label+' clipped')
   }
   assert(r-l+1>=span*.78&&roof>=model.h&&colors.size>=10,label+' lost shape or materials')
   assert(contact||Math.abs(dx-dy)<.28,label+' missing tire support')
   cases++
 }
}
assert(cases,'No vehicle profiles')
console.log(tested.size+' profiles, '+cases+' projections checked. Inspect actual road contacts and turns in the scene.')
