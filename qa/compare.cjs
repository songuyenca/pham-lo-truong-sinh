const harness=require('./engine.cjs'),fs=require('fs')
const N=+(process.argv[4]||144)
const stats=[]
for(const file of process.argv.slice(2,4)){
 const {run}=harness(file)
 const data=run(`(()=>{
 let out=[],seed
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let j=0;j<${N};j++){
 seed=j+1234
 let r=j%6,p=Math.floor(j/6)%12
 auto=1;view='';S=fresh('QA'+j,r,p,EL.slice(0,ROOT[r][4]));S.hp=hpMax();tab='map';E=F=null
 let rec={r,p},i=0,last=-1
 for(;i<3000&&S&&S.q<13;i++){
 step()
 if(!S)break
 if(typeof startFight==='function')startFight()
 if(last!==S.l){last=S.l;rec['lv'+last]??=i+1}
 if(S.x<0||!Number.isFinite(S.hp+S.x+S.stone)||S.stone<0||S.c.core<0||S.plot.length!=3)throw Error('State mismatch')
 if(S.q>=4&&!rec.boss)rec.boss=i+1
 if(i==449)rec.at30=S.l
 }
 out.push({...rec,ticks:i,q:S?.q??-1,l:S?.l??-1,dead:!S})
 }
 return out})()`)
 let summary={file,n:data.length,completed:data.filter(x=>x.q===13).length,dead:data.filter(x=>x.dead).length}
 for(let k of ['lv1','boss','lv7','lv13','lv16','lv19','at30','ticks']){
 const a=data.filter(x=>k!=='ticks'||x.q===13).map(x=>x[k]).filter(Number.isFinite).sort((a,b)=>a-b)
 summary[k]=[a.length,(a[Math.floor((a.length-1)/2)]+a[Math.floor(a.length/2)])/2,a[Math.floor(a.length*.9)]]}
 console.log(JSON.stringify(summary));stats.push({summary,data})
}
if(process.argv[5])fs.writeFileSync(process.argv[5],JSON.stringify(stats))
