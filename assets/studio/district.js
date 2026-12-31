// Reusable secondary fabric. Keep major landmarks in the city's own scene.
const District=(()=>{
 const {S,edge,pavement,tree,grass,signal,hydrant,bed,lamp,walk,bench,mailbox}=Street
 const {box,flat,wall,face,line,dark,lit,seed,r,int,pick,sprite,bulb}=Pixel
 const {building,office}=Buildings
 function block(i,j,paint){
   const a=i*S,b=j*S
   seed((PLAN.seed??237)+i*9311+j*32707)
   edge(i,j);edge(i,j+1);edge(i,j,1);edge(i+1,j,1)
   pavement(a,b)
   paint(a,b)
   for(let side=0;side<=1;side++){
     const here=(x,y)=>[a+(side?y:x),b+(side?x:y)]
     walk(...here(166,602),...here(564,602),4,4,12)
     walk(...here(159,116),...here(545,116),2,4,9)
     lamp(...here(163,639))
     if(!side)signal(...here(636,636),side)
     for(const x of [229,482])if(r()>.25)tree(...here(x,639),pick([0,1,1,2,3]))
     if(!side)hydrant(...here(549,639))
     else mailbox(...here(369,642))
   }
 }
 const walls=[0xd57145,0xffcf88,0xe18a6c,0xeab385,0xe98150,0xf0dca3,0xdd9562]
 const trims=[0x208480,0xbb423b,0x304d74,0x258079,0xc65d36]
 function row(a,b,names,style=0){
   const gap=pick([8,15,22]),split=pick([188,215,243])
   if(style===2)office(a+165,b+128,403,204,5,pick(trims),'',1)
   else {
     grass(a+153,b+149,416,176)
     for(let i=0;i<5;i++)tree(a+182+i*87,b+187,int(0,3))
     if(style===0)office(a+224,b+158,344,160,3,pick(trims),'',0)
     else bed(a+190,b+271,340,46)
   }
   const x=a+138+split+gap
   building(a+138,b+349,split,225,int(1,3),pick(walls),pick(trims),names[0],style===1?2:1)
   building(x,b+352,a+574-x,222,style===0?3:1,pick(walls),pick(trims),names[1],style===2?1:style===1?0:2,names[2]||'')
   sprite('flowerbox_s',a+160,b+584,3)
   sprite('pot_green',a+550,b+584,3)
   bench(a+120,b+325,1)
   tree(a+113,b+218,2)
   tree(a+115,b+465,3)
 }
 // From road edge (11) to pier (22), thence to the hinged ramp.
 function pier(a,b,length){
   const y=b-81-length
   box(a-40,y,0,80,length,21,0xb67240,0x764337,0x593b33)
   for(let k=0;k<length;k+=6)flat(a-40,y+k,80,5,22,pick([0xffcb85,0xe3a265,0xf5bd78]))
   face([[a-40,y-40,11],[a+40,y-40,11],[a+40,y,22],[a-40,y,22]],0xd7a571)
   for(let s of [-1,1]){
     const x=a+38*s
     for(let k=0;k<=length;k+=30)box(x-2,y+k,19,4,4,27,0xffe8a0,0x996441,0x795237)
     line([x,y,46],[x,y+length,46],0x583f3f,3)
     for(let k of [0,length-8]){
       box(x-4,y+k,0,9,9,66,0x764939)
       box(x-5,y+k,65,11,10,11,0xffd778|bulb,0xffcc6b|bulb,0xff975a|bulb)
       Street.glow(x,y+k,66,68,2)
     }
   }
 }
 return {row,block,pier}
})()
