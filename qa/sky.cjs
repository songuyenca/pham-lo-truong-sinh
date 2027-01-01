const assert=require('node:assert/strict')
const engine=require('./engine.cjs')
const file=process.argv[2]
for(const seed of [1,2,3,4,5,6]){
 const {run,D,timers}=engine(file)
 const yes=s=>assert(run(s),s)
 run(`let rng=${seed}; Math.random=()=>((rng=Math.imul(rng,1664525)+1013904223>>>0)/4294967296)
 S=fresh('Đạo hữu',${seed-1},0,EL.slice(0,ROOT[${seed-1}][4]));S.seed38=${seed}*13793;S.l=22;S.q=13;S.stone=3000;S.hp=hpMax();S.npc=[];S.awake=1;S.b={p:'son',done:2,k:5,r:200}
 S=unpackGame(JSON.stringify(S))[0];S.npc=[];draw()`)
 yes("S.awake&&S.b.done===2&&!S.sky&&realm()==='Hóa Thần sơ kỳ'&&SKY.length===42")
 assert(D.app.innerHTML.includes('Vượt giới'))
 run('skyStart();S.x=need();up();draw()')
 yes('S.l===22&&S.sky.i===1')
 run('S.m=S.sky.next;skyAct((skyWave().answer+1)%5)')
 yes('skyDue()&&S.tox===8&&S.sky.i===1')
 run('setAuto()')
 let battles=new Set(),levels=new Set(),i=0
 for(;i<1250&&run('!!S&&S.l<TOP');i++){
  if(run('!F&&crossroads()&&!skyDue()'))run('destiny(1);draw()')
  timers[4000]()
  yes("S&&S.l<=TOP&&Number.isFinite(S.x+S.hp+S.stone+S.m)&&S.hp>0")
  levels.add(run('S.l'))
  if(run('!!F?.sky'))battles.add(run('F.n'))
  if(i%3===0||run('F?.shifted')){
   run('S=unpackGame(JSON.stringify(S))[0];S.npc=[];F=S.enc?.fight||null;draw()')
   yes('!F||F.field||F.sky&&F.boss&&F.n===skyRow()[6]')
  }
  // v42: the player must act before Auto can be resumed.
  if(run('wound42.active()||F&&wound42.warning()')){
   yes('!auto')
   run("if(wound42.active())wound42.rest();else fight(guardMove(intent())&&!F.blocked?'g':F.focus>=3?'s':'a');draw()")
  }
  if(!run('auto')&&run('S.l<TOP'))run('setAuto()')
 }
 console.log(seed,i,run('[S.l,S.sky.i,S.sky.storms,S.log[0]]'),battles.size)
 yes('S.l===32&&S.sky.i===42&&S.sky.storms>=8&&S.sky.tokens===108&&!auto&&S.b.done===2')
 yes("Array.from({length:10},(_,i)=>S.life37['l'+(i+23)]).every(Boolean)")
 yes("life37.render(unpackGame(JSON.stringify(S))[0]).includes('Cao Thăng')")
 assert.equal(levels.size,11)
 assert.equal(battles.size,run("SKY.filter(r=>r[5]==='battle').length"))
 yes("unpackGame(JSON.stringify(S))[0].l===32")
 assert(D.app.innerHTML.includes('Cao Thăng'))
 run("logout();enter('Đạo hữu');draw()");yes('S.sky.i===42&&!F')
 assert.throws(()=>run("unpackGame(JSON.stringify({...S,l:25}))"))
}
{
 const {run,D,timers}=engine(file)
 run("S=fresh('Ngũ hành',5,0,[EL[0]]);S.l=22;S.q=13;S.hp=hpMax();S.npc=[];draw()")
 function click(prefix){
  const b=[...D.app.innerHTML.matchAll(/<button ([^>]*?)onclick="([^"]+)">([^<]*)/g)].find(m=>!m[1].includes('disabled')&&m[3].startsWith(prefix))
  assert(b,prefix);run(b[2])
 }
 click('Vượt giới')
 run('while(shortage()){if(S.sky.med<kitNeeds()[2])skyRest();else travel(bestTrail())}pack();draw()')
 click('Hộ tống')
 assert(run("F.sky&&F.n==='Sa Trùng Thú'"))
 run("F=null;S.l=24;S.sky.i=10;S.sky.mark=11;S.sky.storms=1;S.x=need();S.hp=hpMax();S.pauseMajor=true;tab='map';up();draw()")
 assert(run('S.l===24&&missingRoots().length===4'))
 click('Tu hệ')
 assert(run('missingRoots().length===3'))
 run("S=unpackGame(JSON.stringify(S))[0];S.npc=[];setAuto()")
 for(let j=0;j<4;j++)timers[4000]()
 assert(run('!auto&&S.l===24&&missingRoots().length===0'))
 run("S.fail=8;draw()");click('Dùng Hắc Viêm Đan')
 assert(run('S.l===25&&S.sky.next-S.m===36000&&life()===Infinity'))
 run("S.m=S.sky.next;S.sky.retry=1;draw();skyAct(skyWave().answer);S=unpackGame(JSON.stringify(S))[0];skyAct(skyWave().answer);if(skyDue())skyAct(skyWave().answer)")
 assert(run('S.sky.storms===2&&!skyDue()'))
 console.log('Manual gates, Auto pause and 3000-year tribulation passed')
}
