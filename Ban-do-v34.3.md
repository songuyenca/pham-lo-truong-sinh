# Phàm Lộ Trường Sinh · Hai bản đồ thế giới

Dùng ảnh `art/world.webp` của Nhân Giới làm hình tham chiếu phong cách trong Gemini. Tạo từng ảnh riêng, không ghép hai bản đồ. Mỗi ảnh ngang 1536 × 1024 px, tỉ lệ 3:2. Phần trăm tính từ góc trên trái. Trò chơi tự đặt ba nút lên ảnh.

## Linh Giới · world-linh.webp

```text
Create a single 1536 × 1024 landscape illustration for a Chinese xianxia cultivation RPG. Match the supplied Human Realm map's high oblique bird's-eye perspective, hand-painted ink outlines, mineral gouache, weathered silk grain, tiny individually tiled roofs, carved rock textures, fine wave patterns and curling auspicious clouds. The entire canvas is one continuous illustrated landscape extending to all four edges. No sky horizon. Distinct airy jade, lapis and pale gold palette, turquoise waterways reflecting warm dawn light from the upper right.

Paint three connected landmarks in a triangular composition. At lower left, Tianyuan's stepped white stone crystal mines with a tiny walled gate, timber gantries and glowing blue ore. At upper center, a lush wild valley between vertical floating karst pillars, ancient giant trees, a fine waterfall and a small distant pavilion. At lower right, the dark blue River of Souls winding through silver reeds, with a stone arch and a tiny ferry. Let the pale waterfall flow down through the middle and join the river. Thin cliff paths, jade bridges, mist and overlapping ridges tie the entire scene together. Keep a legible silhouette at phone size.

Reserve quiet, low-contrast horizontal areas of mist, water or terraces centered on (19%,69%), (50%,31%) and (81%,69%), each about 27% wide and 11% tall. Place the detailed focal features just above those areas so that interface buttons will not hide them. These are natural parts of the scenery. Do not draw rectangles or placeholders. No lettering, Chinese characters, numbers, labels, route lines, icons, pins, banners, borders, seals, logos, compass, UI, watermark or large characters. No 3D render, photorealism or modern objects.
```

## Ma Giới · world-ma.webp

```text
Paint a single 1536 × 1024 landscape illustration of the Demon Realm in a Chinese xianxia cultivation RPG, matching the supplied Human Realm map. Use the same high oblique aerial view, meticulous black ink contours, layered mineral gouache on softly textured silk, miniature tiled architecture, fine water ripples, atmospheric mountain recession and stylized Chinese cloud scrolls. A continuous terrain fills the canvas edge to edge, with no horizon. Use obsidian and deep indigo shadows, plum mist, restrained cinnabar lava, green-gold ore and a muted ember glow from the upper right. Retain clear midtones and readable shapes at phone size.

Arrange three sites as a triangle. Lower left, a black mountain split by veins of luminous golden metal with a fortified mine entrance, braziers and narrow wooden scaffold bridges. Upper center, a still violet marsh with giant dark lotus flowers, ghostly rose light, an ancient shrine reflected in water and pale drifting vapour. Lower right, a wind-scoured cliff of tall basalt spires, a hanging chain bridge, small red-roofed watchtower and black wind spirals rising above a ravine. A narrow river of molten rock curls through the central valley under two natural stone arches. Separate the landmarks through depth and lighting, without dividing the picture into panels.

Keep three horizontal natural resting areas for future interface buttons centered at (19%,69%), (50%,31%) and (81%,69%), each about 27% wide by 11% high. Use quiet ash, dim water or smooth mist at those positions and arrange the main painted landmarks just above them. Do not draw any UI or empty boxes. No words, Chinese characters, numbers, symbols, labels, pins, path markers, compass, borders, seals, signatures, watermark, large figures, modern objects, 3D render or photorealism.
```

## Gắn ảnh

| Tệp đặt trong mã nguồn | Trái dưới | Giữa trên | Phải dưới |
|---|---|---|---|
| `art/extra/world-linh.webp` | Thiên Uyên khoáng | Man Hoang cốc | Minh Hà |
| `art/extra/world-ma.webp` | Ma Kim mạch | Ma Liên đầm | Hắc Phong nhai |

Xuất WebP đúng định dạng, giữ nguyên tỉ lệ. Chạy `python check.py` để dựng và kiểm tra bản web, sau đó `python build.py` để tạo HTML offline có nhúng ảnh. Bộ dựng kiểm tra giới hạn 10 MB. Bản đồ nào chưa có ảnh sẽ tiếp tục hiển thị hình vector. Khi triển khai bản web cần đưa cả thư mục art cùng index.html lên máy chủ.
