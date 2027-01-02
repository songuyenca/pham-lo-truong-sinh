// Part II. Chapter numbers follow the supplied Vietnamese 2446-chapter edition.
// [source, place, incident, verb, reward, mode, parameter]
const SKY=[
 ['1209–1214','Không gian tiết điểm','Khe nứt sắp khép. Bên kia không có tọa độ để trở về.','Mở đường qua nghịch lưu','Dấu ấn vượt giới'],
 ['1215–1222','Thành An Viễn','Pháp lực tạm thời tán loạn. Đoàn xe Thiên Đông nhận một hộ vệ chỉ dựa vào sức thân thể.','Hộ tống thương đội','Linh cụ','battle','Sa Trùng Thú'],
 ['1223–1259','Thú triều','Tường thành rung chuyển. Giữa biển thú, phải tìm đường khôi phục kinh mạch trước tiểu thiên kiếp.','Luyện thể giữa thú triều','Kim Cương Quyết'],
 ['1260–1293','Thiên Uyên Thành','Giữa hai tộc nhân yêu, Thanh Minh Vệ tuần sát biên thùy. Một chiếc bóng không có chủ lẫn vào đội.','Soi bóng bằng thần quang','Lệnh Thanh Minh Vệ','battle','Ảnh tộc'],
 ['1294','Động phủ Thiên Uyên','Linh mạch đã ổn định. Lấy linh khí nơi biên thành bồi dưỡng nguyên anh.','Tụ linh','Bách Mạch Luyện Bảo Quyết','gate',23],
 ['1295–1347','Man Hoang','Sứ đoàn đi vào lãnh địa Mộc tộc. Đường lui đã bị chặn, chỉ còn một lối ra ven biển.','Vượt rừng Mộc tộc','Đường ra biển'],
 ['1348–1374','Thánh địa Thiên Bằng','Phong Lôi Sí khiến tộc nhân chú ý. Gánh danh thánh tử cũng có nghĩa phải đưa đồng bạn qua thí luyện.','Nhận lời thề','Chân huyết Côn Bằng'],
 ['1375–1407','Địa Uyên','Dưới tầng băng, một con thú nhỏ kéo cả luồng sát khí tràn lên. Bảo vệ đoàn thí luyện.','Phá tầng băng','Quả thí luyện','battle','Băng Sát Yêu Vương'],
 ['1408–1462','Minh Hà','Yêu vương mượn sức tích lôi để vượt cấm chế. Khi lôi thú xuất hiện, hãy tìm khe hở trong trận.','Dẫn lôi','Minh Hà thần nhũ','battle','Minh Lôi Thú'],
 ['1463–1466','Trở về động phủ','Tách tạp chất trong phi kiếm rồi chủng kiếm. Giữ Hắc Viêm Đan cho bình cảnh kế tiếp.','Tĩnh luyện','Hắc Viêm Đan','gate',24],
 ['1467','Ngũ hành hợp nhất','Ngũ hành luân chuyển trong nguyên anh. Qua cửa này, thiên kiếp sẽ thay thọ nguyên làm mối lo lớn.','Dùng Hắc Viêm Đan','Luyện Hư','gate',25],
 ['1468–1525','Vân Thành','Truy binh bám sát tận hải đảo. Truyền tống trận hư hỏng là đường duy nhất tới Lôi Minh đại lục.','Sửa truyền tống trận','Tọa độ Vân Thành'],
 ['1526–1614','Ma Kim sơn mạch','Muốn đổi lấy một cơ hội nhập giới phải vượt qua ma khí và mang vật liệu về Vân Thành.','Đoạt đường về','Nghiễm Hàn Nghi','battle','Ma thú Ma Kim'],
 ['1615–1660','Quảng Hàn Giới','Bậc đá dẫn tới một tòa điện cổ. Tinh đồ trên cao phản chiếu trận văn dưới chân.','Nối tinh đồ','Pháp quyết tinh không'],
 ['1661','Quang trụ thứ nhất','Dẫn nguyên khí trong cột sáng qua kinh mạch. Đệ nhị nguyên anh cũng bắt đầu hấp thu.','Dẫn khí','Tinh quang nhập thể','gate',26],
 ['1661–1664','Quang trụ thứ hai','Nguyên khí vẫn tràn vào. Chia dòng linh lực cho hai nguyên anh trước khi đại điện sụp đổ.','Phân lưu','Song anh đồng tiến','gate',27],
 ['1665–1699','Trở về Thiên Uyên','Giữa loạn Vân Thành, dùng lôi trận vượt biển. Trở lại nhân tộc, tu thành tầng đầu Luyện Thần Thuật.','Khởi lôi trận','Luyện Thần Thuật'],
 ['1700','Húc Nhật Phong','Linh vân ngũ sắc tụ trên đỉnh núi. Đưa pháp tướng và chân thân cùng vượt bình cảnh.','Hợp nhất pháp thể','Hợp Thể','gate',28],
 ['1701–1778','Đại hội nhân yêu','Lời hẹn với Lũng gia dẫn tới Ma Giới. Muốn tìm Tẩy Linh Trì, trước hết phải chuẩn bị đón ma kiếp.','Kết minh','Ma Giới chi ước'],
 ['1779','Bế quan trước ma kiếp','Sau nhiều năm khổ tu, linh khí trong động phủ cuộn thành xoáy.','Ngưng pháp tướng','Pháp thể tinh tiến','gate',29],
 ['1780–1984','Ỷ Thiên Thành','Ma quân vây thành, huyễn ảnh khiến quân thủ thành không thể phân rõ chủ tướng.','Giữ trận nhãn','Kinh nghiệm thủ thành','battle','Ma tôn công thành'],
 ['1985–1991','Hợp Thể hậu kỳ','Tranh thủ khoảng lặng giữa hai đợt ma quân để củng cố chân ma công.','Phá bình cảnh','Thanh Bàn Kiếm Trận','gate',30],
 ['1992–2026','Đại chiến Thiên Uyên','Phân thân thánh tổ tiến sát thành. Muốn giữ đường sang Ma Giới phải phá vòng vây trước.','Xuất kiếm','Niết Bàn Thánh Thể','battle','Phân thân thánh tổ'],
 ['2027–2101','Ma Giới','Cùng đồng hành vượt hoang địa. Trước hồ linh, Bảo Hoa xuất hiện. Lá bài cuối cùng là Huyền Thiên Kiếm.','Thương nghị vào hồ','Lối vào Tẩy Linh Trì'],
 ['2102–2106','Tẩy Linh Trì','Tịnh Linh Liên nở giữa hồ. Phải chịu được sức tẩy luyện của nước hồ mới có thể thoát thai hoán cốt.','Hái sen, tẩy tủy','Tịnh Linh Liên','wash'],
 ['2107–2174','Trận tuyến Mộc tộc','Giải Đạo Nhân trợ chiến. Sau trận chiến Mộc tộc, hãy luyện tòa cực sơn thứ ba để hộ pháp.','Hộ trận','Ba tòa cực sơn','battle','Nguyên Sát'],
 ['2175–2182','Ngũ hành thiên kiếp','Linh triều đổi hướng, chân lôi giáng xuống. Dùng ngũ hành tương khắc dẫn từng luồng lực sang bên.','Bày trận','Chân lôi đã tán','trial',3],
 ['2183–2185','Tâm ma kiếp','Ảo cảnh đưa ngươi về ngôi làng năm xưa. Người thân vẫn trẻ, nhưng chiếc bình trong tay lại không có bóng.','Phá ảo cảnh','Đạo tâm','battle','Tâm ma'],
 ['2186','Tam dương quán thể','Tâm ma đã lui. Đón ba luồng chân tinh, củng cố cảnh giới Đại Thừa.','Dẫn chân tinh','Đại Thừa','gate',31],
 ['2187–2231','Trở lại Ma Giới','Một vùng đất phủ kín vỏ trùng rỗng. Bảo Hoa tập hợp các cường giả tiến vào phong ấn cũ.','Hợp lực phong ấn','Trận đồ khóa hồn'],
 ['2232–2247','Minh Trùng Mẫu','Bầy trùng im bặt. Thứ thức giấc dưới phong ấn có thể giành lại thân xác ngay cả khi bị đánh trọng thương.','Khóa hồn','Bí mật thượng giới','battle','Minh Trùng Mẫu'],
 ['2248–2266','Giao ước Linh Vương','Muốn cứu người, phải tìm vật chứa sức mạnh thời gian. Lối vào Tiểu Tu La Giới chỉ mở trong chốc lát.','Nhận ủy thác','Thông đạo Tu La'],
 ['2267–2304','Tiểu Tu La Giới','Giữa mạng nhện, từng khoảnh khắc trôi với tốc độ khác nhau. Lấy tinh hạch rồi trở về gặp Linh Vương.','Cắt tơ thời gian','Tinh hạch Tu La','battle','Tu La Thù'],
 ['2305–2335','Nguyên Hợp Đảo','Dựng cơ nghiệp giữa Vô Nhai Hải. Lúc Thanh Nguyên Tử độ kiếp, có kẻ muốn phá trận từ bên ngoài.','Hộ pháp','Căn cơ Nguyên Hợp Đảo'],
 ['2336–2388','Huyết Thiên đại lục','Thiên Đỉnh Cung vừa mở. Một lối dẫn tới kho bảo, lối còn lại có dấu vết của người từng vượt giới.','Dò đường trong cung','Manh mối Tiểu Linh Thiên'],
 ['2389–2395','Tiểu Linh Thiên','Sau bao lần bỏ lỡ, ngươi tìm lại Nam Cung Uyển. Đường trở về Linh Giới còn vướng Cổ Thụ Tổ Linh.','Mở đường đoàn tụ','Đoàn viên','battle','Cổ Thụ Tổ Linh'],
 ['2396–2424','Thiên Ngoại Thiên','Chân tiên hạ giới gieo huyết tế. Các trận nhãn lần lượt tắt, không còn ai đủ sức giữ trận lâu hơn.','Giữ trận nhãn','Cơ hội phản công'],
 ['2425–2429','Trảm tiên','Chưởng Thiên Bình xuất hiện giữa trận. Chỉ khi pháp tắc bị kiềm chế mới có thể đánh vào chân thân.','Phá tiên vực','Chưởng Thiên Bình','battle','Mã Lương'],
 ['2430–2435','Bình linh trở về','Lần theo tin tức của Linh Vương. Chiếc bình nhỏ nhặt được thuở thiếu thời cuối cùng đã tìm lại bình linh.','Hợp bình','Bình linh'],
 ['2436–2440','Long Đảo','Đạo quả đại hội mở đài. Gom đủ 108 lệnh bài để đổi một Quảng Linh Đạo Quả.','Tranh lệnh bài','Quảng Linh Đạo Quả','tokens'],
 ['2441–2444','Trụy Ma Cốc','Trở lại Nhân Giới tìm Bắc Cực Nguyên Tinh. Đưa tinh thạch vượt giới để luyện đủ năm tòa cực sơn.','Luyện Nguyên Hợp Ngũ Cực Sơn','Nguyên Hợp Ngũ Cực Sơn','forge'],
 ['2445–2446','Phi thăng chi kiếp','Thiên Cương Chi Phong xé đảo. Giữ thanh liên qua phong kiếp, dùng Ngũ Cực Sơn làm yếu tử lôi rồi đón lôi quang bảy màu.','Độ kiếp','Bắc Hàn Tiên Vực','trial',5]
]
const upperRealm=l=>l>=32?'Phi thăng · Bắc Hàn Tiên Vực':l===31?'Đại Thừa kỳ':['Hóa Thần','Luyện Hư','Hợp Thể'][Math.floor((l-22)/3)]+' '+['sơ','trung','hậu'][(l-22)%3]+' kỳ'
const skyOpen=()=>S.q>=13&&S.l>=22
const skyRow=()=>SKY[S.sky?.i||0]
const skyDue=()=>S.sky&&S.l<TOP&&(S.m>=S.sky.next||S.sky.i>=S.sky.mark)
const skyPeriod=()=>S.l<25?300:3000
const skyGate=()=>skyOpen()&&S.sky&&S.sky.ready&&!S.sky.hurt&&!skyDue()&&skyRow()?.[5]==='gate'
const skyMajor=()=>[24,27,30].includes(S.l)
const skyChance=()=>skyGate()?odds33()[0]:0
const skyStatus=()=>!skyOpen()?'Hoàn thành Nhân Giới':S.l>=TOP?'Đã tới Bắc Hàn Tiên Vực':skyDue()?'Thiên kiếp đã đến':skyRow()[1]
const skyTime=()=>S.l>=TOP?'Đã phi thăng':!S.sky?'Chưa vượt giới':skyDue()?'Thiên kiếp đang tới':(S.l<25?'Tiểu':'Đại')+' thiên kiếp · '+Math.max(0,Math.ceil((S.sky.next-S.m)/12))+' năm'+(S.sky.mark===99?'':' hoặc sau '+(S.sky.mark-S.sky.i)+' chặng')
function skyStart(){
 if(!skyOpen()||S.sky||F||E!=null)return
 S.sky={i:0,ward:0,edge:0,next:S.m+3600,storms:0,round:0,tokens:0,mode:1}
 migrateLeg(S.sky);skyPass()
}
function skyPass(){
 const s=S.sky,r=skyRow()
 if(!r)return
 const reward=250+s.i*45
 life37.note('s'+s.i);S.stone+=reward;s.i++;s.round=0;s.retry=s.cover=s.ready=s.med=s.herb=s.ore=s.pulse=s.learn=s.miss=0
 if(s.i===30&&s.bao===1){s.flags=Math.min(3,s.flags+1);s.ward+=2;log('Bảo Hoa trợ trận · thêm một trận kỳ và hai hộ ấn.')}
 S.x=Math.min(need(),S.x+Math.floor(need()*.12))
 log('◆ '+r[1]+' · '+r[4]+' · +'+reward+' linh thạch')
 if(!busy){tab='map';view='';if(s.i===s.mark)recordPage('Thiên kiếp xuất hiện · sau chặng '+s.i)}
 if(s.i===SKY.length){
  S.l=TOP;reached354();S.x=0;S.hp=hpMax();S.tox=0;s.mode=0
  if(!busy)auto=0
  log('Chương 2446 · Cao Thăng đón ngươi tại Bắc Hàn Tiên Vực.')
 }
}
function skyRest(){
 const s=S.sky
 if(!s||F||E!=null||S.l>=TOP)return
 if(s.hurt){s.hurt--;S.hp=s.hurt?Math.ceil(hpMax()*.55):hpMax();S.tox=Math.max(0,S.tox-15);log(s.hurt?'Đang điều tức · còn một lần.':'Đã hồi phục, có thể thử lại.');return time(12)}
 if(skyDue()||skyRow()[5]==='trial'&&s.ready)return
 if(!s.ready)s.med=Math.min(kitNeeds()[2],s.med+1)
 const gain=Math.ceil(need()*.23*(wound42.scar()?.8:1)*(1+destiny38.bonus('sit')/100)*Math.sqrt(ROOT[S.r][2])*(P().sp||1)*boost())
 S.training=(S.training||0)+12*(S.l<25?3:S.l<28?20:S.l<31?40:80);S.hp=hpMax();S.tox=Math.max(0,S.tox-15);S.x=Math.min(need(),S.x+gain)
 log('Vận công · hồi đầy khí huyết, thanh lọc tối đa 15 độc.')
 time(12*(S.l<25?3:S.l<28?20:S.l<31?40:80))
}
function skyBreak(){
 if(!skyGate()||F||E!=null||unready()||S.x<need())return
 const s=S.sky
 if(R(100)>=skyChance()){
  life37.note('b'+S.l)
  S.fail=Math.min(8,(S.fail||0)+1);S.x=Math.floor(S.x*.6);S.tox=Math.min(100,S.tox+15);S.hp=Math.ceil(hpMax()*.6)
  log('Phá quan thất bại · mất 40% tu vi, +15 độc, lần sau +7 điểm %.');time(120);return
 }
 S.l=skyRow()[6];reached354();S.hp=hpMax();S.fail=0;S.awake=1
 if(S.l===25)s.next=S.m+36000
 skyPass();S.x=0;log('Phá quan thành công · '+realm())
}
const elements31=['Kim','Mộc','Thổ','Thủy','Hỏa']
const strikes31=['Thiên Cương Chi Phong','Ngũ sắc kiếp vân','Tử lôi','Tử kim lôi','Thất sắc thần lôi']
function skyWave(){
 const s=S.sky,storm=skyDue(),end=s.i===SKY.length-1&&!storm
 const count=storm?Math.min(6,2+s.storms):skyRow()[6],j=storm?s.wave||0:s.round
 const a=(s.i+[2,1,4,3][s.storms%4]*j+s.storms)%5
 return {storm,end,count,j,a,label:end?strikes31[j]:elements31[a]+' kiếp',answer:(a+4)%5}
}
function skyAct(k=0){
 const s=S.sky,r=skyRow()
 if(!skyOpen()||!s||!r||F||E!=null||s.hurt||!skyDue()&&(!s.ready||crossroads()))return
 const [,,story,verb,item,mode,p]=r
 if(skyDue()||mode==='trial'){
  const w=skyWave()
  if(!Number.isInteger(k)||k<0||k>4)return
  cue351(w.end?13:S.l<25?11:12)
  if(k!==w.answer){
   s.miss++;S.hp-=Math.ceil(hpMax()*.22);S.x=Math.floor(S.x*.9);S.tox=Math.min(100,S.tox+8)
   if(s.miss>=3||S.hp<=0)return injured(true)
   return log('Trận vị bất ổn. Hãy đọc lại dấu hiệu của kiếp vân.')
  }
  if(w.j+1===w.count)return resolveWave(w)
  if(w.storm)s.wave=w.j+1;else s.round++
  return log('Đã hóa giải '+w.label+' bằng '+elements31[k]+'.')
 }
 if(mode==='gate')return skyBreak()
 if(mode==='battle'){
  tab=({ 'Sa Trùng Thú':'m13','Băng Sát Yêu Vương':'cam','Minh Lôi Thú':'hai','Ma thú Ma Kim':'cam','Nguyên Sát':'son','Tu La Thù':'cam','Cổ Thụ Tổ Linh':'son','Mã Lương':'hai' })[p]||'hu';if(!busy)view=''
  const hp=Math.round(stagePower(S.l)[0]*(11+s.i*.10)),a=stagePower(S.l)[1]*(.20-s.i*.001)*(0.78+R(.44))*({1:1.07,3:1.004,7:1.05,8:1.20,12:1.05,20:1.04,22:1.08,25:1.04,30:.96,35:1.01,37:.96}[s.i]||1)
  F={n:p,sky:1,boss:1,pattern:I(4),hp,max:hp,a,focus:Math.min(3,(marks()>=4?1:0)+(S.nextFocus||0))}
  S.nextFocus=0;return
 }
 if(mode==='tokens'){
  if(k===1&&s.ward<2)return
  if(k===1)s.ward-=2
  s.tokens=Math.min(108,s.tokens+(k===1?54:27))
  if(s.tokens<108){log('Đã có '+s.tokens+'/108 đạo bài.');time(12);return}
 }
 if(mode==='wash'){S.tox=0;S.hp=hpMax();s.ward+=3}
 if(mode==='forge'){s.ward+=5;S.x=need()}
 if(!mode){
  if(k===1){s.edge++;S.tox=Math.min(100,S.tox+8)}
  else s.ward++
 }
 skyPass()
 time(S.l<25?18:120)
}
function skyAuto(){
 const s=S.sky,r=skyRow()
 if(!s)return skyStart()
 if(!r)return
 if(s.hurt)return skyRest()
 if(!skyDue()&&!s.ready){
  const area=eligible34(S).find(p=>p.leg===s.i)
  if(area&&!wealth34(S).kills[area.key]&&!s.pulse&&S.hp>=hpMax()*.9)return hunt34(area.key)

  if(s.med<kitNeeds()[2]&&(S.tox>=6||s.ore>=kitNeeds()[0]&&s.herb>=kitNeeds()[1]))return skyRest()
  if(shortage())return travel(bestTrail())
  return pack()
 }
 if(!skyDue()&&crossroads()){
  if(busy)return destiny(1)
  auto=0;tab='map';view='';return log('Nhân duyên quan trọng · hãy tự chọn.')
 }
 if(skyDue()||r[5]==='trial'){if(!busy&&S.pauseMajor&&s.i===SKY.length-1&&!skyDue()){auto=0;tab='map';view='';return log('Tự vượt phi thăng chi kiếp tại Bản đồ.')}return skyAct(skyWave().answer)}
 if(S.hp<hpMax()*.95||S.tox>15)return skyRest()
 if(r[5]==='gate'){
  if(S.l===24&&missingRoots().length)return joinRoot(EL.indexOf(missingRoots()[0]),false)
  if(S.x<need())return skyRest()
  if(!busy&&S.pauseMajor&&skyMajor()){auto=0;tab='map';view='';return log('Đã tới cửa '+realm(S.l+1)+'. Tự phá quan tại Bản đồ.')}
 }

 skyAct(!r[5]&&s.edge<=s.ward?1:0)
}
function skyLoad(t,o,check){
 if(!o.sky){if(t.l>22)throw Error('Thiếu hành trình Linh Giới');return}
 const s=t.sky={}
 for(const [key,max] of Object.entries({i:SKY.length,roots:31,edge:50,ward:50,next:1e11,storms:1e7,round:5,wave:6,tokens:108,mode:1})){
  s[key]=o.sky[key]??0;check(s[key],max,key!=='next')
 }
 if(o.sky.mark==null){
  if(o.schema===33)throw Error('Thiếu mốc thiên kiếp')
  migrateLeg(s,!!o.enc?.fight?.sky)
 }
 else{
  for(const [k,v] of Object.entries({origin:42,cover:1,retry:1,mark:99,ore:10,herb:10,med:5,hurt:2,scars:3,miss:2,flags:3,rescue:1,bao:2,uyen:2,learn:5,pulse:30,useSeal:1,ready:1})){
   s[k]=o.sky[k]??0;check(s[k],v,true)
  }
  if(![...stormMarks,99].includes(s.mark))throw Error('Mốc thiên kiếp không hợp lệ')
 }
 const used=EL.reduce((v,e,j)=>t.e.some(x=>x[0]===e[0])?v|1<<j:v,0)
 if(s.i<10&&s.roots||used&s.roots||s.i>10&&(used|s.roots)!==31)throw Error('Ngũ hành không khớp')
 if(s.i<39&&s.tokens||s.i===39&&![0,27,54,81].includes(s.tokens)||s.i>39&&s.tokens!==108)throw Error('Đạo bài không khớp')
 check(s.next,1e11,true)
 const pending=t.m>=s.next||s.i>=s.mark
 const first=stormMarks.find(n=>n>=s.i)||99,next=stormMarks.find(n=>n>s.i)||99
 if(s.origin>s.i||![first,next].includes(s.mark)||s.storms<stormMarks.filter(k=>k>s.origin&&k<s.mark).length||s.storms>7+Math.floor(t.m/3600)||s.wave&&!pending||s.i===42&&(s.wave||s.miss||s.hurt)||s.round&&!s.ready||s.miss&&!pending&&SKY[s.i]?.[5]!=='trial')throw Error('Dữ liệu thiên kiếp sai')
 if(s.i<23&&s.bao||s.i<35&&s.uyen||s.ready&&(s.ore||s.herb||s.med))throw Error('Chuẩn bị sai')
 if(s.i<42){
  const k=SKY[s.i][5]
  if(s.ore>6+s.i%3+(k==='battle'?2:0)||s.herb>6+(s.i+1)%3+(k==='trial'?2:0)||s.med>3+s.i%2+(k==='gate'?1:0))throw Error('Vật tư vượt yêu cầu')
 }
 if(s.next>t.m+(t.l<25?3600:36000)||s.cover&&!pending||s.i>23&&s.origin<=23&&!s.bao||s.i>35&&s.origin<=35&&!s.uyen)throw Error('Mốc truyện sai')
 const done=SKY.slice(0,s.i),lv=s.i===SKY.length?TOP:22+done.filter(r=>r[5]==='gate').length
 if(t.q!==13||!s.i||!s.next||t.l!==lv||s.round>=(SKY[s.i]?.[5]==='trial'?SKY[s.i][6]:1)||s.wave>=Math.min(6,2+s.storms))throw Error('Sai mốc Linh Giới')
}
// Original combat emblems. The outer ring corresponds to the current story encounter.
for(const [idx,r] of SKY.entries())if(r[5]==='battle'){
 const sprite=art46.sprite(r[6])
 if(sprite){MOB[r[6]]=[sprite,576,576];continue}
 const c=['#f6cb76','#aeefce','#ccacff','#8eeaff','#ff946d'][idx%5]
 const rays=Array.from({length:6+idx%7},(_,j)=>'<path transform="rotate('+360*j/(6+idx%7)+')" d="M0 -160L17 -100L0 -72L-17 -100Z" fill="#173448" stroke="'+c+'" stroke-width="3"/>').join('')
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="-180 -180 360 360"><circle r="130" fill="#091923" fill-opacity=".85" stroke="'+c+'" stroke-width="3"/>'+rays+'<circle r="77" fill="#0a222c" stroke="'+c+'" stroke-width="5"/><path d="M-61 0Q0 -73 61 0Q0 73 -61 0Z" fill="'+c+'"/><path d="M0 -36Q-25 0 0 36Q25 0 0 -36" fill="#091222"/></svg>'
 MOB[r[6]]=['data:image/svg+xml;base64,'+btoa(svg),360,360]
}
const skyArc=i=>['Vượt giới','Phi Linh tộc','Lôi Minh đại lục','Nhân ma đại chiến','Ma Giới','Đại Thừa','Trảm tiên','Phi thăng'][[5,11,18,23,29,36,39,42].findIndex(n=>i<n)]||'Tiên Giới'
function skyBook(){
 const i=S.sky?.i||0
 return '<details data-panel="sky" class="skbook"><summary>◆ Xong · ▶ Hiện tại · ◇ Chưa mở · '+i+'/'+SKY.length+'</summary>'+SKY.map((r,j)=>'<div><small>'+r[0]+'</small> '+(j<i?'◆ ':j===i?'▶ ':'◇ ')+r[1]+(j<i?' · '+r[4]:' · '+r[3]+' → '+r[4])+'</div>').join('')+'</details>'
}
function skyPanel(){
 if(!skyOpen())return ''
 const s=S.sky,r=skyRow(),i=s?.i||0
 const head='<section class="sky"><small>'+(demonLeg(i)?'MA GIỚI':'LINH GIỚI')+'　/　'+skyArc(i)+'　·　'+i+'/'+SKY.length+'</small><progress aria-label="Hành trình Linh Giới" max="'+SKY.length+'" value="'+i+'"></progress>'+skyRoute(i)
 if(!r)return head+'<h2>Bắc Hàn Tiên Vực</h2><p>Chương 2446 · Thanh kiếm gỗ gãy dưới đạo lôi bảy màu. Qua màn sáng, ngươi kịp nhìn thấy Nam Cung Uyển lần cuối. Giải Đạo Nhân và Phệ Kim Trùng Vương cùng ngươi vượt qua cánh cửa. Khi mở mắt, ngươi gặp Cao Thăng, người đầu tiên chào đón ngươi ở Tiên Giới.</p><p>Đạo hiệu '+esc(S.name)+' · '+Math.floor(16+S.m/12)+' tuổi · '+s.storms+' lần vượt kiếp định kỳ.</p><small>Đã hoàn thành nguyên tác. Vẫn có thể trở về các vùng cũ và tiếp tục nhiệm vụ tông môn.</small>'+epilogue(s)+skyBook()+'</section>'
 const [ref,name,desc,verb,item,mode,p]=r
 const info='<h2>Chặng '+(i+1)+' · '+name+'</h2><small>Chương '+ref+' · '+item+' · +'+(250+i*45)+' linh thạch</small><p>'+desc+'</p>'
 if(!s)return head+info+btn('Vượt giới · bắt đầu phần II','skyStart()',0,'g')+'<p>Giữ nhân vật và hành trang. Auto sẽ theo chính tuyến mới sau khi vượt giới.</p>'+skyBook()+'</section>'
 let actions=''
 if(s.hurt)actions='<b>Trọng thương · vận công hồi phục '+s.hurt+' lần, mỗi lần 1 năm.</b>'
 else if(!skyDue()&&!s.ready)actions=preparation()
 else if(!skyDue()&&crossroads())actions=s.i===23?btn('Kết giao Bảo Hoa · nhận trận kỳ và 2 hộ ấn trước Minh Trùng Mẫu','destiny(1)')+btn('Tự lực · +1 kiếm thế ngay','destiny(2)'):btn('Cùng Uyển nhi kết tâm ấn · giảm 8 điểm % rủi ro kiếp mốc 41','destiny(1)')+btn('Hộ đảo · +1 hộ ấn ngay','destiny(2)')
 else if(skyDue()||mode==='trial'){
  const w=skyWave()
  actions=(w.storm?btn('Kết giới · 1 hộ ấn, giảm 10 điểm % nguy cơ vỡ trận','guardStorm()',!s.ward||s.cover||!riskSky()):'')+'<h3>'+(w.storm?skyTime():verb)+' · '+(w.j+1)+'/'+w.count+'</h3><p>'+w.label+' · Chọn hành khắc <b>'+elements31[w.a]+'</b>.</p>'+skyHints(w)+'<div>'+elements31.map((e,j)=>btn(e,'skyAct('+j+')')).join('')+'</div>'
 }else if(mode==='gate'){
  actions=rateText()+(S.l===24?rootPanel():'')+'<h3>'+realm()+' → '+realm(p)+'</h3>'+btn(verb+' · '+skyChance()+'%','skyBreak()',!!unready()||S.x<need(),'g')+'<p>'+(unready()||(S.x<need()?'Cần đầy tu vi.':'Đã đủ điều kiện.'))+' Thất bại mất 10 năm, 40% tu vi, tăng 15 độc và cộng 7 điểm % cho lần tới.</p>'
 }else if(mode==='tokens'){
  actions='<p>Đạo bài '+s.tokens+'/108</p>'+btn('Đấu đài +27 · 1 năm','skyAct()')+btn('Dùng 2 hộ ấn · +54','skyAct(1)',s.ward<2)
 }else if(!mode){
  actions=btn(verb+' · +1 hộ ấn','skyAct()',0,'g')+btn('Mạo hiểm · +1 kiếm thế, +8 độc','skyAct(1)')
 }else actions=btn(verb+(mode==='battle'?' · '+p:''),'skyAct()',0,'g')
 return head+(skyDue()?'':info)+(mode==='battle'&&!skyDue()?sense41.warn(S.l,p)+toneUI():'')+'<div class="skchoice">'+actions+'</div><small>Hộ ấn '+s.ward+' · giảm '+Math.min(30,s.ward*3)+'% sát thương, +'+Math.min(10,s.ward)+' điểm % phá quan<br>Kiếm thế '+s.edge+' · +'+s.edge*5+'% công ở Linh Giới</small><div>'+btn(s.hurt?'Dưỡng thương · 1 năm':'Vận công '+(S.l<25?3:S.l<28?20:S.l<31?40:80)+' năm · hồi máu, −15 độc','skyRest()',!s.hurt&&(skyDue()||mode==='trial'&&s.ready||S.hp>=hpMax()&&!S.tox&&S.x>=need()&&(s.ready||s.med>=kitNeeds()[2])))+btn('Auto ưu tiên '+(s.mode?'Linh Giới':'tông môn')+' ⇄','S.sky.mode=1-S.sky.mode')+'</div>'+skyShop()+skyBook()+'</section>'
}
JOURNAL.push(...[[25,'Ngũ hành hợp nhất'],[28,'Linh vân Húc Nhật'],[31,'Tam dương quán thể'],[32,'Cửa Tiên Giới']].map(([l,n])=>[n,'Đạt mốc '+realm(l),()=>S.l>=l,'Ghi tại chương '+({25:1467,28:1700,31:2186,32:2446})[l]+'.']))

// Tactical rules unique to spirit-world battles. No extra random draws on redraw.
const skyTraits={
 'Sa Trùng Thú':'Vùi cát · đòn thường giảm 25% khi giáp còn nguyên. Phản kích để phá.',
 'Ma thú Ma Kim':'Ma giáp · chém lúc lộ sơ hở để khóa hồi phục khi địch dùng độc.',
 'Ảnh tộc':'Ẩn hình · đòn thường chỉ gây 60% khi địch chưa lộ sơ hở. Dùng phù hoặc phản kích.',
 'Băng Sát Yêu Vương':'Băng giáp · Thủ đúng trọng kích để phá giáp. Trước đó địch giảm 25% sát thương.',
 'Minh Lôi Thú':'Dẫn lôi · Lôi Tiêu Phù chỉ gây nửa sát thương. Phản kích gây gấp đôi.',
 'Ma tôn công thành':'Ma âm · mỗi lần trúng độc, kiếm ý giảm 1.',
 'Phân thân thánh tổ':'Hư ảnh · đòn đánh lúc lộ sơ hở được cộng thêm 50% sát thương.',
 'Nguyên Sát':'Ma khí · khi độc trên 30, địch gây thêm 25% sát thương.',
 'Tâm ma':'Tâm ma phản chiếu · đan độc làm giảm công, tối đa 40%.',
 'Minh Trùng Mẫu':'Trùng sinh · hồi 4% máu sau mỗi đòn thường ở giai đoạn hai. Dùng kiếm quyết để kết liễu.',
 'Tu La Thù':'Tơ thời gian · khi trúng độc, mất toàn bộ kiếm ý.',
 'Cổ Thụ Tổ Linh':'Rễ cây · hồi 3% máu sau mỗi lượt bạn dùng phù.',
 'Mã Lương':'Tiên vực · giai đoạn hai kháng 65% sát thương giảm còn 45% nếu có Canh Tinh, cho tới khi bị Kiếm quyết, phù hoặc Thanh Lôi phá vực.'
}
function skyDamage(k,move,d,parry){
 if(!F.sky)return d
 if(F.n==='Sa Trùng Thú'&&parry||F.n==='Ma thú Ma Kim'&&move==='open'&&d)F.sundered=true
 if(F.n==='Sa Trùng Thú'&&!F.sundered&&k==='a')d*=.75
 if(F.n==='Ảnh tộc'&&k==='a'&&move!=='open')d*=.6
 if(F.n==='Băng Sát Yêu Vương'&&!F.sundered){
  if(parry)F.sundered=true
  else d*=.75
 }
 if(F.n==='Minh Lôi Thú')d*=parry?2:k==='p'?.5:1
 if(F.n==='Phân thân thánh tổ'&&move==='open')d*=1.5
 if(F.n==='Tâm ma')d*=1-Math.min(.4,S.tox/100)
 if(F.n==='Mã Lương'&&F.shifted&&!F.sundered){
  if(k==='s'||k==='r'||k==='p')F.sundered=true
  else d*=S.canh?.55:.35
 }
 return d
}
function skyResponse(k,move){
 if(!F.sky)return
 if(move==='venom'&&k!=='g'){
  if(F.n==='Tu La Thù')F.focus=0
  if(F.n==='Ma tôn công thành')F.focus=Math.max(0,F.focus-1)
 }
 const rate=F.n==='Ma thú Ma Kim'&&!F.sundered&&move==='venom'?.04:F.n==='Minh Trùng Mẫu'&&F.shifted&&k==='a'?.04:F.n==='Cổ Thụ Tổ Linh'&&k==='p'?.03:0
 if(rate)F.hp=Math.min(F.max,F.hp+Math.floor(F.max*rate))
}
function missingRoots(){
 return EL.filter((e,j)=>!S.e.some(x=>x[0]===e[0])&&!((S.sky?.roots||0)&(1<<j)))
}
function joinRoot(j,stone){
 if(!skyGate()||S.l!==24||!missingRoots().includes(EL[j])||F||E!=null)return
 if(stone&&S.stone<350)return
 if(stone)S.stone-=350
 S.sky.roots=(S.sky.roots||0)|(1<<j)
 log('Đã dẫn khí hệ '+EL[j][0]+' · không đổi linh căn bẩm sinh.')
 if(!stone)time(36)
}
function rootPanel(){
 const a=missingRoots()
 if(!a.length)return '<p>◆ Ngũ hành đã đủ · có thể hợp nhất.</p>'
 const j=EL.indexOf(a[0])
 return '<p>Ngũ hành hợp nhất · còn thiếu '+a.map(x=>x[0]).join(', ')+'. Bổ sung thuộc tính bằng công pháp phụ trợ.</p>'+btn('Tu hệ '+a[0][0]+' · 3 năm','joinRoot('+j+',false)')+btn('Dẫn khí · 350 linh thạch','joinRoot('+j+',true)',S.stone<350)
}
function skyRoute(i){
 const ends=[5,11,18,23,29,36,39,42]
 return '<div class="skyroute">'+ends.map((n,j)=>{
  const state=i>=n?'past':i>=(ends[j-1]||0)?'here':''
  return '<span class="'+state+'"><b>'+(i>=n?'◆':j+1)+'</b>'+['Vượt giới','Phi Linh','Lôi Minh','Ma kiếp','Ma Giới','Đại Thừa','Trảm tiên','Phi thăng'][j]+'</span>'
 }).join('')+'</div>'
}
