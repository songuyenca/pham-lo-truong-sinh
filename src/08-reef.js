// Separate coral habitat. Story details and balancing choices are labelled in the codex.
const reef=()=>S.reef??={leaf:0,stored:0,brood:0,catch:0,bed:false,discovered:false}
const colony=()=>S.reef?.brood||0
function marine(k){
 if(S.l<13||tab!=='hai'||F||E!=null||auto)return
 const a=reef()
 if(k==='start'&&!a.bed&&S.stone>=60){S.stone-=60;a.bed=true;a.discovered=true;a.leaf=0;return log('Đã đặt Nghê Thường Thảo trên rạn. Thúc lá bằng lục dịch.')}
 if(k==='grow'&&a.bed&&S.lu>=1){
  S.lu--;a.leaf++;a.stored++
  if(a.leaf===13){a.bed=false;return log('Lá cuối đã mở. Có thể đặt gốc mới trên rạn san hô.')}
  return log('Lá thứ '+a.leaf+' mở. Dành lá để dẫn yêu hoặc nuôi đàn trùng.')
 }
 if(k==='lure'&&a.stored){
  a.stored--;time(3);if(!S)return
  const p=PLACE.hai
  F={n:p[4],a:Math.round(65*stagePower(S.l)[1]/stagePower(13)[1]),hp:Math.round(420*stagePower(S.l)[0]/stagePower(13)[0]),max:Math.round(420*stagePower(S.l)[0]/stagePower(13)[0]),lured:true}
  return log('Mùi hương kéo yêu thú lên mặt nước. Thắng trận nhận ít nhất 2 nội đan.')
 }
 if(k==='feed'&&a.brood<3&&a.stored>=a.brood+1&&S.c.core>=1&&a.catch){
  a.stored-=a.brood+1;S.c.core--;a.brood++
  return log(['','Phệ Kim Trùng nhận chủ. Phản kích gọi đàn trùng trợ chiến.','Đàn trùng tiến giai. Sát thương trợ chiến tăng.','Kim giáp đại thành. Đàn trùng đồng loạt xuất kích.'][a.brood])
 }
}
function reefLoot(){
 const a=reef()
 a.catch++
 S.c.core+=2
 log(a.catch===1?'Thu 2 nội đan và tìm được trứng Phệ Kim Trùng trên xác yêu thú.':'Đã thu 2 nội đan nhờ Nghê Thường Thảo.')
}
function reefUI(){
 const a=reef(),req=a.brood+1
 return `<hr><div class="spread"><h3>${art("lure","Nghê Thường Thảo")}Rạn san hô</h3><small>${Math.floor(S.lu)} lục dịch · ${a.stored} lá · ${S.c.core} nội đan</small></div>
 <p>${a.bed?'Nghê Thường Thảo · đã mở '+a.leaf+'/13 lá':'Đặt cây trên rạn. Dùng lục dịch thúc lá để dẫn yêu thú hoặc nuôi linh trùng.'}</p>
 <div class="leaves" aria-label="Số lá đã mở">${Array.from({length:13},(_,i)=>'<i class="'+(i<a.leaf?'lit':'')+'"></i>').join('')}</div>
 ${a.bed?btn('Mở lá · 1 giọt',"marine('grow')",S.lu<1):btn('Đặt cây · 60 linh thạch',"marine('start')",S.stone<60)}
 ${btn('Dẫn yêu · 1 lá · '+(420+65*(S.l-13))+' máu / '+(65+7*(S.l-13))+' công',"marine('lure')",!a.stored ,'g')}
 <p><small>Trận 3 tháng · địch mạnh hơn bình thường · thắng nhận 2 nội đan thay cho lượt rơi ngẫu nhiên.</small></p>
 <div class="intent"><b>${art(a.brood>=2?"pet-beetle-0"+a.brood:"swarm","Phệ Kim Trùng")}Phệ Kim Trùng　${'◆'.repeat(a.brood)+'◇'.repeat(3-a.brood)}</b><br>
 ${!a.catch?'Thắng trận dẫn yêu đầu tiên để tìm trứng.':(a.brood?'Khi thủ đúng trọng kích, đàn trùng gây thêm '+a.brood*40+'% công.':'Đã có trứng. Ấp trứng trên rạn để nhận chủ.')+(a.brood<3?'<br>'+btn((a.brood?'Tiến giai':'Ấp trứng')+' · '+req+' lá + 1 nội đan',"marine('feed')",a.stored<req||S.c.core<1):'')}</div>
 <details data-panel="reef"><summary>Đọc Tàng thư · Chương 391</summary><p>Trong truyện, Nghê Thường Thảo mọc trên san hô, có 13 lá cuộn, khoảng hơn trăm năm mở một lá. Hương tỏa trong 6–7 ngày, có thể dẫn dụ yêu thú biển.</p><small>Trong game, giữ lá trong kho, đổi nội đan để nuôi trùng và hiệu ứng phản kích là quy ước cân bằng riêng.</small></details>`
}
