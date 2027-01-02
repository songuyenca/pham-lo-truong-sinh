// Handcrafted goals checked only on the player's save, independent of the main quest.
const JOURNAL=[
 ['Bình nhỏ thức giấc','Nhỏ giọt lục dịch đầu tiên.',()=>S.c.drop>=1,'Hạt giống bén rễ. Hãy luyện Tụ Khí Đan khi cây tròn 100 năm.'],
 ['Đan hương','Thành công ít nhất 3 lò.',()=>S.c.brew>=3,'Luyện lại cùng một đan phương để tăng độ thuần thục.'],
 ['Phản kiếm','Thủ trúng trọng kích 3 lần.',()=>S.counters>=3,'Khi địch lộ sơ hở, Kiếm quyết nhân thêm 1,5 sát thương.'],
 ['Tìm đủ ba mầm','Tìm ba mầm chủ dược trong Huyết Sắc Cấm Địa.',()=>S.c.main>=3,'Chương 158–159 nhắc ba chủ dược và 31 phụ dược. Bản game rút gọn còn ba cây đủ 300 năm.'],
 ['Người giữ lời','Trả 30 linh thạch giúp người lái đò, rồi thắng yêu thú biển.',()=>S.repaid,'Ông lão trao 2 nội đan. Có thể gặp lại ông trong những lần lịch luyện sau.'],
 ['Gọi sóng','Mở lá Nghê Thường Thảo và hạ yêu thú bị dẫn dụ.',()=>S.reef?.catch>0,'Đừng dùng hết lá. Để dành một lá và một nội đan cho lần ấp đầu.'],
 ['Kim giáp','Nuôi Phệ Kim Trùng đến bậc 3.',()=>colony()>=3,'Phản kích nay được cộng 120% chỉ số công.'],
 ['Tàn đồ quy nhất','Thu đủ bốn ấn đầu tiên.',()=>marks()>=4,'Khởi đầu mỗi trận với một điểm kiếm ý.'],
 ['Rèn kiếm','Sở hữu Thanh Trúc kiếm và Canh Tinh.',()=>S.sword&&S.canh,'Trong nguyên tác, Canh Tinh gắn với quá trình gia cường phi kiếm để bày Đại Canh Kiếm Trận.'],
 ['Phiêu du','Hoàn thành 13 chương Nhân Giới.',()=>S.q>=13,'Đến Bản đồ, chọn Vượt giới để tiếp tục.']
]
function chronicle(){
 S.earned??={}
 JOURNAL.forEach(([title,,test],i)=>{if(!S.earned[i]&&test())S.earned[i]=Math.floor(S.m/12)+16})
}
function journalUI(){
 const done=Object.keys(S.earned).length
 return '<h2>Đạo ký</h2><details data-panel="events"><summary>Nhật ký · 36 sự kiện gần nhất</summary>'+(S.pages||[]).map(t=>'<p>'+esc(t)+'</p>').join('')+'</details>'+fateLedger()+'<small>'+done+' / '+JOURNAL.length+' dấu mốc · '+(S.counters||0)+' lần phản kích</small><progress aria-label="Đạo ký" max="'+JOURNAL.length+'" value="'+done+'"></progress>'+JOURNAL.map(([title,hint,,text],i)=>{
 const doneAt=S.earned[i]
 return '<div class="plot"><div class="spread"><b>'+(doneAt?'◆ ':'◇ ')+title+'</b><small>'+(doneAt?doneAt+' tuổi':'Chưa đạt')+'</small></div>'+hint+(doneAt?'<p class="lore">'+text+'</p>':'')+'</div>'
 }).join('')
}
function advice(){
 if(S.l>=22&&S.l<TOP)return skyStatus()
 if(S.l>=TOP)return 'Viên mãn • Thử Tàn đồ hoặc nhận nhiệm vụ tông môn.'
 if(S.q===0)return 'Bế quan 6 tháng rồi về Bản đồ nhận thưởng.'
 if(S.q===1)return 'Gieo linh thảo, sau đó nhỏ lục dịch vào cây.'
 if(S.q===2)return 'Mở Lò đan, luyện Tụ Khí Đan từ cây 100 năm.'
 if(S.q===5&&S.c.main<3)return 'Đến Cấm Địa tìm thêm '+(3-S.c.main)+' mầm chủ dược.'
 if(S.q===7&&S.c.core<5&&!S.i.ht)return 'Đến Loạn Tinh Hải • còn thiếu '+(5-S.c.core)+' nội đan.'
 if(MAJ[S.l]&&!S.i[MAJ[S.l][0]])return 'Chuẩn bị '+REC[MAJ[S.l][0]][0]+' trước khi phá quan.'
 return S.x>=need()?'Đã đầy tu vi. Về Động phủ để đột phá.':'Tu luyện tới '+realm(S.l+1)+'.'
}
function objective(){
 if(auto||F||E!=null||view||tab==='map')return ''
 const q=Q[S.q],ready=q&&q[2]()
 if(!q&&S.l<TOP)return '<div class="ribbon">'+nav('Linh Giới · '+skyStatus(),'map')+'</div>'
 if(!q)return S.b?'<div class="ribbon">Tông môn · '+PLACE[S.b.p][0]+' · '+S.b.done+'/'+S.b.k+(S.b.done>=S.b.k?btn('Lĩnh thưởng','bounty()',false,'g'):'')+'</div>':''
 return '<div class="ribbon"><b>'+ (S.q+1)+' · '+q[0]+'</b>　'+(ready?(q[4]?btn('Về bản đồ quyết chiến',"home()"):btn('Lĩnh thưởng','claim()',false,'g')):'<small>'+advice()+'</small>')+'</div>'
}
function setAuto(){
 if(S.squad43||F?.elite||S.mind)return
 if(!auto&&wound42.warning())return log(wound42.warning())
 life40.reset();auto=!auto;view=''
 if(auto&&S.l>=TOP&&!S.b&&S.q>=Q.length)quest()
}
