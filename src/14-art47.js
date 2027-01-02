// Keep images out of saves. NPC indices follow the original NAMES roster.
const art47=(()=>{
 const id=i=>'npc-'+String(i+1).padStart(2,'0')
 const src=i=>EXTRA[id(i)]
 const portrait=i=>src(i)?'<img class="friend47" loading="lazy" width="68" height="68" alt="" src="'+src(i)+'">':''
 const icon=k=>art(k,'','icon47')
 const preview=()=>!S&&!who&&typeof location!=='undefined'&&location.hash==='#dong-hanh'
 let chosen=0
 function scene(){
  return '<svg viewBox="0 0 1344 756" role="img" aria-label="'+NAMES[chosen]+'"><image href="'+PIC.son+'" width="1344" height="756"/><ellipse cx="672" cy="696" rx="180" ry="26" fill="#091e2377"/>'+actor351(src(chosen),672,715,674)+'</svg>'
 }
 function menu(){
  return '<section class="card"><small>ĐỒ GIÁM · ĐỒNG HÀNH</small><h2>'+NAMES[chosen]+'</h2><p>Gặp gỡ trong Nhân mạch, nhận đơn tại Bách nghệ. Khi giao tình dương, bạn có thể mời họ cùng phá trận.</p><div class="choices351">'+NAMES.map((n,i)=>'<button class="'+(chosen===i?'g':'')+'" onclick="art47.pick('+i+')">'+n+'</button>').join('')+'</div><hr><button onclick="location.hash=\'\'">Về màn hình đầu</button></section>'
 }
 return {src,portrait,icon,preview,scene,menu,pick(i){chosen=i;draw()}}
})()
