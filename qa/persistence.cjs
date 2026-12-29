const harness=require('./engine.cjs'),assert=require('node:assert/strict')
const source=process.argv[2],prev=process.argv[3]
let tests=0
function check(val,label){assert(val,label);tests++}
async function main(){
 const e=harness(source),{run,ctx,db,D}=e
 run("S=fresh('Thiên Lam',2,3,EL.slice(0,3));S.q=7;S.l=13;S.hp=hpMax();S.stone=749;S.lu=3;S.x=256;tab='hai';draw();marine('start');marine('grow');marine('lure');draw();fight('g');draw()")
 let raw=db.pltsv29,original=JSON.parse(raw)['Thiên Lam']
 check(original.enc.fight.focus===2,'save in fight')
 run("logout()")
 async function load(txt){ctx.selected={value:'path',files:[{size:txt.length,text:async()=>txt}]};await run("restoreGame(selected)");check(ctx.selected.value==='','clear input')}
 await load(raw)
 check(run('Object.keys(DB).length===2'),'add second profile')
 run("enter('Thiên Lam (2)');draw()")
 check(run("F.lured&&tab==='hai'&&F.focus===2&&S.npc.length===12"),'carry over')
 check(run('S.stone===689&&S.reef.stored===0&&S.q===7&&S.l===13'),'carry inventory')
 run('logout()')
 for(const x of ['{"__proto__":1}', '[{"name":"Kiếm"}]', '"oops"', 'not json', '{"game":"PLTS","entries":[]}']){
  await load(x);check(run('Object.keys(DB).length===2'),'malformed data cannot replace save')
 }
 if(prev){
  const old=harness(prev)
  old.run("S=fresh('Lạc Thu',4,2,[DI[0]]);S.q=3;S.l=3;S.x=42;S.stone=561;S.sword=1;S.seed=['Ngọc Tủy Chi'];S.c.brew=1;S.g='nu';draw()")
  const originalSave=old.db.pltsv3
  await load(originalSave)
  run("enter('Lạc Thu');draw()")
  check(run("S.sword===1&&S.stone===561&&S.g==='nu'&&S.l===3&&S.q===3&&S.firstPill&&S.seed.length===1"),'v28 import')
  const m=harness(source,false,{pltsv3:originalSave})
  m.run("enter('Lạc Thu');draw()")
  check(m.db.pltsv3===originalSave&&!!m.db.pltsv29,'v28 read without overwrite')
 }
 ctx.localStorage.setItem=()=>{throw Error('no space')}
 run("if(!S)enter(Object.keys(DB)[0]);draw()")
 check(D.sync.textContent.includes('Lưu lỗi'),'blocked localStorage warning')
 console.log(tests,'persistence checks')
}
main().catch(e=>{console.error(e);process.exitCode=1})
