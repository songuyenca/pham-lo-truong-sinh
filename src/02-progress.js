const esc=t=>String(t).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
function enter(name){if(DB[name].dead)return rebirth(name);auto=0;view='';book34=-1;S=DB[name];if(S.path40)S.path40=life40.read(S.path40,S.m);migrateLeg(S.sky,!!S.enc?.fight?.sky);who='';roll=null;F=S.enc?.fight||null;E=S.enc?.event??null;tab=S.enc?.area||'map';stall='dan';page='home'}
function login(){const t=$('who').value.trim();if(!t||['__proto__','constructor','prototype'].includes(t)||t.length>20)return alert('Hãy nhập tên nhân vật hợp lệ từ 1 đến 20 ký tự.');if(Object.prototype.hasOwnProperty.call(DB,t))enter(t);else{who=t;originPick36=1;resumeRoll()}}
function logout(){auto=0;view='';save();if(cloud35.active)cloud35.flush();S=null;who='';roll=null;F=E=null;tab='map'}
function remove(i){const k=Object.keys(DB)[i];if(cloud35.active)return cloud35.remove(k);if(confirm('Xóa vĩnh viễn nhân vật '+k+'?')){delete DB[k];store()}}
function loginView(){if(showPreview())return preview342();return btn('Xem 9 cảnh giới',"location.hash='#linh-canh'")+btn('Nạp bản lưu',"$('restore').click()")+btn('Xuất bản lưu','backupGame()',!Object.keys(DB).length)+btn('📖 Hướng dẫn chung',"view=view?'':'help'")+(view?'<div class="card">'+GUIDE+'</div>':'')+`<div class="card" style="text-align:center"><h2>Tạo nhân vật hoặc tiếp tục</h2><input id="who" enterkeyhint="go" autocorrect="off" autocomplete="off" maxlength="20" placeholder="Tên nhân vật" onkeydown="if(event.key=='Enter'){login();draw()}"> ${btn('Vào game','login()',0,'g')}<p><small>Nhập tên chưa sử dụng rồi bấm Vào game để tạo thêm nhân vật. Bạn cũng có thể chọn nhân vật đã lưu ${cloud35.active?'trên tài khoản':'trên máy'}.</small></p></div>`+Object.keys(DB).map((k,i)=>{const c=DB[k];return `<div class="card"><b>${esc(k)}</b> · ${realm(c.l)}<br><small>Chương ${Math.min(c.q+1,Q.length)}/${Q.length}${c.q>=Q.length?' (Nhân Giới hoàn tất, '+c.bn+' nhiệm vụ tông môn) · Linh Giới '+(c.sky?.i||0)+'/'+SKY.length+'':''} · Tuổi ${16+c.m/12|0} · ${money(c.stone)}${c.at?' · chơi lần cuối '+new Date(c.at).toLocaleString('vi-VN'):''}</small><br>${btn(c.dead?'Chuyển sinh':'Tiếp tục',`enter(Object.keys(DB)[${i}])`,0,'g')}<button onclick="life37.open(DB[Object.keys(DB)[${i}]])">Tiên Lộ</button>${btn('Xóa',`remove(${i})`)}</div>`}).join('')}
function recordPage(t){
 if(busy||!S||S.bot)return
 S.pages??=[];S.pages.unshift(Math.floor(S.m/12)+16+' tuổi · '+t);S.pages.length=Math.min(36,S.pages.length)
}
const log=t=>{if(/Đột phá|Phá quan|thất bại|Đan thành|Nổ lò|Kết liễu|cơ duyên|kiếp|nhân quả|bại trận|◆ |Bại trận|chuyển sinh/i.test(t))recordPage(t);S.log.unshift(t);S.log.length=Math.min(S.log.length,7)};
const realm=(l=S.l)=>l<13?'Luyện Khí tầng '+(l+1):l<19?(l<16?'Trúc Cơ ':'Kết Đan ')+['sơ','trung','hậu'][(l-13)%3]+' kỳ':l<22?'Nguyên Anh '+['sơ','trung','hậu'][l-19]+' kỳ':upperRealm(l);
const needAt=l=>l>=22?8500+(l-22)*3500:l<13?40+l*15:l<16?500+(l-13)*250:l<19?1400+(l-16)*600:4000+(l-19)*1500;
const need=()=>needAt(S.l)
const life=()=>S.l>=25?Infinity:(S.l<13?100:S.l<16?200:S.l<19?500:S.l<22?1000:2000)+(S.bonus||0)+destiny38.bonus('life');
const hpMax=()=>rawStats(S.l)[1], atk=()=>rawStats(S.l)[0];
function time(m){
 const warned=S.sky&&S.l<TOP&&!skyDue()
 S.m+=m;pruneMarket(S)
 if(warned&&skyDue())log('Thiên kiếp xuất hiện · trở về Bản đồ.')
 else if(warned&&S.sky.next-S.m<=m&&S.sky.next-S.m>0)log('Kiếp vân kéo tới · còn '+Math.ceil((S.sky.next-S.m)/12)+' năm.')
 S.lu=Math.min(3,S.lu+m/6);S.plot.forEach(p=>p&&(p.age+=m/12));
 if(16+S.m/12>=life()){if(S.bot){S.dead=1;return}auto=0;S.dead=1;S.enc=null;log('Thọ nguyên đã cạn. Có thể chuyển sinh ở màn hình đầu.');DB[S.name]=S;store();alert('Thọ nguyên đã cạn. Kiếp này dừng tại '+realm()+'. Hồ sơ vẫn được lưu.');S=null;who='';roll=null;F=E=null;tab='map'}}

/* NHIỆM VỤ: [tên, lời dẫn, điều kiện, linh thạch, boss?] */
const Q=[
['Thất Huyền Môn','Thiếu niên vào môn phái giang hồ. Đại phu họ Mặc dạy ngươi một khẩu quyết lạ. Hãy bế quan lần đầu.',()=>S.c.sit>0,10],
['Chiếc bình nhỏ','Ngươi nhặt được chiếc bình xanh biết ngưng lục dịch. Gieo linh thảo rồi nhỏ một giọt.',()=>S.c.drop>0,15],
['Viên đan đầu tiên','Luyện một viên Tụ Khí Đan từ linh thảo đủ 100 năm.',()=>(S.firstPill||S.i.tk>0),20],
['Dã tâm của Mặc đại phu','Ngươi phát hiện mình chỉ là vật chứa để lão đoạt xá. Đạt tầng 4 rồi đối mặt. Thủ khi thấy Trọng kích, tích 3 kiếm ý để đánh lúc Lộ sơ hở. Khi lão Phá thủ, hãy tấn công hoặc dùng phù.',()=>S.l>=3,60,['Mặc đại phu',200,33]],
['Bái nhập Hoàng Phong Cốc','Con đường tiên môn mở ra. Tu đến Luyện Khí tầng 8.',()=>S.l>=7,80],
['Huyết sắc thí luyện','Tìm trong Cấm Địa đủ ba mầm chủ dược: Ngọc Tủy Chi, Tử Hầu Hoa, Thiên Linh Quả.',()=>(S.c.main>=3||S.l>=13||S.i.tc>0),100],
['Trúc Cơ','Thúc ba chủ dược đủ 300 năm, luyện Trúc Cơ Đan, đột phá từ tầng 13.',()=>S.l>=13,200],
['Viễn độ Loạn Tinh Hải','Săn yêu thú, thu 5 nội đan để luyện Hàng Trần Đan.',()=>low34()>=5||S.i.ht>0||S.l>=16,200],
['Kết Đan','Đạt Trúc Cơ hậu kỳ, dùng Hàng Trần Đan ngưng kết kim đan.',()=>S.l>=16,400],
['Đỉnh báu dưới điện','Vào Hư Thiên Điện, vượt qua kẻ canh giữ để đoạt Thiên Diệp Lộ.',()=>S.l>=16,300,['Cực Âm lão tổ',720,111]],
['Kết Anh','Gom Cửu Khúc Linh Sâm (1000 năm), Mã Não Giác, Thiên Diệp Lộ. Phá đan thành anh.',()=>S.l>=19,1000],
['Nguyên Anh đại thành','Củng cố nguyên anh đến hậu kỳ.',()=>S.l>=21,1500],
['Hóa Thần','Gom 8 nội đan và Linh Sâm 1500 năm, luyện Hóa Thần Đan, chuẩn bị vượt giới.',()=>S.l>=22,3000]];

function questDone(){const q=Q[S.q];life37.note('q'+S.q);S.stone+=q[3];log('✔ Hoàn thành “'+q[0]+'”, nhận '+q[3]+' linh thạch.');S.q++;}
function quest(){
 if(S.q<Q.length){const q=Q[S.q],ok=q[2]();return `<h3>Chương ${S.q+1}: ${q[0]}</h3><div>${q[1]}</div><p><small>Thưởng • ${money(q[3])}</small></p>`+(q[4]?sense41.warn(Q_LV[S.q],q[4][0])+btn('Quyết chiến '+q[4][0],'boss()',!ok,'g'):btn('Lĩnh thưởng','claim()',!ok,'g'))}
 reroute34();const b=S.b||(S.b=newJob34());b.r=b.r||b.k*(20+S.l*8);
 return `<h3>Tông môn nhiệm vụ #${S.bn+1}</h3>Trừ ${b.k} yêu vật tại ${PLACE[b.p][0]} (${b.done}/${b.k}). Thưởng ${bountyPay36(b.r)} linh thạch.${nav('Đến vùng săn',b.p)}${btn('Lĩnh thưởng','bounty()',b.done<b.k,'g')}`}
function claim(){const q=Q[S.q];if(q&&!q[4]&&q[2]())questDone()}
function bounty(){if(!S.b||S.b.done<S.b.k)return;S.stone+=bountyPay36(S.b.r);S.bn++;S.b=null;log('Xong tông môn nhiệm vụ.')}
function boss(){if(F||E!=null||!Q[S.q]?.[4]||!Q[S.q][2]())return;const b=Q[S.q][4];if(tab=='map')tab=b[0]=='Mặc đại phu'?'dong':'hu';F={n:b[0],hp:Math.round(b[1]*stagePower(Q_LV[S.q])[0]/(10+5*Q_LV[S.q])),max:Math.round(b[1]*stagePower(Q_LV[S.q])[0]/(10+5*Q_LV[S.q])),a:b[2]*stagePower(Q_LV[S.q])[1]/(60+25*Q_LV[S.q]),boss:1,pattern:I(4)}}

/* CHIẾN ĐẤU */
