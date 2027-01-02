// The current Auto order belongs to one live character only. Never resume it on login.
const life40=(()=>{
 const roles=['Sư phụ','Đệ tử','Đạo lữ']
 const memories=['Chia linh thạch','Tranh mạch khoáng','Thư kết nghĩa','Thư bất hòa','Báo ân','Kết oán','Bái sư','Thu đồ','Kết duyên','Đoạn duyên','Luận đạo','Hòa giải','Về thăm nhà','Nhận thư nhà','Ngộ đạo','Lịch luyện']
 const goals=['Tích tu vi','Điều tức','Cảm ngộ','Lịch luyện']
 let order=null
 function read(raw,m){
  const num=(n,max,def=0)=>Number.isInteger(n)&&n>=0&&n<=max?n:def
  const ties=[-1,-1,-1]
  for(let j=0;j<3;j++){
   const i=num(raw.ties?.[j],11,-1)
   if(!ties.includes(i))ties[j]=i
  }
  const past=Array.isArray(raw.past)?raw.past.slice(-24).filter(x=>Array.isArray(x)&&x.length===3&&Number.isFinite(x[0])&&x[0]>=0&&x[0]<=m&&Number.isInteger(x[1])&&x[1]>=-1&&x[1]<12&&num(x[2],15,-1)>=0):[]
  return {ties,past,kin:num(raw.kin,3),wis:num(raw.wis,60),letter:num(raw.letter,m+24),meet:num(raw.meet,m+12),goal:num(raw.goal,3),months:num(raw.months,120)||6,guard:raw.guard!==false}
 }
 const data=()=>S.path40||read({},S.m)
 const save=()=>S.path40??=read({},S.m)
 const bonus=()=>Math.floor((S.path40?.wis||0)/10)
 function remember(i,k){
  if(busy||S.bot)return
  const p=save()
  p.past.push([S.m,i,k])
  if(p.past.length>24)p.past.shift()
 }
 function stories(s,add){
  if(!s.path40)return
  for(const [m,i,k] of read(s.path40,s.m).past){
   const n=NAMES[i]
   add(m,[,,,,,,'Một lạy dưới hiên, '+n+' từ đó là ân sư.','Bên đèn, người truyền tâm pháp cho '+n+'.','Giữa đường trường sinh, người hẹn cùng '+n+' đi hết kiếp này.','Từ biệt '+n+', mỗi người một ngả.',,,'Trở về cố hương, người lại thấy khói bếp năm nào.',,'Sau bao mùa tĩnh tọa, một niệm bỗng thông.'][k]||memories[k]+(n?' cùng '+n:'')+'.')
  }
 }
 function learn(n){
  const p=save(),old=p.wis
  p.wis=Math.min(60,old+n)
  if(Math.floor(old/10)<bonus())remember(-1,14)
  return p.wis-old
 }
 function risk(m){
  if(S.l>=TOP)return 'Đã phi thăng.'
  if(wound42.active())return 'Cần dưỡng thương.'
  if(fieldBlocked()||S.mind||S.dead)return 'Hãy giải quyết biến cố hoặc thương thế trước khi đi.'
  if(m>=(life()-16)*12-S.m)return 'Không đủ thọ nguyên.'
  if(S.sky&&S.m+m>=S.sky.next)return 'Thiên kiếp sắp tới. Hãy chọn kỳ ngắn hơn.'
  return ''
 }
 function home(){
  const p=data()
  if(risk(3)||p.letter||S.stone<10)return
  S.stone-=10;time(3)
  save().kin=Math.min(3,p.kin+1);save().letter=S.m+12
  remember(-1,12);log('Đã gửi 10 linh thạch về quê. Một năm sau sẽ có hồi âm.')
 }
 function letter(){
  const p=data()
  if(fieldBlocked()||S.mind||!p.letter||S.m<p.letter)return
  p.letter=0;S.i.tk+=p.kin;remember(-1,13)
  log('Thư nhà · Cả nhà vẫn bình an. Gửi con '+p.kin+' Tụ Khí Đan.')
 }
 function can(p,o,j){
  return p.ties[j]===-1&&o.bond>=(j===2?3:1)&&(j===0?o.l>S.l:j===1?o.l<S.l:true)
 }
 function meet(i,j){
  const o=S.npc?.[i],p=data(),role=p.ties.indexOf(i)
  if(!o||fieldBlocked()||S.mind)return
  if(j===3&&role>=0){p.ties[role]=-1;remember(i,9);log('Khép lại mối duyên với '+o.name+'.');return}
  if(o.dead||p.meet>S.m)return
  if(j===4){
   if(risk(3))return
   const b=o.bond||0
   time(3)
   o.bond=Math.min(3,b+1)
   let msg=b<0?'Gác chuyện cũ, giao tình +1.':b===0?'Kết giao, giao tình +1.':'Luận đạo, cảm ngộ +'+learn([5,4,3][role]??2)+'.'
   if(role===2&&b>0){S.hp=hpMax();S.tox=Math.max(0,S.tox-10);msg+=' Song tu hồi đầy máu, giải tối đa 10 độc.'}
   if(role===1&&b>0)o.x=Math.min(needAt(o.l),o.x+needAt(o.l)*.2)
   note(o,msg);remember(i,b<0?11:10);log(o.name+' · '+msg)
  }else{
   if(role>=0||!roles[j]||!can(p,o,j))return
   save().ties[j]=i;remember(i,6+j);log(memories[6+j]+' · '+o.name)
  }
  save().meet=S.m+12
 }
 function social(){
  const p=data(),left=p.meet-S.m
  const family=S.origin36===6?'Nghĩa thân ở Miếu Sơn Thần':'Gia đình · '+(origins36[S.origin36]?.[1]||'Cố hương')
  return '<div class="path40"><h2>Nhân mạch</h2><section>'+art('scene-thu-nha','','banner47')+'<b>'+family+' · '+p.kin+'/3</b><p>Mỗi lần về quê tăng một bậc thân tình. Sau một năm, thư nhà gửi số Tụ Khí Đan bằng bậc thân tình.</p>'+
   (p.letter?btn(p.letter>S.m?'Thư về sau '+Math.ceil(p.letter-S.m)+' tháng':'Mở thư nhà · +'+p.kin+' đan','life40.letter()',p.letter>S.m):btn('Thăm nhà · 3 tháng, 10 thạch','life40.home()',S.stone<10||risk(3)))+'</section>'+
   '<p>'+roles.map((r,j)=>r+' · '+(NAMES[p.ties[j]]||'—')).join('<br>')+'</p><small>Giao tình ≥ 1 để bái người cao hơn hoặc nhận đồ đệ thấp hơn. Đạt 3 để kết duyên. Mỗi người một vai. Bất hòa cần làm lành trước khi luận đạo. '+(left>0?'Hẹn lại sau '+Math.ceil(left)+' tháng.':'Mỗi năm gặp một lần.')+'</small>'+
   S.npc.map((o,i)=>{
    const j=p.ties.indexOf(i),b=o.bond||0,act=(t,k,off)=>btn(t,'life40.meet('+i+','+k+')',off)
    return '<details data-panel="tie40-'+i+'"><summary>'+art47.portrait(i)+o.name+' · '+(o.dead?'Đã khuất':j>=0?roles[j]:b<0?'Oán':b>=2?'Tri kỷ':b?'Bạn':'Sơ giao')+' ('+b+')</summary><p>'+realm(o.l)+' · '+p.past.filter(x=>x[1]===i).slice(-3).map(x=>memories[x[2]]).join(' · ')+'</p>'+
     (o.dead?'':act((b<0?'Hòa giải':b===0?'Kết giao':'Luận đạo +'+([5,4,3][j]??2)+' cảm ngộ')+' · 3 tháng',4,left>0||risk(3))+
     (j<0?roles.map((_,k)=>can(p,o,k)?act(memories[k],k,left>0):'').join(''):j===2?' Song tu hồi máu và giải độc.':j===1?' Đệ tử cũng tăng tu vi.':'')+
     btn('Tặng 30 thạch',"parley("+i+",'share')",S.stone<30||S.m<S.visitAt)+btn('Tranh khoáng',"parley("+i+",'duel')",S.m<S.visitAt))+
     (j>=0?act(o.dead?'Mãn tang':'Từ biệt',3):'')+'</details>'
   }).join('')+'</div>'
 }
 function forecast(){
  const p=data(),g=p.goal,m=g===3?3:p.months,end=S.m+m
  const missed=[],w=dynasty39.state(S)
  for(let id=dynasty39.index(S.m);id<=dynasty39.index(end);id++){
   const e=dynasty39.event(w,id)
   if(!e.row&&e.end>S.m&&e.end<=end)missed.push(e.title)
  }
  if(S.craft44?.order?.end<=end)missed.push('Hạn đơn Bách nghệ')
  const xp=Math.max(0,Math.min(need()-S.x,sitGain40()*[1,.4,.25,0][g]*m/6))
  const tox=Math.min(S.tox,[5,15,3,0][g]*m/6)
  const gain=Math.min(60-p.wis,g===2?Math.floor(m/3):0)
  const key=pick34(S)
  const danger=risk(m)||(g===3&&S.hp<hpMax()*.7?'Cần ít nhất 70% máu.':'')
  return {g,m,missed,xp,tox,gain,key,danger,left:(life()-16)*12-end}
 }
 function perform(){
  const {g,m,xp,tox,gain,key,danger}=forecast()
  if(danger)return log(danger)
  if(g===3){
   hunt34(key)
   if(F){F.campaign=false;remember(-1,15)}
   return
  }
  S.training=(S.training||0)+m;S.c.sit++
  S.x=Math.min(need(),S.x+xp);S.tox-=tox;S.hp=hpMax()
  time(m);learn(gain)
  log(goals[g]+' · '+m+' tháng, +'+xp.toFixed(1)+' tu vi, +'+gain+' cảm ngộ.')
 }
 function config(k,v){
  if(k==='months'&&Number.isInteger(v)&&v>=6&&v<=120||k==='goal'&&goals[v]&&Number.isInteger(v)||k==='guard'&&typeof v==='boolean')save()[k]=v
 }
 function reset(){order=null}
 function stop(s){auto=0;reset();log('Auto dừng · '+s)}
 function reason(f){
  const p=data()
  return f.danger||(S.hp<hpMax()*.5?'Máu dưới 50%.':
   f.left<=48?'Thọ nguyên sắp cạn.':
   f.g===0&&S.x>=need()?'Tu vi đã đầy.':
   f.g===1&&S.hp>=hpMax()&&!S.tox?'Đã bình phục.':
   f.g===2&&p.wis>=60?'Đã đủ cảm ngộ.':
   p.guard&&f.missed.length?'Sắp lỡ '+f.missed[0]+'.':'')
 }
 function start(){
  const why=reason(forecast())
  if(why)return stop(why)
  order={owner:S,left:10};auto=1;view=''
  log('Auto · '+goals[data().goal]+' · tối đa 10 kỳ.')
 }
 function tick(){
  if(!order)return step()
  if(order.owner!==S)return stop('Đổi nhân vật.')
  if(F&&order.fight===F){
   if(S.hp<hpMax()*.5||enemyPower()*1.25>=S.hp||intent()==='mirror')return stop('Đòn nguy hiểm, hãy tự ứng phó.')
   step()
   if(F||!auto)return
   order.fight=null
  }else{
   const why=reason(forecast())
   if(why)return stop(why)
   perform()
   if(F?.field&&!F.boss){order.fight=F;return}
  }
  if(F||E!=null||S.mind)return stop('Gặp biến cố, hãy tự ứng phó.')
  const next=reason(forecast())
  if(next||!--order.left)return stop(next||'Đủ 10 kỳ.')
 }
 function train(){
  const p=data(),f=forecast(),why=reason(f)
  return '<div class="path40"><h2>Tu luyện · Auto</h2><div class="actions">'+goals.map((t,i)=>btn(t,"life40.config('goal',"+i+")",false,i===f.g?'g':'')).join('')+'</div><section>'+
   (f.g===3?'<b>'+lands[f.key].name+' · 3 tháng</b><p>Đối thủ '+realm(lands[f.key].l)+'. Cần 70% máu. Thắng trận được 2 cảm ngộ và chiến lợi phẩm. Có thể trọng thương.</p>':
    '<label>Thời hạn · <b>'+f.m+' tháng</b><input type="range" min="6" max="120" value="'+f.m+'" onchange="manual(()=>life40.config(\'months\',+this.value));draw()"></label>'+
    '<p>Tu vi +'+f.xp.toFixed(1)+' · Đan độc −'+f.tox.toFixed(1)+'<br>Hồi đầy máu · Cảm ngộ +'+f.gain+'</p>')+
   'Thọ còn lại sau kỳ này · '+(Number.isFinite(f.left)?Math.max(0,Math.floor(f.left))+' tháng':'Vô hạn')+
   '<p>Cảm ngộ '+p.wis+'/60 · +'+bonus()+' điểm % phá đại cảnh giới khi đủ điều kiện, vẫn áp dụng trần.</p>'+
   (f.missed.length?'<p class="warn40">Sẽ bỏ lỡ · '+f.missed.join(', ')+'</p>':'')+
   (f.danger?'<p class="warn40">'+f.danger+'</p>':'')+btn(f.g===3?'Xuất hành':'Bế quan '+f.m+' tháng','life40.perform()',!!f.danger,'g')+'</section>'+
   '<h3>Auto theo mục tiêu</h3><small>Mỗi 4 giây một kỳ như dự báo, tối đa 10 kỳ. Dừng khi đạt mục tiêu, gặp phản đòn, đòn nguy hiểm, biến cố, máu dưới 50%, sắp tới thiên kiếp hoặc còn tối đa 4 năm thọ. Nút Auto thường vẫn theo chính tuyến.</small><p>'+
   btn('Dừng trước hạn sự kiện · '+(p.guard?'Bật':'Tắt'),"life40.config('guard',"+!p.guard+")")+
   (auto?btn('Dừng Auto','auto=0;life40.reset()'):btn('Auto · '+goals[f.g],'auto=0;life40.start()',!!why,'g'))+'</p>'+(why?'<small>'+why+'</small>':'')+'</div>'
 }
 return {social,train,read,remember,stories,bonus,learn,home,letter,meet,forecast,perform,config,reset,start,tick}
})()
