const assert=require('node:assert/strict')
const engine=require('./engine.cjs'),file=process.argv[2]
const a=engine(file)
a.run("who='Tịnh';reroll()")
const expected=a.run("JSON.stringify(destiny38.build(roll,who))")
const {run}=engine(file,false,a.db)
run("who='Tịnh';resumeRoll();originPick36=8;draw()")
assert.equal(run('n'),1)
assert.equal(run('JSON.stringify(destiny38.build(roll,who))'),expected)
run('begin()')
assert.equal(run('JSON.stringify(destiny38.build(S))'),expected)
assert.equal(run('JSON.stringify(destiny38.build(unpackGame(JSON.stringify(S))[0]))'),expected)
assert(run("life37.render(S).includes(destiny38.build(S).path[0])"))
const old="S=fresh('Vân',0,0,EL.slice());S.npc=[];S.hp=hpMax();F=E=null"
run(old)
run("const oldHp38=S.hp,oldAtk38=atk(),oldSeed38=destiny38.seed(S,S.name);destiny38.awaken();destiny38.awaken()")
assert(run('S.seed38===oldSeed38&&S.hp===hpMax()&&S.hp>=oldHp38&&atk()>=oldAtk38'))
const seeds={},counts=new Set(),paths=new Set(),gifts=new Set()
for(let r=0;r<6;r++){
 run(old+";S.r="+r+";S.e=S.r===4?[DI[0]]:EL.slice(0,ROOT[S.r][4])")
 for(let i=1;i<=250;i++){
  const seed=i*13793
  const {path,extra,amounts}=run("S.seed38="+seed+";destiny38.build(S)")
  const n=1+extra.length
  assert(n>=1&&n<=3&&Object.keys(amounts).length===n)
  if(r<2)assert.equal(n,3)
  if(r>3)assert(n<=2)
  counts.add(n);paths.add(path[0]);extra.forEach(g=>gifts.add(g[0]))
  const key=path[1]
  const base=run("destiny38.bonus('"+key+"')")
  assert.equal(run("S.way="+path[4]+";destiny38.bonus('"+key+"')"),base+path[3])
  run('S.way=0')
  if(!r){
   assert.equal(base,path[2]+path[3])
   for(const k of Object.keys(amounts))seeds[k]=seed
  }
 }
}
assert.equal(paths.size,5);assert.equal(gifts.size,8);assert.equal(counts.size,3)
for(const [key,expr] of Object.entries({
 atk:'atk()',hp:'hpMax()',life:'life()',brew:"brewRate('tk')",
 gate:"S.l=12;S.i.tc=1;chance()",sit:"S.l=7;sit();S.x",
 hunt:"tab='son';win();S.stone",event:"tab='son';go();Number(E!=null)"
})){
 const check=seed=>run(old+';Math.random=()=>.21;S.seed38='+seed+';'+expr)
 assert(check(seeds[key])>check(0),key)
}
run(old+";S.l=12;S.seed38="+seeds.gate)
assert.equal(run('chance()'),1)
run(old+";S.seed38=1;S.bot=1")
assert(run("!destiny38.bonus('hp')&&!destiny38.bonus('gate')"))
console.log('1,500 combinations, all paths, eight gifts, reload, old saves and combat stats passed')
