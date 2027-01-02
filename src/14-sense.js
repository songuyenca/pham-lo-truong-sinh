// Forecasts use deterministic attack patterns, never sample the RNG.
const sense41=(()=>{
 const arts=['Minh Tâm Quyết','Liễm Tức Thuật','Hộ Thần Kinh']
 const desc=['Nhìn trước một chiêu, hai khi thần thức đạt 20. Chuỗi có thể đổi khi trùm chuyển pha.','Giấu một đại cảnh giới khi giao thiệp với tu sĩ máy. Thêm 6 điểm % tranh khoáng và giảm sức ép tranh giá do ân oán. Không đổi bảng xếp hạng.','Giảm 15% sức đánh trực tiếp của địch trong hai lượt đầu.']
 const mode=()=>busy||S.bot?0:S.art41||0
 const power=()=>5+S.l+life40.bonus()+Math.min(10,Math.floor((S.training||0)/60))
 const hidden=()=>mode()===2
 const defense=()=>mode()===3&&!(F.turn>=2)?.85:1
 function select(k){
  if(!F&&E==null&&!S.mind&&[0,1,2,3].includes(k))S.art41=k
 }
 function scout(i){
  const o=S.npc?.[i]
  if(!o||o.dead)return ''
  const gap=power()-(5+o.l)
  const details=gap<0?'Khí tức quá mạnh, cần thêm '+(-gap)+' thần thức.':
   'Tính cách '+PER[o.p||0][0]+' · '+o.i.phu+' phù · '+(gap>=3?'Máu '+Math.ceil(o.hp)+' · '+(o.sect||'Tán tu'):'Cần thêm '+(3-gap)+' thần thức để xem máu và tông môn.')
  return '<details data-panel="probe41-'+i+'"><summary>Dò xét · '+esc(o.name)+' · '+duelOdds(o)+'% tranh khoáng</summary><p>'+realm(o.l)+' · '+details+'</p>'+
   (hidden()?'<small>Đối phương thấy '+realm(Math.max(0,S.l-(S.l<13?1:3)))+'.</small>':'')+
   btn('Tranh khoáng',"parley("+i+",'duel')",S.m<(S.visitAt||0))+'</details>'
 }
 function warn(l,name){
  const danger=S.hp<hpMax()*.7||l>S.l||S.tox>30
  return '<p class="lore">'+(danger?'⚠ Bất lợi · ':'Thần thức · ')+esc(name)+' · '+realm(l)+' · '+Math.floor(S.hp*100/hpMax())+'% máu'+(S.tox>30?' · độc cao':'')+(l>S.l?' · vượt cấp':'')+'<br>'+(mode()?arts[mode()-1]:'Chưa vận công pháp')+' '+btn('Thần thức',toggle('sense41'))+'</p>'
 }
 function preview(){
  if(mode()===3)return (F.turn||0)<2?'<small>Hộ Thần · giảm 15% công địch</small>':''
  if(mode()!==1)return ''
  const seq=[1,2].slice(0,power()>=20?2:1).map(n=>MOVES[intent((F.turn||0)+n)][0])
  return '<small>Minh Tâm · tiếp theo '+seq.join(' → ')+(F.boss?' (nếu chưa chuyển pha)':'')+'</small>'
 }
 function panel(){
  return '<div class="path40"><h2>Thần thức · '+power()+'</h2><small>Tu vi, cảm ngộ và mỗi 5 năm tĩnh tu giúp dò sâu hơn. Tĩnh tu cộng tối đa 10 điểm. Chọn một công pháp trước trận.</small>'+
   arts.map((a,i)=>'<section>'+art47.icon(['art-minh-tam','art-liem-tuc','art-ho-than'][i])+btn(mode()===i+1?'Thu công · '+a:a,'sense41.select('+(mode()===i+1?0:i+1)+')',false,mode()===i+1?'g':'')+'<p>'+desc[i]+'</p></section>').join('')+
   '<h3>Tình báo · tranh khoáng</h3>'+S.npc.map((_,i)=>scout(i)).join('')+'</div>'
 }
 return {panel,select,hidden,defense,preview,warn,power}
})()
