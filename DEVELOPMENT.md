# Phàm Lộ Trường Sinh v34.2

Dùng Python 3.9+ và Node 20+. Thư mục art chứa các ảnh WebP đã nén, src chứa mã game và SVG. Tệp HTML offline tối đa 10 MB (10.000.000 byte) có thể mở trực tiếp bằng trình duyệt trên máy tính. Để dùng trên iPhone, đưa nội dung của dist lên một máy chủ web.

```sh
python build.py
python build.py dist
node qa/verify.cjs Pham-Lo-Truong-Sinh-v34.2.html
node qa/v30.cjs Pham-Lo-Truong-Sinh-v34.2.html
node qa/reef.cjs Pham-Lo-Truong-Sinh-v34.2.html
node qa/progression.cjs Pham-Lo-Truong-Sinh-v34.2.html
node qa/sky.cjs Pham-Lo-Truong-Sinh-v34.2.html
node qa/persistence.cjs Pham-Lo-Truong-Sinh-v34.2.html
node qa/sim.cjs Pham-Lo-Truong-Sinh-v34.2.html 3000 23
```

Bộ kiểm thử trình duyệt tùy chọn dùng Playwright và Chromium. Có thể đặt CHROME_PATH nếu máy đã có Chromium. Chạy node qa/browser.cjs Pham-Lo-Truong-Sinh-v34.2.html trong môi trường thử nghiệm.

## Bản lưu

Dùng lại khóa pltsv29 trên cùng trình duyệt, cùng địa chỉ. Nên xuất JSON trước khi đổi máy hoặc mở tệp khác. Khi nạp JSON, bảng 12 đối thủ tạo lại, nhân vật trùng tên được thêm số. Không có đồng bộ tài khoản. Mỗi tên đang tạo có 5 lượt trắc riêng trên trình duyệt này. Nhập đạo xong sẽ dọn bản nháp của tên đó. Không dùng nhiều tab cùng lúc.

## Kiểm thử cân bằng

Dữ liệu thô trong qa/results.txt. Mỗi dòng ghi mã chương hoặc linh căn, chiến thuật nếu có, số thắng và số lần thử. Chương 3 và 9 trong mã tương ứng chương 4 và 10 trên giao diện. Thử đủ 12 tính cách chia đều, đầy máu, Bình Tâm, không ấn, không pháp bảo bản mệnh. Mặc đại phu ở Luyện Khí tầng 4, Cực Âm ở Kết Đan sơ kỳ.

- guard luân phiên bắt đầu bằng Thủ. attack bắt đầu bằng Đánh.
- intent thủ khi gặp Trọng kích nếu có thể, dùng Kiếm quyết khi đủ kiếm ý, còn lại đánh thường.
- gear có Thanh Trúc kiếm và ba Lôi Tiêu Phù, ưu tiên dùng phù.
- 0 và 5 là ngũ linh căn và thiên linh căn. Mỗi lượt một kiếp, tối đa 4.000 bước, không dùng chuyển sinh, không cộng tĩnh tu theo giờ thật. Mô phỏng chạy step và startFight, tiếp tục sau cảnh báo hoặc bại trận. Phân bố thất bại nằm ở cảnh giới 12 và 15 trong mã, tức ngưỡng Trúc Cơ và Kết Đan. Đây là kết quả mô phỏng, có thể khác khi chơi thủ công.

## Kiểm tra thêm cho Claude

Thử trên Safari iPhone. Bật Auto, chuyển qua Hành trang và Tàn đồ, kiểm tra Auto vẫn chạy, sau đó thực hiện thao tác thủ công. Xuất JSON lúc trùm báo Phá thủ, nạp lại và đối chiếu giai đoạn, ý đồ, số lượt hồi máu. Đổi tên và tải lại sau lần trắc thứ năm. Thử quay lại vùng vừa kết oán hai lần để xác nhận chỉ trừ tài nguyên một lần.

## Đưa bản mới lên GitHub Pages

Chỉnh sửa src và art trên nhánh development. Chạy python build.py . để tạo lại index.html ngay tại thư mục gốc. Chạy các bài kiểm thử với index.html và gửi pull request vào main. Chọn GitHub Pages từ main, thư mục gốc. Khi thay đổi đã được hợp nhất, Pages sẽ phát hành phiên bản mới.

Khi chuyển từ địa chỉ cũ sang GitHub Pages, hãy xuất bản lưu trên trang cũ rồi nạp tệp JSON tại trang mới. Dữ liệu lưu riêng theo trình duyệt và tên miền.
