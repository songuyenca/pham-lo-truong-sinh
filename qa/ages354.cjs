const assert=require('node:assert/strict')
const {run}=require('./engine.cjs')(process.argv[2])
run("S={name:'An',m:12,l:12,pages:[]};reached354()")
assert.equal(run('S.ages354'),undefined)
for(const level of [13,16,19,22,25,28,31,32]){
 run('S.l='+level+';S.m+=7;reached354()')
 assert.equal(run('history354(JSON.parse(JSON.stringify(S)))[S.l].score'),run('192+S.m'))
}
run("S.ages354={13:99999};S.pages=['19 tuổi · ⚡ Đột phá! Ngươi đã là '+realm(13)+' · Công +2','20 tuổi · Phá quan thành công · '+realm(25)]")
assert.equal(run('history354(S)[13].score'),239.5)
assert.equal(run('history354(S)[25].yearOnly'),true)
assert.equal(run('Object.keys(history354(S)).length'),2)
console.log('Eight breakthrough ages and partial legacy journal passed')
