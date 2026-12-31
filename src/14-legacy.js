// A lifetime vocation is independent of the stance selected for a particular fight.
const WAYS=[
 ['Chưa chọn','Chỉ đổi đạo khi chuyển sinh. Thế chiến đấu vẫn đổi được trong Hành trang.'],
 ['Kiếm tu','Kiếm quyết gây ×3,2 công. Mở trận với thêm 1 kiếm ý.'],
 ['Đan tu','Thêm 10 điểm % thành đan, bán đan được thêm 20%.'],
 ['Thể tu','Thêm 18% khí huyết tối đa. Mỗi trận được hồi máu khi Thủ thêm một lần.'],
 ['Trận Phù','Khai trận bằng một phù miễn phí mỗi trận. Dùng đúng lúc Phá thủ sẽ hóa giải đòn đó.'],
 ['Tán tu','Tỉ lệ gặp kỳ ngộ tăng từ 20% lên 30%. Mỗi 4 trận săn thắng nhận thêm 1 nội đan.']
]
const way=k=>S.way===k
const penalty=()=>({12:2,15:5,18:14,21:30})[S.l]||2
const practice=()=>Math.min(6,Math.floor((S.training||0)/24))
const combatXP=()=>Math.min(6,Math.floor((S.wins||0)/5))
const insight=()=>Math.min(5,Math.floor((S.doses||0)/3))
const inherited=()=>Math.min(5,(S.legacy||[]).length)
const stagePower=l=>l<=12?[10+l*5,60+l*25]:[70,360].map(v=>Math.round(v*1.15**(l-12)*1.18**[13,16,19,22,25,28,31].filter(t=>l>=t).length))
const rawStats=l=>stagePower(l).map((v,i)=>Math.floor(v*originEffect36(i?'hp':'atk')*(1+destiny38.bonus(i?'hp':'atk')/100)*(i?(P().hp||1)*(way(3)?1.18:1)*(1+practice()/100):(P().at||1)*(S.sword?1.5:1)*(S.canh?1.3:1)*(1+combatXP()/100))))
const healMax=()=>way(3)?3:2
const swordRate=()=>way(1)?3.2:2.45
const freeSeal=()=>way(4)&&!F?.sealSpent
function pickWay(k){
 if(S.way||F||E!=null||!Number.isInteger(k)||k<1||k>5)return
 const full=S.hp===hpMax()
 life37.note('d'+k);S.way=k;if(full)S.hp=hpMax()
 log('Đạo kiếp này · '+WAYS[k][0]+' · '+WAYS[k][1])
}
function wayArt(i){
 const key=['','sword','alchemy','body','formation','wanderer'][i]
 return key?'<img class="way-art" src="'+EXTRA['path-'+key]+'" alt="">':''
}
function wayPanel(){
 const prev=(S.legacy||[]).map(i=>WAYS[i][0])
 return toneUI()+destiny38.panel(S)+'<h3>'+wayArt(S.way)+'Đạo tu · '+WAYS[S.way||0][0]+'</h3><small>'+WAYS[S.way||0][1]+'</small>'+
 (!S.way?WAYS.slice(1).map(([n,d],i)=>'<div class="option">'+btn(wayArt(i+1)+n,'pickWay('+(i+1)+')')+'<small>'+d+'</small></div>').join(''):'')+
 '<p>Truyền thừa · '+(prev.join(' · ')||'chưa có')+'</p><small>Mỗi đạo từng tu đến Trúc Cơ ở kiếp trước cộng 1 điểm % phá đại cảnh giới Nhân Giới khi có đan. Tối đa 5.</small>'
}
function growth(){
 const [a,h]=rawStats(Math.min(TOP,S.l+1)),[b,c]=rawStats(S.l)
 return '<details data-panel="growth"><summary>'+ (S.l<TOP?'Bậc kế · Công +'+(a-b)+' · Máu +'+(h-c):'Tích lũy tu hành')+'</summary><small>Công cơ bản và trang bị trước thế đánh, pháp bảo. '+(S.l<TOP?realm(S.l+1)+' · '+a+' công, '+h+' máu.':'')+'</small><p>Bế quan '+Math.floor((S.training||0)/12)+' năm · +'+practice()+'% máu (1% mỗi 2 năm, tối đa 6%).<br>Săn thắng '+(S.wins||0)+' trận · +'+combatXP()+'% công (1% mỗi 5 trận, tối đa 6%).<br>Đã dùng '+(S.doses||0)+' viên tu vi · +'+insight()+' điểm % phá đại cảnh khi có đan (1 mỗi 3 viên, tối đa 5).</p></details>'
}
