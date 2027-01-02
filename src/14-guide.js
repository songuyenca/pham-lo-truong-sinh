function levelHelp(){if(S.l>=22)return '<h3>'+realm()+'</h3>'+skyStatus()+'<p>Vào Bản đồ, lĩnh thưởng Nhân Giới rồi chọn Vượt giới. Vận công để hồi máu, tích tu vi và thanh độc. Phá quan chỉ mở tại mốc cốt truyện tương ứng.</p>'+nav('Đến bản đồ','map');
 const m=MAJ[S.l],t=(ok,s)=>`<div>${ok?'✅':'⬜'} ${s}</div>`,has=(n,a)=>ripe(n,a)>=0;
 let h=`<h3>${realm()} → ${realm(S.l+1)}</h3>`+t(S.x>=need(),`Đầy tu vi (${S.x|0}/${need()}): bế quan ở Động phủ, uống đan hoặc treo máy.`);
 if(m){const pill=S.i[m[0]]>0;let s='';
  if(S.l==12)s=t(S.c.main>=3,`Tìm 3 mầm chủ dược (${S.c.main}/3) bằng cách thám hiểm Huyết Sắc Cấm Địa.`)+MAIN.map(x=>t(has(x,300),`Trồng ${x}, nhỏ lục dịch đến 300 năm.`)).join('');
  if(S.l==15)s=t(low34()>=5,`Săn yêu thú ở Loạn Tinh Hải lấy nội đan (${low34()}/5).`)+t(has('Linh thảo',500),'Thúc một cây linh thảo đủ 500 năm.');
  if(S.l==18)s=t(S.ma,'Mua Mã Não Giác ở Linh Thảo Trai.')+t(S.lo,'Làm nhiệm vụ đến chương 10, đánh trùm Hư Thiên Điện lấy Thiên Diệp Lộ.')+t(has('Cửu Khúc Linh Sâm',1000),'Mua mầm Linh Sâm, thúc đủ 1000 năm.');
  if(S.l==21)s=t(enough34(),`Săn tại vùng Nguyên Anh trong Sơn hà (${S.c.core+(S.stock34?.cores[3]||0)}/8).`)+t(has('Cửu Khúc Linh Sâm',1500),'Thúc Linh Sâm đủ 1500 năm.');
  h+=(pill?'':s)+t(pill,`Luyện ${REC[m[0]][0]} ở Lò đan.`)+t(S.hp>=hpMax()*.9,'Máu từ 90% (bế quan để hồi).')+t(S.tox<=30,`Đan độc từ 30 trở xuống (đang ${S.tox}).`)}
 return h+`<p>${S.l<TOP&&S.x>=need()&&!unready()?'👉':'Sau đó'} bấm <b>Đột phá</b> ở Động phủ. Tỉ lệ hiện tại: ${chance()}%.</p>`}
const GUIDE=`<h3>Đồng hành · v47</h3>
<p>Mở Đồ giám đồng hành ở màn hình đầu để xem 12 đạo hữu. Tìm họ trong Nhân mạch và Bách nghệ. Giao tình dương cho phép mời cùng phá trận. Thần thức và Trọng thương có biểu tượng riêng cho từng công pháp và trạng thái.</p>
<h3>Đồ giám Linh Giới · v46</h3>
<p>Ở màn hình đăng nhập, mở Đồ giám 12 trùm để xem hình và cách ứng phó. Khi trùm chuyển sang giai đoạn 2, hào quang chuyển đỏ và sức công tăng 15%.</p>
<h3>Luân hồi truyền thừa · Quy Ẩn · v45</h3>
<p>Chuyển sinh khi hết thọ hoặc tự nguyện sau Phi Thăng. Sau chuyển sinh, mở Luân hồi chọn di vật và gặp lại người còn sống khi đủ 17 tuổi. Giữ 20 bản tổng kết gần nhất, 1/5 cảm ngộ và 1/5 điểm nghề giỏi nhất, giữ nguyên truyền thừa cũ. Tài khoản ngoại tuyến hơn 7 ngày chuyển toàn bộ nhân vật sang Quy Ẩn và trở lại khi đăng nhập. Kỷ lục vẫn giữ nguyên. Tài khoản chưa có mốc được 7 ngày kể từ khi ra v45.</p>
<h3>Bách nghệ · đơn hàng tu tiên · v44</h3>
<p>Mỗi phiên chợ 6 tháng nhận một đơn từ khách quen, giao trong 24 tháng. Tám nghề có nguyên liệu, thời gian và lợi ích riêng. Mỗi lần giao tăng 10 điểm nghề, 5 danh tiếng và 1 giao tình. Cứ 20 điểm nghề mở thêm một bậc lợi ích, tối đa 5 bậc. Hủy hoặc quá hạn giảm 3 danh tiếng.</p>
<h3>Tổ đội · Phá trận · v43</h3>
<p>Mở Tổ đội, chọn đồng hành và trận pháp. Đánh 2v2 cùng bạn hoặc linh thú, 3v3 với cả hai. Chọn mục tiêu, canh trọng kích để hộ đội, tích linh lực cho Kiếm trận hoặc pháp bảo đã rèn. Đốt 15% máu tối đa đổi 5 lực. Độn thuật rút đội. Trận lưu qua tải lại và do bạn chỉ huy.</p>
<h3>Trọng thương và Nguyên Anh thoát thân · v42</h3>
<p>Bại trận khiến Auto dừng. Dưỡng thương miễn phí bằng thời gian, mỗi lần tối đa 12 tháng. Khi tổn thương căn cơ, tu vi tích từ bế quan giảm 20% trong 12 tháng sau khi lành. Có thể chờ hoặc tĩnh dưỡng. Từ Nguyên Anh, khi nhận đòn chí mạng trong chiến đấu, tự thoát thân nếu đã hồi chiêu 10 năm. Giữ linh thạch, mất 10% tu vi hiện có và cần 6 tháng tái tạo. Không cứu được khi bại thiên kiếp hay cạn thọ.</p>
<h3>Thần thức và tình báo · v41</h3>
<p>Mở Thần thức để dò tu sĩ, xem xác suất tranh khoáng và chọn một công pháp trước trận. Minh Tâm dự đoán thế đánh, Liễm Tức giấu tu vi trước đối thủ máy và Hộ Thần giảm sát thương hai lượt đầu. Thông tin công khai trên Thiên Đạo Bảng giữ nguyên.</p>
<h3>Nhân mạch và tu luyện · v40</h3>
<p>Trong Nhân mạch, về quê rồi mở thư nhà sau một năm. Kết giao, tặng lễ hoặc trả lời thư để tăng giao tình. Từ 1 điểm có thể bái sư hoặc thu đồ theo tu vi, đủ 3 điểm có thể kết đạo lữ. Luận đạo với người thân thiết tăng cảm ngộ. Hãy hòa giải ân oán để tránh bị tranh giá. Tiên Lộ ghi lại các cuộc gặp gần đây.</p>
<p>Mở Tu luyện · Auto, chọn 6–120 tháng để tích tu vi, điều tức hoặc cảm ngộ. Kiểm tra thọ nguyên và sự kiện sẽ lỡ trước khi bế quan. Lịch luyện mất 3 tháng mỗi trận. Mỗi 10 cảm ngộ cộng 1 điểm phần trăm khi phá đại cảnh giới đủ điều kiện, tối đa 6 điểm, vẫn cần đan và chịu trần.</p>
<p>Auto theo mục tiêu chạy tối đa 10 kỳ, tự dừng khi gặp nguy hiểm. Mặc định dừng trước hạn biến cố thiên hạ. Có thể tắt riêng điều kiện này. Auto tu luyện thông thường vẫn theo chính tuyến.</p>
<p>Thiên Đạo Bảng → Kỷ lục ghi 10 tài khoản trẻ nhất ở từng đại cảnh giới. Mỗi tài khoản chỉ lấy thành tích tốt nhất tại mỗi mốc.</p>
<h3>Thiên Hạ Đại Thế · v39</h3>
<p>Mở từ Bản đồ hoặc Chỉ dẫn · Sổ tay. Lịch riêng từng nhân vật có 6 biến cố luân phiên. Xem 3 kỳ sắp tới trước khi bế quan. Hạn tính theo thời gian trong game, kể cả Auto. Mở xem vẫn chạy Auto, chọn bên sẽ dừng.</p>
<p>Viện trợ tốn 15 thạch để nhận vật phẩm hoặc lợi ích ghi trên thẻ. Làm việc cho bên kia để nhận thạch. Mỗi kỳ chỉ chọn một lần. Danh vọng tăng 1, tối đa 5 mỗi nhóm. Có sẵn 3 điểm sẽ nhận thêm một phù khi viện trợ. Bỏ qua không mất gì, hai bên tự định thắng thua. Tu sĩ cảnh giới cao có lợi thế.</p>
<p>Phong vân lục lưu 8 kết quả gần nhất. Bên thắng cộng 18 thế lực trong thời gian đó và người thắng được cộng 15 điểm tiến độ tu luyện, tối đa 99%. Mở từng thế lực để xem 108 tu sĩ đổi thế hệ, nhập môn và gặp biến cố. 12 đối thủ quen thuộc vẫn ở Tu Tiên Bảng. Tiên Lộ kể lại tối đa 8 lần bạn tham gia gần nhất.</p>
<h3>Nhập đạo và Tiên Lộ</h3>
<p>Đổi xuất thân miễn phí trước khi nhập đạo. Trắc lại thay cả linh căn và 1–3 đặc tính. Xem Chi tiết để tìm đạo lộ hợp mệnh cách hoặc thức tỉnh miễn phí cho nhân vật cũ. Mở Tiên Lộ cạnh Thiên Đạo Bảng để đọc lại hành trình.</p>
<p><b>Sơn hà · 30 vùng.</b> Chọn cảnh giới rồi mở vùng săn. Sau 3 trận thắng được đánh trấn thủ. Kỳ ngộ mỗi vùng dùng một lần. Mở Hành trang → Kho đặc sản để bán, thanh độc hoặc tiếp tế. Mỗi khi đến vùng mới ở Linh Giới, Auto có thể săn lấy tiếp tế trước khi vận công. Đổi ưu tiên Auto sang tông môn để săn thường xuyên.</p><h3>Đạo đồ · Vân Khê</h3>
<p>Chọn đạo trong Hành trang. Mỗi kiếp chỉ chọn một lần. Khi chuyển sinh, đạo từng tu đến Trúc Cơ để lại truyền thừa. Xem phần tích lũy ngay dưới thanh máu. Tu Tiên Bảng cho phép kết giao hoặc tranh cơ duyên với đồng đạo.</p><p>Mỗi vùng có ba kỳ ngộ riêng. Chọn chính hay tà sẽ dẫn tới báo đáp hoặc báo oán vào lần thám hiểm kế tiếp tại đó. Auto chọn chính, riêng Tà Tâm chọn tà.</p>
<p>Mở Hành trang để rèn pháp bảo bản mệnh bằng linh khoáng, nội đan và linh thạch. Ba bậc cộng tối đa 30% công.</p>
<p>Đan độc kéo giảm xác suất phá quan. Ở Nhân Giới, thất bại tiểu cảnh mất 2 năm, phá Trúc Cơ mất 2 năm, Kết Đan 5 năm, Nguyên Anh 14 năm, Hóa Thần 30 năm và tăng 25 độc. Thọ nguyên cạn sẽ kết thúc kiếp này.</p>
<p>Sau chương 1, mở Tàn đồ trên thanh điều hướng. Mỗi vùng có một ấn. Dùng tài nguyên để lấy lợi thế hoặc mạo hiểm lấy hai hộp. Sau bốn ấn, Hóa Thần có thể thử vòng sau khó hơn.</p>
<p>Vào Hành trang để đổi thế. Đánh thường tích 1 kiếm ý, thủ đúng trọng kích phản công và tích 2. Đủ 3 thì dùng Kiếm quyết. Canh lượt sơ hở để gây thêm 50% sát thương. Độc châm có thể chặn bằng thủ.</p>
<p>Nhấn Xuất bản lưu để tải tệp JSON. Ở màn hình đầu dùng Nạp bản lưu để chuyển thiết bị. Tên trùng sẽ được thêm số, không ghi đè. Bảng đối thủ máy tạo lại khi nhập. Lưu game chỉ nằm ở trình duyệt hiện tại.</p>
<h3>Hướng dẫn từ A đến Z</h3>
<p><b>Mục tiêu.</b> Hoàn thành 13 chương Nhân Giới, rồi chọn Vượt giới ở Bản đồ. 42 chặng Linh Giới dẫn đến chương 2446. Chỉ số, chi phí, cơ chế lựa chọn và trận đấu là quy ước của game.</p>
<p><b>Màn hình.</b> Bản đồ để chọn nơi đến (ổ khóa là chưa đủ cảnh giới), thẻ nhân vật ghi tu vi, máu, tuổi, đan độc, linh thạch, bên dưới là nhiệm vụ và nhật ký.</p>
<p><b>1. Tạo nhân vật · v40.</b> Chọn Đổi nhân vật, nhập tên mới rồi bấm Vào game. Mỗi nhân vật mới có 5 lượt trắc riêng, gồm lần đầu và 4 lần trắc lại. Quay lại đúng tên để tiếp tục. Nếu chưa nhập đạo, lượt hồi đủ sau 24 giờ từ lần trắc đầu của nhân vật đó. Bấm Nhập đạo để chốt kết quả gần nhất. Nhân vật đã nhập đạo không thể trắc lại.</p>
<p><b>2. Năm đầu tiên.</b> Vào Động phủ, bế quan một lần, gieo linh thảo, nhỏ lục dịch một lần (đủ 100 năm), luyện Tụ Khí Đan. Về bản đồ lĩnh thưởng nhiệm vụ.</p>
<p><b>3. Tu vi và đột phá.</b> Đầy thanh tu vi thì bấm Đột phá. Đan độc làm giảm tỉ lệ thành công, bế quan hoặc dùng Thanh Linh Tán để giải.</p>
<p><b>V34.3 · Đọc ý đồ.</b> Thủ để chặn Phá giáp, Hút máu và Phản đòn. Tấn công khi địch tụ lực rồi thủ lúc Thiên chấn. Kim khắc Mộc, Mộc khắc Thổ, Thổ khắc Thủy, Thủy khắc Hỏa, Hỏa khắc Kim. Mỗi chiêu nghỉ ba lượt.</p>
<p>Đủ đan, phá giải đúng mỗi lượt Tâm Ma cộng 5 điểm phần trăm. Auto tự ứng chiến, trừ khi chọn dừng trước đại cảnh.</p>
<p>Làm lại tối đa sáu thao tác liên tiếp trong cùng nhóm ở phiên hiện tại. Chuỗi dừng khi thiếu nguyên liệu, gặp sự kiện, nổ lò, có thư, sắp hết thọ, máu dưới 70% hoặc độc trên 30. Thư thách đấu, cầu cứu và tranh mua thay phiên nhau. Bạn hữu gửi phù sau bốn năm, kẻ thù tăng ngưỡng đấu giá.</p>
<p><b>4. Chiến đấu.</b> Tấn công, dùng Lôi Tiêu Phù (đòn gấp ba), Thủ hồi máu tối đa hai lần mỗi trận. Trùm dưới 55% máu chuyển giai đoạn, gặp Phá thủ hãy đánh, hoặc Độn tẩu. Tại Nhân Giới thua trận thường hoặc trùm mất nửa linh thạch. Tại Linh Giới, thua mất 10% thạch và 35% tu vi, cần dưỡng thương hai lượt. Thua ở Tàn đồ mất 15%. Trước khi gặp trùm nên đầy máu và có vài lá phù.</p>
<p><b>5. Kiếm linh thạch.</b> Thám hiểm, bán đan và linh thảo lâu năm ở quầy Thu mua. Nên mua Thanh Trúc kiếm sớm.</p>
<p><b>6. Bốn cửa ải Nhân Giới.</b><br>• Trúc Cơ (từ tầng 13): tìm 3 mầm chủ dược ở Huyết Sắc Cấm Địa (mở từ tầng 8), thúc đủ 300 năm, luyện Trúc Cơ Đan.<br>• Kết Đan (Trúc Cơ hậu kỳ): 5 nội đan ở Loạn Tinh Hải và linh thảo 500 năm.<br>• Kết Anh (Kết Đan hậu kỳ): mầm Linh Sâm thúc 1000 năm, Mã Não Giác mua ở Linh Thảo Trai, Thiên Diệp Lộ lấy từ trùm Hư Thiên Điện.<br>• Hóa Thần (Nguyên Anh hậu kỳ): 8 nội đan và Linh Sâm 1500 năm.<br>Phá đại cảnh giới cần máu từ 90%, đan độc từ 30 trở xuống. Thất bại khi dùng đan tích lũy 7 điểm phần trăm, tối đa 90%.</p>
<p><b>7. Phường thị.</b> Hàng và giá đổi mỗi 6 tháng. Quầy tán tu đổi vật lấy vật, đấu giá hội bán của hiếm.</p>
<p><b>8. Thọ nguyên.</b> Mỗi việc đều tốn thời gian. Hết thọ thì có thể chuyển sinh, giữ các ấn đã thu, cảnh giới cao sống lâu hơn, Thọ Nguyên Quả thêm 50 năm.</p>
<p><b>9. Sau cốt truyện.</b> Nhiệm vụ tông môn vẫn mở từ Hóa Thần. Sau khi vượt giới, Auto mặc định theo Linh Giới, chọn đổi ưu tiên trên Bản đồ nếu muốn săn quái. Auto tự chọn đường đi và giải trận. Hóa Thần ở Linh Giới gặp tiểu kiếp mỗi 300 năm. Từ Luyện Hư, tuổi không còn giới hạn cố định, đại kiếp mỗi 3.000 năm. Các mốc 5, 11, 17, 23, 29, 35, 41 cũng gọi kiếp. Dùng gợi ý để chọn hệ khắc chế. Bại kiếp phải dưỡng thương, thử lại không bị vỡ trận ngẫu nhiên. Auto dừng để bạn quyết định với Bảo Hoa và Nam Cung Uyển.</p>
<p><b>10. Trợ thủ.</b> “Auto Tu Luyện” để nhân vật tự hành động chậm rãi theo tính cách (tu vi nhận được ít hơn tự chơi), bấm lần nữa để dừng. Auto ưu tiên chính tuyến và gộp các lượt chăm cây đến khi có đủ một giọt. Mỗi đợt vẫn trừ thời gian trong game. Tàn đồ, rạn san hô và Hành trang do bạn quyết định. Tu Tiên Bảng cho biết bạn đang đứng đâu so với 12 tu sĩ khác.</p>
<p><b>11. Tĩnh tu (treo máy).</b> Tu vi tự tăng theo giờ thật, cả khi đã tắt game, đến khi đầy thanh thì dừng. Không tốn tuổi thọ, không tự đột phá. Tốc độ gốc mỗi giờ: Luyện Khí 20, Trúc Cơ 8, Kết Đan 3, Nguyên Anh 1, rồi nhân với linh căn và tính cách.</p>
<p><b>12. Tính cách.</b><br>${PER.map(p=>p[0]+': '+p[1]).join('<br>')}</p>
<p><b>13. Mẹo cho người mới.</b><br>• Mua Thanh Trúc kiếm sớm.<br>• Mỗi trận trùm Nhân Giới chỉ dùng một phù, kể cả phù miễn phí.<br>• Đan độc cao thì bế quan trước khi đột phá.<br>• Đừng đột phá bốn cửa ải lớn khi chưa có đan.<br>• Đăng nhập lại đúng tên để chơi tiếp. Tiến độ lưu trên trình duyệt này.</p>`;
