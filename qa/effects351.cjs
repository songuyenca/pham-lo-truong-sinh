const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('path')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--no-sandbox','--disable-gpu']})
 try{
 const p=await b.newPage({viewport:{width:390,height:844},isMobile:true})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(require('url').pathToFileURL(path.resolve(process.argv[2])).href+'#than-thong')
 const check=async()=>{
  await p.waitForTimeout(140)
  assert.deepEqual(errors,[])
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=390))
  assert.equal(await p.locator('canvas.fx351').count(),1)
 }
 for(let i=0;i<14;i++){
  await p.locator('.choices351 button').nth(i).click({timeout:3000})
  await check()
  if(process.env.SHOTS&&[1,9,13].includes(i))await p.screenshot({path:'/tmp/sample'+i+'.png'})
 }
 await p.evaluate(()=>{S=fresh('Lam',0,1,[...EL,...DI]);S.npc=[];S.l=3;S.q=3;S.hp=hpMax();tab='dong';boss();startFight();F.hp=F.max=99999;F.a=1;draw()})
 for(let i=0;i<8;i++){
  await p.evaluate(i=>{S.hp=hpMax()-2;fight('x'+i);draw()},i)
  await check()
  assert(await p.evaluate(i=>cooldown(i)>0,i))
 }
 if(process.env.SHOTS)await p.screenshot({path:'/tmp/fight351.png'})
 for(const [k,trick,turn] of [['rend',0,0],['mirror',1,0],['drain',2,0],['charge',3,0],['crush',3,2]]){
  await p.evaluate(([trick,turn])=>{F.turn=turn;F.trick=trick;draw()},[trick,turn])
  assert(await p.locator('.intent.'+k+' img').evaluate(img=>img.decode().then(()=>img.naturalWidth>0)))
 }
 await p.evaluate(()=>{F.turn=0;F.cd={};F.trick=3;S.hp=hpMax();auto=1;step();auto=0;draw()})
 await check()
 assert(await p.evaluate(()=>cooldown(0)>0))
 await p.evaluate(()=>{F=null;S.l=12;S.q=6;S.hp=hpMax();S.x=need();S.i.tc=1;S.tox=0;safeUp();draw()})
 await check()
 assert(await p.evaluate(()=>Number(document.querySelector('#scene svg').dataset.show)===8+S.mind.move))
 for(const l of [22,25]){
  await p.evaluate(l=>{delete S.mind;S.l=l;S.q=13;tab='map';S.sky={i:1,mark:99,next:0,ready:1,round:0,storms:1,ward:0,edge:0,miss:0};draw();skyAct(skyWave().answer);draw()},l)
  await check()
  assert.equal(await p.locator('#scene svg').getAttribute('data-show'),l===22?'11':'12')
 }
 await p.evaluate(()=>{delete S.mind;S.l=31;S.q=13;tab='map';S.sky={i:41,mark:99,next:9999999,ready:1,round:4,storms:3,ward:0,edge:0,miss:0};draw();skyAct(skyWave().answer);draw()})
 await check()
 assert(await p.evaluate(()=>S.l===TOP))
 await p.waitForTimeout(3100)
 assert.equal(await p.locator('.fx351,.old351').count(),0)
 assert.deepEqual(errors,[])
 console.log('14 previews, 8 live casts, Mind and Ascension OK')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
