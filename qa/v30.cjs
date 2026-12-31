const assert=require('node:assert/strict'),engine=require('./engine.cjs')
const file=process.argv[2]
let game=engine(file),run=s=>game.run(s),count=0
const yes=s=>{assert(run(s),s);count++}
function click(t){
 const b=[...game.D.app.innerHTML.matchAll(/<button ([^>]*?)onclick="([^"]+)">([^<]*)/g)].find(m=>!m[1].includes('disabled')&&m[3].startsWith(t))
 assert(b,t);run(b[2])
}
function openName(name){
 game.D.who={value:name}
 click('Vào game')
}
function testDrafts(blocked){
 game=engine(file,false,{'pltsv29.deviceRoll32':JSON.stringify({n:5,roll:{r:1,e:[]}}),'pltsv29.roll':'{"n":5,"roll":{"r":1}}'})
 if(blocked)game.ctx.localStorage=null
 openName('A');yes('n===0&&!roll')
 click('Trắc linh căn')
 for(let j=0;j<4;j++)click('Trắc lại')
 const first=run('JSON.stringify(roll)')
 run('reroll()');yes("n===5&&!$('app').innerHTML.includes('Trắc đến')")
 const resetTime=run('allowance.end')
 click('←');openName('B');yes('n===0&&!roll')
 run('reroll()');yes('n===1&&roll');click('←')
 if(!blocked)game=engine(file,false,game.db)
 openName(' A ');yes('n===5');assert.equal(run('JSON.stringify(roll)'),first)
 run('Date.now=()=>'+resetTime+'-1;reroll()');yes('n===5&&roll')
 run('Date.now=()=>'+resetTime+';draw()');yes('n===0&&roll')
 assert.equal(run('JSON.stringify(roll)'),first)
 click('Trắc lại');yes('n===1');click('←')
 openName('B');click('Nhập đạo');yes('S.name==="B"')
 run('logout();draw()');openName('C');yes('n===0&&!roll');click('←');openName('A');yes('n===1&&roll')
 click('←');openName('B');yes('S.name==="B"')
}
testDrafts(true)
testDrafts(false)
click('Auto tu luyện')
for(const label of ['Hướng dẫn','Đóng','Tu Tiên Bảng','Đóng','Hành trang','Đóng','Động phủ']){click(label);yes('auto')}
click('Bế quan 6');yes('!auto')
run("S.l=22;S.hp=hpMax();S.q=13;S.b={p:'son',done:4,k:4,r:11};tab='son';setAuto()")
game.timers[4000]();yes('auto&&S.bn===1&&!!S.b')
run('S.b=null');game.timers[4000]();yes('auto&&!!S.b')
run("auto=0;S.awake=1;S.rivalTime=Date.now()-100*36e5;S.rivalMonths=0;draw();draw()")
yes('S.rivalMonths===72&&S.npc.every(o=>o.m>0)')
yes("unpackGame(JSON.stringify(S))[0].awake===1")
yes("Object.keys(EXTRA).length>=24&&Object.keys(MOVES).every(k=>EXTRA['move-'+k])")
yes("zones.every(z=>EXTRA['seal-'+z].startsWith('data:image/webp;base64,')||EXTRA['seal-'+z]==='art/extra/seal-'+z+'.webp')")
yes("['normal','heavy','venom','open'].every(k=>{const img=EXTRA['move-'+k];return img.startsWith('data:image/webp;base64,')||img==='art/extra/move-'+k+'.webp'})&&EXTRA['move-break'].startsWith('data:image/svg+xml')")
yes("zones.flatMap(z=>SPECIES[z]).length===8&&new Set(zones.flatMap(z=>SPECIES[z]).map(k=>BEHAVIOR[k].join())).size===8")
for(const zone of ['son','cam','hai','hu'])for(const i of [0,1]){
 const id='mob-'+zone+'-0'+(i+1)
 run(`tab='${zone}';F={n:SPECIES[tab][${i}],hp:20};scene()`)
 yes(`!!EXTRA['${id}']&&MOB[F.n][0]===EXTRA['${id}']&&variantTint()==='none'&&SC.v.includes('href="'+EXTRA['${id}']+'"')`)
}
run("F=null;tab='son'")
for(let i=0;i<12;i++)for(const j of [0,1]){
 run("S.fates=[];tab=zones[Math.floor("+i+"/3)];E="+(5+i)+";choose("+j+");S=unpackGame(JSON.stringify(S))[0]")
 yes('pending(tab)==='+i+'&&resolveFate()&&!resolveFate()')
}
run("S.i.tk=1;S.i.phu=1;S.inv.tl=1;S.ore=19;S.stone=710;S.c.core=4;forge();forge();forge();forge()")
yes("S.relic===3&&!S.ore&&!S.c.core&&!S.stone")
run("tab='hai';reef().stored=1;marine('lure')")
yes("F.hp>420&&F.a>65")
run("F=null;S.b=null;S.x=0;S.l=3;S.q=3;tab='dong';S.hp=hpMax();boss();F.hp=F.max*.54;fight('a');save()")
yes("intent()==='break'&&phase()===2")
run("S=unpackGame(JSON.stringify(S))[0];F=S.enc.fight")
yes("intent()==='break'&&F.pattern>=0")
run("F={n:'Sói yêu',hp:9999,max:9999,a:1};S.hp=30;for(let j=0;j<3;j++){fight('g');fight('a')}")
yes("F.heals===2")
console.log(count,'v30 checks passed')
