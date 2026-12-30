const assert=require('node:assert/strict')
const {run}=require('./engine.cjs')(process.argv[2])
const yes=s=>assert(run(s),s)
run(`S=fresh('Lam',0,0,EL.slice());S.npc=[];S.l=22;S.q=13;S.hp=hpMax();S.stone=20000
let names34=land34.flatMap(r=>r[5].split('|'))`)
yes('keys34.length===30&&new Set(names34).size===150&&names34.every(n=>MOB[n]&&BEHAVIOR[n])')
yes('pick34(S)==="m12"&&!open34(S,lands.m13)')
run('skyStart();S.b={k:5,r:125,p:"son",done:2};S.sky.mode=0;reroute34()')
yes('S.b.p==="m13"&&S.b.done===2')
run('tab="m13";survey34(0,1);survey34(0,1);survey34(1,1);hunt34(tab)')
yes('F.focus===3&&S.stock34.mat.m13===2')
run('let atPower=F.a;F=null;S.b=null;S.l=32;S.sky={i:42,mode:0,roots:0,ward:0,edge:0,next:S.m+36000,storms:7,round:0,tokens:108};migrateLeg(S.sky);S.hp=hpMax();hunt34("m13")')
yes('F.a===atPower')
run('F=null;S.stock34=null;let snapshot=()=>{save();S=unpackGame(JSON.stringify(S))[0];S.npc=[];F=S.enc?.fight||null}')
for(let i=0;i<30;i++){
 run('tab=keys34['+i+'];draw();hunt34(tab,2)')
 yes('!F')
 for(const h of [0,0,1,2]){
  run('hunt34(tab,'+h+');draw();snapshot()')
  yes('F&&F.field===tab&&lands[tab].names.includes(F.n)')
  run("F.hp=1;fight('a');snapshot()")
  yes('!F&&S.sky.i===42')
 }
 yes('S.stock34.kills[tab]===4&&S.stock34.mat[tab]===7')
}
run('S.tox=100;localDeal("m30",2);snapshot()')
yes('S.tox===44&&S.stock34.mat.m30===5')
run('S.c.core=1;S.stock34.cores[1]=2;S.stock34.cores[2]=2;useLow34()')
yes('low34()===0')
for(const k of ['mat.son=-1','cores[3]=.5','find.m3=9','mat.m31=4','kills.hu=1e12']){
 assert.throws(()=>run('(()=>{const v=JSON.parse(JSON.stringify(S));v.stock34.'+k+';unpackGame(JSON.stringify(v))})()'))
}
yes('tiers34.every(l=>PER.every((_,p)=>lands[pick34({l,p,q:13,sky:l>=22?{i:42}:null})].g===grade34(l)))')
console.log('30 maps, 150 names, 120 combat restores with forced finish, stock checks and NPC routing passed')
