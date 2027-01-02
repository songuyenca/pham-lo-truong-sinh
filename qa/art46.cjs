const assert=require('node:assert/strict')
const {run}=require('./engine.cjs')(process.argv[2],true)
const names=run("SKY.filter(r=>r[5]==='battle').slice(1).map(r=>r[6])")
assert.equal(names.length,12)
assert.equal(run('new Set(SKY.filter(r=>r[5]==="battle").slice(1).map(r=>art46.sprite(r[6]))).size'),12)
run("S=fresh('An',0,0,EL.slice());S.l=25;S.g='nam';tab='son'")
for(const name of names){
 run('F={sky:1,n:'+JSON.stringify(name)+',hp:100,max:100};scene()')
 assert(run('!!skyTraits[F.n]&&!!art46.sprite(F.n)&&SC.v.includes(art46.sprite(F.n))&&!SC.v.includes("undefined")'),name)
 run("F.shifted=2;scene()")
 assert(run('SC.v.includes("Giai đoạn 2")&&tab==="son"'))
}
for(const id of [18,19,26,30]){
 run("F=null;tab='m"+id+"';scene()")
 assert(run('!!PIC[tab]&&PIC[tab]===EXTRA["map-"+lands[tab].id]&&SC.v.includes(PIC[tab])&&landTint(tab)==="none"'))
}
console.log('12 story bosses, 2 phases, 4 regional scenes OK')
