const assert=require('node:assert/strict')
const engine=require('./engine.cjs')
let game=engine(process.argv[2])
const run=s=>game.run(s)
function click(label){
 const b=[...game.D.app.innerHTML.matchAll(/<button ([^>]*?)onclick="([^"]+)">([^<]*)/g)].find(m=>!m[1].includes('disabled')&&m[3]===label)
 assert(b,label)
 run(b[2])
}
function open(name){
 game.D.who={value:name}
 click('Vào game')
}
run('Date.now=()=>100000')
open('An')
click('Trắc linh căn')
run("S=null;begin();S.stone=222;logout();draw()")
const drafts=new Map()
for(let i=0;i<8;i++){
 run('Date.now=()=>'+(101000+i*1000))
 const name='Chi '+i
 open(name)
 assert(run('!roll&&n===0'))
 click('Trắc linh căn')
 for(let j=1;j<5;j++)click('Trắc lại')
 const seed=run('roll.seed38')
 drafts.set(name,seed)
 run('reroll()')
 assert.equal(run('roll.seed38'),seed)
 assert.equal(run('n'),5)
 click('← Quay lại đăng nhập')
}
game=engine(process.argv[2],false,game.db)
run('Date.now=()=>108000')
for(const [name,seed] of drafts){
 open(name)
 assert.equal(run('roll.seed38'),seed)
 assert.equal(run('n'),5)
 click('← Quay lại đăng nhập')
}
run('Date.now=()=>101000+86400000')
open('Chi 0')
assert(run('n===0&&roll'))
click('Trắc lại')
assert.equal(run('n'),1)
click('Nhập đạo')
run('logout();draw()')
open('Chi 1')
assert.equal(run('n'),5)
click('Nhập đạo')
assert(run("DB.An.stone===222&&DB['Chi 0']&&DB['Chi 1']"))
// Legacy shared counter doesn't charge a new name. Keep the old unfinished result.
game=engine(process.argv[2],false,{'pltsv29.roll343':JSON.stringify({count:5,end:Date.now()+86400000}),
 'pltsv29.draft34.Cũ':JSON.stringify({n:5,at:Date.now(),roll:{r:5,e:[['Kim','#f6e7a1']],seed38:197}})})
open('Cũ')
assert(run('n===0&&roll.seed38===197'))
click('Nhập đạo')
assert(run('S.r===5&&S.seed38===197'))
run('logout();draw()')
open('Mới')
assert(run('!roll&&n===0'))
console.log('v39.2 guest: eight independent drafts, reload, staggered reset and legacy draft passed')
