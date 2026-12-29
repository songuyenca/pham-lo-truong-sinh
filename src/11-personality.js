/* 12 TÍNH CÁCH: tên, mô tả, thiên phú, lối đánh (f: máu để chạy, t: ngưỡng đan độc, h: ham đi săn, e: chọn sự kiện, p: số phù dự trữ, m: tỉ lệ đột phá tối thiểu) */
const PER=[
['Cẩn Trọng','Độn thuật là gốc trường sinh. Máu +10%.',{hp:1.1},{f:.5,t:20,h:.2,e:2,p:3,m:70}],
['Khổ Tu','Bế quan không biết mệt. Tu luyện +10%.',{sp:1.1},{f:.4,t:30,h:.05,e:2,p:1,m:55}],
['Hiếu Chiến','Gặp địch là đánh. Công +12%.',{at:1.12},{f:.15,t:50,h:.55,e:1,p:2,m:45}],
['Đan Si','Sống bên lò đan. Luyện đan +12%.',{br:.12},{f:.4,t:80,h:.2,e:0,p:1,m:55}],
['Thương Nhân','Một vốn bốn lời. Cơ duyên +4%.',{lk:.04},{f:.45,t:30,h:.45,e:2,p:2,m:55,sell:1}],
['Phúc Duyên','Ra đường là nhặt được báu. Cơ duyên +12%.',{lk:.12},{f:.3,t:40,h:.45,e:0,p:2,m:50}],
['Hiệp Nghĩa','Thấy người nguy là cứu. Máu +6%, công +4%.',{hp:1.06,at:1.04},{f:.3,t:30,h:.3,e:0,p:2,m:60}],
['Tà Tâm','Cơ hội là phải đoạt. Công +8%, tu luyện +3%.',{at:1.08,sp:1.03},{f:.3,t:90,h:.4,e:1,p:2,m:40}],
['Liều Lĩnh','Ba phần nắm chắc là làm. Tu luyện +12%, máu −8%.',{sp:1.12,hp:.92},{f:.1,t:100,h:.35,e:0,p:0,m:30}],
['Trận Phù Sư','Phù lục đầy người. Công +6%.',{at:1.06},{f:.35,t:30,h:.35,e:0,p:8,m:55}],
['Ẩn Sĩ','Ít ra ngoài, giỏi trồng thuốc. Luyện đan +8%.',{br:.08},{f:.6,t:20,h:.1,e:2,p:1,m:65}],
['Kiếm Tu','Một kiếm phá vạn pháp. Công +15%, tu luyện −4%.',{at:1.15,sp:.96},{f:.25,t:40,h:.4,e:2,p:1,m:50}]];
const P=()=>PER[S.p||0][2], luck=()=>ROOT[S.r][3]+(P().lk||0);
let busy=0,auto=0,view='';
const boost=()=>auto&&!busy?.5:1;
const inGoods=k=>Object.keys(STALL).some(q=>goods(q).includes(k));
const shop=k=>{if(!inGoods(k)||left(k)<1||S.stone<price(k)||full(k))return 0;buy(k);return 1};
/* MÁY CHƠI: mỗi lần một hành động */
