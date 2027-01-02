// Injuries belong to this life. Legacy sky trials retain their own two-stage recovery.
const wound42=(()=>{
 const active=()=>!!(S&&!S.bot&&!busy&&(S.trauma42||S.sky?.hurt))
 const ready=()=>!busy&&!S.bot&&S.l>=19&&S.l<TOP&&S.m>=(S.soul42||0)
 const scar=()=>!busy&&!S.bot&&(S.root42||0)>S.m
 function read(t,o){
  if([6,12,24].includes(o.trauma42)&&!t.enc&&!t.mind&&!t.sky?.hurt)t.trauma42=o.trauma42
  for(const [k,max] of [['soul42',120],['root42',36]]){
   if(Number.isFinite(o[k])&&o[k]>t.m&&o[k]<=t.m+max)t[k]=o[k]
  }
 }
 function hit(months,deep){
  auto=0;view='';life40.reset()
  S.trauma42=months
  if(deep)S.root42=S.m+months+12
 }
 function escape(team=false){
  if(!ready()||!F&&!team)return false
  life37.note('f'+S.l)
  S.soul42=S.m+120;S.hp=1;S.x=Math.floor(S.x*.9)
  F=null;hit(6,true)
  log('Nguyên Anh thoát thân · giữ linh thạch, mất 10% tu vi. Cần tái tạo nhục thân.')
  return true
 }
 function rest(){
  if(!active()||F||S.mind||E!=null)return
  auto=0
  if(S.sky?.hurt)return skyRest()
  const m=Math.min(S.trauma42,12)
  S.trauma42-=m
  if(!S.trauma42)delete S.trauma42
  S.hp=Math.ceil(hpMax()*(S.trauma42?.55:1))
  log(S.trauma42?'Thương thế đã ổn định.':'Thương thế đã lành.')
  time(m)
 }
 function mend(){
  if(!scar()||active()||F||E!=null||S.mind||skyDue())return
  const m=S.root42-S.m
  if(S.sky&&S.m+m>=S.sky.next)return
  auto=0;delete S.root42;S.hp=hpMax();log('Căn cơ đã vững.');time(m)
 }
 const fatal=m=>16+(S.m+m)/12>=life()
 function panel(){
  const left=S.trauma42||S.sky.hurt*12,m=Math.min(left,12)
  return '<section class="paper path40"><h2>'+art47.icon('state-trong-thuong')+'Trọng thương</h2>'+art('scene-duong-thuong','','banner47')+
   (S.soul42>S.m?'<p>'+art47.icon('state-nguyen-anh')+'Nguyên Anh đang hồi phục · còn '+Math.ceil(S.soul42-S.m)+' tháng mới có thể thoát thân lần nữa.</p>':'')+
   '<p>Còn '+left+' tháng dưỡng thương. Auto đã dừng. Điều trị không tốn linh thạch.</p>'+
   (scar()?'<p>'+art47.icon('state-can-co')+'Căn cơ bị tổn thương. Sau khi lành, có thể tĩnh dưỡng hoặc chờ tự hồi phục.</p>':'')+
   (fatal(m)?'<p class="warn40">Thọ nguyên sẽ cạn trong lần dưỡng thương này.</p>':'')+
   btn('Dưỡng thương · '+m+' tháng',(fatal(m)?"if(confirm('Thọ nguyên sẽ cạn. Tiếp tục?'))":'')+'wound42.rest()',false,'g')+'</section>'
 }
 function status(){
  if(!scar())return ''
  const m=S.root42-S.m
  return '<div class="news39">'+art47.icon('state-can-co')+'Căn cơ tổn thương · tu vi từ bế quan giảm 20%, tự lành sau '+Math.ceil(m)+' tháng. '+
   btn('Tĩnh dưỡng · '+Math.ceil(m)+' tháng','wound42.mend()',fatal(m)||skyDue()||S.sky&&S.root42>=S.sky.next)+'</div>'
 }
 function warning(){
  if(active())return 'Cần dưỡng thương.'
  if(F&&!F.elite&&S.hp<=hpMax()*.25&&enemyPower()*1.22>=S.hp)return 'Máu thấp, đòn tới có thể chí mạng.'
  return ''
 }
 return {active,ready,scar,read,hit,escape,rest,mend,panel,status,warning}
})()
