const {run}=require('./engine.cjs')(process.argv[2])
run(`
let seed343=252512
Math.random=()=>((seed343=Math.imul(seed343,1664525)+1013904223>>>0)/4294967296)
for(const z of [...zones,'m3']){
 const p=lands[z],score=[0,0]
 for(let j=0;j<600;j++){
  const seed=seed343
  for(let style=0;style<2;style++){
   seed343=seed;S=fresh('Lam',0,Math.floor(j/3)%12,EL);tab=z;S.l=p.l;S.hp=hpMax()
   F={n:p.names[j%3]};trainEnemy(z,.8+R(.4));startFight()
   for(let t=0;F&&t<40;t++){
    const m=intent()
    fight(!style?'a':guardMove(m)&&!F.blocked?'g':F.focus>=3?'s':'a')
   }
   if(S.wins)score[style]++
  }
 }
 console.log(z,score)
}
if(!${!!process.argv[3]}){
 let paused=0,hadPause=false,dead=0,pass=0,stuck=0,restarts=0,stages={}
 seed343=34722
 for(let i=0;i<150;i++){
  const g=gen()
  S=fresh('Lam'+i,g.r,I(12),g.e);S.hp=hpMax();F=null;E=null;tab='map';auto=1;hadPause=false;rivals()
  for(let t=0;S&&!S.dead&&S.l<22&&t<4500;t++){
   if(!auto){restarts++;hadPause=true;auto=1}
   if(!autoWarning())step();if(S){startFight();rivals();chronicle()}
  }
  if(hadPause)paused++
  if(!S||S.dead){dead++;let lv=DB['Lam'+i]?.l;stages[lv]=(stages[lv]||0)+1}
  else if(S.l>=22)pass++
  else if(++stuck<=2)console.log('stuck',S.l,S.q,S.log[0],S.stone)
 }
 console.log({pass,dead,stuck,restarts,paused,stages})
}
`)
