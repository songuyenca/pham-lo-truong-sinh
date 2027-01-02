let openPanels=new Set(),lastProfile=null
function draw(){
 const keyFor=(el,j)=>el.dataset.panel||el.id||el.querySelector?.('summary')?.textContent||'panel'+j
 if(lastProfile!==S){openPanels.clear();lastProfile=S}
 else for(const [j,el] of [...($('app').querySelectorAll?.('details:not([open])')||[])].entries())openPanels.delete(keyFor(el,j))
 const expanded=new Set([...($('app').querySelectorAll?.('details[open]')||[])].map(keyFor))
 for(const k of expanded)openPanels.add(k)
 if(S){
  S.p??=I(PER.length);S.i.htd??=0;S.g??='nam';S.hp=Math.min(S.hp,hpMax());S.inv??={};pruneMarket(S);S.firstPill??=S.c.brew>0
  startFight();rivals();gift343();craft44.check();idle();chronicle()
 }
 life37.sync();rank352.activity()
 scene();animate351();const a=$('app'),side=$('side')
 $('layout').className=!S?'guest':F?'combat':''
 if(!S){side.innerHTML='';view=view==='help'?'help':''}
 if(!S){if(!who){a.innerHTML=art47.preview()?art47.menu():art46.preview()?art46.menu():demo351()?menu351():showPreview()?preview342():cloud35.screen();return}resumeRoll()
 const r=roll&&ROOT[roll.r]
 a.innerHTML=`<div class="card" style="text-align:center"><h2>Trắc linh căn</h2>${sexPick()}<small>Nhân vật: <b>${esc(who)}</b></small><br>${r?roll.e.map(x=>`<span class="orb" style="background:${x[1]}">${x[0]}</span>`).join('')+`<h3>${r[0]}</h3><div>Tốc độ tu luyện ×${r[2]} · Cơ duyên +${r[3]*100|0}%</div>`:'<p>Đặt tay lên đá trắc linh.</p>'}<small>Đã trắc ${n}/5 lần · Còn ${5-n} lượt riêng cho nhân vật này. ${n?'Hồi đủ lúc '+new Date(allowance.end).toLocaleString('vi-VN')+'.':'Hồi đủ sau 24 giờ từ lượt đầu.'} Nhập đạo sẽ giữ kết quả trắc gần nhất.</small><div>${btn(r?'Trắc lại':'Trắc linh căn','reroll()',n>=5)}</div>${r?destiny38.panel(roll,true)+originPicker36():''}${r?btn('Nhập đạo','begin()',0,'g'):''}</div><div class="card"><small>${ROOT.map(x=>x[0]+': '+x[1]+'%').join(' · ')}<br>Linh căn kém tu chậm nhưng cơ duyên dày hơn.</small></div>`+btn('← Quay lại đăng nhập',"who='';roll=null");return}
 const hurt=wound42.active()&&!F&&E==null&&!S.mind
 let lock=!!S.squad43||!!F||E!=null||!!S.mind||hurt
 if(lock)view=''
 
 
 const here=F?.sky?skyRow()[1]:tab==='map'?'Sơn hà':PLACE[tab][0]
 const switchAuto=btn(auto?'Dừng Auto':'Auto tu luyện',"setAuto()",Boolean(S.squad43||F?.elite||S.mind||hurt),auto?'g':'')
 const mainNav=lock?'':'<nav>'+nav('Bản đồ','map',tab==='map'&&!view)+btn('Sơn hà',toggle('atlas'),false,view==='atlas'?'selected':'')+nav('Động phủ','dong',tab==='dong'&&!view)+nav('Phường thị','cho',tab==='cho'&&!view)+btn('Tàn đồ'+(S.chests?' • '+S.chests:''),toggle('trail'),false,view==='trail'?'selected':'')+btn('Hành trang',toggle('bag'),false,view==='bag'?'selected':'')+'</nav>'
 let content=''
 if(S.squad43)content=squad43.panel()
 else if(hurt)content=wound42.panel()
 else if(S.mind)content=mindUI()
 else if(F)content=fightUI()
 else if(E!=null)content='<section class="paper"><small>CƠ DUYÊN · '+here+'</small><h3>'+EV[E][0]+'</h3>'+EV[E][1].map((c,j)=>btn(c[0],'choose('+j+')',j===0&&[!S.i.tk,false,S.lu<1,S.stone<30||S.favor,false][E])).join('')+'</section>'
 else if(view)content='<section class="paper">'+btn('Đóng ×',"view=''",0,'sub close')+({atlas:atlas34,past45:past45.panel,craft44:craft44.panel,party43:squad43.panel,sense41:sense41.panel,social40:life40.social,train40:life40.train,world39:dynasty39.panel,way:wayPanel,help:()=>GUIDE,now:handbook,top:board,journal:journalUI,trail:trailUI,bag:bag}[view]||levelHelp)()+'</section>'
 else content='<section class="paper">'+(tab==='map'?(S.sky?'':'<small>NHÂN GIỚI · '+Math.min(Q.length,S.q+1)+' / '+Q.length+'</small>')+journey()+recommend34()+'<hr><h3>Đường cũ · Nhân Giới</h3>'+['son','cam','hai','hu'].map(k=>btn(PLACE[k][0]+(S.l<PLACE[k][3]?' · '+realm(PLACE[k][3]):''),"home('"+k+"')",S.l<PLACE[k][3])).join('')+'<hr>'+btn('Tàn đồ · '+TRAIL[part()][1]+' →',toggle('trail'),0,'selected'):(tab==='dong'?house():tab==='cho'?market():expedition()))+'</section>'
 side.innerHTML='<div class="sideinfo"><span>'+here+'</span><span>'+PATHS[stance()][0]+'　·　'+marks()+' ấn</span></div><div class="desklog">'+historyUI()+'</div>'
 const tools=(lock?switchAuto:'')+(lock?'':btn(S.way?WAYS[S.way][0]:'Chọn đạo',toggle('way'))+btn('Chỉ dẫn · Sổ tay',toggle('now'))+btn('Đạo ký '+Object.keys(S.earned).length+'/'+JOURNAL.length,toggle('journal'))+btn('Luân hồi',toggle('past45'))+btn('Bách nghệ',toggle('craft44'))+btn('Tổ đội',toggle('party43'))+btn('Thần thức',toggle('sense41'))+btn('Nhân mạch',toggle('social40'))+btn('Tu luyện · Auto',toggle('train40'))+btn('Thiên Hạ Đại Thế',toggle('world39'))+btn('Tu Tiên Bảng',toggle('top'))+btn('Hướng dẫn',toggle('help')))
 a.innerHTML=mainNav+hud()+'<div class="notice" role="status">'+(lock?'':switchAuto)+esc(S.log[0]||'')+'</div>'+(!lock&&!view&&tab==='map'&&S.l<TOP?'<button class="news39" onclick="view=\'world39\';draw()"><b>Thiên Hạ Đại Thế</b> · '+dynasty39.hint()+' ›</button>':'')+(auto?'<div class="running">'+(lock?btn('Dừng Auto','auto=0',0,'g'):'')+' Mỗi 4 giây một thao tác. Xem bảng vẫn chạy. Hành động thủ công sẽ dừng Auto.</div>':'')+(lock?'':ascension()+objective())+(hurt||S.squad43?'':letter343())+(lock?'':wound42.status())+content+(lock?'':firstTip())+'<div class="tools">'+tools+'</div><div class="automation"><label><input type="checkbox" onchange="S.pauseMajor=this.checked;save()" '+(S.pauseMajor?'checked':'')+'> Auto dừng trước khi phá đại cảnh giới</label></div><details class="moblog" data-panel="story343"><summary>Nhật ký hành trình</summary>'+historyUI()+'</details>'+cloud35.controls()+'<footer>'+btn('Xuất bản lưu','backupGame()')+btn(cloud35.active?'Đổi nhân vật':'Đăng xuất','logout()')+(cloud35.active?'<button onclick="cloud35.leave()">Đăng xuất tài khoản</button>':'')+'</footer>'
 for(const [j,el] of [...(a.querySelectorAll?.('details')||[])].entries())if(openPanels.has(keyFor(el,j)))el.open=true
 if(globalThis.matchMedia?.('(max-width:800px)').matches){
  const where=(F?'fight':S.mind?'mind':E!=null?'event':view||tab)
  if(draw.previous343!==where)globalThis.scrollTo?.(0,0)
  draw.previous343=where
 }
 save();paintFx343()
}
function historyUI(){return '<div class="history"><small>NHẬT KÝ HÀNH TRÌNH</small>'+S.log.map(x=>'<div>'+esc(x)+'</div>').join('')+'</div>'}
