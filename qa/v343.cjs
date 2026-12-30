const assert=require('node:assert/strict')
const {run,db,ctx}=require('./engine.cjs')(process.argv[2])
let count=0
const yes=s=>{assert(run(s),s);count++}
run("S=fresh('Lam',0,1,EL);S.npc=[];S.hp=hpMax();S.stone=100000;S.bonus=200;draw();for(let j=0;j<300;j++){buy('phu');wait()}buy('phu')")
yes("Object.keys(S.got).length===1&&left('phu')===4")
run("S=fresh('An',0,1,EL);S.npc=[];S.hp=hpMax();S.l=12;S.q=6;S.c.sit=1;S.c.main=3;S.stone=500;S.hp=hpMax();step()")
yes("S.c.main===3&&(S.m===6||S.seed.length===1)")
run("S.l=3;S.q=3;S.hp=hpMax();tab='dong';S.i.phu=3;boss();startFight();fight('p');fight('p');save()")
yes("F.turn===1&&S.i.phu===2&&sealLocked()")
run("S=unpackGame(JSON.stringify(S))[0];F=S.enc.fight;fight('p')")
yes("F.turn===1&&S.i.phu===2&&sealLocked()")
run("F=null;S.l=12;S.hp=hpMax();S.x=need();S.i.tc=1;S.tox=0;S.q=6;safeUp();faceMind(S.mind.move);save();S=unpackGame(JSON.stringify(S))[0]")
yes("S.mind.hits===1&&S.mind.round===1")
run("let oldRand=Math.random;Math.random=()=>.46;faceMind(S.mind.move);faceMind(S.mind.move);Math.random=oldRand")
yes("!S.mind&&S.l===13&&S.i.tc===0")
run("S=fresh('Chi',0,1,EL);S.npc=[];S.hp=hpMax();tab='son';F={n:'Sói yêu'};trainEnemy(tab,1);startFight();fight('x2');fight('x2');save();S=unpackGame(JSON.stringify(S))[0];F=S.enc.fight")
yes('F.turn===1&&F.trick===0&&cooldown(2)===3&&F.broken')
yes("affinity(0)!==affinity(3)||affinity(1)!==affinity(2)")
run("F=null;S.hp=hpMax();S.lu=3;tab='dong';S.npc=[];"+run("action343('plant(0)')")+';'+run("action343('drop(0)')")+";"+run('action343("brew(\'tk\')")')+";repeat343('farm')")
yes('S.plot[0].age===101&&S.lu>=1&&S.c.drop===2')
run("repeat343('oven')")
yes("S.master.tk===2")
run("S.hp=1;repeat343('farm')")
yes('!S.plot[0]')
run("S.hp=hpMax();tab='son';Math.random=()=>.99;remember343('trip','go',[]);F=null;let t343=S.m;repeat343('trip');Math.random=oldRand")
yes("F&&S.m===t343+3")
run("F=null;S.m=60;S.npc=NAMES.map(n=>fresh(n,1,1,EL));S.stone=90000;reply343(1);time(48);gift343()")
yes("S.i.phu===2&&S.npc[0].bond===1&&!S.returnGift")
run("time(48);reply343(0);time(96)")
yes("grudge343()===.1&&invitation().type===2")
run("reply343(1);save()")
yes("S.mailCount===3&&S.got[per()+'lot']===1&&S.npc[2].bond===-1")
run("S.sky={i:23};EXTRA['world-ma']='ma.webp';EXTRA['world-linh']='linh.webp'")
yes("spiritMap().includes('ma.webp')&&spiritMap().split('routeFocus').length===4")
run('S.sky.i=2;soundToggle343()')
yes("spiritMap().includes('linh.webp')&&muted343&&localStorage.getItem('mute343')==='1'")
console.log(count,'v34.3 assertions passed')
// UI at the mobile breakpoint. Substitute WebAudio and animation APIs in the VM.
ctx.matchMedia=q=>({matches:q.includes('800px')})
let tones=0,shakes=0,labels=[]
ctx.document.createElement=()=>({})
ctx.document.body.appendChild=n=>labels.push(n.textContent)
ctx.navigator={vibrate:()=>shakes++}
const param={setValueAtTime(){},exponentialRampToValueAtTime(){}}
ctx.AudioContext=class{
 state='running';currentTime=0
 createOscillator(){return {frequency:param,connect(){},start(){tones++},stop(){}}}
 createGain(){return {gain:param,connect(){}}}
}
run("S=fresh('Anh',0,1,EL);S.npc=[];S.hp=hpMax();F=null;tab='dong';view='';draw()")
yes("workbench343().includes('farm343')&&workbench343().includes('oven343')&&$('app').innerHTML.indexOf('<nav>')<$('app').innerHTML.indexOf('paper hud')")
run("soundToggle343();tab='son';F={n:'Sói yêu'};trainEnemy(tab,1);draw();fight('a');draw()")
assert(tones===3&&shakes===1&&labels.length===2)
run("soundToggle343();fight('a');draw()")
assert(tones===3&&shakes===1&&labels.length===4)
run("F=null;S.sky={roots:31};S.e=[DI[0]]")
yes("roots343().length===6&&roots343().includes(5)")
console.log('Mobile branch, simulated audio, vibration and merged roots passed')
