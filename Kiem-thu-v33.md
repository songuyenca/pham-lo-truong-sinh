# Phàm Lộ Trường Sinh v33.0

Bản nâng cấp từ v32 giữ 13 chương Nhân Giới, 42 chặng Phần II và đoạn kết chương 2446. Lựa chọn với Bảo Hoa và Nam Cung Uyển thay đổi trợ lực và lời kết phụ. Các chỉ số, cơ chế và lời kết phụ là thiết kế của game.

## Những thay đổi đáng chú ý

- Lưu và nhập JSON kiểm tra số nguyên, giới hạn, tiến trình, trạng thái trận, ngũ hành, thiên kiếp và nghiệp duyên. Dữ liệu cũ thiếu trường mới được điền mặc định. Khi nhập trùng tên, nhân vật được thêm hậu tố. Ghi thành công vào bộ nhớ máy rồi mới cập nhật danh sách. Giữ khóa lưu cũ pltsv29.
- Bản đồ Linh Giới và Ma Giới có ba tuyến mỗi vùng. Vị trí mạch vượng thay đổi sau chuyến đi. Hái thảo, khai khoáng, vận công rồi đóng hành trang. Thua trùm vẫn giữ hành trang của chặng. Bảng Nhân Giới chuyển thành mục tông môn thu gọn.
- Sổ tay trong Chỉ dẫn ghi điều kiện, nguyên liệu, nơi tìm, tiến độ. Đạo ký lưu tối đa 36 sự kiện quan trọng. Các gợi ý theo ngữ cảnh chỉ hiện lần đầu. Giữ trạng thái bảng mở khi vẽ lại.
- Auto Phần II không mua tài nguyên. Tùy chọn dùng phù mặc định tắt, nếu bật chỉ dùng tối đa một lá trả phí mỗi trận. Auto dừng tại lựa chọn nhân duyên và sau trọng thương. Chế độ tự dừng trước đại cảnh vẫn có hiệu lực.
- 12 NPC giữ tuổi, cảnh giới, quan hệ và sự kiện. Tông môn cho lợi ích khác nhau tại kỳ cơ duyên. Thăm lại vùng cũ giải quyết nhân quả một lần, thay đổi giao tình khi NPC còn sống. Có thể trả nợ một lần với 100 linh thạch.
- Vẫn dùng ba bậc pháp bảo. Chi phí theo bậc là 3/6/10 quặng, 0/1/3 nội đan, 50/180/480 thạch, kèm một Tụ Khí Đan, Lôi Tiêu Phù hoặc Thanh Linh Tán tương ứng. Thanh Lôi dùng một lần mỗi trận, gây ×1,4/1,8/2,2 công và giảm nửa sát thương đòn đáp trả. Né dùng một lần. Mặc đại phu hút máu bằng độc châm. Cực Âm có hàn giáp bị phản kích phá.
- Chọn một hệ trước trận. Kim +5% công, Mộc hồi 5% khi phản kích, Thủy giới hạn độc châm còn 1 độc, Hỏa +12% sát thương kiếm quyết, Thổ giảm 5% sát thương nhận vào. Khắc hệ trùm Linh Giới thêm 5% sát thương. Bổ sung hệ khi vào Luyện Hư mất 3 năm hoặc 350 thạch, giữ nguyên linh căn.

## Công thức và lý do

- Đại cảnh Nhân Giới có đan lấy 35/30/25/20 cộng 3 × chỉ số linh căn (0–5), ngộ tính và truyền thừa, cộng 7 mỗi lần trượt, trừ min(6, làm tròn lên 0,3 × độc), trần 90%. Không đan chỉ 1%, không tăng hay tiêu trợ lực khi trượt. Mất 12/26/75/155 năm như v32. Tiểu cảnh Nhân Giới giữ tỷ lệ cũ.
- Phần II lấy 58 cho đại cảnh hoặc 85 cho tiểu cảnh, cộng 3 × chỉ số linh căn, tối đa 10 từ hộ ấn, cộng 7 mỗi lần trượt, cùng mức trừ độc, trần 96%. Trượt mất 10 năm và 40% tu vi. Sau 8 lần trượt có chuẩn bị ở cùng một cửa, lần đủ điều kiện tiếp theo thành công. Giới hạn trừ độc thấp hơn một lần tích lũy để độc không xóa hết lợi thế. Vẫn phải đủ máu, tu vi, nguyên liệu và thọ nguyên.
- Luyện Tụ Khí, Trúc Cơ, Hàng Trần, Cửu Khúc và Hóa Thần có tỷ lệ gốc 90/50/70/62/50%. Mỗi lò cộng 2,5 điểm phần trăm đến 15. Cộng thiên phú, đạo tu, thế luyện đan và 10 điểm mỗi lần nổ. Trần 97%, sau 4 lần trượt lò tiếp theo chắc chắn thành. Mạo hiểm giảm 15 điểm để đổi hai viên và khóa khi được bảo đảm. Trợ lực mất 15/90/160/380/550 thạch để tăng 12 điểm. Lò cao cấp giá 1.200 thạch, cộng 5 điểm, có thể thu lại lục dịch, mầm hoặc nội đan ở chế độ thường và trợ lực. Cửu Khúc không còn mặc định 100%.
- Phần II dùng công cơ sở theo cấp, thiên phú, kinh nghiệm và thế đánh. Kiếm +2,5%, Canh Tinh +1,5%, pháp bảo +1% mỗi bậc, thuẫn giảm 4%, phù ×1,65 công và +1 kiếm ý. Hiệu ứng trang bị thấp hơn Nhân Giới để trùm vẫn cần chiến thuật. Mỗi lần thua cộng 6% công tái đấu, tối đa 30%, mất 10% thạch và 35% tu vi. Cần hai lần dưỡng thương. Các chỉ số này không áp dụng cho trùm Nhân Giới.
- Kiếp đến sau chặng 5, 11, 17, 23, 29, 35, 41 hoặc khi đến hạn 300/3.000 năm. Khi hai điều kiện trùng nhau chỉ xử lý một kiếp. Mỗi lần vượt nhận 300 thạch và 2 quặng. Sai ba lần hoặc cạn máu sẽ bại kiếp. Đợt cuối kiếp định kỳ có nguy cơ vỡ trận bằng 25 trừ 2 × chỉ số căn, 2 × bậc pháp bảo, 3 × số trận kỳ, tối đa 3 từ hộ ấn, 10 khi dùng kết giới, 8 từ tâm ấn ở mốc 41 và cộng 5 khi độc từ 30. Sàn 0%. Sau khi bại, lần thử lại không chịu vỡ trận ngẫu nhiên nhưng vẫn cần chọn đúng. Không xóa chặng hoặc nhân vật khi bại kiếp.

## Kiểm thử hồi quy

Chạy trên bản web và HTML độc lập bằng Node.js với DOM, thời gian và bộ nhớ mô phỏng. Không suy rộng kết quả này thành kiểm thử Safari hay thiết bị vật lý.

| Giai đoạn | Đã kiểm tra | Kết quả |
|---|---|---|
| Phàm nhân – Luyện Khí | Trắc đủ 6 căn, thứ tự tốc độ, bình, gieo và tưới, Tụ Khí, hết thọ | Đạt |
| Trúc Cơ | Thiếu đan, thiếu nguyên liệu, 8 lần trượt liên tiếp, độc, trần và bảo đảm, thu mầm | Đạt |
| Kết Đan | Săn và dẫn yêu, nội đan, Hàng Trần, trợ lực, lò cao cấp, rèn 3 bậc | Đạt |
| Nguyên Anh – Hóa Thần | Cửa nhiệm vụ, Mã Não Giác, Thiên Diệp Lộ, Linh Sâm, Hóa Thần Đan, chuyển sinh | Đạt |
| Dữ liệu | Số lẻ, âm, quá lớn, NaN, Infinity, sai cảnh giới, mốc kiếp, mẫu chiêu, nhân quả và NPC | Đạt trong các mẫu thử |
| Phần II | Sáu lượt theo sáu loại căn, mỗi lượt 42 chặng, 13 trùm, 11 mức từ 22–32, 108 bài, nạp lại và kiểm tra sau phi thăng | Đạt, mỗi lượt 8 kiếp gồm 1 kiếp thời gian được chủ động kích hoạt |

Kiểm tra chuyển đổi bằng mẫu sinh từ các bản offline cũ. Một hồ sơ Nhân Giới v30.5 và 230 trạng thái mỗi bản v31/v32, trong đó 61 trạng thái giữa trận mỗi bản. Đối chiếu tên, linh thạch, cảnh giới, nhiệm vụ, chặng, mẫu chiêu, lượt và đợt. Không có bản lưu cá nhân để kiểm thử. Nên xuất JSON dự phòng trước khi đổi phiên bản. Không nhập JSON v33 ngược về bản cũ.

## Cân bằng mô phỏng

Nhân Giới dùng 3.000 nhân vật mới mỗi nhóm căn, 12 tính cách luân phiên, 600 mỗi đạo tu, cùng bộ hạt giống và tối đa 4.000 bước. Ngũ căn đạt Hóa Thần từ 1.628 lên 1.703. Thiên căn từ 2.694 lên 2.757. Hai trùm Mặc và Cực Âm khi đọc chiêu, không trang bị đạt lần lượt 1.926 và 1.925 chiến thắng trên 3.000 lần mỗi trùm.

Từng trùm Phần II được thử độc lập 1.000 lần mỗi cấu hình ở đúng cảnh giới, không có hộ ấn hay kiếm thế tích lũy. Cả hai có 144 tháng luyện tập, 30 trận săn, không chọn đạo hay vận hệ. Bộ đủ đồ gồm kiếm, thuẫn, Canh Tinh, pháp bảo bậc 3 và 5 phù dự trữ. Auto v33 được phép dùng một phù mỗi trận. Đây là tỷ lệ thắng ngay lần đầu.

| Trùm | v32 không đồ | v33 không đồ | v33 đủ đồ |
|---|---:|---:|---:|
| Sa Trùng Thú | 100% | 57.9% | 89.9% |
| Ảnh tộc | 100% | 51% | 89.9% |
| Băng Sát Yêu Vương | 100% | 63.4% | 89.7% |
| Minh Lôi Thú | 100% | 74.5% | 82.5% |
| Ma thú Ma Kim | 100% | 60.8% | 83.2% |
| Ma tôn công thành | 100% | 58.9% | 86.9% |
| Phân thân thánh tổ | 100% | 66.3% | 86.6% |
| Nguyên Sát | 87.2% | 60.2% | 89.5% |
| Tâm ma | 70.5% | 58% | 85.3% |
| Minh Trùng Mẫu | 57.1% | 66.4% | 82.3% |
| Tu La Thù | 67.6% | 67.5% | 88.9% |
| Cổ Thụ Tổ Linh | 37% | 68.5% | 82.8% |
| Mã Lương | 17.3% | 73.3% | 82.2% |

Ở v32 đủ đồ thắng 100% trên cả 13 trùm. Trong mô phỏng toàn tuyến, mỗi nhóm 1.000 lượt bắt đầu từ Hóa Thần 500 tuổi, 3.000 thạch và bộ đủ đồ. Mô phỏng chọn nhánh đầu ở hai quyết định, tự giải đúng trận, bật lại sau khi thua và cho tối đa 1.800 bước. Không có lượt bị kẹt. Trung vị ngũ căn từ 172 lên 636 bước, thiên căn từ 141 lên 617. Trung bình 7 kiếp định kỳ so với 0. Cả hai nhóm đều hoàn thành 1.000/1.000 lượt. Ghi nhận 505 và 481 trận thua trùm tương ứng, có tái đấu. Tỷ lệ hoàn thành cao hơn mục tiêu cũ 60%/85%. Đây là giới hạn của cân bằng hiện tại và của cách mô phỏng, chưa đại diện cho chơi tay.

Bản offline không có máy chủ xác minh nguồn gốc tài sản. Kiểm tra giới hạn và nhất quán không ngăn được mọi chỉnh sửa hợp lệ về hình thức hay việc người chơi chủ động quay về một tệp sao lưu cũ. Chưa đo tốc độ khung hình, chưa kiểm thử trực tiếp trên Safari iPhone.

## Tái lập

Chạy trong thư mục mã nguồn bằng Python 3 và Node 20 trở lên.

```sh
python check.py
python build.py
node qa/sim.cjs index.html 3000 23 ways
node qa/part2.cjs index.html 1000
node qa/migrate33.cjs index.html Pham-Lo-Truong-Sinh-v30.5.html Pham-Lo-Truong-Sinh-v31.html Pham-Lo-Truong-Sinh-v32.html
```
