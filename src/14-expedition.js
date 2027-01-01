// Keep the 42 chapter rows intact. Supplies are capped separately for each leg.
const stormMarks=[5,11,17,23,29,35,41]
function migrateLeg(s,active=false){
 if(!s||s.mark!=null)return
 s.mark=stormMarks.find(x=>x>s.i)||99;s.origin=s.i
 for(const k of ['ore','herb','med','hurt','scars','miss','flags','rescue','bao','uyen','learn','pulse','useSeal','cover','retry','ready'])s[k]=0
 // Grandfather an underway fight, choice or puzzle. Never replay earlier checkpoints.
 if(active&&s.i===35)s.uyen=2
 if(active||s.round||s.tokens&&s.i===39||s.i===42)s.ready=1
}
const demonLeg=i=>[23,24,29,30].includes(i)
const fields=[['Thiên Uyên khoáng','Man Hoang cốc','Minh Hà'],['Ma Kim mạch','Ma Liên đầm','Hắc Phong nhai']]
function kitNeeds(){
 const s=S.sky,i=s.i,k=skyRow()?.[5]
 return [6+(i%3)+(k==='battle'?2:0),6+((i+1)%3)+(k==='trial'?2:0),3+(i%2)+(k==='gate'?1:0)]
}
function shortage(){
 const s=S.sky
 return !s.ready&&kitNeeds().some((n,j)=>s[['ore','herb','med'][j]]<n)
}
function routeYield(j){
 const s=S.sky,m=demonLeg(s.i)
 const rich=(s.i+s.pulse)%3===j
 const amount=rich?3:2
 return j===2?[1,rich?2:1,0]:[j?0:amount,j?amount:0,m?6:rich?0:3]
}
function travel(j){
 const s=S.sky
 if(!s||F||E!=null||skyDue()||s.hurt||s.ready||S.l>=TOP||![0,1,2].includes(j))return
 const [x,y,d]=routeYield(j),[a,b]=kitNeeds()
 if(!(x&&s.ore<a||y&&s.herb<b))return
 s.ore=Math.min(a,s.ore+x);s.herb=Math.min(b,s.herb+y);s.pulse++
 S.tox=Math.min(100,S.tox+d)
 log(fields[+demonLeg(s.i)][j]+' · khoáng '+s.ore+'/'+a+', linh thảo '+s.herb+'/'+b+' · +'+d+' độc.')
 time(j===2?12:6)
}
function bestTrail(){
 const s=S.sky,[a,b]=kitNeeds()
 const score=j=>{const [x,y,d]=routeYield(j);return Math.min(a-s.ore,x)+Math.min(b-s.herb,y)-d*.06}
 return [0,1,2].sort((x,y)=>score(y)-score(x))[0]
}
function pack(){
 const s=S.sky
 if(!s||F||E!=null||s.ready||s.hurt||skyDue()||S.l>=TOP||shortage())return
 s.ready=1;s.ore=s.herb=s.med=0
 log('Hành trang đã đủ. Thua trận vẫn giữ chuẩn bị của chặng này.')
}
function crossroads(){
 const s=S.sky
 return s?.ready&&(s.i===23&&!s.bao||s.i===35&&!s.uyen)
}
function destiny(n){
 const s=S.sky
 if(!crossroads()||skyDue()||F||E!=null||s.hurt||![1,2].includes(n))return
 if(s.i===23){s.bao=n;if(n===2)s.edge++;log(n===1?'Bảo Hoa nhận tín vật. Đến ngày trùng kiếp, nàng sẽ đáp lễ.':'Tự giữ kiếm thế · +1.')}
 else {s.uyen=n;if(n===2)s.ward++;log(n===1?'Đã đặt tâm ấn. Uyển nhi sẽ trợ lực trong kiếp cuối.':'Cùng lập trận hộ đảo · +1 hộ ấn.')}
}
function epilogue(s){
 return '<h3>Dư âm · '+(s.uyen===1?'Đồng tâm cách giới':s.uyen===2?'Đèn sáng Nguyên Hợp':'Mây qua cố thổ')+'</h3><p>'+(s.uyen===1?'Giữa trời tuyết, tâm ấn khẽ ấm. Bên kia giới bích vẫn còn một lời hẹn.':s.uyen===2?'Dưới hạ giới, Uyển nhi thắp lại hộ trận. Người trên đảo nhìn thấy một vì sao mới.':'Một chương khép lại trên con đường trường sinh.')+(s.bao===1?' Một cánh hoa khô vẫn nằm giữa hai trang đạo ký.':s.bao===2?' Trên vỏ kiếm còn vết khắc từ Ma Giới.':'')+'</p>'
}
const skyStock=[['Dựng trận kỳ',1100,'flags',3],['Đeo đan cứu mạng',5200,'rescue',1]]
function skyBuy(j){
 const s=S.sky,row=skyStock[j]
 if(!s||!row||!Number.isInteger(j)||F||E!=null||S.l>=TOP||S.stone<row[1]||s[row[2]]>=row[3])return
 S.stone-=row[1];s[row[2]]++;log(row[0]+' · −'+row[1]+' linh thạch.')
}
function skyShop(){
 const s=S.sky
 return '<details data-panel="workshop"><summary>Luyện khí & hộ mệnh · '+money(S.stone)+'</summary><p>Mỗi trận kỳ giảm 3 điểm % nguy cơ vỡ trận. Đan đeo sẵn chặn một lần trọng thương khi bại kiếp. Auto không mua.</p>'+skyStock.map(([n,c,k,m],j)=>btn(n+' '+s[k]+'/'+m+' · '+c,'skyBuy('+j+')',s[k]>=m||S.stone<c)).join('')+'<p>Auto mặc định giữ phù. Khi bật, dùng tối đa 1 lá trong mỗi trận trùm Phần II.</p>'+btn('Auto dùng phù · '+(s.useSeal?'Bật':'Tắt'),'S.sky.useSeal=1-S.sky.useSeal')+'</details>'
}
function spiritMap(){
 const s=S.sky,m=+demonLeg(s.i),color=m?'#ffb487':'#90f3dc'
 const picture=EXTRA[m?'world-ma':'world-linh']
 const ridge=m?'M0 180L95 20 134 126 200 48 321 190 430 14 500 108 600 38V240H0Z':'M0 180Q95 15 186 132T358 104T600 89V240H0Z'
 return '<div class="map spirit">'+(picture?'<img src="'+picture+'" alt="'+(m?'Ma Giới':'Linh Giới')+'">':'<svg viewBox="0 0 600 240" role="img" aria-label="'+(m?'Ma Giới':'Linh Giới')+'"><rect width="600" height="240" fill="'+(m?'#371726':'#123549')+'"/><circle cx="430" cy="64" r="40" fill="'+color+'"/><path d="'+ridge+'" fill="'+(m?'#652e30':'#22585a')+'"/><path d="M0 171Q90 120 188 187T370 156T600 163V240H0" fill="#081d2b"/><path d="M106 166L300 74 495 166Z" fill="none" stroke="'+color+'" stroke-width="3" stroke-dasharray="6 6"/></svg>')+fields[m].map((f,j)=>'<button class="pin" style="left:'+[20,50,81][j]+'%;top:'+(picture?[80,32,82]:[69,31,69])[j]+'%" onclick="routeFocus('+j+')">'+f+'</button>').join('')+'</div>'
}
function preparation(){
 const s=S.sky,[a,b,c]=kitNeeds(),m=+demonLeg(s.i)
 return '<div id="routes"><h3>Tiếp tế · '+(m?'Ma Giới':'Linh Giới')+'</h3><p>Khoáng '+s.ore+'/'+a+'　Thảo '+s.herb+'/'+b+'　Vận công '+s.med+'/'+c+'</p><small>Mạch vượng đổi sau mỗi chuyến. Hai vùng đầu mất 6 tháng, vùng cuối 1 năm. Đủ lượng thì dừng.</small><div>'+fields[m].map((n,j)=>{
 const [x,y,d]=routeYield(j)
 return btn(n+' · '+[x?'+'+x+' khoáng':'',y?'+'+y+' thảo':'',d?'+'+d+' độc':''].filter(Boolean).join(' '),'travel('+j+')',!(x&&s.ore<a||y&&s.herb<b))
 }).join('')+'</div>'+repeatBtn('trip')+btn('Đóng hành trang','pack()',shortage(),'g')+'</div>'
}
function riskSky(){
 const s=S.sky
 return s.retry?0:Math.max(0,25-2*S.r-2*(S.relic||0)-s.cover*10-3*s.flags-Math.min(3,(s.ward+s.cover)>>2)+(S.tox>=30?5:0)-(s.i===41&&s.uyen===1?8:0))
}
function injured(storm){
 life37.note((storm?'t':'f')+S.l)
 const s=S.sky
 s.hurt=2;S.hp=Math.ceil(hpMax()*.18);S.x=Math.floor(S.x*.65)
 if(!busy){auto=0;view='';tab='map'}
 if(storm){
  if(skyDue())s.wave=0;else s.round=0
  s.miss=0;s.scars=Math.min(3,s.scars+1);s.retry=1
  if(s.rescue){s.rescue=0;s.hurt=0;S.hp=hpMax();return log('Đan cứu mạng giữ nguyên thần. Thử lại kiếp này, không mất chặng.')}
 }else s.learn=Math.min(5,s.learn+1)
 if(!busy&&!S.bot)S.root42=S.m+36
 log((storm?'Bại kiếp · '+s.scars+'/3 vết thương nguyên thần.':'Bại trận · mất 10% linh thạch, ghi nhớ thế địch.')+' Mất 35% tu vi. Vận công hai lần để hồi phục.')
}
function resolveWave(w){
 const s=S.sky
 if(w.storm&&R(100)<riskSky())return injured(true)
 s.miss=0;s.retry=0;s.cover=0
 if(!w.storm)return skyPass()
 life37.note('w'+S.l);s.wave=0;s.storms++;S.stone+=300;S.ore=(S.ore||0)+2
 if(s.i>=s.mark)s.mark=stormMarks.find(n=>n>s.i)||99
 s.next=S.m+skyPeriod()*12
 log('Vượt kiếp · +300 linh thạch, +2 khoáng · '+skyTime())
}
function skyHints(w){
 const s=S.sky
 return '<small>Gợi ý · '+['Lò rèn nung chảy lưỡi gươm','Rừng sâu vọng tiếng rìu','Rễ cây xuyên qua đất đá','Đê cao ngăn lũ','Mưa dập tàn tro'][w.a]+'. Sai '+s.miss+'/3, mỗi lần −22% máu, −10% tu vi, +8 độc. Cạn máu hoặc sai ba lần là bại kiếp. '+(w.storm?'Sau đợt cuối có '+riskSky()+'% nguy cơ vỡ trận. ':'')+'Bại kiếp mất 35% tu vi và phải dưỡng thương. Lần thử lại không bị vỡ trận ngẫu nhiên.</small>'
}

function routeFocus(j){
 home('map');draw()
 const el=$('routes')?.querySelectorAll?.('button')[j]||document.querySelector?.('.skchoice')
 el?.scrollIntoView?.({block:'center'})
 el?.focus?.({preventScroll:true})
}
