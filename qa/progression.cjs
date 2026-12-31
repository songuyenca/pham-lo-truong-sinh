const assert=require('node:assert/strict')
const game=require('./engine.cjs')
const file=process.argv[2]
const {run,D,ctx,timers,db}=game(file)
let checks=0
const yes=s=>{assert(run(s),s);checks++}
run(`let rndSeed=412
Math.random=()=>((rndSeed=Math.imul(rndSeed,1664525)+1013904223>>>0)/4294967296)
S=fresh('Tử Hà',2,4,EL.slice(0,3));S.g='nu';S.seed38=765432;draw();setAuto()`)
let seen=new Set(),battles=0
for(let i=0;i<2900;i++){
 timers[4000]()
 if(!run('!!S')){
  yes("DB['Tử Hà'].dead")
  run("rebirth('Tử Hà');draw();setAuto()")
 }
 yes("S&&Number.isFinite(S.stone+S.x+S.hp+S.m)&&!S.dead")
 yes("S.npc.length===12&&S.npc.every(x=>Number.isFinite(x.hp+x.x+x.stone+x.m))")
 const q=run('S.q')
 seen.add(q)
 if(run('F!=null'))battles++
 if(!run('auto'))run('setAuto()')
 if(i%31===0){
  run("letBackup=unpackGame(JSON.stringify(DB))[0]")
  yes("letBackup.seed38===S.seed38&&letBackup.q===S.q&&letBackup.stone===S.stone&&letBackup.l===S.l&&letBackup.c.core===S.c.core")
  run("logout();enter('Tử Hà');draw();setAuto()")
 }
 if(q===13){console.log('13 chapters',i+1,'ticks',battles,'combat turns');break}
}
assert.equal(seen.size,14)
run("auto=0;home();draw();")
yes("S.l===22&&S.q===13&&!!S.b")
run("setAuto()")
for(let i=0;i<300&&run("S.bn===0");i++){timers[4000]();if(!run("auto"))run("setAuto()")}
yes("S.bn>0")
run("auto=0;let old=S.stone;S.stone=100000;tab='cho';let cost=price('phu'),prev=have('phu');buy('phu')")
yes("have('phu')===prev+1&&S.stone===100000-cost")
run("sell('phu')");yes("have('phu')===prev&&S.stone<100000")
run("bid(1.5);let balance=S.stone;bid(1.5)");yes("S.stone===balance&&balance<100000-cost+sellp('phu')")
run("let before=per();wait()");yes("per()===before+1")
run("let xdb=JSON.stringify(DB);let original=JSON.stringify(S);let recovered=unpackGame(xdb);")
yes("recovered[0].earned[9]>0")
run("S.m=0;S.l=18;S.q=9;S.x=0;S.b=null;S.hp=hpMax();S.i.phu=9;home();boss();draw();fight('p');for(let i=0;F&&i<25;i++)step();draw()")
yes("S.q===10&&S.lo===1")
run("S.ma=1;S.pity={ka:4};S.master={ka:4};S.plot[0]={n:'Cửu Khúc Linh Sâm',age:1000};brew('ka')")
yes("S.i.ka>=1&&S.plot[0]===null")
run("S.l=21;S.hp=hpMax();S.plot[0]={n:'Cửu Khúc Linh Sâm',age:1500};S.c.core=8;S.pity.htd=4;S.master.htd=4;brew('htd')")
yes("S.i.htd>=1&&S.c.core===0")
run("S.got={};S.stone=0;S.l=0;S.hp=60;S.tox=0;S.c.core=0;S.earned={};S.q=0;S.log=['<strong>test</strong>'];draw()")
assert(!D.app.innerHTML.includes('<strong>test</strong>'))
console.log(checks,'progression checks')
