const hasElement=(o,j)=>o.e.some(x=>x[0]===EL[j][0])||!!((o.sky?.roots||0)&1<<j)
const tunes=['Chưa vận hệ','Kim · +5% công','Mộc · hồi 5% máu khi phản kích','Thủy · độc châm chỉ +1 độc','Hỏa · kiếm quyết +12%','Thổ · chịu ít hơn 5% sát thương']
const tuned=j=>S.tone===j
function toneUI(){
 return '<details data-panel="tone"><summary>Ngũ hành · '+tunes[S.tone||0]+'</summary><small>Chọn một hệ trước trận. Dùng hệ khắc bản mệnh trùm Linh Giới được thêm 5% sát thương. Hệ bổ sung giá 350 thạch hoặc 3 năm tại cửa Luyện Hư.</small><div>'+EL.map(([n],j)=>btn(n,'S.tone='+(j+1),!hasElement(S,j),tuned(j+1)?'g':'')).join('')+'</div><p>'+tunes.slice(1).join('<br>')+'</p></details>'
}
function guardStorm(){
 const s=S.sky
 if(!skyDue()||!s.ward||s.cover||s.hurt||!riskSky()||F||E!=null)return
 s.ward--;s.cover=1;log('Hộ ấn đã kết giới cho kiếp này.')
}
function handbook(){
 const s=S.sky,r=skyRow(),m=MAJ[S.l]
 const info='<h2>Sổ tay tu luyện</h2><p>Gặp lại cố nhân trong Luân hồi. Ôn chuyện để tăng cảm ngộ hoặc lấy phù và dứt duyên. Hóa giải oán thù tốn 20 thạch, đòi khoáng làm thù sâu hơn.</p><p>Mở Bách nghệ. Chưa có vốn có thể tuần sơn. Kiểm tra hạn giao trước khi bế quan dài ngày.</p><p>Kết giao trong Nhân mạch để mở 3v3. Chưa có Phệ Kim Trùng, linh hồ sẽ hỗ trợ.</p><p>Auto dừng khi trọng thương hoặc máu còn tối đa 25% và đòn tới có thể chí mạng. Tự xử lý rồi bật lại. Dưỡng thương tốn thời gian, không mất linh thạch.</p><p>Thần thức tăng theo tu vi, thời gian tĩnh tu và cảm ngộ. Chọn công pháp trước trận, chú ý cảnh báo vượt cấp, thiếu máu hoặc đan độc cao.</p><p>Thăm nhà để nhận đan, kết giao để luận đạo. Mỗi 10 cảm ngộ tăng 1 điểm % phá đại cảnh giới khi đủ điều kiện. Xem hạn biến cố trước khi chọn kỳ tu luyện.</p>'+btn('Nhân mạch',toggle('social40'))+btn('Tu luyện · Auto',toggle('train40'))+'<div class="news39"><b>Thiên Hạ Đại Thế</b> · '+dynasty39.hint()+'<br><small>Thời gian bế quan, lịch luyện và Auto đều tính vào hạn. Chọn một bên hoặc để các tu sĩ tự tranh cơ duyên.</small><br>'+btn('Xem đại thế',toggle('world39'))+'</div><b>'+realm()+'</b> · '+(s?'Phần II '+Math.min(42,s.i+1)+'/42 · '+skyStatus():'Nhân Giới '+Math.min(13,S.q+1)+'/13 · '+(Q[S.q]?.[0]||'Đã hoàn thành'))+'<p>'+(Q[S.q]?.[1]||'')+'</p>'
 if(!s)return info+levelHelp()+(m?rateText():'')+fateLedger()
 if(!r)return info+epilogue(s)+fateLedger()
 const next=SKY.slice(s.i).find(x=>x[5]==='gate'),[x,y,z]=kitNeeds()
 return info+'<p>'+r[2]+'</p><b>'+r[3]+' → '+r[4]+'</b><p>'+(s.ready?'Đã đủ hành trang.':'Còn thiếu '+(x-s.ore)+' khoáng, '+(y-s.herb)+' thảo, '+(z-s.med)+' lần vận công. Đến '+fields[+demonLeg(s.i)].join(', ')+'.')+'</p><p>'+(next?'Cửa kế · '+next[1]+' → '+realm(next[6])+'. Cần đầy tu vi, máu ≥90%, độc ≤30.':'Đích đến · Phi thăng. Vượt 5 đợt trận pháp.')+'</p>'+(S.l===24?'Hệ còn thiếu · '+(missingRoots().map(e=>e[0]).join(', ')||'đã đủ'):'')+rateText()+nav('Về bản đồ','map')+fateLedger()
}
const helps33=['Bắt đầu tại Động phủ, bế quan rồi về Bản đồ lĩnh thưởng. Mỗi lần bế quan tiêu hao thọ nguyên.','Gieo cây, nhỏ lục dịch rồi chọn công thức. Nổ lò mất nguyên liệu nhưng tăng cơ hội lần sau.','Giá đổi sau 6 tháng. Kiểm tra số lượng, bán nhầm chủ dược có thể làm chậm phá quan.','Thủ khi thấy Trọng kích để phản kích. Né Phá thủ một lần mỗi trận.','Chọn đạo cho kiếp này, chọn hệ trước trận. Rèn pháp bảo tiêu hao quặng và nội đan.','Kết giao để được trợ giúp. Tranh mỏ làm giảm giao tình ngay cả khi thắng.','Thu thập trên bản đồ, vận công và đóng hành trang. Theo dõi kiếp vân trước khi đi xa.','Xem điều kiện dưới từng ấn. Thất bại trong Tàn đồ mất 15% linh thạch.']
function firstTip(){
 const j=F?3:view==='bag'||view==='way'?4:view==='top'?5:view==='trail'?7:view?-1:tab==='dong'?1:tab==='cho'?2:tab==='map'?(S.sky?6:0):-1
 if(j<0||S.tips&1<<j)return ''
 S.tips=(S.tips||0)|1<<j
 return '<p class="lore">'+helps33[j]+'</p>'
}
function fatePay(i){
 if(S.fates?.[i]!==-2||S.paid&1<<i||S.stone<100||F||E!=null)return
 S.stone-=100;S.paid=(S.paid||0)|1<<i;log('Nhân quả · trả nợ với '+NAMES[i]+' và hòa giải.')
 if(S.npc?.[i]&&!S.npc[i].dead)S.npc[i].bond=Math.min(3,(S.npc[i].bond||0)+1)
}
function fateLedger(){
 return '<details data-panel="karma"><summary>Nhân quả · '+(S.fates||[]).filter(Boolean).length+'/12</summary>'+ (S.fates||[]).map((x,i)=>!x?'':'<p>'+NAMES[i]+' · '+PLACE[zones[Math.floor(i/3)]][0]+' · '+(Math.abs(x)===1?'Chờ gặp lại':x===2?'Đã báo ân':S.paid&1<<i?'Đã trả nợ':'Đã báo oán '+btn('Hòa giải · 100 thạch','fatePay('+i+')',S.stone<100))+'</p>').join('')+'</details>'
}
