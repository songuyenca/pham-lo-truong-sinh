const DBKEY='pltsv29'
let page='home',storageBlocked=false
function syncLabel(msg,bad=false){const el=$('sync');if(el){el.textContent=msg;el.style.color=bad?'#ffb391':''}}
function store(){
 if(cloud35.active){cloud35.record(S);return}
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
 S.schema=34;S.at=Date.now();S.enc=F||E!=null?{fight:F,event:E,area:tab}:null
 DB[S.name]=S;store()
}
function backupGame(){
 if(S)save()
 const entries=S?[S]:Object.values(DB)
 if(!entries.length)return
 const url=URL.createObjectURL(new Blob([JSON.stringify({game:'PLTS',v:34,entries})],{type:'application/json'}))
 const link=document.createElement('a');link.href=url;link.download='PLTS-'+Date.now()+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
}
function unpackGame(raw,bot=false){
 const data=JSON.parse(raw,(k,v)=>{if(['__proto__','prototype','constructor'].includes(k))throw Error('Khóa không hợp lệ');return v})
 if(!data||typeof data!=='object')throw Error('Không đúng định dạng JSON')
 const list=data.game==='PLTS'&&Array.isArray(data.entries)?data.entries:typeof data.name==='string'?[data]:Object.values(data)
 if(!list.length||list.length>100)throw Error('Số hồ sơ không hợp lệ')
 const check=(x,max=1e10,int=false)=>{if(!Number.isFinite(x)||x<0||x>max||int&&!Number.isInteger(x))throw Error('Chỉ số ngoài phạm vi')}
 const table=(a,keys)=>{if(!a||typeof a!=='object'||Array.isArray(a))throw Error('Thiếu dữ liệu');let obj={};for(let k of keys){check(a[k]??0,1e7,k!=='a');obj[k]=a[k]??0}return obj}
 const validSeeds=[...MAIN,'Cửu Khúc Linh Sâm']
 return list.map(o=>{
  if(typeof o?.name!=='string'||!o.name.trim()||o.name.length>20||['__proto__','constructor','prototype'].includes(o.name))throw Error('Tên không hợp lệ')
  check(o.r,5,true);check(o.p??0,PER.length-1,true);check(o.l,TOP,true);check(o.q,Q.length,true)
  let e=Array.isArray(o.e)?o.e.map(a=>[...EL,...DI].find(x=>x[0]===a?.[0])).filter(Boolean).slice(0,5):[]
  let t=fresh(o.name,o.r,o.p??0,e.length?e:EL.slice(0,ROOT[o.r][4]))
  if(!bot&&Number.isInteger(o.origin36)&&origins36[o.origin36])t.origin36=o.origin36
  for(const k of ['l','x','m','hp','stone','tox','q','bn','lu','bonus','fail','marks','chests','sea','wins','dry','noCore','rebirth','warned','at','t']){
   if(o[k]!=null){check(o[k],k==='at'||k==='t'?1e14:1e10);t[k]=o[k]}
  }
  for(const k of ['way','training','doses','visitAt']){check(o[k]??0,k==='way'?5:1e10,k==='way');t[k]=o[k]??0}
  t.legacy=Array.isArray(o.legacy)?[...new Set(o.legacy.filter(k=>Number.isInteger(k)&&k>=1&&k<=5))]:[]
  if(!bot&&Array.isArray(o.npc)&&o.npc.length===NAMES.length)t.npc=o.npc.map(readRival)
  if(!o.schema&&!(data.v>=33)&&Number.isInteger(t.fail)&&t.fail>8&&t.fail<=20)t.fail=8
  const floor=[0,0,0,0,3,7,7,13,13,16,16,19,21,22]
  if(t.l<floor[t.q])throw Error('Nhiệm vụ vượt cảnh giới')
  for(const [k,max] of Object.entries({stone:1e9,tox:100,bn:1e7,bonus:1e7,fail:8,wins:1e8,dry:1e6,noCore:1e6,rebirth:1e6,doses:1e7,sea:1e8,training:1e10,visitAt:1e10,hp:1e7,m:1e10})){
   check(t[k]??0,max,true)
  }
  check(t.x,needAt(t.l)+.001)
  if(t.hp>Math.max(1000,stagePower(t.l)[1]*2))throw Error('Khí huyết vượt ngưỡng')
  if(o.e!=null&&(!Array.isArray(o.e)||e.length!==o.e.length||new Set(e.map(v=>v[0])).size!==e.length||e.length>ROOT[t.r][4]))throw Error('Linh căn không hợp lệ')
  t.kiln=o.kiln??0;check(t.kiln,1,true)
  t.tone=o.tone??0;check(t.tone,5,true)
  t.tips=o.tips??0;check(t.tips,255,true)
  t.paid=o.paid??0;check(t.paid,4095,true)
  t.pages=Array.isArray(o.pages)?o.pages.filter(v=>typeof v==='string').slice(0,36).map(v=>v.slice(0,240)):[]
  if(o.bond!=null&&(!Number.isInteger(o.bond)||Math.abs(o.bond)>3))throw Error('Quan hệ sai')
  if(o.nextFind!=null)check(o.nextFind,1e11,true)
  check(t.lu,3.0001);check(t.marks||0,10000,true);check(t.chests||0,20000,true)
  for(const k of ['sword','khien','canh','si','ma','lo','dead','favor','awake','firstPill','repaid','pauseMajor'])if(o[k]!=null&&![0,1,false,true].includes(o[k]))throw Error('Cờ vật phẩm không hợp lệ')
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
  if(o.fates!=null&&(!Array.isArray(o.fates)||o.fates.length>12||o.fates.some(x=>x!=null&&![0,1,2,-1,-2].includes(x))))throw Error('Sai nhân quả')
  t.fates=(o.fates||[]).map(x=>x||0)
  for(let j=0;j<12;j++)if((t.paid>>j&1)&&t.fates[j]!==-2)throw Error('Nợ không khớp')
  t.nextFocus=o.nextFocus===3?3:0
  t.i=table(o.i,Object.keys(t.i));t.c=table(o.c,Object.keys(t.c));check(t.c.main,3,true)
  t.inv=table(o.inv||{},['hl','dt','tl','tho']);t.master=table(o.master||{},Object.keys(REC));t.pity=table(o.pity||{},Object.keys(REC))
  for(const k of Object.keys(REC)){
   if(t.pity[k]>t.master[k]||t.pity[k]>5)throw Error('Nổ lò không khớp')
   if(t.pity[k]>4){if(data.v>=33||o.schema>=33)throw Error('Quá giới hạn trợ lực');t.pity[k]=4}
  }
  t.schema=34
  t.firstPill=!!(o.firstPill??(o.c.brew>0))
  if(!Array.isArray(o.seed)||!Array.isArray(o.plot)||o.plot.length!==3)throw Error('Dược viên không hợp lệ')
  if(o.seed.length>5000||o.seed.some(x=>!validSeeds.includes(x)))throw Error('Mầm không hợp lệ');t.seed=o.seed.slice()
  t.plot=o.plot.map(p=>{if(!p)return null;if(![...validSeeds,'Linh thảo'].includes(p.n))throw Error('Cây không hợp lệ');check(p.age);return {n:p.n,age:p.age}})
  if(o.b&&Object.hasOwn(lands,o.b.p)){t.b={p:o.b.p,...table(o.b,['done','k','r'])}}
  if(o.b&&(!t.b||t.q!==13||!t.b.k||t.b.k>1000||t.b.r>1e6))throw Error('Nhiệm vụ tông môn sai')
  for(let [k,v] of Object.entries(o.got||{})){check(v,5,true);if(/^\d+/.test(k)&&k.length<55)t.got[k]=v}
  pruneMarket(t)
  t.log=Array.isArray(o.log)?o.log.filter(x=>typeof x==='string').slice(0,7).map(x=>x.slice(0,260)):[]
  skyLoad(t,o,check)
  stockLoad(t,o,check)
  if(t.b&&!open34(t,lands[t.b.p]))throw Error('Vùng nhiệm vụ chưa mở')
  if(t.tone&&!hasElement(t,t.tone-1))throw Error('Hệ chưa mở')
  if(t.fail&&t.l<22&&!MAJ[t.l])throw Error('Trợ lực sai cảnh giới')
  if(t.fail&&t.l>=22&&SKY[t.sky?.i]?.[5]!=='gate')throw Error('Trợ lực sai chặng')
  if(o.mind&&MAJ[t.l]&&!o.enc&&t.x>=needAt(t.l)){
   const {round,hits,move}=o.mind
   check(round,2,true);check(hits,round,true);check(move,2,true)
   t.mind={round,hits,move}
  }
  if(!bot){
   for(const k of ['mailAt','mailCount'])if(o[k]!=null){check(o[k],1e11,true);t[k]=o[k]}
   if(o.returnGift){
    check(o.returnGift.i,11,true);check(o.returnGift.at,1e11,true)
    t.returnGift={i:o.returnGift.i,at:o.returnGift.at}
   }
  }
  const a=o.enc
  if(a?.fight&&(![...keys34,'dong'].includes(a.area)||!Object.hasOwn(MOB,a.fight.n)))throw Error('Trận đấu không xác định')
  if(a?.event!=null&&(!Number.isInteger(a.event)||!EV[a.event]||a.fight||a.event>=5&&t.fates[a.event-5]))throw Error('Kỳ ngộ sai')
  if(a&&[...keys34,'dong'].includes(a.area)){
   if(a.fight&&Object.prototype.hasOwnProperty.call(MOB,a.fight.n)){
    const f=a.fight
    if(f.field){
     const p=lands[a.area],j=p?.names.indexOf(f.n)
     if(f.field!==a.area||!open34(t,p)||j<0||!!f.boss!==(j===4)||f.sky||f.elite||f.lured||(j===4&&(t.stock34?.kills[a.area]||0)<3))throw Error('Sai trận săn vùng')
    }
    if(!f.field&&!f.sky&&!f.boss&&!f.elite&&!f.lured&&![PLACE[a.area]?.[4],...(SPECIES[a.area]||[])].includes(f.n))throw Error('Sai vùng quái')
    if(f.lured&&(a.area!=='hai'||t.l<13))throw Error('Sai mồi dẫn')
    if(!f.field&&(f.sky?(!f.boss||f.elite||SKY[t.sky?.i]?.[6]!==f.n):f.boss&&Q[t.q]?.[4]?.[0]!==f.n))throw Error('Trận đấu không khớp')
    t.enc={area:a.area,fight:{n:f.n,...table(f,['hp','max','a','turn','focus']),blocked:!!f.blocked,elite:!!f.elite,calm:!!f.calm,boss:!!f.boss,lured:!!f.lured}}
    const battle=t.enc.fight;if(f.field){battle.field=f.field;battle.campaign=!!f.campaign}
    if(!battle.hp||battle.hp>battle.max||!battle.a||f.sky&&(!t.sky.ready||t.sky.hurt||t.sky.i>=t.sky.mark||t.m>=t.sky.next))throw Error('Trạng thái chiến đấu sai')
    battle.sundered=!!f.sundered;battle.dodged=!!f.dodged;battle.cast=!!f.cast
    if(f.sky){battle.sky=1;battle.used=!!f.used}
    check(battle.focus,3,true);check(battle.turn,1e9,true)
    if(f.trick!=null){check(f.trick,3,true);battle.trick=f.trick}
    battle.broken=!!f.broken
    if(f.cd){battle.cd={};for(let i=0;i<8;i++)if(f.cd[i]!=null){check(f.cd[i],battle.turn+4,true);battle.cd[i]=f.cd[i]}}
    battle.used=!!f.used;battle.sealSpent=!!f.sealSpent;battle.primed=!!f.primed
    battle.heals=Math.min(t.way===3?3:2,Math.floor(f.heals||0));check(battle.heals,3,true)
    if(f.pattern!=null)check(f.pattern,3,true)
    if(f.sky||f.pattern!=null)battle.pattern=Number.isInteger(f.pattern)&&f.pattern>=0&&f.pattern<4?f.pattern:0
    battle.shifted=Number.isInteger(f.shifted)&&f.shifted>0&&f.shifted<=battle.turn?f.shifted:0
   }else if(Number.isInteger(a.event)&&EV[a.event])t.enc={area:a.area,event:a.event}
  }
  for(const k of gates354){const m=o.ages354?.[k];if(k<=t.l&&Number.isSafeInteger(m)&&m>=192&&m<=192+t.m)(t.ages354??={})[k]=m}
  if(!bot){wound42.read(t,o);squad43.read(t,o.squad43)}
  if(!bot&&[1,2,3].includes(o.art41))t.art41=o.art41
  if(!bot&&o.past45)past45.read(t,o.past45)
  if(!bot&&o.craft44)craft44.read(t,o.craft44)
  if(!bot&&o.path40) t.path40=life40.read(o.path40,t.m)
  if(!bot&&o.world39){const w=dynasty39.read(t,o.world39);if(w)t.world39=w}
  if(!bot&&destiny38.valid(o.seed38))t.seed38=o.seed38
  if(!bot&&o.life37)t.life37=life37.clean({...t,life37:o.life37})
  return t
 })
}
async function restoreGame(input){
 const owner=cloud35.identity
 const file=input.files[0];input.value='';if(!file||S)return
 try{
  if(file.size>4e6)throw Error('Tệp quá lớn')
  const rows=unpackGame(await file.text())
  if(S||owner!==cloud35.identity)return
  if(owner){if(confirm("Nạp "+rows.length+" nhân vật lên tài khoản này? Tên trùng sẽ được thêm số."))cloud35.addRows(rows);return}
  let copy=Object.assign(Object.create(null),DB)
  for(let t of rows){
   let name=t.name,i=1
   while(Object.prototype.hasOwnProperty.call(copy,name)){const suffix=' ('+(++i)+')';name=t.name.slice(0,20-suffix.length)+suffix}
   t.name=name;copy[name]=t
  }
  if(!confirm('Nạp '+rows.length+' hồ sơ? Tên trùng được thêm số. Giữ hành trình đồng đạo nếu bản lưu có dữ liệu.'))return
  if(storageBlocked)throw Error('Bộ nhớ máy bị khóa')
  localStorage.setItem(DBKEY,JSON.stringify(copy));DB=copy;draw()
 }catch(e){alert('Không thể nạp. Hãy chọn JSON sao lưu của game. '+e.message)}
}
