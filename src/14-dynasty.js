// Time is measured in character months. Only choices and standing need a save.
// Keep all seeds, event IDs and generation rules stable across reloads.
const dynasty39=(()=>{
 const houses=['Bạch','Tần','Tạ','Dư','Giang','Tống','La','Yến','Đàm','Liễu','Tề','Lục']
 const names=['Thanh Trì','Vô Trần','Nhược Mai','Thiên Vũ','Tịch Nguyệt','Mộc Lan','Trúc Âm','Cảnh Minh','Hành Chu']
 const generations=['','Vân','Huyền','Minh','Chiêu','Ngọc','Hoài','Tử','An','Tịnh']
 const turns=['nhặt được tàn quyển','vượt qua bình cảnh','trọng thương khi săn yêu','được trưởng lão chỉ điểm','gặp tâm ma','tìm thấy linh mạch']
 const events=[
  ['Bí cảnh Thanh La','Sương tan trên vách đá, để lộ một dược viên vô chủ. Hai đoàn người đang lần theo lối cũ.','hái được linh thảo','Hộ tống dược đồng','Đổi thảo lấy thạch'],
  ['Mạch quặng Xích Sa','Lòng sông cạn trơ những đường vân đỏ. Các đoàn khai khoáng đã mang trận kỳ tới giữ bến.','giành quyền khai khoáng','Gia cố cửa mỏ','Bán tin mạch quặng'],
  ['Đại hội luận kiếm','Chủ đài treo thưởng cho người tìm ra chỗ sơ hở trong bộ kiếm quyết khắc trên bia.','đứng đầu kiếm hội','Cùng giải kiếm phổ','Chép kiếm phổ thuê'],
  ['Thú triều Vân Trạch','Tiếng chuông báo động dồn dập trên bến. Một đoàn thuyền dân vẫn mắc kẹt giữa đầm.','đẩy lui thú triều','Tiếp tế người giữ bến','Nhận tiền dẫn thuyền'],
  ['Đan hội Trường Xuân','Lửa lò sắp tắt giữa canh ba. Đan sư hai phái đều thiếu một vị thuốc dẫn.','luyện thành linh đan','Góp thuốc dẫn','Bán dược liệu'],
  ['Di tích Thiên Cơ','Dưới nền tháp đổ có hai tầng trận nhãn. Người phá được trận sẽ giữ bản đồ cổ.','phá được cổ trận','Giữ trận nhãn','Bán bản dập thạch bia']
 ]
 const mix=n=>{n=Math.imul(n^(n>>>16),0x7feb352d);n=Math.imul(n^(n>>>15),0x846ca68b);return (n^(n>>>16))>>>0}
 // Each era starts exactly at a cycle boundary. Even very long retreats take constant time.
 const eras=[[0,0,24],[960,40,120],[4800,72,600],[24000,104,2400],[120000,144,9600]]
 function index(m){
  const [at,id,len]=eras.slice().reverse().find(x=>m>=x[0])
  return id+Math.floor((m-at)/len)
 }
 function slot(id){
  const [at,first,len]=eras.slice().reverse().find(x=>id>=x[1])
  const start=at+(id-first)*len
  return {id,start,end:start+len*3/4,len}
 }
 function state(s){
  if(s.world39)return s.world39
  let seed=mix((s.rebirth||0)+39)
  for(const c of s.name)seed=mix(seed+c.codePointAt(0))
  return {seed,rep:[0,0,0,0,0,0],recent:[]}
 }
 function read(s,o){
  if(!o||!Number.isInteger(o.seed)||o.seed<0||o.seed>4294967295||!Array.isArray(o.rep)||o.rep.length!==6||
   !o.rep.every(v=>Number.isInteger(v)&&v>=0&&v<=5)||!Array.isArray(o.recent))return
  const recent=[]
  for(const row of o.recent.slice(0,8)){
   if(!Array.isArray(row)||row.length!==3||!row.every(Number.isSafeInteger))continue
   const [id,side,m]=row
   if(id<0||id>index(s.m)||![0,1].includes(side)||m>s.m||m<slot(id).start||m>=slot(id).end||recent.some(x=>x[0]===id))continue
   recent.push([id,side,m])
  }
  return {seed:o.seed,rep:o.rep.slice(),recent}
 }
 // Every lineage has a fixed span and staggered succession. A setback slows
 // cultivation for a whole phase. No player RNG, inventories or Auto loops.
 function person(seed,i,m){
  const h=mix(seed+7919*i),span=[80,160,380,840,1500,3600,7200,14400][h%8]*12
  const elapsed=m+(mix(h+1)%Math.min(span,660)),gen=Math.floor(elapsed/span)
  const lived=elapsed%span,year=Math.floor(lived/12),z=mix(h+gen),phase=Math.floor(lived/(span/8))
  const change=mix(z+phase)%turns.length
  const affinity=(Math.floor(z/13)%5),sect=year<4||z%7===0?5:phase>=5&&z%4===0?(affinity+1)%5:affinity
  const levels=[0,13,16,19,22,25,28,31]
  const marks=[0,23,94,210,470,1100,2900,6300,14400]
  let band=0
  while(band<h%8&&year>=marks[band+1])band++
  const base=levels[band],width=band===0?13:band===7?1:3
  const rate=(year-marks[band])/(marks[band+1]-marks[band])
  const l=base+Math.min(width-1,Math.floor(rate*width))
  const given=names[Math.floor(i/12)],family=houses[i%12]
  const name=family+' '+(gen?generations[1+(gen-1)%9]+' ':'')+given
  const career=year<4?'chưa bái sư':sect===5?'du hành độc lập':
   phase>=5&&z%4===0?'rời '+sects[affinity]+' đầu nhập môn mới':
   l>=19?'trưởng lão':l>=13?'đệ tử nội môn':'đệ tử ngoại môn'
  return {i,gen,name,age:16+year,l,sect,career,change,progress:Math.min(99,Math.floor(100*Math.min(.99,rate*width-(l-base))*([1.1,1.25,.55,1.15,.65,1.2][change]))),phase}
 }
 function event(w,id){
  const clock=slot(id),h=mix(w.seed+id),type=(id+w.seed%6)%6
  function contender(offset,avoid){
   let fallback
   for(let j=0;j<108;j++){
    const i=(offset+j)%108,o=person(w.seed,i,clock.start)
    if(o.sect===avoid)continue
    fallback??=o
    if(person(w.seed,i,clock.end).gen===o.gen)return o
   }
   return fallback
  }
  // Anchor both contenders at opening so entrants and stakes cannot reroll.
  const left=contender(h%108,-1),a=left.sect,right=contender(mix(h)%108,a)||person(w.seed,(left.i+1)%108,clock.start),b=right.sect===a?(a+1)%6:right.sect
  const row=w.recent.find(x=>x[0]===id)
  // The stronger contender is favored but a lower realm can upset the contest.
  const first=row?row[1]===0:mix(h+71)%100<50+Math.max(-30,Math.min(30,2*(left.l-right.l)))
  return {...clock,type,a,b,left,right,row,first,title:events[type][0]}
 }
 function live(s,w=state(s)){
  const e=event(w,index(s.m))
  return s.m<e.end&&!e.row&&s.l<TOP&&!s.dead?e:null
 }
 function past(s,w){
  const id=index(s.m),last=s.m>=slot(id).end||w.recent.some(x=>x[0]===id)?id:id-1
  return Array.from({length:Math.min(8,last+1)},(_,i)=>event(w,last-i))
 }
 const duration=m=>m<12?Math.ceil(m)+' tháng':Math.floor(m/12)+' năm'+(m%12?' '+Math.ceil(m%12)+' tháng':'')
 const date=m=>(16+Math.floor(m/12))+' tuổi'+(m%12?' '+m%12+' tháng':'')
 function prizes(e){
  return [
   ['1 Tụ Khí Đan',()=>S.i.tk++],['2 linh khoáng',()=>S.ore=(S.ore||0)+2],
   ['Tăng 8% tu vi tối đa, không vượt trần',()=>S.x=Math.min(need(),S.x+Math.ceil(need()*.08))],
   ['1 nội đan',()=>S.c.core++],['giảm 15 đan độc',()=>S.tox=Math.max(0,S.tox-15)],
   ['1 Lôi Tiêu Phù',()=>S.i.phu++]
  ][e.type]
 }
 function choose(id,side){
  if(!S||S.bot||busy||F||E!=null||S.mind||![0,1].includes(side))return
  const w=state(S),e=live(S,w)
  if(!e||e.id!==id||(!side&&S.stone<15))return
  const reward=prizes(e),gold=20+S.l*3,house=side?e.b:e.a
  let text
  if(!side){
   S.stone-=15;reward[1]()
   text=reward[0]
   if(w.rep[house]>=3){S.i.phu++;text+=' và 1 phù tri ân'}
  }else{
   S.stone+=gold;text='nhận '+gold+' linh thạch'
  }
  w.rep[house]=Math.min(5,w.rep[house]+1)
  w.recent.unshift([id,side,Math.floor(S.m)]);w.recent.length=Math.min(8,w.recent.length)
  S.world39=w
  log('◆ '+e.title+' · '+sects[house]+' · '+text+'.')
 }
 function rollcall(s,w,history){
  const people=Array.from({length:108},(_,i)=>person(w.seed,i,s.m))
  const scores=sects.map(()=>0)
  for(const o of people)scores[o.sect]+=1+o.l
  for(const e of history){
   const winner=e.first?e.left:e.right,o=people[winner.i]
   scores[e.first?e.a:e.b]+=18
   if(o.gen===winner.gen){o.progress=Math.min(99,o.progress+15);o.honor??=e.title}
  }
  return {people,scores}
 }
 function result(e){
  const hero=e.first?e.left:e.right,house=e.first?e.a:e.b
  return '<p><small>'+date(e.row?e.row[2]:e.end)+(e.row?' · Có bạn góp sức':' · Tự phân định')+'</small><br>'+e.title+' · '+hero.name+' '+events[e.type][2]+' cho '+sects[house]+'.</p>'
 }
 function hint(){
  const w=state(S),e=live(S,w)
  if(S.l>=TOP)return 'Đã phi thăng.'
  const next=event(w,index(S.m)+1)
  return e?e.title+' · còn '+duration(e.end-S.m):next.title+' mở sau '+duration(next.start-S.m)
 }
 function panel(){
  const w=state(S),id=index(S.m),e=live(S,w),history=past(S,w)
  const {people,scores}=rollcall(S,w,history)
  let h='<div class="dyn39"><h2>Thiên Hạ Đại Thế</h2><small>'+date(Math.floor(S.m))+' · 108 tu sĩ và 12 đối thủ Tu Tiên Bảng</small>'
  if(e){
   const t=events[e.type],reward=prizes(e)[0]
   h+='<section><small>ĐANG MỞ · CÒN '+duration(e.end-S.m)+'</small><h3>'+e.title+'</h3><p>'+t[1]+'</p>'+
    '<b>'+e.left.name+' · '+sects[e.a]+' · '+realm(e.left.l)+'</b><br>'+btn(t[3]+' · −15 thạch','dynasty39.choose('+id+',0)',S.stone<15,'g')+
    '<p>'+reward+(w.rep[e.a]>=3?' + 1 phù tri ân':'')+'</p>'+
    '<b>'+e.right.name+' · '+sects[e.b]+' · '+realm(e.right.l)+'</b><br>'+btn(t[4],'dynasty39.choose('+id+',1)')+
    '<p>'+('Nhận '+(20+S.l*3)+' linh thạch')+'</p><small>Chọn một bên để quyết định thắng cuộc và tăng 1 danh vọng với bên đó, tối đa 5. Hết hạn, hai bên tự phân định.</small></section>'
  }else h+='<p>'+hint()+'</p>'
  if(!e&&history[0]?.id===id)h+='<section><b>Kết cục kỳ này</b>'+result(history[0])+'</section>'
  if(S.l<TOP)h+='<h3>Lịch sắp tới</h3>'+[1,2,3].map(n=>{
   const x=event(w,id+n)
   return '<p>'+x.title+' · '+date(x.start)+'<br><small>'+sects[x.a]+' và '+sects[x.b]+' · mở '+duration(x.end-x.start)+'</small></p>'
  }).join('')
  h+='<h3>Thế lực</h3><small>Mở từng nhóm để xem tu sĩ. Thế lực tính theo quân số, tu vi và 8 biến cố gần nhất. Danh vọng từ 3 trước khi viện trợ sẽ được thêm 1 phù.</small>'
  for(const k of scores.map((_,i)=>i).sort((a,b)=>scores[b]-scores[a])){
   const list=people.filter(o=>o.sect===k).sort((a,b)=>b.l-a.l||b.progress-a.progress)
   h+='<details data-panel="sect39-'+k+'"><summary>'+sects[k]+' · '+list.length+' người<br><small>Thế lực '+scores[k]+' · Danh vọng '+w.rep[k]+'/5</small></summary>'+
    list.map(o=>'<p><b>'+o.name+'</b> · '+o.age+' tuổi · '+realm(o.l)+' ('+o.progress+'%)<br><small>Đời '+(o.gen+1)+' · '+o.career+' · '+turns[o.change]+(o.honor?' · thắng '+o.honor:'')+'</small></p>').join('')+'</details>'
  }
  return h+'<h3>Phong vân lục</h3>'+(history.map(result).join('')||'Chưa có biến cố nào ngã ngũ.')+'</div>'
 }
 function stories(s,add){
  if(!s.world39)return
  const w=read(s,s.world39)
  if(!w)return
  for(const [id,side,m] of w.recent.slice().reverse()){
   const e=event(w,id),o=side?e.right:e.left
   add(m,'Trong biến cố “'+e.title+'”, '+s.name+' đã giúp '+o.name+' giành phần thắng cho '+sects[side?e.b:e.a]+'.')
  }
 }
 return {read,state,slot,index,event,live,past,rollcall,choose,panel,hint,stories}
})()
