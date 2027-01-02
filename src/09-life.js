// One record per milestone or kind of setback per realm. Months since age 16.
// A repeated ordeal keeps its first and last date. No free text in saves.
const life37=(()=>{
 const chapters=[
 'Ở Thất Huyền Môn, khẩu quyết lạ của Mặc đại phu đã mở ra một con đường khác.',
 'Đêm xuống, trong chiếc bình xanh bé bằng lòng bàn tay đọng lại một giọt lục dịch. Cả vườn thuốc từ ấy có mùa xuân riêng.',
 'Mùi Tụ Khí Đan đầu tiên còn vương trên tay áo.',
 'Mặc đại phu muốn đoạt xá học trò. Khi cửa phòng mở ra lần nữa, người bước ra lại là người học trò ấy.',
 'Qua khỏi sơn môn Hoàng Phong Cốc, ngoảnh đầu lại chỉ còn thấy mây.',
 'Rời Huyết Sắc Cấm Địa, trong hành trang đã có đủ ba mầm chủ dược.',
 '', 'Trên Loạn Tinh Hải, những ngày săn yêu thú cuối cùng cũng đem về đủ vốn liếng cho lần kết đan.',
 '', 'Dưới mái Hư Thiên Điện, kẻ canh giữ đã ngã xuống. Thiên Diệp Lộ cuối cùng cũng về tay.', '', '', ''
 ]
 const finds=[
 'Một viên đan đổi lấy mạng người. Vị tán tu được cứu để lại một túi linh thạch rồi khuất sau triền núi.',
 'Tưởng có thể đoạt lấy túi trữ vật của kẻ bị thương, nào ngờ lại sa bẫy.',
 'Cấm chế nơi động phủ cổ tan đi, để lộ một ngọc giản và hai lá Lôi Tiêu Phù.',
 'Một bước sai trước cửa động phủ cổ khiến cấm chế phản phệ. Bí mật sau cánh cửa đành để lại hôm khác.',
 'Một giọt lục dịch rơi vào lò đan bỏ hoang. Dưới lớp tro lạnh, ngoài viên đan vừa kết còn có một lá phù.',
 'Bên bến nước, ba mươi linh thạch được trao cho ông lão chèo đò chuộc hải đồ. Đổi lại chỉ là một tín vật và lời hẹn.',
 'Dưới gốc tùng, thanh kiếm đã gãy mà kiếm ý vẫn chưa tan. Từ những vết khắc mờ, một thức kiếm dần hiện rõ.'
 ]
 const thresholds={
  13:'Bao năm dẫn khí, đến hôm nay linh khí trong đan điền mới ngưng thành giọt. ',
  16:'Giữa đan điền, một hạt kim đan xoay chậm. ',
  19:'Kim đan nứt vỡ. Từ trong vỏ đan, một hài nhi giống hệt chủ nhân khẽ mở mắt. ',
  22:'Một thoáng nhập định, tiếng lá rơi ngoài xa cũng lọt vào thần thức. ',
  25:'Năm luồng linh lực trong nguyên anh rốt cuộc đã hợp làm một. ',
  28:'Trên Húc Nhật Phong, nguyên anh và thân thể hòa làm một. ',
  31:'Qua ba luồng chân tinh, giấc mộng làng xưa cũng tan hẳn. '
 }
 const journey={
  0:'Khe nứt khép lại sau lưng. Dấu cuối cùng của Nhân Giới cũng tắt giữa dòng nghịch lưu.',
  1:'Linh lực tán đi, vị tu sĩ từng tung hoành một cõi phải bắt đầu lại bằng việc hộ tống đoàn xe tới An Viễn.',
  3:'Ở Thiên Uyên Thành, một chiếc bóng không chủ suýt qua mắt cả đội tuần tra. Sau trận ấy, lệnh Thanh Minh Vệ đã nằm trong tay.',
  6:'Một giọt chân huyết Côn Bằng nơi thánh địa Thiên Bằng đã mở ra lối xuống Địa Uyên.',
  8:'Sấm vừa dứt trên Minh Hà, bình thần nhũ cũng đã được cất kỹ trong tay áo.',
  11:'Truy binh đến đảo chỉ kịp thấy ánh sáng cuối cùng của truyền tống trận. Đầu bên kia là Vân Thành.',
  13:'Trong Quảng Hàn Giới, một thiên pháp quyết hiện ra giữa trời sao.',
  16:'Trở lại Thiên Uyên, hành trang có thêm Luyện Thần Thuật.',
  20:'Ỷ Thiên Thành còn đứng vững sau trận chiến. Nhưng bên kia tường thành, ma kiếp vẫn chưa qua.',
  23:'Lần theo lối hiểm giữa Ma Giới, cuối cùng cũng trông thấy đường vào Tẩy Linh Trì.',
  24:'Giữa ma khí trùng trùng lại có một đóa Tịnh Linh Liên thanh khiết đến thế.',
  26:'Năm luồng chân lôi lần lượt tan đi. Kiếp nạn hiểm nhất lại đến trong tĩnh lặng.',
  27:'Làng cũ, người xưa, đến cả chiếc bình nhỏ cũng còn nguyên. Chỉ có điều chiếc bình không hề đổ bóng. Tâm ma lộ sơ hở, huyễn cảnh vụn tan.',
  30:'Khi Minh Trùng Mẫu bị đánh bại, một bí mật về thượng giới cũng theo đó hé mở.',
  32:'Giữa những sợi tơ giăng kín Tiểu Tu La Giới, cuối cùng cũng đoạt được tinh hạch.',
  35:'Sau bao lần lỡ hẹn, cuối cùng cũng gặp lại Nam Cung Uyển ở Tiểu Linh Thiên.',
  37:'Trận trảm tiên khép lại. Giữa chiến trường, Chưởng Thiên Bình một lần nữa hiện thân.',
  38:'Chiếc bình nhặt được thuở thiếu thời cuối cùng đã tìm lại bình linh.',
  39:'Một trăm lẻ tám lệnh bài trên Long Đảo đổi lấy một quả Quảng Linh.',
  40:'Một chuyến trở về Trụy Ma Cốc đã đủ nguyên tinh để luyện Nguyên Hợp Ngũ Cực Sơn.',
  41:'Khi lôi quang bảy màu giáng xuống, thanh kiếm gỗ gãy đôi.'
 }
 const limits={m:87,r:5,l:32,q:12,d:5,g:11,h:11,o:11,p:11,e:6,s:41,b:31,f:32,t:32,w:32}
 function valid(k){
  return /^[mrlqdghopesbftw](0|[1-9]\d?)$/.test(k)&&+k.slice(1)<=limits[k[0]]
 }
 function clean(s){
  const a={}
  for(const [k,v] of Object.entries(s.life37||{})){
   if(!valid(k)||!Array.isArray(v)||v.length!==3||!v.every(Number.isSafeInteger))continue
   const [m,n,last]=v
   if(m>=0&&m<=last&&last<=s.m&&n>=1&&n<=1e10&&(k[0]!=='l'||+k.slice(1)<=s.l))a[k]=v.slice()
  }
  return a
 }
 function put(a,k,m,repeat=false){
  if(!valid(k))return
  if(!a[k])a[k]=[m,1,m]
  else if(repeat){a[k][1]++;a[k][2]=m}
 }
 function recover(s){
  const a=clean(s)
  for(const [l,r] of Object.entries(history354(s)))put(a,'l'+l,(r.yearOnly?Math.floor(r.score/12)*12:r.score)-192)
  for(const line of [...(s.pages||[])].reverse()){
   const hit=/^(\d+) tuổi · (.+)$/.exec(line)
   if(!hit)continue
   const m=(Number(hit[1])-16)*12
   if(m<0||m>s.m)continue
   if(!s.life37){
    const legacy=['Phá quan thất bại','Đột phá thất bại','Bại kiếp','Bại trận','Săn thất bại','Vượt kiếp'].findIndex(x=>hit[2].startsWith(x))
    if(legacy>=0)put(a,'r'+legacy,m,true)
    if(hit[2].startsWith('◆ ')){
     const id=SKY.findIndex(row=>hit[2].startsWith('◆ '+row[1]+' · '))
     if(journey[id])put(a,'s'+id,m)
    }
   }
   for(let i=1;i<=s.l;i++){
    if(hit[2].startsWith('⚡ Đột phá! Ngươi đã là '+realm(i)+' · Công +')||hit[2]==='Phá quan thành công · '+realm(i))put(a,'l'+i,m)
   }
  }
  return a
 }
 function note(k){
  if(!S||S.bot||busy||(k[0]==='s'&&!journey[k.slice(1)]))return
  S.life37??=recover(S)
  put(S.life37,k,Math.floor(S.m),'bftw'.includes(k[0]))
 }
 function mind(hits){
  if(S&&!busy&&!S.bot&&![0,1,2,3].some(h=>S.life37?.['m'+(S.l*4+h)]))note('m'+(S.l*4+hits))
 }
 function choice(i,j,result){
  const id=i===0?(result.startsWith('Hắn tạ')?0:result.startsWith('Bẫy')?1:-1)
   :i===1&&!j?(result.startsWith('Được')?2:3)
   :i===2&&result.startsWith('Đan kết')?4:i===3&&result.startsWith('Nhận tín')?5:i===4&&!j?6:-1
  if(id>=0)note('e'+id)
 }
 const achieved=['Giọt lục dịch đầu tiên thấm vào đất, đánh thức mầm cây.','Ba lần đan thành, lửa lò đã chịu nghe lời.','Ba lần mượn thế địch để phản kiếm, cuối cùng cũng hiểu được cái lợi của việc chờ thêm một nhịp.','Ba mầm chủ dược đã nằm gọn trong tay.','Sóng Loạn Tinh Hải đưa ông lão chèo đò trở lại. Ông giữ lời, trao hai viên nội đan.','Lá Nghê Thường Thảo vừa mở, con mồi đầu tiên đã mắc câu.','Phệ Kim Trùng đã lên bậc ba, giáp vàng lấp lánh như một đám mây nhỏ.','Bốn ấn hợp lại, những nét đứt trên tàn đồ bỗng liền thành một đường.','Canh Tinh và Thanh Trúc kiếm đã cùng về một tay.','Việc ở Nhân Giới đã xong. Phía bên kia khe nứt không có đường quay lại.']
 const lower=t=>t.charAt(0).toLowerCase()+t.slice(1)
 const age=m=>16+Math.floor(m/12)
 function render(s){
  const a=s.life37?clean(s):recover(s),rows=[],name=s.name,origin=origins36[s.origin36]
  const add=(m,text,major=false)=>{if(text)rows.push({m,text,major})}
  add(0,(origin?'Quê cũ của '+name+' là '+origin[1]+'. '+origin[2].replace(/\bngươi\b/gi,()=>name)+' ':'')+'Năm ấy, '+name+' lần đầu dẫn khí nhập thể, bước vào Luyện Khí tầng 1. '+ROOT[s.r][0]+' là căn cơ của kiếp này.',true)
  if(destiny38.valid(s.seed38)){
   const {path,extra}=destiny38.build(s)
   add(0,'Mệnh cách kiếp này mang tên '+path[0]+'. '+path[6]+(extra.length?' Thiên phú đi cùng là '+extra.map(g=>g[0]).join(' và ')+'.':''))
  }
  for(const [k,[m,n,last]] of Object.entries(a)){
   const i=+k.slice(1),kind=k[0],many=n>1?n+' lần':'một lần'
   const span=age(last)>age(m)?'Từ năm ấy đến tuổi '+age(last)+', ':''
   const major=gates354.includes(i)
   if(kind==='l'&&i){
    const fallen=a['b'+(i-1)]
    const phrase=i===32?'Cánh cửa trời mở ra. Cao Thăng đón '+name+' tại Bắc Hàn Tiên Vực.':
     (thresholds[i]||'')+(fallen?name+' cuối cùng cũng vượt qua cửa ải từng chặn bước mình, đạt ':major?name+' bước vào ':
     ['Tu vi tiến thêm một bậc, đạt ','Linh khí lắng xuống, cảnh giới đã là ',name+' tu đến '][i%3])+realm(i)+'.'
    add(m,phrase,major)
   }
   if(kind==='r')add(m,span+'Trong những trang cũ còn ghi chuyện '+name+' '+[ 'phá quan bất thành','đột phá thất bại','bại dưới kiếp lôi','thua trận','trở về tay trắng sau chuyến săn','vượt qua thiên kiếp'][i]+' '+many+'.')
   if(kind==='m')add(m,'Đứng trước ngưỡng '+realm(Math.floor(i/4)+1)+', '+name+' lần đầu đối diện Tâm Ma ở cửa ải này. '+['Cả ba lớp huyễn cảnh đều che mắt được người trong trận.','Chỉ một trong ba lớp huyễn cảnh bị phá vỡ.','Hai lớp huyễn cảnh tiêu tan, vẫn còn một niệm chưa buông được.','Ba lớp huyễn cảnh lần lượt vỡ như bóng trăng đáy nước.'][i%4])
   if(kind==='q')add(m,chapters[i])
   if(kind==='d'&&i)add(m,name+' chọn con đường '+WAYS[i][0]+'.')
   if(kind==='e')add(m,finds[i])
   if(kind==='g'||kind==='h')add(m,tales[i][0]+' '+name+' quyết định '+lower(tales[i][kind==='g'?1:2])+'.')
   if(kind==='o'||kind==='p')add(m,'Mối duyên cũ lại tìm đến. '+tales[i][kind==='o'?3:4]+'.')
   if(kind==='s')add(m,journey[i])
   if(kind==='b')add(m,span+name+' đã '+many+' phá quan bất thành trước ngưỡng '+realm(i+1)+'. Linh khí vừa tụ đã tan, đành tĩnh dưỡng rồi luyện lại từ đầu.')
   if(kind==='f')add(m,span+name+' nếm mùi bại trận '+many+' khi còn ở '+realm(i)+'.')
   if(kind==='t')add(m,span+name+' đã '+many+' gục ngã dưới kiếp lôi.')
   if(kind==='w')add(m,span+name+' vượt qua thiên kiếp '+many+'. Sau tiếng sấm cuối, núi rừng lại im phăng phắc.')
  }
  achieved.forEach((t,i)=>{
   const m=(s.earned?.[i]-16)*12
   if(m>=0&&m<=s.m&&!(i===3&&a.q5))add(m,t)
  })
  dynasty39.stories(s,add);life40.stories(s,add)
  const groups=new Map()
  for(const r of rows.sort((x,y)=>x.m-y.m)){
   const year=age(r.m)
   if(!groups.has(year))groups.set(year,[])
   groups.get(year).push(r)
  }
  const missing=Array.from({length:s.l},(_,i)=>i+1).some(i=>!a['l'+i])
  const ending=s.dead?'Thọ nguyên đã tận. Đạo đồ của '+name+' dừng lại ở '+realm(s.l)+'.':s.l===32?'Đường cũ khép lại giữa biển mây.':'Nay '+name+' đã tu đến '+realm(s.l)+'. Trang kế tiếp vẫn còn để ngỏ.'
  return past45.recap(s)+(missing?'<small>Bản lưu cũ thiếu một số năm đột phá. Chỉ những mốc còn ghi nhận được mới có trong truyện.</small>':'')+
   [...groups].map(([year,events])=>'<section><b>'+year+' tuổi</b>'+events.map(r=>'<p'+(r.major?' class="gate37"':'')+'>'+esc(r.text)+'</p>').join('')+'</section>').join('')+
   '<footer>'+age(s.m)+' tuổi · '+esc(ending)+'</footer>'
 }
 function open(s=S){
  if(!s)return
  $('title37').textContent=s.name+' Tiên Lộ'
  $('story37').innerHTML=render(s)
  $('book37').showModal()
  $('story37').scrollTop=0
 }
 let owner
 function sync(){
  const el=$('road37')
  if(!el)return
  if(owner!==S&&$('book37')?.open)$('book37').close()
  if(S&&!S.life37)S.life37=recover(S)
  owner=S
  el.hidden=!S
  el.textContent=S?S.name+' Tiên Lộ':''
 }
 return {mind,choice,clean,note,open,render,sync}
})()
