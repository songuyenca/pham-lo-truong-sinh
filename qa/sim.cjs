const fs=require('fs')
let code=fs.readFileSync(process.argv[2],'utf8').split('<script>')[1].split('</script>')[0].replace(/[a-zA-Z0-9+/=]{300,}/g,'_')
const test=()=>{
let seed=+(process.argv[4]||23)
Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
const N=+(process.argv[3]||1200)
for(let q of [3,9])for(let style of ['guard','attack','intent','gear']){
 let won=0
 for(let i=0;i<N;i++){
  S=fresh('A',2,i%12,[]);S.l=Q_LV[q];S.q=q;S.hp=hpMax();S.i.phu=style==='gear'?3:0;S.sword=style==='gear';tab='map';F=E=null;boss();startFight()
  for(let j=0;F&&j<50;j++){
   const k=style==='guard'||style==='attack'?((j%2===0)===(style==='guard')?'g':'a'):S.i.phu?'p':intent()==='heavy'&&!F.blocked?'g':F.focus>=3?'s':'a'
   fight(k)
  }
  if(S.q>q)won++
 }
 console.log(q,style,won,N)
}
if(process.argv[5]==='boss')return
for(let r of [0,5]){
 let died={},won=0,ways=[0,0,0,0,0]
 for(let i=0;i<N;i++){
  seed=(+(process.argv[4]||23)+i*100003+r*37)>>>0
  S=fresh('A',r,i%12,[]);if(process.argv[5]==='ways')S.way=1+i%5;S.hp=hpMax();F=E=null;tab='map';auto=1;busy=0
  for(let j=0;S&&S.l<22&&j<4000;j++){step();if(S)startFight();auto=1}
  if(S?.l===22){won++;if(S.way)ways[S.way-1]++}
  else{let l=S?'timeout'+S.q:DB.A.l;died[l]=(died[l]||0)+1}
 }
 console.log(r,won,N,died,ways)
}
}
new Function('document','localStorage','setInterval','alert','confirm','addEventListener',code+';('+test.toString()+')()')({getElementById:()=>({style:{}}),body:{insertAdjacentHTML(){}}},{getItem:()=>null,setItem(){}},()=>{},()=>{},()=>true,()=>{})
