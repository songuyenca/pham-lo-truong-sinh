/* TU LUYỆN, DƯỢC VIÊN, ĐAN */
function sit(){S.c.sit++;S.training=(S.training||0)+6*boost();S.x=Math.min(need(),S.x+50*originEffect36('sit')*(1+destiny38.bonus('sit')/100)*ROOT[S.r][2]*(P().sp||1)*(S.l<13?1:S.l<16?3:S.l<19?7:14)*boost());S.tox=Math.max(0,S.tox-5);S.hp=hpMax();log(S.x>=need()?'Tu vi đã đầy. Bế quan giúp hồi sức, giải độc và tích lục dịch.':'Bế quan, tu vi tăng.');time(6*boost())}
const MAJ={12:['tc',35],15:['ht',30],18:['ka',25],21:['htd',20]};
const unready=()=>S.l>=22&&!skyGate()?'Theo chính tuyến tại Bản đồ':S.l===24&&missingRoots().length?'Chưa hợp nhất ngũ hành':S.l<22&&!MAJ[S.l]?'':S.hp<hpMax()*.9?'Máu phải từ 90%':S.tox>30?'Đan độc phải từ 30 trở xuống':'';
function odds33(){
 const sky=S.l>=22,m=MAJ[S.l]
 if(sky&&!skyGate())return [0,'Theo chính tuyến tại Bản đồ']
 if(!sky&&!m){const cost=Math.ceil(S.tox*.85);return [Math.max(10,96-cost),'96 − '+cost+' độc · sàn 10%']}
 if(m&&!S.i[m[0]])return [1,'Thiếu '+REC[m[0]][0]+' · không dùng hay cộng trợ lực']
 const base=sky?(skyMajor()?58:85):m[1],talent=S.r*3,other=sky?Math.min(10,S.sky.ward):insight()+inherited()
 const streak=Math.min(8,S.fail||0),cost=Math.min(6,Math.ceil(S.tox*.3)),cap=sky?96:90
 const value=streak===8?100:Math.min(cap,base+talent+other+destiny38.bonus('gate')+streak*7-cost)
 return [value,base+' gốc + '+talent+' căn + '+other+(sky?' hộ ấn':' ngộ tính & truyền thừa')+(destiny38.bonus('gate')?' + '+destiny38.bonus('gate')+' mệnh cách & thiên phú':'')+' + '+streak*7+' tích lũy − '+cost+' độc · trần '+cap+'%. '+streak+'/8 lần trượt có chuẩn bị. Đủ 8 lần, lượt đủ điều kiện kế tiếp đạt 100%']
}
const chance=()=>odds33()[0]
function rateText(){const [v,why]=odds33();return '<p class="lore">'+why+' → <b>'+v+'%</b></p>'}
function up(extra=0){if(S.l>=22)return skyBreak();if(S.l>=TOP||S.x<need())return;if(unready())return log(unready()+' mới được đột phá đại cảnh giới.');const c=chance()===1?1:Math.min(100,chance()+extra),m=MAJ[S.l];if(m&&S.i[m[0]])S.i[m[0]]--;const [a,h]=rawStats(S.l);
 if(R(100)<c){S.l++;reached354();S.awake=OPEN[S.l]&&!busy?1:0;S.x=0;S.fail=0;S.hp=hpMax();E=null;log('⚡ Đột phá! Ngươi đã là '+realm()+' · Công +'+(atk()-a)+' · Máu +'+(hpMax()-h));if(!busy)document.body.insertAdjacentHTML('beforeend','<div class="flash" style="position:fixed;inset:0;background:radial-gradient(circle,#ffeabb63,transparent);pointer-events:none" onanimationend="this.remove()"></div>')}
 else{life37.note('b'+S.l);S.x*=m?.4:.8;S.hp=hpMax()*.3|0;if(m){if(c>1)S.fail=Math.min(8,(S.fail||0)+1);S.tox=Math.min(100,S.tox+25);log(c>1?'Phá quan thất bại. Tích lũy thêm 7 điểm phần trăm khi dùng đan, tối đa 8 lần.':'Không có đan, cơ hội chỉ 1%. Không tích lũy trợ lực.')}else log('Đột phá thất bại, kinh mạch tổn thương.');time(12*penalty())}}
function plant(j,nm){if(j<0||j>=3||S.plot[j]||(nm&&!S.seed.includes(nm)))return;if(nm){S.seed.splice(S.seed.indexOf(nm),1)}else{if(S.stone<5)return;S.stone-=5}S.plot[j]={n:nm||'Linh thảo',age:1};log('Đã gieo '+S.plot[j].n+' ở ô '+(j+1)+'.')}
function drop(j){if(!S.plot[j]||S.lu<1)return;S.lu--;S.plot[j].age+=100;S.c.drop++;log('Lục dịch • '+S.plot[j].n+' đạt '+Math.floor(S.plot[j].age)+' năm.')}
const MAIN=['Ngọc Tủy Chi','Tử Hầu Hoa','Thiên Linh Quả'],ripe=(nm,a)=>S.plot.findIndex(p=>p&&p.n==nm&&p.age>=a);
const REC={tk:['Tụ Khí Đan',()=>ripe('Linh thảo',100)>=0,()=>S.plot[ripe('Linh thảo',100)]=null,.9],
tc:['Trúc Cơ Đan',()=>MAIN.every(m=>ripe(m,300)>=0),()=>MAIN.forEach(m=>{S.plot[ripe(m,300)]=null;S.seed.push(m)}),.5],
ht:['Hàng Trần Đan',()=>low34()>=5&&ripe('Linh thảo',500)>=0,()=>{useLow34();S.plot[ripe('Linh thảo',500)]=null},.7],
ka:['Cửu Khúc Linh Sâm Đan',()=>S.ma&&S.lo&&ripe('Cửu Khúc Linh Sâm',1000)>=0,()=>S.plot[ripe('Cửu Khúc Linh Sâm',1000)]=null,.62],
htd:['Hóa Thần Đan',()=>enough34()&&ripe('Cửu Khúc Linh Sâm',1500)>=0,()=>{useCores34();S.plot[ripe('Cửu Khúc Linh Sâm',1500)]=null},.5]};
function brewRate(k,mode=0){
 const exp=S.master?.[k]||0,pity=Math.min(4,S.pity?.[k]||0)
 if(pity===4)return 1
 return Math.min(.97,REC[k][3]+originEffect36('brew',0)+destiny38.bonus('brew')/100+(P().br||0)+Math.min(.15,exp*.025)+(way(2)?.10:0)+(stance()===3?.08:0)+pity*.10+(S.kiln?.05:0)+[0,.12,-.15][mode])
}
const fuel=k=>({tk:15,tc:90,ht:160,ka:380,htd:550})[k]
function kiln(){
 if(S.kiln||S.stone<1200||F||E!=null)return
 S.stone-=1200;S.kiln=1;log('Lò cao cấp · tăng tỷ lệ và giữ dược liệu khi nổ lò.')
}
function brew(k,mode=0){
 if(!Object.hasOwn(REC,k)||![0,1,2].includes(mode)||F||E!=null||auto&&mode)return
 const r=REC[k]
 if(!r[1]()||mode===1&&S.stone<fuel(k)||mode===2&&S.pity?.[k]>=4)return
 const odds=brewRate(k,mode)
 if(mode===1)S.stone-=fuel(k)
 S.master??={};S.pity??={}
 r[2]();time(2);if(!S||S.dead)return
 S.master[k]=(S.master[k]||0)+1
 if(R(1)<odds){
  const qty=mode===2?2:1
  S.i[k]+=qty;S.c.brew++;S.pity[k]=0;if(k==='tk')S.firstPill=true
  log('Đan thành · '+r[0]+' ×'+qty+' · lò thứ '+S.master[k])
 }else{
  S.pity[k]=Math.min(4,(S.pity[k]||0)+1)
  let back=k==='tc'?' Thu lại ba mầm.':''
  if(S.kiln&&mode!==2){
   if(k==='ht'||k==='htd'){const n=k==='ht'?2:3;S.c.core+=n;back=' Thu lại '+n+' nội đan.'}
   if(k==='ka'||k==='htd'){S.seed.push('Cửu Khúc Linh Sâm');back+=' Thu lại mầm sâm.'}
   if(k==='tk'||k==='tc'){S.lu=Math.min(3,S.lu+1);back+=' Thu một giọt, tối đa 3.'}
  }
  log('Nổ lò · '+r[0]+' · lần thường kế '+Math.round(brewRate(k)*100)+'%.'+back)
 }
}
function usable(k){return !!have(k)&&!((['tk','hl'].includes(k)&&(S.x>=need()||S.l>=TOP))||(k==='tl'&&S.tox<=0)||(k==='dt'&&S.hp>=hpMax()))}
function feed(j,n){
 const p=S.plot[j]
 if(!p)return
 const count=Math.min(Math.floor(S.lu),Math.ceil((n-p.age)/100))
 for(let i=0;i<count;i++)drop(j)
 if(count>0)log('Dùng '+count+' giọt. '+p.n+' đạt '+Math.floor(p.age)+' năm.')
}
function uproot(j){
 const p=S.plot[j];if(!p)return
 if(p.age>=100&&!confirm('Nhổ cây sẽ mất '+Math.floor(p.age)+' năm dược linh. Tiếp tục?'))return
 if(p.n!=='Linh thảo')S.seed.push(p.n)
 S.plot[j]=null
}
function retreat(){
 if(S.x>=need()||S.l>=TOP||auto)return
 const n=Math.min(6,Math.ceil((need()-S.x)/(50*originEffect36('sit')*(1+destiny38.bonus('sit')/100)*ROOT[S.r][2]*(P().sp||1)*(S.l<13?1:S.l<16?3:S.l<19?7:14))))
 if(16+(S.m+n*6)/12>=life())return log('Không đủ thọ nguyên để bế quan dài.')
 let i=0;while(i<n&&S&&S.x<need()){sit();i++}
 if(S)log('Xuất quan sau '+(i*6)+' tháng. Tu vi '+Math.floor(S.x)+' / '+need()+'.')
}
function safeUp(){
 if(MAJ[S.l]&&chance()>1&&16+S.m/12+penalty()>=life()&&!confirm('Phá quan thất bại sẽ hết thọ nguyên. Vẫn tiếp tục?'))return
 if(MAJ[S.l]&&chance()===1&&!confirm('Chưa có '+REC[MAJ[S.l][0]][0]+'. Chỉ 1% thành công, thất bại mất '+penalty()+' năm và không cộng trợ lực. Vẫn thử?'))return
 if(MAJ[S.l]&&S.x>=need()&&!unready())return beginMind()
 up()
}

function eat(){if(!S.i.tk||S.x>=need()||S.l>=TOP)return;S.i.tk--;S.doses=(S.doses||0)+1;S.x=Math.min(need(),S.x+need()*.3*boost());S.tox=Math.min(100,S.tox+12);log('Dùng Tụ Khí Đan. Đan độc tích lại.')}
/* LINH CĂN */
function gen(){let v=R(100),r=0;while((v-=ROOT[r][1])>=0&&r<5)r++;const k=ROOT[r][4];return{r,e:r==4?[DI[I(3)]]:[...EL].sort(()=>R(1)-.5).slice(0,k)}}
// Character drafts share a fixed 24-hour allowance on this origin.
const budgetKey=DBKEY+'.roll343'
let allowance={count:0,end:0}
function readBudget(){
 try{
  const a=JSON.parse(localStorage.getItem(budgetKey))
  if(Number.isInteger(a?.count)&&a.count>=0&&a.count<=5&&Number.isFinite(a.end))allowance=a
 }catch{}
 if(Date.now()>=allowance.end)allowance={count:0,end:0}
 n=allowance.count
}
addEventListener('storage',e=>{if(e.key===budgetKey&&!S&&who)draw()})
setInterval(()=>{if(!S&&who&&allowance.end&&Date.now()>=allowance.end)draw()},1000)

const rollDrafts=new Map()
const draftKey=name=>DBKEY+'.draft34.'+name
function resumeRoll(){
 if(cloud35.active)return cloud35.resume()
 let draft=rollDrafts.get(who)
 try{
  const saved=JSON.parse(localStorage.getItem(draftKey(who)))
  if(Number.isInteger(saved?.n)&&saved.n>0&&saved.n<=5&&(saved.at||0)>=(draft?.at||0)&&Number.isInteger(saved.roll?.r)&&ROOT[saved.roll.r]&&Array.isArray(saved.roll.e)){
   draft=saved;rollDrafts.set(who,draft)
  }
 }catch{}
 readBudget();roll=draft?.roll||null
}
function reroll(){
 if(cloud35.active)return cloud35.rollCloud()
 if(globalThis.navigator?.locks?.request){
  const owner=who
  return navigator.locks.request(budgetKey,()=>{if(owner===who)spendRoll343()})
 }
 spendRoll343()
}
function spendRoll343(){
 if(!who||S)return
 resumeRoll()
 if(n>=5){draw();return}
 if(!n)allowance.end=Date.now()+86400000
 allowance.count=++n
 try{localStorage.setItem(budgetKey,JSON.stringify(allowance))}catch{}
 roll=destiny38.rollNew()
 const draft={roll,n,at:Date.now()}
 rollDrafts.set(who,draft)
 try{localStorage.setItem(draftKey(who),JSON.stringify(draft))}catch{}
 draw()
}
function finishDraft(name){
 if(cloud35.active)return
 rollDrafts.delete(name)
 try{localStorage.removeItem(draftKey(name))}catch{}
}
// Never mint a random roll, write a draft or reset the shared timer for this option.
function starter391(){return {r:0,e:EL.slice(),seed38:391}}
function begin(fixed=false){
 if(S||!who||cloud35.identity?.rolling||Object.prototype.hasOwnProperty.call(DB,who))return
 resumeRoll()
 if(fixed?(roll||n<5):!roll){draw();return}
 const born=fixed?starter391():roll
 const name=who;book34=-1;view='';page='home';stall='dan';tab='map';S={name,g:sex,p:fixed?0:I(PER.length),r:born.r,e:born.e,l:0,x:0,m:0,hp:60,stone:30,tox:0,lu:1,q:0,bn:0,plot:[null,null,null],seed:[],i:{tk:0,tc:0,ht:0,ka:0,phu:1},c:{sit:0,drop:0,brew:0,main:0,core:0},log:['Đạo đồ bắt đầu.']};S.firstPill=false;birth36(originPick36);S.seed38=destiny38.seed(born,name);S.hp=hpMax();draw();finishDraft(name)}
const OPEN={
 7:'Huyết Sắc Cấm Địa đã mở. Sưu tầm ba mầm chủ dược.',
 13:'Vượt biển tới Loạn Tinh Hải. Thử mở rạn san hô để nuôi Phệ Kim Trùng.',
 16:'Cửa Hư Thiên Điện đã mở. Chuẩn bị phù và kiếm ý trước khi vào.',
 19:'Nguyên Anh thành hình. Dành tám nội đan cho lần phá quan Hóa Thần.',
 22:'Lĩnh thưởng chương 13 tại Bản đồ, rồi chọn Vượt giới.',
 25:'Linh khí duy trì thọ nguyên. Mỗi 3.000 năm phải vượt đại thiên kiếp.',
 28:'Húc Nhật Phong hiện linh vân. Nhân tộc sắp phải đối mặt ma kiếp.',
 31:'Đã qua tâm ma. Hãy cùng Bảo Hoa trở lại Ma Giới.'
}
function ascension(){
 if(!S.awake||!OPEN[S.l]||F||E!=null||view)return ''
 return `<div class="ascend"><img src="${hero()[0]}" alt=""><div><small>ĐỘT PHÁ　/　${Math.floor(16+S.m/12)} TUỔI</small><b>${realm()}</b>${OPEN[S.l]}<div>${btn('Đã rõ','S.awake=0',0,'sub')}</div></div></div>`
}
function availableSet(){
 const open=S.plot.filter(p=>!p).length
 return MAIN.filter(h=>!S.plot.some(p=>p?.n===h)&&S.seed.includes(h)).slice(0,open)
}
function plantSet(){
 const a=availableSet()
 if(!a.length)return
 for(const h of a)plant(S.plot.indexOf(null),h)
 log('Đã trồng '+a.length+' mầm chủ dược vào ô trống.')
}
function waterSet(){
 let count=0
 while(S.lu>=1){
  const p=S.plot.filter(x=>x&&MAIN.includes(x.n)&&x.age<300).sort((a,b)=>a.age-b.age)[0]
  if(!p)break
  drop(S.plot.indexOf(p));count++
 }
 if(count)log('Đã tưới '+count+' giọt. Ưu tiên cây non nhất, dừng khi đủ 300 năm.')
}
function setUI(){
 if(!MAIN.some(h=>S.seed.includes(h)||S.plot.some(p=>p?.n===h)))return ''
 const grown=MAIN.filter(h=>ripe(h,300)>=0).length
 const remaining=MAIN.reduce((v,h)=>{
 const p=S.plot.find(x=>x?.n===h)
 return v+(p?Math.max(0,Math.ceil((300-p.age)/100)):0)
 },0)
 const a=availableSet()
 return `<div class="intent"><b>Chủ dược Trúc Cơ · ${grown}/3 đã đủ tuổi</b><br>
 <small>${remaining?'Cây đang trồng cần thêm '+remaining+' giọt.':grown===3?'Có thể luyện Trúc Cơ Đan.':'Giữ ba ô trống cho ba chủ dược.'}</small>
 <div>${btn('Trồng bộ mầm ('+a.length+')','plantSet()',!a.length)+btn('Tưới đều · '+Math.min(remaining,Math.floor(S.lu))+' giọt','waterSet()',!remaining||S.lu<1,'selected')}</div></div>`
}
