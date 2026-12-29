function levelHelp(){if(S.l>=22)return '<h3>'+realm()+'</h3>'+skyStatus()+'<p>Vào Bản đồ, lĩnh thưởng Nhân Giới rồi chọn Vượt giới. Vận công để hồi máu, tích tu vi và thanh độc. Phá quan chỉ mở tại mốc cốt truyện tương ứng.</p>'+nav('Đến bản đồ','map');
 const m=MAJ[S.l],t=(ok,s)=>`<div>${ok?'✅':'⬜'} ${s}</div>`,has=(n,a)=>ripe(n,a)>=0;
 let h=`<h3>${realm()} → ${realm(S.l+1)}</h3>`+t(S.x>=need(),`Đầy tu vi (${S.x|0}/${need()}): bế quan ở Động phủ, uống đan hoặc treo máy.`);
 if(m){const pill=S.i[m[0]]>0;let s='';
  if(S.l==12)s=t(S.c.main>=3,`Tìm 3 mầm chủ dược (${S.c.main}/3) bằng cách thám hiểm Huyết Sắc Cấm Địa.`)+MAIN.map(x=>t(has(x,300),`Trồng ${x}, nhỏ lục dịch đến 300 năm.`)).join('');
  if(S.l==15)s=t(S.c.core>=5,`Săn yêu thú ở Loạn Tinh Hải lấy nội đan (${S.c.core}/5).`)+t(has('Linh thảo',500),'Thúc một cây linh thảo đủ 500 năm.');
  if(S.l==18)s=t(S.ma,'Mua Mã Não Giác ở Linh Thảo Trai.')+t(S.lo,'Làm nhiệm vụ đến chương 10, đánh trùm Hư Thiên Điện lấy Thiên Diệp Lộ.')+t(has('Cửu Khúc Linh Sâm',1000),'Mua mầm Linh Sâm, thúc đủ 1000 năm.');
  if(S.l==21)s=t(S.c.core>=8,`Gom nội đan ở Loạn Tinh Hải (${S.c.core}/8).`)+t(has('Cửu Khúc Linh Sâm',1500),'Thúc Linh Sâm đủ 1500 năm.');
  h+=(pill?'':s)+t(pill,`Luyện ${REC[m[0]][0]} ở Lò đan.`)+t(S.hp>=hpMax()*.9,'Máu từ 90% (bế quan để hồi).')+t(S.tox<=30,`Đan độc từ 30 trở xuống (đang ${S.tox}).`)}
 return h+`<p>${S.l<TOP&&S.x>=need()&&!unready()?'👉':'Sau đó'} bấm <b>Đột phá</b> ở Động phủ. Tỉ lệ hiện tại: ${chance()}%.</p>`}
const GUIDE=`<h3>Đạo đồ · Vân Khê</h3>
<p>Chọn đạo trong Hành trang. Mỗi kiếp chỉ chọn một lần. Khi chuyển sinh, đạo từng tu đến Trúc Cơ để lại truyền thừa. Xem phần tích lũy ngay dưới thanh máu. Tu Tiên Bảng cho phép kết giao hoặc tranh cơ duyên với đồng đạo.</p><p>Mỗi vùng có ba kỳ ngộ riêng. Chọn chính hay tà sẽ dẫn tới báo đáp hoặc báo oán vào lần thám hiểm kế tiếp tại đó. Auto chọn chính, riêng Tà Tâm chọn tà.</p>
<p>Mở Hành trang để rèn pháp bảo bản mệnh bằng linh khoáng, nội đan và linh thạch. Ba bậc cộng tối đa 30% công.</p>
<p>Đan độc kéo giảm xác suất phá quan. Ở Nhân Giới, thất bại tiểu cảnh mất 2 năm, phá Trúc Cơ mất 12 năm, Kết Đan 26 năm, Nguyên Anh 75 năm, Hóa Thần 155 năm và tăng 25 độc. Thọ nguyên cạn sẽ kết thúc kiếp này.</p>
<p>Sau chương 1, mở Tàn đồ trên thanh điều hướng. Mỗi vùng có một ấn. Dùng tài nguyên để lấy lợi thế hoặc mạo hiểm lấy hai hộp. Sau bốn ấn, Hóa Thần có thể thử vòng sau khó hơn.</p>
<p>Vào Hành trang để đổi thế. Đánh thường tích 1 kiếm ý, thủ đúng trọng kích phản công và tích 2. Đủ 3 thì dùng Kiếm quyết. Canh lượt sơ hở để gây thêm 50% sát thương. Độc châm có thể chặn bằng thủ.</p>
<p>Nhấn Xuất bản lưu để tải tệp JSON. Ở màn hình đầu dùng Nạp bản lưu để chuyển thiết bị. Tên trùng sẽ được thêm số, không ghi đè. Bảng đối thủ máy tạo lại khi nhập. Lưu game chỉ nằm ở trình duyệt hiện tại.</p>
<h3>Hướng dẫn từ A đến Z</h3>
<p><b>Mục tiêu.</b> Hoàn thành 13 chương Nhân Giới, rồi chọn Vượt giới ở Bản đồ. 42 chặng Linh Giới dẫn đến chương 2446. Chỉ số, chi phí, cơ chế lựa chọn và trận đấu là quy ước của game.</p>
<p><b>Màn hình.</b> Bản đồ để chọn nơi đến (ổ khóa là chưa đủ cảnh giới), thẻ nhân vật ghi tu vi, máu, tuổi, đan độc, linh thạch, bên dưới là nhiệm vụ và nhật ký.</p>
<p><b>1. Tạo nhân vật.</b> Nhập tên, trắc linh căn tối đa 5 lần dùng chung cho mọi tên trong cùng trình duyệt và địa chỉ game, giữ kết quả lần cuối. Linh căn càng ít hệ thì tu càng nhanh, linh căn nhiều hệ thì cơ duyên cao hơn. Tính cách được chia ngẫu nhiên, mỗi loại có thiên phú riêng.</p>
<p><b>2. Năm đầu tiên.</b> Vào Động phủ, bế quan một lần, gieo linh thảo, nhỏ lục dịch một lần (đủ 100 năm), luyện Tụ Khí Đan. Về bản đồ lĩnh thưởng nhiệm vụ.</p>
<p><b>3. Tu vi và đột phá.</b> Đầy thanh tu vi thì bấm Đột phá. Đan độc làm giảm tỉ lệ thành công, bế quan hoặc dùng Thanh Linh Tán để giải.</p>
<p><b>4. Chiến đấu.</b> Tấn công, dùng Lôi Tiêu Phù (đòn gấp ba), Thủ hồi máu tối đa hai lần mỗi trận. Trùm dưới 55% máu chuyển giai đoạn, gặp Phá thủ hãy đánh, hoặc Độn tẩu. Thua trận thường hoặc trùm mất nửa linh thạch. Thua ở Tàn đồ mất 15%. Trước khi gặp trùm nên đầy máu và có vài lá phù.</p>
<p><b>5. Kiếm linh thạch.</b> Thám hiểm, bán đan và linh thảo lâu năm ở quầy Thu mua. Nên mua Thanh Trúc kiếm sớm.</p>
<p><b>6. Bốn cửa ải Nhân Giới.</b><br>• Trúc Cơ (từ tầng 13): tìm 3 mầm chủ dược ở Huyết Sắc Cấm Địa (mở từ tầng 8), thúc đủ 300 năm, luyện Trúc Cơ Đan.<br>• Kết Đan (Trúc Cơ hậu kỳ): 5 nội đan ở Loạn Tinh Hải và linh thảo 500 năm.<br>• Kết Anh (Kết Đan hậu kỳ): mầm Linh Sâm thúc 1000 năm, Mã Não Giác mua ở Linh Thảo Trai, Thiên Diệp Lộ lấy từ trùm Hư Thiên Điện.<br>• Hóa Thần (Nguyên Anh hậu kỳ): 8 nội đan và Linh Sâm 1500 năm.<br>Phá đại cảnh giới cần máu từ 90%, đan độc từ 30 trở xuống. Thất bại khi dùng đan tích lũy 7 điểm phần trăm, tối đa 90%.</p>
<p><b>7. Phường thị.</b> Hàng và giá đổi mỗi 6 tháng. Quầy tán tu đổi vật lấy vật, đấu giá hội bán của hiếm.</p>
<p><b>8. Thọ nguyên.</b> Mỗi việc đều tốn thời gian. Hết thọ thì có thể chuyển sinh, giữ các ấn đã thu, cảnh giới cao sống lâu hơn, Thọ Nguyên Quả thêm 50 năm.</p>
<p><b>9. Sau cốt truyện.</b> Nhiệm vụ tông môn vẫn mở từ Hóa Thần. Sau khi vượt giới, Auto mặc định theo Linh Giới, chọn đổi ưu tiên trên Bản đồ nếu muốn săn quái. Auto tự chọn đường đi và giải trận. Hóa Thần ở Linh Giới gặp tiểu kiếp mỗi 300 năm. Từ Luyện Hư, tuổi không còn giới hạn cố định, đại kiếp mỗi 3.000 năm. Dùng hành đứng trước trong vòng tương khắc để hóa giải.</p>
<p><b>10. Trợ thủ.</b> “Auto Tu Luyện” để nhân vật tự hành động chậm rãi theo tính cách (tu vi nhận được ít hơn tự chơi), bấm lần nữa để dừng. Auto ưu tiên chính tuyến và gộp các lượt chăm cây đến khi có đủ một giọt. Mỗi đợt vẫn trừ thời gian trong game. Tàn đồ, rạn san hô và Hành trang do bạn quyết định. Tu Tiên Bảng cho biết bạn đang đứng đâu so với 12 tu sĩ khác.</p>
<p><b>11. Tĩnh tu (treo máy).</b> Tu vi tự tăng theo giờ thật, cả khi đã tắt game, đến khi đầy thanh thì dừng. Không tốn tuổi thọ, không tự đột phá. Tốc độ gốc mỗi giờ: Luyện Khí 20, Trúc Cơ 8, Kết Đan 3, Nguyên Anh 1, rồi nhân với linh căn và tính cách.</p>
<p><b>12. Tính cách.</b><br>${PER.map(p=>p[0]+': '+p[1]).join('<br>')}</p>
<p><b>13. Mẹo cho người mới.</b><br>• Mua Thanh Trúc kiếm sớm.<br>• Trữ 3–4 lá phù trước khi đánh trùm.<br>• Đan độc cao thì bế quan trước khi đột phá.<br>• Đừng đột phá bốn cửa ải lớn khi chưa có đan.<br>• Đăng nhập lại đúng tên để chơi tiếp. Tiến độ lưu trên trình duyệt này.</p>`;
