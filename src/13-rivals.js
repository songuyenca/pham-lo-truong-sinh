const Q_LV={3:3,9:16};
/* 12 đối thủ do máy điều khiển, tiến theo thời gian của người chơi */
const NAMES=['Lý Thanh Vân','Trần Mặc','Hạ Tiểu Nhu','Vương Lâm Phong','Đổng Như Yên','Phương Bất Bại','Lâm Tịch','Tô Vãn','Cố Trường An','Mộ Dung Tuyết','Diệp Khinh Chu','Hàn Thiết Sơn'];
const fresh=(name,r,p,e)=>({name,r,p,e,l:0,x:0,m:0,hp:60,stone:30,tox:0,lu:1,q:0,bn:0,plot:[null,null,null],seed:[],inv:{},got:{},i:{tk:0,tc:0,ht:0,ka:0,htd:0,phu:1},c:{sit:0,drop:0,brew:0,main:0,core:0},log:[]});
function asBot(o,fn){const save0=[S,F,E,tab,stall];S=o;migrateLeg(S.sky,!!o.F?.sky);F=o.F||null;E=o.E??null;tab=o.area||'dong';busy=1;try{fn()}finally{startFight();o.F=F;o.E=E;o.area=tab;[S,F,E,tab,stall]=save0;busy=0}}
function rivals(){S.npc??=NAMES.map((n,i)=>{const g=gen(),o=Object.assign(fresh(n,g.r,i,g.e),{bot:1});o.hp=60*(PER[i][2].hp||1)|0;return o});
 const stamp=Date.now(),base=S.rivalTime??S.t??S.at??stamp
 const hours=Math.min(12,Math.max(0,Math.floor((stamp-base)/3600000)))
 S.rivalTime=hours===12||base>stamp?stamp:base+hours*3600000
 S.rivalMonths=(S.rivalMonths||0)+hours*6
 const now=S.m+S.rivalMonths;for(const o of S.npc){for(let i=0;i<40&&!o.dead&&o.m<now+(o.offset45||0);i++){const l=o.l;asBot(o,step);recordRival(o,l)};o.log.length=0}}
const sects=['Hoàng Phong Cốc','Yểm Nguyệt Tông','Linh Thú Sơn','Cự Kiếm Môn','Thanh Hư Môn','Tán tu']
function note(o,event){
 o.events??=[]
 o.events.unshift(Math.floor(o.m/12+16)+' tuổi · '+event)
 o.events.length=Math.min(6,o.events.length)
}
function recordRival(o,old){
 if(o.l>=7&&!o.sect){o.sect=sects[o.p%sects.length];note(o,o.sect==='Tán tu'?'Chọn đời tán tu':'Bái nhập '+o.sect)}
 if(o.l>old&&o.l>=13){note(o,'Đột phá '+realm(o.l));if([13,16,19,22,25,28,31,32].includes(o.l))recordPage(o.name+' · '+realm(o.l))}
 if(o.dead){note(o,'Kiếp này đã khép');recordPage(o.name+' tọa hóa');return}
 if(o.m>=(o.nextFind??120)){
  const gain=25+o.l*6
  o.nextFind=o.m+240;o.stone+=gain
  const tale=['Mở động phủ cổ','Hộ tống thương đoàn','Đoạt linh khoáng','Bán đan ở phường thị'][Math.floor(o.m/240+o.p)%4]
  note(o,tale+' · +'+gain+' linh thạch')
  if(o.sect==='Hoàng Phong Cốc'||o.sect==='Yểm Nguyệt Tông')o.tox=Math.max(0,o.tox-5)
  else if(o.sect==='Cự Kiếm Môn'||o.sect==='Thanh Hư Môn')o.i.phu++
  else if(o.sect==='Linh Thú Sơn')o.c.core++
  else if(o.sect==='Tán tu')o.stone+=25
  if(o.bond>0){S.i.phu++;note(o,'Gửi tặng bạn 1 Lôi Tiêu Phù');log(o.name+' gửi tặng 1 Lôi Tiêu Phù.')}
  if(o.bond<0){o.i.phu+=2;note(o,'Trữ thêm 2 phù để tranh cơ duyên')}
 }
}
function parley(i,kind){
 const o=S.npc[i]
 if(F||E!=null||!o||o.dead||S.m<(S.visitAt||0)||!['share','duel'].includes(kind))return
 const old=o.bond||0
 if(kind==='share'){
  if(S.stone<30)return
  S.stone-=30;o.stone+=30;o.bond=Math.min(3,old+1)
  note(o,old<0?'Nhận lễ hòa giải':'Cùng bạn chia linh thạch')
  log(o.name+(old<0?' đã nguôi giận.':' kết giao cùng bạn.'))
 }else{
  const won=R(100)<duelOdds(o)
  o.bond=Math.max(-3,old-1)
  if(won){S.ore=(S.ore||0)+3;S.c.core++}else{o.ore=(o.ore||0)+3;o.c.core++}
  note(o,won?'Thua bạn ở mạch khoáng':'Đoạt mạch khoáng trước bạn')
  log((won?'Bạn':o.name)+' đoạt 3 linh khoáng và 1 nội đan. Giao tình −1.')
 }
 life40.remember(i,kind==='share'?0:1)
 S.visitAt=S.m+60
}
const duelOdds=o=>Math.max(10,Math.min(90,50+(sense41.hidden()?6:0)+(S.l-o.l)*7+Math.min(8,S.i.phu)-Math.min(8,o.i.phu)))
function readRival(o,i){
 const a=unpackGame(JSON.stringify({...o,name:NAMES[i],npc:null,enc:{fight:o.F,event:o.E,area:o.area}}),true)[0]
 if(Number.isFinite(o.offset45)&&o.offset45>0&&o.offset45<=a.m)a.offset45=o.offset45
 a.bot=1;a.F=a.enc?.fight||null;a.E=a.enc?.event??null;a.area=keys34.includes(o.area)?o.area:'dong';delete a.enc
 a.bond=Number.isInteger(o.bond)&&Math.abs(o.bond)<=3?o.bond:0
 a.sect=sects.includes(o.sect)?o.sect:null
 a.events=Array.isArray(o.events)?o.events.slice(0,6).filter(x=>typeof x==='string').map(x=>x.slice(0,130)):[]
 a.nextFind=Number.isFinite(o.nextFind)?o.nextFind:120
 return a
}
function board(){
 const all=[S,...S.npc].sort((a,b)=>b.l-a.l||b.q-a.q||b.stone-a.stone)
 const wait=Math.ceil(((S.visitAt||0)-S.m)/12)
 return '<h3>Tu Tiên Bảng</h3><small>Mỗi giờ thực cộng 6 tháng cho đối thủ, tối đa 12 giờ mỗi lần trở lại. Mỗi 5 năm trong game được gặp một người. Bạn hữu gửi phù khi gặp cơ duyên, kẻ thù tích phù để tranh mỏ.</small><p>'+(wait>0?'Còn '+wait+' năm tới lần gặp tiếp theo.':'Có thể gặp một đồng đạo.')+'</p>'+all.map((o,j)=>{
 const i=S.npc.indexOf(o),rel=o.bond||0
 const title=(j+1)+'. '+esc(o.name)+' · '+realm(o.l)
 if(i<0)return '<p class="qi">'+title+' (bạn)</p>'
 return '<details data-panel="npc'+i+'"><summary>'+title+'<br><small>'+(o.sect||'Chưa nhập môn')+' · '+Math.floor(16+o.m/12)+' tuổi · '+(o.dead?'Đã tọa hóa':rel>0?'Bạn hữu +'+rel:rel<0?'Kết oán '+rel:'Chưa thân')+'</small></summary><p>'+PER[o.p][0]+' · '+ROOT[o.r][0]+'</p><p>Vùng săn · '+(lands[o.F?.field||o.stock34?.last]?.name||'Chưa săn vùng')+' · Ưu tiên '+lands[pick34(o)].name+'</p>'+(o.events||[]).map(e=>'<div>'+esc(e)+'</div>').join('')+(o.dead?'':btn((rel<0?'Hòa giải':'Kết giao')+' · 30 linh thạch',"parley("+i+",'share')",wait>0||S.stone<30||rel>=3)+btn('Tranh mỏ · '+duelOdds(o)+'% · giao tình −1',"parley("+i+",'duel')",wait>0))+'</details>'
 }).join('')
}
