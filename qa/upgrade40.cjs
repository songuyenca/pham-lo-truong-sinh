// node qa/upgrade40.cjs previous-index.html index.html
const engine=require('./engine.cjs'),assert=require('node:assert/strict')
const old=engine(process.argv[2]),now=engine(process.argv[3]||'index.html')
const stages=new Set(),keys='[S.name,S.l,S.q,S.m,S.x,S.stone,S.hp,S.seed38,S.origin36,S.rebirth,S.sky?.i,S.enc?.fight?.n,S.ages354,S.npc?.map(o=>o.bond||0)]'
let checks=0
function sample(){
 const l=old.run('S.l')
 if(stages.has(l)&&checks%2&&old.run('!F'))return
 stages.add(l)
 now.ctx.raw=old.run('JSON.stringify(S)')
 now.run("S=unpackGame(raw)[0];F=S.enc?.fight||null;E=S.enc?.event??null;tab=S.enc?.area||'map';auto=0")
 assert.equal(now.run('JSON.stringify('+keys+')'),old.run('JSON.stringify('+keys+')'))
 now.run("draw();life40.train();life40.social();life37.render(S);setAuto()")
 now.timers[4000]()
 assert(now.run('!S||Number.isFinite(S.m+S.hp+S.x)'))
 checks++
}
old.run(`let rndSeed=412
 Math.random=()=>((rndSeed=Math.imul(rndSeed,1664525)+1013904223>>>0)/4294967296)
 S=fresh('Tử Hà',2,4,EL.slice(0,3));S.g='nu';S.seed38=765432;draw();setAuto()`)
for(let n=0;n<3000;n++){
 if(!old.run('S'))old.run("rebirth('Tử Hà');draw()")
 if(n%19===0||!stages.has(old.run('S.l')))sample()
 if(old.run('S.l===TOP'))break
 if(old.run('S.q===13&&!S.sky&&!F&&E==null'))old.run('skyStart();draw()')
 if(old.run('S.sky&&!F&&crossroads()&&!skyDue()'))old.run('destiny(1);draw()')
 if(old.run("typeof wound42!=='undefined'&&!auto&&!!wound42.warning()")){
  old.run("if(wound42.active())wound42.rest();else fight(guardMove(intent())&&!F.blocked?'g':F.focus>=3?'s':'a');draw()")
 }
 if(old.run('!auto'))old.run('setAuto()')
 old.timers[4000]()
}
console.log('Imported',checks,'saves at',stages.size,'levels')
assert.equal(stages.size,33)
