// IDs are persisted. Keep 0 for existing lives and NPCs.
const origins36=[
 null,
 ['Sơn thôn nghèo','Ngũ Lý Câu','Cha đốn củi, mẹ dệt vải. Từ nhỏ ngươi gánh củi qua hai sườn núi để đổi gạo.','Khí huyết tối đa +10%','Chỉ có 10 linh thạch lên đường',{stone:10,hp:1.1}],
 ['Nhà thợ săn','Hắc Phong Lĩnh','Mẹ dạy ngươi lần dấu chân thú. Trong nhà chưa từng có lò đan.','Linh thạch thắng trận săn thường +20%','Tỉ lệ luyện đan −4 điểm %',{hunt:1.2,brew:-.04}],
 ['Nhà y sư','Thanh Khê','Nhà mở y quán bên suối. Ngươi quen sao thuốc hơn cầm kiếm.','Tỉ lệ luyện đan +6 điểm %','Công cơ bản −5%',{brew:.06,atk:.95}],
 ['Nhà thương nhân','Bến Vân Hà','Theo cha mẹ đi buôn từ nhỏ, ngươi biết trả giá nhưng chưa thạo phân loại chiến lợi phẩm.','Quầy thường mua rẻ 5%, bán được thêm 5%','Linh thạch thắng trận săn thường −15%',{buy:.95,sell:1.05,hunt:.85}],
 ['Tu tiên thế gia','Lạc Vân Trang','Tộc trưởng cho lộ phí và truyền khẩu quyết. Con cháu phải trích tiền thưởng gửi về từ đường.','Khởi đầu 60 linh thạch, tu vi bế quan +5%','Gửi về tộc 20% thưởng nhiệm vụ tông môn',{stone:60,sit:1.05,bounty:.8}],
 ['Cô nhi','Miếu Sơn Thần','Không người thân dẫn đường, ngươi học cách nhìn dấu vết lạ nơi hoang dã.','Thêm 6 điểm % cơ duyên khi thám hiểm thường','Chỉ có 12 linh thạch lên đường',{stone:12,event:.06}],
 ['Hậu duệ ma tu','U Minh Cốc','Ngươi học lối vận kình từ một trang ma công của cha. Chính phái vẫn dè chừng dòng họ ngươi.','Công cơ bản +10%','Thưởng linh thạch nhiệm vụ tông môn −25%',{atk:1.1,bounty:.75}],
 ['Gia tộc sa sút','Cựu phủ Bình An','Trước khi lánh kẻ thù, bà trao hộp phù gia truyền. Phần lớn tiền nhà đã dùng để cắt đuôi truy binh.','Mang thêm 2 Lôi Tiêu Phù','Chỉ có 8 linh thạch lên đường',{stone:8,seals:2}]
]
let originPick36=1
function originEffect36(k,fallback=1){
 return Number.isInteger(S?.origin36)?(origins36[S.origin36]?.[5][k]??fallback):fallback
}
function birth36(id){
 const o=Number.isInteger(id)&&origins36[id]
 if(!o||S.origin36||S.bot)return
 S.origin36=id
 S.stone+=(o[5].stone??30)-30
 S.i.phu+=o[5].seals||0
 S.log.push('Quê ở '+o[1]+' · '+o[0]+'.')
}
function originCard36(id){
 const o=Number.isInteger(id)&&origins36[id]
 if(!o)return ''
 return '<div class="story36"><b>'+o[0]+' · '+o[1]+'</b><p>'+o[2]+'</p><div>＋ '+o[3]+'</div><div>− '+o[4]+'</div></div>'
}
function originPicker36(){
 return '<div class="birth36"><label for="home36">Xuất thân</label><select id="home36" onchange="originPick36=Number(this.value);document.getElementById(\'past36\').innerHTML=originCard36(originPick36)">'+
 origins36.slice(1).map(([name],i)=>'<option value="'+(i+1)+'" '+(originPick36===i+1?'selected':'')+'>'+name+'</option>').join('')+
 '</select><div id="past36" aria-live="polite">'+originCard36(originPick36)+'</div><small>Chốt khi nhập đạo · Đổi xuất thân không tốn lượt trắc.</small></div>'
}
function bountyPay36(amount){return Math.floor(amount*originEffect36('bounty'))}
