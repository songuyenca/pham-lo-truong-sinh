const assert=require('node:assert/strict'),engine=require('./engine.cjs')
const target=engine(process.argv[2])
for(const f of process.argv.slice(3)){
 const base=engine(f)
 const test=()=>{
  const raw=base.run('JSON.stringify(S)')
  target.ctx.data=raw
  target.run('S=unpackGame(data)[0];F=S.enc?.fight||null;E=S.enc?.event??null;tab=S.enc?.area||"map";draw();S=unpackGame(JSON.stringify(S))[0]')
  assert.equal(target.run('JSON.stringify([S.name,S.stone,S.l,S.q,S.sky?.i,F?.pattern,S.sky?.round,S.sky?.wave||0])'),base.run('JSON.stringify([S.name,S.stone,S.l,S.q,S.sky?.i,F?.pattern,S.sky?.round,S.sky?.wave||0])'))
 }
 base.run("let seed=6;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);S=fresh('Diệp',0,0,EL.slice());S.l=13;S.q=7;S.hp=hpMax();draw()")
 test()
 if(!base.run("typeof skyStart==='function'")){console.log(f,'Human OK');continue}
 base.run("S.l=22;S.q=13;S.hp=hpMax();S.stone=30000;S.npc=[];skyStart();S.m=S.sky.next;skyAct(skyWave().answer);draw()")
 let i=0,count=0
 for(;i<1250;i++){
  test()
  if(base.run('S.l===32'))break
  if(base.run('!!F'))count++
  base.run('auto=1;if(typeof crossroads==="function"&&!F&&crossroads()&&!skyDue())destiny(1);step();draw()')
 }
 assert(i<1250&&count>13)
 console.log(f,i+2,'states',count,'mid-battle')
}
