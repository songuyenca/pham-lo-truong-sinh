const DBKEY='pltsv29'
let page='home',storageBlocked=false
function syncLabel(msg,bad=false){const el=$('sync');if(el){el.textContent=msg;el.style.color=bad?'#ffb391':''}}
function store(){
 if(storageBlocked)return
 try{localStorage.setItem(DBKEY,JSON.stringify(DB));syncLabel('Đã lưu trên máy')}
 catch{syncLabel('Lưu lỗi • hãy xuất JSON',true)}
}
try{
 const prior=localStorage.getItem(DBKEY)
 DB=Object.assign(Object.create(null),JSON.parse(prior??localStorage.getItem('pltsv3')??'{}'))
 if(!prior){const old=JSON.parse(localStorage.getItem(KEY)||'null');if(old?.name&&!DB[old.name])DB[old.name]=old}
}catch{storageBlocked=true;DB=Object.create(null);syncLabel('Không đọc được bộ nhớ • xuất JSON',true)}
function save(){
 if(!S||busy)return
 S.at=Date.now();S.enc=F||E!=null?{fight:F,event:E,area:tab}:null
 DB[S.name]=S;store()
}
function backupGame(){
 if(S)save()
 const entries=S?[S]:Object.values(DB)
 if(!entries.length)return
 const url=URL.createObjectURL(new Blob([JSON.stringify({game:'PLTS',v:32,entries})],{type:'application/json'}))
 const link=document.createElement('a');link.href=url;link.download='PLTS-'+Date.now()+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
}
function unpackGame(raw,bot=false){
 const data=JSON.parse(raw,(k,v)=>{if(['__proto__','prototype','constructor'].includes(k))throw Error('Khóa không hợp lệ');return v})
 if(!data||typeof data!=='object')throw Error('Không đúng định dạng JSON')
 const list=data.game==='PLTS'&&Array.isArray(data.entries)?data.entries:typeof data.name==='string'?[data]:Object.values(data)
 if(!list.length||list.length>100)throw Error('Số hồ sơ không hợp lệ')
 const check=(x,max=1e10,int=false)=>{if(!Number.isFinite(x)||x<0||x>max||int&&!Number.isInteger(x))throw Error('Chỉ số ngoài phạm vi')}
 const table=(a,keys)=>{if(!a||typeof a!=='object'||Array.isArray(a))throw Error('Thiếu dữ liệu');let obj={};for(let k of keys){check(a[k]??0);obj[k]=a[k]??0}return obj}
 const validSeeds=[...MAIN,'Cửu Khúc Linh Sâm']
 return list.map(o=>{
  if(typeof o?.name!=='string'||!o.name.trim()||o.name.length>20||['__proto__','constructor','prototype'].includes(o.name))throw Error('Tên không hợp lệ')
  check(o.r,5,true);check(o.p??0,PER.length-1,true);check(o.l,TOP,true);check(o.q,Q.length,true)
  let e=Array.isArray(o.e)?o.e.map(a=>[...EL,...DI].find(x=>x[0]===a?.[0])).filter(Boolean).slice(0,5):[]
  let t=fresh(o.name,o.r,o.p??0,e.length?e:EL.slice(0,ROOT[o.r][4]))
  for(const k of ['l','x','m','hp','stone','tox','q','bn','lu','bonus','fail','marks','chests','sea','wins','dry','noCore','rebirth','warned','at','t']){
   if(o[k]!=null){check(o[k],k==='at'||k==='t'?1e14:1e10);t[k]=o[k]}
  }
  for(const k of ['way','training','doses','visitAt']){check(o[k]??0,k==='way'?5:1e10,k==='way');t[k]=o[k]??0}
  t.legacy=Array.isArray(o.legacy)?[...new Set(o.legacy.filter(k=>Number.isInteger(k)&&k>=1&&k<=5))]:[]
  if(!bot&&Array.isArray(o.npc)&&o.npc.length===NAMES.length)t.npc=o.npc.map(readRival)
  check(t.lu,3.0001);check(t.marks||0,10000,true);check(t.chests||0,20000,true)
  t.g=o.g==='nu'?'nu':'nam';t.path=[0,1,2,3].includes(o.path)?o.path:0
  for(const k of ['sword','khien','canh','si','ma','lo','dead','favor','awake'])t[k]=o[k]?1:0
  t.counters=o.counters??0;check(t.counters,1e9,true)
  t.earned={}
  for(let i=0;i<JOURNAL.length;i++)if(o.earned?.[i]){check(o.earned[i],1e8,true);t.earned[i]=o.earned[i]}
  t.repaid=!!o.repaid;t.pauseMajor=!!o.pauseMajor
  if(o.reef){
   t.reef=table(o.reef,['leaf','stored','brood','catch'])
   check(t.reef.leaf,13,true);check(t.reef.brood,3,true);check(t.reef.stored,1e8,true)
   t.reef.bed=!!o.reef.bed;t.reef.discovered=!!o.reef.discovered
  }
  for(const [key,max] of Object.entries({relic:3,ore:1e8,rivalTime:1e14,rivalMonths:1e7})){
   if(o[key]!=null){check(o[key],max,true);t[key]=o[key]}
  }
  t.fates=Array.isArray(o.fates)?o.fates.slice(0,12).map(x=>[-2,-1,1,2].includes(x)?x:0):[]
  t.nextFocus=o.nextFocus===3?3:0
  t.i=table(o.i,Object.keys(t.i));t.c=table(o.c,Object.keys(t.c));check(t.c.main,3,true)
  t.inv=table(o.inv||{},['hl','dt','tl','tho']);t.master=table(o.master||{},Object.keys(REC));t.pity=table(o.pity||{},Object.keys(REC))
  t.firstPill=!!(o.firstPill??(o.c.brew>0))
  if(!Array.isArray(o.seed)||!Array.isArray(o.plot)||o.plot.length!==3)throw Error('Dược viên không hợp lệ')
  t.seed=o.seed.filter(x=>validSeeds.includes(x))
  t.plot=o.plot.map(p=>{if(!p)return null;if(![...validSeeds,'Linh thảo'].includes(p.n))throw Error('Cây không hợp lệ');check(p.age);return {n:p.n,age:p.age}})
  if(o.b&&['son','cam','hai','hu'].includes(o.b.p)){t.b={p:o.b.p,...table(o.b,['done','k','r'])}}
  for(let [k,v] of Object.entries(o.got||{}))if(/^\d+/.test(k)&&k.length<55&&Number.isFinite(v))t.got[k]=v
  t.log=Array.isArray(o.log)?o.log.filter(x=>typeof x==='string').slice(0,7).map(x=>x.slice(0,260)):[]
  skyLoad(t,o,check)
  const a=o.enc
  if(a&&['son','cam','hai','hu','dong'].includes(a.area)){
   if(a.fight&&Object.prototype.hasOwnProperty.call(MOB,a.fight.n)){
    const f=a.fight
    if(f.sky?(!f.boss||f.elite||SKY[t.sky?.i]?.[6]!==f.n):f.boss&&!Q[t.q]?.[4])throw Error('Trận đấu không khớp')
    t.enc={area:a.area,fight:{n:f.n,...table(f,['hp','max','a','turn','focus']),blocked:!!f.blocked,elite:!!f.elite,calm:!!f.calm,boss:!!f.boss,lured:!!f.lured}}
    const battle=t.enc.fight
    if(f.sky){battle.sky=1;battle.sundered=!!f.sundered;battle.pattern=0}
    check(battle.focus,3,true);check(battle.turn,1e9,true)
    battle.sealSpent=!!f.sealSpent;battle.primed=!!f.primed
    battle.heals=Math.min(t.way===3?3:2,Math.floor(f.heals||0));check(battle.heals,3,true)
    if(Number.isInteger(f.pattern)&&f.pattern>=0&&f.pattern<4)battle.pattern=f.pattern
    battle.shifted=Number.isInteger(f.shifted)&&f.shifted>0&&f.shifted<=battle.turn?f.shifted:0
   }else if(Number.isInteger(a.event)&&EV[a.event])t.enc={area:a.area,event:a.event}
  }
  return t
 })
}
async function restoreGame(input){
 const file=input.files[0];input.value='';if(!file||S)return
 try{
  if(file.size>4e6)throw Error('Tệp quá lớn')
  const rows=unpackGame(await file.text())
  if(S)return
  let copy=Object.assign(Object.create(null),DB)
  for(let t of rows){
   let name=t.name,i=1
   while(Object.prototype.hasOwnProperty.call(copy,name)){const suffix=' ('+(++i)+')';name=t.name.slice(0,20-suffix.length)+suffix}
   t.name=name;copy[name]=t
  }
  if(!confirm('Nạp '+rows.length+' hồ sơ? Tên trùng được thêm số. Giữ hành trình đồng đạo nếu bản lưu có dữ liệu.'))return
  DB=copy;store();draw()
 }catch(e){alert('Không thể nạp. Hãy chọn JSON sao lưu của game. '+e.message)}
}
