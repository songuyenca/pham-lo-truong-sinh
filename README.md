# pham-lo-truong-sinh
Phàm Lộ Trường Sinh · v34.3

Sau khi hoàn thành 13 chương Nhân Giới, vào Bản đồ và chọn Vượt giới. Phần II tóm lược các mốc của chương 1209–2446 thành 42 chặng. Các số chương theo bản tiếng Việt do người chơi cung cấp. Phần thưởng, chỉ số và cơ chế chiến đấu được thiết kế cho game.

Bản lưu v30, v31, v32 và v33 dùng lại trực tiếp. Nên xuất JSON trước khi chuyển thiết bị. Không nạp bản lưu v34.1 vào phiên bản cũ.

Chạy python check.py để dựng bản web và kiểm tra. Chạy python build.py để dựng tệp offline.

## Sơn hà trong v34.0 và v34.1

Chọn Sơn hà, chọn cảnh giới và đến vùng đã mở. Ba trận thắng săn vùng mở trấn thủ. Thám hiểm cũ vẫn phục vụ nhiệm vụ và mầm dược. Auto Linh Giới có thể săn khi đến vùng mới, không cộng trận đó vào đơn tông môn. Chuyển Auto sang tông môn nếu muốn chuyên săn. Vùng cũ giữ độ khó gốc.

Mở Kho đặc sản trong Hành trang để bán, thanh độc hoặc đổi vật tư. Hàng Trần Đan nhận nội đan Trúc Cơ và Kết Đan. Hóa Thần Đan nhận nội đan Nguyên Anh. Nội đan thường từ các bản trước vẫn dùng được. Hình minh họa mới đang dùng lại tài nguyên có sẵn.

## V34.2 · Linh cảnh

Từ màn hình đầu chọn Xem 9 cảnh giới hoặc mở #linh-canh. Trong game, Động phủ tự chọn hiệu ứng theo tu vi. Hiệu ứng dùng SVG và CSS, tạm dừng ngoài màn hình khi trình duyệt hỗ trợ IntersectionObserver. Bật giảm chuyển động trên thiết bị để hiển thị cảnh tĩnh.

## V34.3 · Tâm Ma và ngũ hành

Quỹ trắc trên trình duyệt hồi đủ 5 lần sau 24 giờ từ lượt đầu. Kết quả nháp vẫn tách theo tên. Cơ chế dùng bộ nhớ cục bộ, không đồng bộ giữa trình duyệt, thiết bị hoặc tệp offline. Nếu bộ nhớ bị chặn, quỹ chỉ tồn tại trong trang đang mở.

Dùng `node qa/balance343.cjs index.html` để đo lại. Mỗi khu dùng 600 cặp trận với cùng hạt ngẫu nhiên, ba loài quái thường, 12 tính cách, đầy máu tại cấp mở khu. Không có trang bị, vật phẩm, chiêu linh căn hay đạo tu. Cách đánh theo ý đồ dùng Thủ trước đòn đặc biệt nếu có thể, sau đó ưu tiên Kiếm quyết đủ 3 điểm. Tỉ lệ này không áp dụng cho người vượt cấp vùng hoặc trấn thủ.

| Khu thám hiểm | Chỉ tấn công | Theo ý đồ |
|---|---:|---:|
| Rừng Thái Nam | 350/600 | 591/600 |
| Huyết Sắc Cấm Địa | 364/600 | 600/600 |
| Loạn Tinh Hải | 368/600 | 599/600 |
| Hư Thiên Điện | 337/600 | 588/600 |
| Tổng | 1419/2400 | 2378/2400 |

Mô phỏng 150 nhân vật mới với linh căn và tính cách ngẫu nhiên, mỗi nhân vật có 12 đối thủ. Chạy bước Auto và cảnh báo thọ nguyên, tiếp tục nếu dừng, giới hạn 4.500 bước mỗi ván. Cả 150 tới Hóa Thần, 0 chết già, 0 kẹt, một ván bật lại Auto một lần. Bài đo bỏ qua thời gian chờ thực và không trả lời thư.

Xem [hai prompt bản đồ](Ban-do-v34.3.md) để thay hình vector Linh Giới và Ma Giới.
