// Region order matches the four seals. Preserve the first five v29 event IDs.
const zones=['son','cam','hai','hu']
const SPECIES={}
;[
 [['Sói sương','venom heavy open normal'],['Sói đầu đàn','heavy normal heavy open']],
 [['Rết huyết giáp','break normal venom open'],['Rết mù','venom venom heavy open']],
 [['Giao điện','normal break open heavy'],['Giao độc','venom normal venom open heavy']],
 [['Vệ binh đồng','heavy break normal open'],['Khôi lỗi song ấn','break heavy open venom']]
].forEach((rows,i)=>{
 const z=zones[i]
 SPECIES[z]=rows.map(([name,seq],index)=>{
  const sprite=EXTRA['mob-'+z+'-0'+(index+1)]
  MOB[name]=sprite?[sprite,448,448]:MOB[PLACE[z][4]]
  BEHAVIOR[name]=seq.split(' ')
  return name
 })
})
const tales=[
 ['Bẫy dưới gốc tùng kẹp chân hươu trắng.','Gỡ bẫy','Lấy gạc','Hươu dẫn tới khe quặng','Thợ săn đòi bồi thường'],
 ['Đứa trẻ lạc đường ôm một cuộn da thú.','Đưa về thôn','Cướp bản đồ','Thôn trưởng tặng phù','Dân làng giăng bẫy'],
 ['Một tổ ong linh rơi vào đám cháy.','Dập lửa','Lấy mật','Ong chúa trả mật giải độc','Bầy ong truy đuổi'],
 ['Hai đệ tử mắc kẹt sau thạch môn.','Chống cửa','Lục tay nải','Hai người tặng linh khoáng','Đồng môn đòi nợ'],
 ['Chủ vườn đang mê man bên hoa độc.','Đưa ra cửa hang','Đào trộm hoa','Chủ vườn tặng phù','Hoa độc phát tác'],
 ['Dược đồng đánh rơi bình giải dược cuối.','Trả bình','Giấu bình','Dược đồng giúp thanh độc','Bình nứt rò độc'],
 ['Một bè tre đang chìm dưới mưa đá.','Cứu thợ lặn','Vớt rương','Thợ lặn biếu quặng','Thủy thủ đòi tiền chuộc'],
 ['Đèn biển tắt, thương thuyền sắp đâm đá.','Thắp đèn','Dẫn thuyền vào bãi cạn','Thuyền trưởng gửi phù','Hộ vệ phục kích'],
 ['Giao con mắc trong lưới độc.','Cắt lưới','Lấy vảy','Giao mẫu tẩy độc','Giao mẫu phun sương độc'],
 ['Hồn thợ đúc cầu xin được siêu thoát.','Phá xiềng','Rút hồn lực','Hồn thợ chỉ mạch quặng','Kiếm nô đến thu phí'],
 ['Một khôi lỗi vẫn ôm di thư.','Giao thư','Bán thư','Truyền nhân biếu phù','Hộ pháp chặn đánh'],
 ['Hắc khí tràn qua mặt gương cổ.','Phong ấn','Hút hắc khí','Gương soi sạch đan độc','Hắc khí phản phệ']
]
tales.forEach(([story,good,bad],i)=>EV.push([story,[
 ['Chính · '+good,()=>bindFate(i,1)],['Tà · '+bad+' (+80 linh thạch)',()=>bindFate(i,-1)]
]]))
function bindFate(i,side){
 if(S.fates?.[i]||!tales[i]||![1,-1].includes(side))return 'Duyên này đã định.'
 S.fates??=[];S.fates[i]=side;life37.note((side>0?'g':'h')+i)
 if(side<0)S.stone+=80
 return (side>0?'Kết thiện duyên.':'Nhận 80 linh thạch, kết oán.')+' Lần sau trở lại vùng này sẽ rõ nhân quả.'
}
function pending(z){
 return (S.fates||[]).findIndex((x,i)=>Math.abs(x)===1&&zones[Math.floor(i/3)]===z)
}
function resolveFate(){
 const i=pending(tab)
 if(i<0)return false
 const good=S.fates[i]>0
 S.fates[i]*=2;life37.note((good?'o':'p')+i)
 let result
 if(good){
  if(i%3===0){S.ore=(S.ore||0)+3;result='+3 linh khoáng'}
  if(i%3===1){S.i.phu+=2;result='+2 phù'}
  if(i%3===2){S.tox=0;S.i.tk++;result='hết độc, +1 Tụ Khí Đan'}
 }else{
  if(i%3===0){S.stone=Math.max(0,S.stone-120);result='mất tối đa 120 linh thạch'}
  if(i%3===1){S.hp=Math.ceil(S.hp*.65);result='mất 35% máu hiện có'}
  if(i%3===2){S.tox=Math.min(100,S.tox+30);result='+30 đan độc'}
 }
 const o=S.npc?.[i]
 if(o&&!o.dead){o.bond=Math.max(-3,Math.min(3,(o.bond||0)+(good?1:-1)));life40.remember(S.npc.indexOf(o),good?4:5);note(o,good?'Gặp lại ân nhân':'Tranh cơ duyên với cố nhân')}
 log('Nhân quả · '+NAMES[i]+' · '+tales[i][good?3:4]+' · '+result+'.');return true
}
function regionEvent(){
 const ids=tales.map((_,i)=>i).filter(i=>zones[Math.floor(i/3)]===tab&&!S.fates?.[i])
 return ids.length&&R(1)<.8?5+ids[I(ids.length)]:I(5)
}
const forging=[['Phôi trúc',3,0,50,'tk'],['Lôi văn',6,1,180,'phu'],['Thanh Lôi Kiếm',10,3,480,'tl']]
function forgeReady(){
 const r=forging[S.relic||0]
 return r&&!F&&E==null&&(S.ore||0)>=r[1]&&S.c.core>=r[2]&&S.stone>=r[3]&&have(r[4])>=1
}
function forge(){
 if(!forgeReady())return
 const [,ore,core,cost,k]=forging[S.relic||0]
 add(k,-1);S.stone-=cost;S.ore-=ore;S.c.core-=core;S.relic=(S.relic||0)+1
 log('Bản mệnh · '+forging[S.relic-1][0]+' · mở Thanh Lôi, giảm nửa đòn khi kích hoạt.')
}
function forgeUI(){
 const l=S.relic||0,r=forging[l]
 return '<h3>Pháp bảo bản mệnh · '+(l?forging[l-1][0]:'Chưa rèn')+'</h3><div class="intent">Bậc '+l+'/3 · Công +'+l*10+'% ở Nhân Giới · +'+l+'% tại Linh Giới. Mỗi bậc giảm 2 điểm % vỡ trận. Thanh Lôi dùng một lần mỗi trận.<br><small>Linh khoáng ×'+(S.ore||0)+' · Nội đan ×'+S.c.core+' · Mỗi trận thường thắng nhận 1 quặng.</small><br>'+(r?btn('Rèn '+r[0],'forge()',!forgeReady(),'g')+'<br>'+r[1]+' quặng · '+r[2]+' nội đan · '+r[3]+' linh thạch · 1 '+IT[r[4]][0]+' (có '+have(r[4])+')':'Đã viên mãn')+'</div>'
}

function variantTint(){
 if(MOB[F.n]?.[0]===EXTRA['mob-13-01'])return 'none'
 if(F.field)return 'hue-rotate('+((lands[F.field].id*31)%135-60)+'deg)'
 const i=SPECIES[tab]?.indexOf(F.n)
 if(i>=0&&EXTRA['mob-'+tab+'-0'+(i+1)])return 'none'
 return i===0?'hue-rotate(48deg) saturate(1.55)':i===1?'hue-rotate(-65deg) brightness(1.2)':'none'
}
