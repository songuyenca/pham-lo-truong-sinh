// One posting per profession per market cycle. Expiration is settled by the next game draw.
const craft44=(()=>{
 const jobs=[
  ['Luyện đan','Giao Tụ Khí Đan','1 Tụ Khí Đan',65,1,'Tỷ lệ thành đan +1 điểm %'],
  ['Luyện khí','Rèn kiếm phôi','2 linh khoáng',44,2,'Công tổ đội +2%'],
  ['Trận pháp','Bày Tụ Linh Trận','1 khoáng, 1 lục dịch',48,3,'Hộ đội giảm thêm 2 điểm %'],
  ['Chế phù','Vẽ Hộ Thân Phù','1 lục dịch, 8 thạch',29,1,'Mua phù rẻ hơn 2%'],
  ['Ngự thú','Thuần dưỡng linh thú','1 nội đan',230,3,'Linh thú đánh thêm 1 điểm'],
  ['Thương nhân','Áp tải linh thạch','50 thạch tiền vốn',80,3,'Bán hàng được thêm 2%'],
  ['Dược sư','Sắc thuốc','1 linh thảo thường từ 100 năm',52,2,'Lục dịch tăng thêm 4 năm'],
  ['Tán tu','Tuần sơn','Ít nhất 70% máu, tốn 10% máu tối đa',20,3,'Cơ duyên +1 điểm %']
 ]
 const num=(v,m)=>Number.isSafeInteger(v)&&v>=0&&v<=m?v:0
 function read(t,o){
  const c={rep:num(o.rep,100),xp:jobs.map((_,j)=>num(o.xp?.[j],100)),taken:num(o.taken,t.m+6)}
  const a=o.order
  if(a&&Number.isInteger(a.i)&&jobs[a.i]&&Number.isInteger(a.j)&&NAMES[a.j]&&Number.isSafeInteger(a.end)&&a.end<=t.m+24&&a.end>=24)
   c.order={i:a.i,j:a.j,end:a.end}
  t.craft44=c
 }
 const rank=i=>Math.floor((S.craft44?.xp?.[i]||0)/20)
 const locked=()=>!S||S.dead||S.bot||busy||fieldBlocked()||S.squad43||S.mind||wound42.active()||S.l>=TOP
 const herb=()=>S.plot.findIndex(p=>p?.n==='Linh thảo'&&p.age>=100)
 const enough=i=>[S.i.tk>0,S.ore>=2,S.ore>=1&&S.lu>=1,S.lu>=1&&S.stone>=8,S.c.core>=1,S.stone>=50,herb()>=0,S.hp>=hpMax()*.7][i]
 function customer(i){
  const live=S.npc.map((o,j)=>o.dead?-1:j).filter(j=>j>=0)
  return live.length?live[(per()+i)%live.length]:-1
 }
 const fee=(i,j)=>Math.floor(jobs[i][3]*(1+rank(i)*.1+(S.craft44?.rep||0)/500+Math.max(0,S.npc[j]?.bond||0)*.04))
 function accept(i){
  if(locked()||!Number.isInteger(i)||!jobs[i]||S.craft44?.order||S.m<S.craft44?.taken)return
  const j=customer(i)
  if(j<0)return
  if(!S.craft44)read(S,{})
  S.craft44.taken=(per()+1)*6
  S.craft44.order={i,j,end:S.m+24}
  log('Đã nhận đơn · '+jobs[i][1]+'. Hạn 24 tháng.')
 }
 function cancel(expired=false){
  const c=S.craft44
  if(!c?.order)return
  const dead=S.npc[c.order.j]?.dead
  if(!dead)c.rep=Math.max(0,c.rep-3)
  delete c.order
  log(dead?'Khách đã mất, khép đơn và giữ danh tiếng.':(expired?'Đơn quá hạn':'Hủy đơn')+' · danh tiếng −3.')
 }
 function check(){
  const a=S.craft44?.order
  if(a&&(S.m>=a.end||S.npc[a.j]?.dead))cancel(true)
 }
 function issue(a){
  const d=jobs[a.i][4]
  return locked()?'Chưa thể giao.':!enough(a.i)?'Thiếu điều kiện.':S.m+d>a.end?'Không kịp hạn.':16+(S.m+d)/12>=life()||S.sky&&S.m+d>=S.sky.next?'Không đủ thời gian an toàn.':''
 }
 function deliver(){
  if(locked())return
  check()
  const c=S.craft44,a=c?.order
  if(!a||issue(a))return
  const {i,j}=a,o=S.npc[j],pay=fee(i,j)
  switch(i){
   case 0:S.i.tk--;break
   case 1:S.ore-=2;break
   case 2:S.ore--;S.lu--;break
   case 3:S.lu--;S.stone-=8;break
   case 4:S.c.core--;break
   case 5:S.stone-=50;break
   case 6:S.plot[herb()]=null;break
   case 7:S.hp-=Math.ceil(hpMax()*.1);break
  }
  delete c.order
  S.stone+=pay;c.rep=Math.min(100,c.rep+5);c.xp[i]=Math.min(100,c.xp[i]+10)
  o.bond=Math.min(3,(o.bond||0)+1);note(o,jobs[i][1]+' · đã nhận hàng')
  time(jobs[i][4])
  log(o.name+' trả '+pay+' thạch · giao tình +1, danh tiếng +5, '+jobs[i][0]+' +10.')
 }
 function panel(){
  const c=S.craft44,a=c?.order
  const card=(i,j)=>{
   const [name,task,mat,,d,buff]=jobs[i]
   return '<section>'+art47.portrait(j)+'<b>'+name+' · '+(c?.xp[i]||0)+'/100</b><p>'+esc(NAMES[j])+' · '+task+' ('+d+' tháng)<br>'+mat+' → '+fee(i,j)+' thạch</p><small>Mỗi 20 điểm · '+buff+'</small><br>'+
    (a?'<p>Còn '+(a.end-S.m)+' tháng. '+issue(a)+'</p>'+btn('Giao đơn','craft44.deliver()',!!issue(a),'g')+btn('Hủy đơn −3 danh tiếng','craft44.cancel()'):btn('Nhận đơn · '+name,'craft44.accept('+i+')',locked()||S.m<c?.taken))+'</section>'
  }
  return '<div class="path40"><h2>Bách nghệ · Danh tiếng '+(c?.rep||0)+'/100</h2><small>Mỗi phiên chợ nhận một đơn, hạn 24 tháng. Khi giao sẽ tiêu hao nguyên liệu. Tiền công tăng theo tay nghề, danh tiếng và giao tình. Hủy hoặc quá hạn mất 3 danh tiếng.</small>'+
   (a?card(a.i,a.j):customer(0)<0?'<p>Không còn khách quen trong kiếp này.</p>':(S.m<c?.taken?'<p>Phiên mới sau '+(c.taken-S.m)+' tháng.</p>':'')+jobs.map((_,i)=>card(i,customer(i))).join(''))+'</div>'
 }
 return {read,rank,panel,accept,deliver,check,cancel}
})()
