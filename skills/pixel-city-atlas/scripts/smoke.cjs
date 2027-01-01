#!/usr/bin/env node
// Skill maintenance only. Exercise the actual subject checks against known
// defects without asking a model to make or review another city.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os')
const {execFileSync}=require('node:child_process'),{pathToFileURL}=require('node:url')
const assert=require('node:assert/strict')
const home=path.resolve(__dirname,'..')
const {chromium}=require(require.resolve('playwright',{paths:[process.cwd(),__dirname]}))
async function smoke(){
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'atlas-probes-'))
 const run=verb=>execFileSync(process.env.PYTHON||'python3',[path.join(__dirname,'atlas.py'),verb,tmp,...(verb==='new'?['--offline']:[])],{stdio:'pipe'})
 let browser
 try{
   run('new')
   for(const [src,dst] of [['cinema-plan.json','plan.json'],['cinema-example.js','scene.js']]){
     fs.copyFileSync(path.join(home,'references',src),path.join(tmp,dst))
   }
   run('build')
   const html=fs.readFileSync(path.join(tmp,'index.html'),'utf8')
   const cases=[
     ['control',html,null],
     ['box',html.replace(/ const model=models\[id\][\s\S]*?function wheel\(/,
       ' box(-50,-20,4,100,40,20,c)\n box(-32,-18,24,55,36,14,0x445975)\n}\nfunction wheel('),/lacks tire contact/],
     ['tower',html.replace(/ \/\/ Ruby tower[\s\S]*? \/\/ The four doors/,' // The four doors'),/landmark witness/],
     ['clock',html.replace('function traffic(t){','function traffic(t){t=2;'),/No moving car/],
     ['absent',html.replace('function traffic(t){','function traffic(t){return;'),/No moving car/]
   ]
   browser=await chromium.launch({headless:true,executablePath:process.env.CHROME||undefined})
   for(const [name,pageText,expected] of cases){
     if(expected)assert.notEqual(pageText===html,true,'Refresh fixture '+name)
     const file=path.join(tmp,name+'.html')
     fs.writeFileSync(file,pageText)
     const page=await browser.newPage({viewport:{width:1366,height:800},reducedMotion:'reduce'})
     try{
       await page.route(/^https?:/,r=>r.abort())
       await page.goto(pathToFileURL(file).href)
       await page.waitForFunction(()=>window.atlas?.seek,null,{timeout:15000})
       const plan=await page.evaluate(()=>PLAN)
       const evidence=await page.evaluate(require('./subjects.cjs'),plan)
       assert.equal(evidence.legacy,false)
       if(expected)assert.match(evidence.problems.join('\n'),expected,name+' escaped')
       else assert.deepEqual(evidence.problems,[])
       if(name==='absent')assert.equal(await page.evaluate(()=>{
         atlas.seek(PLAN.places[0].id,2,0,1.48)
         return !!atlas.inspect().sample.car
       }),false)
       console.log(name+' / '+(expected?'detected':'clean'))
     }finally{await page.close()}
   }
 }finally{
   if(browser)await browser.close()
   fs.rmSync(tmp,{recursive:true,force:true})
 }
}
smoke().catch(e=>{console.error(e.message.slice(0,500));process.exitCode=1})
