/* TĨNH TU: tính theo giờ thật, kể cả khi đã tắt game */
const IDLE=[20,8,3,1], tier=l=>l<13?0:l<16?1:l<19?2:3;const TOP=32;
const irate=()=>IDLE[tier(S.l)]*ROOT[S.r][2]*(P().sp||1);
const dur=h=>h<1?Math.ceil(h*60)+' phút':h<48?Math.ceil(h)+' giờ':Math.ceil(h/24)+' ngày';
function idle(){if(!S||S.bot)return;const now=Date.now(),h=Math.max(0,(now-(S.t||S.at||now))/36e5);S.t=now;if(S.l>=TOP||S.x>=need())return;const g=Math.min(need()-S.x,h*irate());S.x+=g;if(h>1/12&&g>=1)log('🧘 Tĩnh tu '+dur(h)+', tu vi tăng '+(g|0)+'.')}
let tick=0;setInterval(()=>{if(!S||busy)return;idle();if(++tick%30==0&&!auto)draw()},1000);
/* HÌNH TU SĨ: khóa = giới tính + bậc (1 Luyện Khí … 5 Hóa Thần). Thiếu ảnh thì dùng ảnh bậc thấp hơn. */
const HEROES={nu5:['@@nu5.png@@',299,332,16],nam5:['@@nam5.png@@',299,332,16],nu4:['@@nu4.png@@',277],nam4:['@@nam4.png@@',269],nu3:['@@nu3.png@@',288],nam3:['@@nam3.png@@',269],nu2:['@@nu2.png@@',239],nam2:['@@nam2.png@@',269],nam1:[HERO,269],nu1:['@@nu1.png@@',240]};
let sex='nam';
const highRobes=['nam-lh-01','nam-lh-02','nam-lh-03','nam-hop-01','nam-hop-02','nam-hop-03','nam-dt','nam-pt']
function hero(g=S.g||'nam',t,l=S.l){
 t??=l<13?1:l<16?2:l<19?3:l<22?4:5
 const robe=highRobes[l-25]
 const art=t===5&&robe&&EXTRA[robe.replace('nam-',g+'-')]
 if(art&&g==='nu')return [art,298,345,16]
 if(art)return [art,328,345,16]
 while(t>1&&!HEROES[g+t])t--;return HEROES[g+t]}
const sexPick=()=>'<div>'+[['nam','Nam'],['nu','Nữ']].map(([k,t])=>btn('<img src="'+HEROES[k+1][0]+'" alt="" style="display:block;height:110px;margin:auto">'+t,"sex='"+k+"'",0,sex==k?'g':'')).join('')+'</div>';
/* HIỂN THỊ */
const ICONS=['phu','tk','hl','dt','tl','Ngọc Tủy Chi','Tử Hầu Hoa','Thiên Linh Quả','core','tc','ht','ka','Cửu Khúc Linh Sâm','ma','sword','khien','canh','si','tho','binh','s1','s2','s3','s4','Linh thảo'];
const itemArt342={tc:'pill-tc',ht:'pill-ht',ka:'pill-ka',tk:'pill-04',hl:'pill-05',dt:'pill-06',si:'artifact-wings',binh:'artifact-bottle'}
function showCatalog342(panel){
 if(!panel.open||panel.lastElementChild.childElementCount)return
 const groups=[
  ['Đan dược',['tc','ht','ka','tk','hl','dt'].map(k=>[itemArt342[k],IT[k][0]])],
  ['Linh thú & linh trùng',[['pet-hun','Đề Hồn Thú'],['pet-frost','Lục Dực Sương Công'],['pet-fox','Ngân Nguyệt'],['pet-leopard','Báo Lân Thú'],['pet-beetle-02','Phệ Kim Trùng · II'],['pet-beetle-03','Phệ Kim Trùng · III']]],
  ['Pháp bảo',[['artifact-cauldron','Hư Thiên Đỉnh'],['artifact-wings','Phong Lôi Sí'],['artifact-mountain','Nguyên Từ Thần Sơn'],['artifact-ruler','Bát Linh Xích'],['artifact-bottle','Chưởng Thiên Bình'],['artifact-heaven-sword','Huyền Thiên Trảm Linh Kiếm']]]
 ]
 panel.lastElementChild.innerHTML='<small>Bộ tranh tham khảo gồm cả những linh thú và pháp bảo chưa thể thu thập. Xem vật phẩm đang có ở cuối Hành trang.</small>'+groups.map(([title,list])=>'<h3>'+title+'</h3><div class="catalog342">'+list.map(([id,name])=>'<figure><img loading="lazy" decoding="async" alt="" src="'+EXTRA[id]+'"><figcaption>'+name+'</figcaption></figure>').join('')+'</div>').join('')
}
const ic=k=>{if(itemArt342[k]&&EXTRA[itemArt342[k]])return art(itemArt342[k],"");if(k=='htd')return art('pill-htd','Hóa Thần Đan')||'<i class="pill29" aria-hidden="true"></i>';const i=ICONS.indexOf(k);return `<i class="ic" style="background-position:${i%5*25}% ${(i/5|0)*25}%"></i>`};
const POS={dong:[58,86],cho:[50,45],son:[14,73],cam:[15,23],hai:[79,69],hu:[82,13]};
function worldMap(){if(S.sky&&S.l<TOP)return spiritMap();return '<div class="map"><img src="'+MAPIMG+'" alt="Bản đồ">'+Object.entries(POS).map(([k,[x,y]])=>{const p=PLACE[k],lock=S.l<(p[3]||0);return `<button class="pin ${k==tab?'g':''}" style="left:${x}%;top:${y}%" ${lock?'disabled title="Cần '+realm(p[3])+'"':''} onclick="home('${k}');draw()">${lock?'🔒 ':''}${p[0]}</button>`}).join('')+'</div>'}

// Navigation and exports never interrupt Auto. A cancelled action keeps it running.
function manual(fn){
 if(!auto||!S)return fn()
 const snapshot=()=>JSON.stringify([S,F,E],(k,v)=>['npc','log','enc','at','t'].includes(k)?undefined:v)
 const before=snapshot()
 auto=0
 fn()
 if(S&&before===snapshot())auto=1
}
function btn(t,f,off,c){
 const direct=/^(book34=|setAuto\(|auto=|home\(|view=|stall=|page=|backupGame\(|S\.awake=)/.test(f)
 const command=direct?f:'manual(()=>{'+action343(f)+'})'
 return `<button class="${c||''}" ${off?'disabled':''} onclick="idle();${command};${/reroll|begin/.test(f)?'':'draw()'}">${t}</button>`
}
const SC={set h(v){if(v!==this.v){this.v=v;$('scene').innerHTML=v}}};
function scene(){if(S?.squad43){SC.h=squad43.scene();return}if(art47.preview()){SC.h=art47.scene();return}const frame46=art46.scene();if(frame46){SC.h=frame46;return}if(special351())return;if(showPreview()){SC.h=auraScene(auraLevels[previewStage],previewSex,[],auraNames[previewStage]);return}if(S&&!F&&tab=='map'){SC.h=worldMap();return}if(!S){SC.h='<div class="title"><img src="'+(roll?HALLIMG:TITLEIMG)+'" alt="">'+(roll?'':'<h1>Phàm Lộ Trường Sinh</h1>')+'</div>';return}const p=PLACE[S?tab:'dong'],e=S?S.e:roll?roll.e:[];
 const hill=(y,c,s)=>{let d='M0 260';for(let x=0;x<=800;x+=20)d+=`L${x} ${y+Math.sin(x*.017+s)*30+Math.sin(x*.07+s)*9}`;return `<path fill="${c}" d="${d}V260Z"/>`};
 if(S&&!F&&tab=='cho'){const pins={dan:['Đan Dược Các',175,470],thao:['Linh Thảo Trai',420,465],dau:['Đấu giá hội',545,215],tan:['Quầy tán tu',595,590],phu:['Phù Khí Phường',1165,385],ban:['Thu mua',1150,600]};
 SC.h=`<svg viewBox="0 0 1344 756"><image href="${CHOIMG}" width="1344" height="756"/>`+Object.entries(pins).map(([k,[t,x,y]])=>`<g style="cursor:pointer" onclick="view='';stall='${k}';draw()"><rect x="${x-135}" y="${y-34}" width="270" height="58" rx="29" fill="${k==stall?'#f3d198':'#0b2227'}" fill-opacity=".92" stroke="#f3d198" stroke-width="2"/><text x="${x}" y="${y+6}" text-anchor="middle" font-size="30" font-weight="600" fill="${k==stall?'#162c2d':'#f2ecd6'}">${t}</text></g>`).join('')+'</svg>';return}
 if(S&&F&&MOB[F.n]){const [base,w,ht]=MOB[F.n],u=(F.elite&&EXTRA['elite-'+tab])||base,k=Math.min(540/ht,720/w),img=F.sky&&F.n==='Sa Trùng Thú'?PIC.m13:PIC[tab]||(tab=='cho'?CHOIMG:BG.dong[0]);SC.h=`<svg viewBox="0 0 1344 756"><image style="filter:${landTint(tab)}" href="${img}" width="1344" height="756"/>${ally351()}<ellipse cx="672" cy="690" rx="${w*k*.4}" ry="24" fill="#0007"/><image class="mob" style="filter:${variantTint()}" data-hp="${F.hp|0}" href="${u}" x="${672-w*k/2}" y="${700-ht*k}" width="${w*k}" height="${ht*k}"/><text x="40" y="72" font-family="Georgia" font-size="46" fill="#fff" stroke="#123" stroke-width="1">${F.n}</text></svg>`;return}
 if(S&&PIC[tab]){SC.h=`<svg viewBox="0 0 1344 756"><image style="filter:${landTint(tab)}" href="${PIC[tab]}" width="1344" height="756"/><text x="40" y="72" font-family="Georgia" font-size="46" fill="#fff" stroke="#123" stroke-width="1">${p[0]}</text></svg>`;return}
 if(S&&BG[tab]){SC.h=auraScene(S.l,S.g||'nam',e,p[0]);return}
 SC.h=`<svg viewBox="0 0 800 260"><linearGradient id="s" x2="0" y2="1"><stop stop-color="${p[1]}"/><stop offset="1" stop-color="${p[2]}"/></linearGradient><rect width="800" height="260" fill="url(#s)"/><circle cx="610" cy="70" r="42" fill="#ffeabb"/>${hill(130,'#0004',1)}${hill(170,'#0006',4)}${hill(225,'#102b30',2)}
 <g fill="#071a1d"><circle cx="400" cy="170" r="13"/><path d="M400 180q-22 4-22 34l-20 14q42 14 84 0l-20-14q0-30-22-34"/></g><g id="ring">${e.map((x,j)=>{const a=j/e.length*6.283;return `<circle cx="${400+62*Math.cos(a)}" cy="${190+62*Math.sin(a)}" r="8" fill="${x[1]}"/>`}).join('')}</g>
 <text x="24" y="42" font-family="Georgia" font-size="28" fill="#fff" stroke="#123" stroke-width=".8">${S?p[0]:'Phàm Lộ Trường Sinh'}</text></svg>`}
const home=(where='map',pane='home')=>{if(F||E!=null||S.mind||lands[where]&&!open34(S,lands[where])||!PLACE[where]&&where!=='map'||(PLACE[where]?.[3]||0)>S.l)return;tab=where;page=pane;view=''}
const nav=(txt,dest,active=false)=>btn(txt,"home('"+dest+"')",false,active?'selected':'')
const toggle=v=>"view=view=='"+v+"'?'':'"+v+"'"
function journey(){
 const q=Q[S.q]
 if(!q)return skyPanel()+(S.sky?'<details data-panel="sect"><summary>Tông môn · Săn vùng</summary>'+quest()+'</details>':quest())
 const route=['dong','dong','dong','dong','dong','cam','dong','hai','dong','hu','dong','dong','dong'][S.q]
 const ready=q[2]()
 let line=quest()
 if(S.q===3)line+='<div class="intent"><b>Trước trận · Mặc đại phu</b><br>Máu '+Math.floor(S.hp)+'/'+hpMax()+' · '+S.i.phu+' phù. '+(S.hp<hpMax()?'Nên bế quan hồi sức. ':'')+(S.i.phu<1?'Có thể mua một Lôi Tiêu Phù.':'Giới hạn 1 phù, giữ cho lượt địch lộ sơ hở.')+nav('Chuẩn bị tại Phường thị','cho')+'</div>'
 if(!ready&&route&&route!==tab&&S.l>=(PLACE[route][3]||0))line+=nav('Đến '+PLACE[route][0]+' →',route)
 if(!ready&&S.q===5)line+='<small>　Đã tìm '+S.c.main+'/3 mầm</small>'
 if(!ready&&S.q===7)line+='<small>　Đã có '+low34()+'/5 nội đan</small>'
 return line
}
function hud(){
 const xp=S.l>=TOP?'Đã viên mãn':Math.floor(S.x)+' / '+need()
 return `<section class="paper hud"><div class="spread"><h2>${esc(S.name)}</h2><b>${realm()}</b></div>
 <details data-panel="vitals"><summary>Chi tiết · ${Math.floor(16+S.m/12)} tuổi · Công ${force()}</summary><small>${ROOT[S.r][0]}　·　${PER[S.p][0]}　·　${Math.floor(16+S.m/12)}${S.l<25?'/'+life():''} tuổi ${S.sky?' · '+skyTime():''}</small>
 ${originCard36(S.origin36)}${destiny38.panel(S)}</details><div class="bars"><div>Tu vi <b>${xp}</b><progress aria-label="Tu vi" max="${need()}" value="${S.l>=TOP?need():S.x}"></progress></div>
 <div>Khí huyết <b>${Math.floor(S.hp)} / ${hpMax()}</b><progress aria-label="Khí huyết" class="hp" max="${hpMax()}" value="${S.hp}"></progress></div></div>
 <div class="spread"><span class="coin">◈ ${money(S.stone)}</span><span>Đan độc ${S.tox}　·　Công ${force()}</span></div>
 <details data-panel="growth-info"><summary>Tu hành & tích lũy</summary><small>${S.l>=TOP?'Đã đến Bắc Hàn Tiên Vực':S.l>=22?'Bản đồ · '+skyStatus():S.x>=need()?'Đã đầy tu vi • '+(unready()||'Về Động phủ để đột phá'):'Tĩnh tu +'+irate().toFixed(1)+'/giờ · khoảng '+dur((need()-S.x)/irate())+' nữa đầy'}</small>${growth()}</details></section>`
}
function fightUI(){
 const key=intent(),pow=enemyPower()*(tuned(5)?.95:1)*(stance()===1?1.1:1),v=F.focus||0
 const hint=key==='charge'?'Tụ lực '+((F.turn||0)%4+1)+'/2 · '+warnings.charge:F.blocked&&guardMove(key)?(F.dodged?'Không thể thủ liên tiếp. Dùng chiêu giảm sát thương.':'Thủ chưa hồi. Có thể né đòn này.'):warnings[key]|| (key==='break'?'Phá thủ xuyên thế đỡ. Hãy tấn công, dùng phù hoặc kiếm quyết.':key==='heavy'&&!F.blocked?'Thủ ngay để phản kích và tích 2 kiếm ý.':key==='open'?'Đòn gây sát thương được nhân 1,5.':key==='venom'?'Nếu không thủ hoặc né, nhận thêm '+(tuned(3)?1:5)+' đan độc.':'Đánh thường tích 1 kiếm ý. Không thể thủ hai lượt liền.')
 return `<section class="paper duel"><div class="spread"><small>${F.field?PLACE[F.field][0]+' · '+(F.boss?'Trấn thủ '+phase()+'/2':'Săn vùng'):F.elite?'TÀN ĐỒ · '+TRAIL[part()][1]:F.boss?'QUYẾT CHIẾN · GIAI ĐOẠN '+phase()+'/2':'GIAO TRANH'}</small><small>Lượt ${(F.turn||0)+1}</small></div>
 <div class="spread"><h2>${F.n}</h2><b>${F.hp} / ${F.max}</b></div><progress class="hp" aria-label="Máu địch" max="${F.max}" value="${F.hp}"></progress>
 ${F.n==='Mặc đại phu'?'<small>Độc châm hút 2% máu tối đa của địch nếu trúng. Thủ hoặc Né để chặn.</small>':F.n==='Cực Âm lão tổ'?'<small>Hàn giáp giảm 10% đòn thường. Phản kích Trọng kích để phá giáp.</small>':''}
 ${F.sky?'<small>Hệ địch · '+elements31[S.sky.i%5]+' · '+tunes[S.tone||0]+'</small>':''}
 ${F.sky&&skyTraits[F.n]?"<p class=\"lore\">"+(F.sundered?"Đã phá phòng ngự.":skyTraits[F.n])+"</p>":""}
 <div class="intent ${key}">${art('move-'+key,MOVES[key][0])}<b>${F.broken?'Vỡ giáp · ':''}${MOVES[key][0]} · ${Math.floor(pow*.9)}–${Math.floor(pow*1.1)} sát thương</b><br>${hint}</div>
 ${S.l>=19&&S.l<TOP?'<small>Nguyên Anh · '+(wound42.ready()?'tự thoát thân khi trúng đòn chí mạng':'hồi sau '+Math.ceil(S.soul42-S.m)+' tháng')+'</small><br>':''}${sense41.preview()}<p class="spread"><span class="qi">${'◆'.repeat(v)+'◇'.repeat(3-v)}　Kiếm ý</span><small>${PATHS[stance()][0]}</small></p>
 <div class="actions">${btn('Tấn công','fight(\'a\')',0,'g')+btn('Kiếm quyết ×'+swordRate().toString().replace('.',','),"fight('s')",v<3,v===3?'g':'')+btn(F.blocked?'Thủ · nghỉ 1 lượt':parryMove(key)?'Thủ & phản kích':'Thủ & điều tức',"fight('g')",F.blocked,parryMove(key)?'selected':'')+btn(sealLocked()?'Đã dùng phù · 1/1':freeSeal()?'Phù trận miễn phí':'Lôi Tiêu Phù ×'+S.i.phu,"fight('p')",sealLocked()||!S.i.phu&&!freeSeal())+btn('Dưỡng Tinh ×'+have('dt'),"fight('d')",!usable('dt'))+btn('Né · 1 lần',"fight('e')",F.dodged)+(S.relic?btn('Thanh Lôi ×'+(1+.4*S.relic).toFixed(1)+' · giảm nửa đòn',"fight('r')",F.cast):'')+btn('Độn tẩu '+(S.si?'100':'75')+'%',"fight('f')")}</div>
 ${skillPanel()}
 <small>${humanBoss()?'Tối đa một phù trong trận này. ':''}Thủ còn ${healMax()-(F.heals||0)} lần hồi máu. ${F.field?'Bại trận mất 8% thạch và 6 tháng.':F.sky?'Phù ×1,65 công và +1 kiếm ý. Thua mất 10% linh thạch và 35% tu vi, dưỡng thương 2 lần. Mỗi lần thua +6% công khi tái đấu, tối đa 30%.':'Phù ×3 công. Hồi máu mất một lượt. Thua mất '+(F.elite?15:50)+'% linh thạch và 2 năm.'}</small></section>`
}
function trailUI(){
 const t=TRAIL[part()],p=PLACE[t[0]],ready=readyTrail(),req=S.q===0?'Hoàn thành chương 1':cycle()&&S.l<22?'Vòng kế tiếp mở tại Hóa Thần':'Cần '+realm(p[3])
 const chest=S.chests?`<div class="intent"><b>Hộp cơ duyên ×${S.chests}</b> · Chọn một món mỗi hộp<div>${btn('1 giọt lục dịch','treasure(0)',S.lu>2)+btn('2 Lôi Tiêu Phù','treasure(1)')+btn(S.l>=13?'1 nội đan':'2 Tụ Khí Đan','treasure(2)')}</div></div>`:''
 return `<small>TÀN ĐỒ VÂN KHÊ　/　VÒNG ${1+cycle()}</small><div class="seals">${TRAIL.map((a,i)=>'<div class="'+(i<part()?'done':part()==i?'current':'')+'">'+art('seal-'+a[0],a[6])+a[6]+'</div>').join('')}</div>
 ${chest}<h2>${t[1]}</h2><small>${p[0]} · ${p[4]} · 3 tháng</small><p>${t[2]}</p>
 <div class="option">${btn(t[3],"trial(true)",!ready||!offerTrail(),'g')}<small>−${t[4]} · đủ kiếm ý từ đầu, 1 hộp</small></div>
 <div class="option">${btn(t[5],"trial(false)",!ready)}<small>Địch mạnh hơn 38% · 2 hộp, gấp đôi linh thạch</small></div>
 <p>${ready?'Thắng nhận '+t[6]:req} · ${cycle()?'Không cộng dồn hiệu ứng.':t[7]}</p>
 <small>Độn tẩu mất chi phí vào trận. Chiến bại mất 15% linh thạch và 2 năm.</small>
 <h3>Ấn đã thu</h3>${TRAIL.filter((a,i)=>i<marks()).map(a=>'<p>'+a[6]+' · '+a[7]+'</p>').join('')||'Chưa có ấn. Vượt ải đầu tiên để mở Hồi Xuân.'}`
}
function bag(){
 const items=Object.keys(IT).filter(k=>have(k)>0).map(k=>'<div class="option"><div>'+ic(k)+IT[k][0]+' × '+have(k)+'<br><small>'+IT[k][2]+'</small></div>'+(['tk','hl','dt','tl','tho'].includes(k)?btn('Dùng',"use('"+k+"')",!usable(k)):GEAR.includes(k)&&k!=='ma'?'Đang dùng':'')+'</div>').join('')
 return '<details data-panel="catalog342" ontoggle="showCatalog342(this)"><summary>Đồ giám · 18 minh họa</summary><div></div></details>'+wayPanel()+depot34()+forgeUI()+'<h3>Thế tu luyện</h3><small>'+PER[S.p][0]+' · '+PER[S.p][1]+'</small>'+PATHS.map(([k,d],i)=>'<div class="option">'+btn(k,'setPath('+i+')',!unlocked(i),stance()===i?'selected':'')+'<small>'+(unlocked(i)?d:'Cần '+TRAIL[i-2][6])+'</small></div>').join('')+'<h3>Hành trang</h3>'+(items||'Chưa có vật phẩm.')+(S.lo?'<p>Thiên Diệp Lộ · Có thể luyện đan Kết Anh.</p>':'')+'<small>Chiến thắng thường '+(S.wins||0)+'　·　Luyện thành '+S.c.brew+' lò　·　Tông môn '+S.bn+' nhiệm vụ</small>'
}
function farm(){
 const target=n=>n==='Linh thảo'?(S.l>=13&&S.q>=3?500:100):n==='Cửu Khúc Linh Sâm'?(S.l>=19?1500:1000):300
 return `<div class="spread"><h3>Dược viên</h3><b>${ic('binh')}${Math.floor(S.lu)}/3 giọt</b></div><small>${repeatBtn('farm')}6 tháng ngưng một giọt · Mỗi giọt thêm 100 năm.</small>`+setUI()+S.plot.map((p,j)=>{
 if(!p)return '<div class="plot"><small>Ô '+(j+1)+' · Chưa trồng</small><div>'+btn('Gieo linh thảo · 5','plant('+j+')',S.stone<5)+[...new Set(S.seed)].map(x=>btn('Trồng '+x,"plant("+j+",'"+x+"')")).join('')+'</div></div>'
 const cap=target(p.n)
 return `<div class="plot">${ic(p.n)}<b>${p.n} · ${Math.floor(p.age)} năm</b><progress max="${cap}" value="${Math.min(p.age,cap)}" aria-label="Dược linh"></progress><div>${btn('Nhỏ 1 giọt','drop('+j+')',S.lu<1)+btn('Thúc tới '+cap,'feed('+j+','+cap+')',p.age>=cap||S.lu<1)+btn('Nhổ bỏ','uproot('+j+')',0,'sub')}</div></div>`
 }).join('')
}
function oven(){
 let rows={tk:'Linh thảo 100 năm',tc:MAIN.map(n=>n+' '+(ripe(n,300)>=0?'✓':'300 năm')).join(' · '),ht:low34()+'/5 nội đan · Linh thảo 500 năm',ka:'Linh Sâm 1.000 năm · Mã Não Giác '+(S.ma?'✓':'✗')+' · Thiên Diệp Lộ '+(S.lo?'✓':'✗'),htd:(S.c.core+(S.stock34?.cores[3]||0))+'/8 nội đan · Linh Sâm 1.500 năm'}
 return '<h3>Lò đan</h3>'+repeatBtn('oven')+'<small>Mỗi lò tốn 2 tháng. Mỗi lần luyện thêm 2,5 điểm % tới +15. Nổ lò +10 điểm % mỗi lần, trần 97%. Trượt 4 lần thì lò sau chắc chắn thành. Trợ lực +12 điểm %, mạo hiểm −15 điểm %, được hai viên nếu thành, không hoàn thêm nguyên liệu. Auto chỉ dùng lò thường theo cấp hiện có.</small>'+ (S.kiln?'<p>Lò cao cấp · +5 điểm %, thu hồi một phần nguyên liệu.</p>':btn('Lò cao cấp · 1.200 linh thạch','kiln()',S.stone<1200))+''+Object.entries(REC).map(([k,r])=>`<div class="plot"><div class="spread"><b>${ic(k)}${r[0]} ×${S.i[k]}</b>${btn('Luyện '+Number((brewRate(k)*100).toFixed(1))+'%',"brew('"+k+"')",!r[1](),'g')}</div><small>${rows[k]} · Đã luyện ${S.master?.[k]||0} lò · Nổ liên tiếp ${S.pity?.[k]||0}/4</small><details data-panel="brew-${k}"><summary>Chọn cách luyện</summary>${btn('Trợ lực '+fuel(k)+' thạch · '+Math.round(brewRate(k,1)*100)+'%',"brew('"+k+"',1)",!r[1]()||S.stone<fuel(k)||brewRate(k)===1)}${btn('Mạo hiểm · '+Math.round(brewRate(k,2)*100)+'%',"brew('"+k+"',2)",!r[1]()||S.pity?.[k]>=4)}</details></div>`).join('')
}
function house(){
 const m=MAJ[S.l]
 return '<div class="spread"><h3>Động phủ</h3><small>Đan độc '+S.tox+' / 100</small></div><div class="actions">'+btn('Bế quan · Lịch luyện',toggle('train40'))+btn('Bế quan 6 tháng','sit()')+btn('Bế quan tới đầy · ≤3 năm','retreat()',S.l>=TOP||S.x>=need())+btn('Uống Tụ Khí ×'+S.i.tk,'eat()',!usable('tk'))+btn(S.l>=TOP?'Đã viên mãn':'Đột phá '+chance()+'%','safeUp()',S.x<need()||S.l>=TOP||!!unready(),'g')+'</div><small>Bế quan nửa năm hồi đầy máu, giảm 5 đan độc. Thất bại mất '+(S.l>=22?'10 năm, +15 độc':m?penalty()+' năm, +25 độc':'2 năm')+'. </small>'+(S.l>=22?'<div>'+nav('Linh Giới · '+skyStatus(),'map')+'</div>':'')+(m?'<div class="intent">'+'Có thể thử tối đa '+Math.max(0,Math.ceil((life()-16-S.m/12)/penalty()))+' lần nếu chỉ tính phạt thọ, gồm lượt cuối có thể hết thọ. <br>'+REC[m[0]][0]+' ×'+S.i[m[0]]+' · '+(unready()||(S.i[m[0]]?'Tự dùng 1 viên khi phá quan.':'Thiếu đan, chỉ 1% thành công.'))+'</div>':'')+rateText()+workbench343()
}
function workbench343(){
 if(!globalThis.matchMedia?.('(max-width:800px)').matches)return farm()+oven()
 return '<details data-panel="farm343"><summary>Dược viên · '+Math.floor(S.lu)+'/3 giọt</summary>'+farm()+'</details><details data-panel="oven343"><summary>Lò đan · Công thức & luyện đan</summary>'+oven()+'</details>'
}
function expedition(){
 const p=PLACE[tab]
 if(!zones.includes(tab))return '<h3>'+p[0]+'</h3>'+repeatBtn('trip')+camp34()
 return sense41.warn(p[3],p[0])+'<h3>'+p[0]+'</h3><p>'+[p[4],...SPECIES[tab]].join(' · ')+'　·　'+(tab==='cam'?'Đã tìm '+S.c.main+'/3 mầm':tab==='hai'?'Nội đan ×'+S.c.core+' · Sau hai lần trắng tay, thắng lần sau chắc chắn có đan.':'Mỗi chiến thắng nhận 1 linh khoáng.')+'</p>'+btn('Thám hiểm · 3 tháng','go()',0,'g')+repeatBtn('trip')+nav('Về dưỡng thương','dong')+(tab==='hai'?reefUI():'')+camp34()
}
