const fs=require('fs')
const code=fs.readFileSync(process.argv[2],'utf8').split('<script>')[1].split('</script>')[0].replace(/[a-zA-Z0-9+/=]{300,}/g,'_')
function test(){
 let seed=1
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const n=+process.argv[3]||500
 function init(r,j,gear){
 seed=(547+j*100003+37*r)>>>0
 S=fresh('QA',r,j%12,EL.slice(0,ROOT[r][4]));Object.assign(S,{l:22,q:13,stone:3000,npc:[],m:5808,training:144,wins:30})
 if(gear)Object.assign(S,{sword:1,khien:1,canh:1,relic:3})
 S.i.phu=gear?5:0;S.hp=hpMax();F=E=null;tab='map';auto=1;busy=0;skyStart();if(typeof kitNeeds==="function")S.sky.useSeal=+!!gear
 }
 if(process.argv[4]!=='run')for(const [i,row] of SKY.entries())if(row[5]==='battle'){
 let rates=[]
 for(let gear of [0,1]){
 let w=0
 for(let j=0;j<n;j++){
 init(0,j,gear);S.sky.i=i;S.l+=SKY.slice(0,i).filter(r=>r[5]==='gate').length;S.hp=hpMax()
 if(typeof kitNeeds==='function')Object.assign(S.sky,{mark:i+6,ready:1,uyen:1,useSeal:gear})
 skyAct();if(!F)throw Error('boss '+i)
 for(let t=0;F&&t<70;t++){startFight();step()}
 if(S?.sky.i===i+1)w++
 }
 rates.push(+(100*w/n).toFixed(1))
 }
 console.log(i,row[6],...rates)
 }
 if(process.argv[4]==='boss')return
 for(let r of [0,5]){
 let ticks=[],dead=0,hang=0,storms=0,loss=0
 for(let j=0;j<n;j++){
 init(r,j,true);let t=1
 while(S&&S.l<32&&t<1800){
 auto=1
 if(typeof crossroads==='function'&&crossroads()&&!F&&!skyDue()&&!S.sky.hurt)destiny(1)
 else{const b=F;step();if(S&&b&&!F&&S.sky.hurt)loss++}
 if(S)startFight();t++
 }
 if(!S)dead++
 else if(S.l!==32){if(!hang)console.log('stuck',S.sky,S.log[0]);hang++}
 else {ticks.push(t);storms+=S.sky.storms}
 }
 ticks.sort((a,b)=>a-b)
 console.log({r,n,win:ticks.length,dead,hang,median:ticks[ticks.length>>1],p10:ticks[Math.floor(ticks.length*.1)],p90:ticks[Math.floor(ticks.length*.9)],storms:storms/ticks.length,loss})
 }
}
new Function('document','localStorage','setInterval','alert','confirm','addEventListener',code+';('+test.toString()+')()')({getElementById:()=>({style:{}}),body:{insertAdjacentHTML(){}}},{getItem:()=>null,setItem(){}},()=>{},()=>{},()=>true,()=>{})
