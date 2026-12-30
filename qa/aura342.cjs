const assert=require('node:assert/strict')
const {run,D,db,ctx}=require('./engine.cjs')(process.argv[2])
ctx.location={hash:'#linh-canh'}
run('draw()')
function click(name){
 const row=[...D.app.innerHTML.matchAll(/onclick="([^"]+)">([^<]*)<\/button>/g)].find(m=>m[2]===name)
 assert(row,name);run(row[1])
}
for(const g of ['Nam','Nữ']){
 click(g)
 for(const [i,title] of ['Luyện Khí','Trúc Cơ','Kết Đan','Nguyên Anh','Hóa Thần','Luyện Hư','Hợp Thể','Đại Thừa','Phi Thăng'].entries()){
  click(title)
  assert(D.scene.innerHTML.includes('data-stage="'+i+'"'))
  assert(!/undefined|NaN/.test(D.scene.innerHTML))
  assert(run('S===null&&!who'))
 }
}
assert.deepEqual(db,{})
click('Về màn hình đầu')
assert(D.app.innerHTML.includes('Vào game'))
run("S=fresh('Lan',0,0,EL.slice());S.npc=[];tab='dong';let prev342;Math.random=()=>{throw Error('scene used RNG')}")
for(let l=0;l<=32;l++){
 const k=[13,16,19,22,25,28,31,32].filter(v=>l>=v).length
 run('S.l='+l+';prev342=JSON.stringify(S);scene()')
 assert(D.scene.innerHTML.includes('data-stage="'+k+'"'))
 assert(run("prev342===JSON.stringify(S)"))
 const last=D.scene.innerHTML;run('scene()');assert.equal(last,D.scene.innerHTML)
}
console.log('v34.2 preview, 18 selections, 33 levels, RNG, redraw and state passed')
