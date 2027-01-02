// Story art is presentational. Keep the saved encounter area and combat RNG untouched.
const art46=(()=>{
 const rows=[
  ['Ảnh tộc','anh-toc','hu','#84ffff'],
  ['Băng Sát Yêu Vương','bang-sat','m19','#8bedff'],
  ['Minh Lôi Thú','minh-loi','hai','#cca4ff'],
  ['Ma thú Ma Kim','ma-kim','m18','#cdf570'],
  ['Ma tôn công thành','ma-ton','hu','#ff8249'],
  ['Phân thân thánh tổ','phan-than','hu','#cd85ff'],
  ['Nguyên Sát','nguyen-sat','son','#69ffd8'],
  ['Tâm ma','tam-ma','mind-realm','#ff7383'],
  ['Minh Trùng Mẫu','minh-trung-mau','m26','#fff0ac'],
  ['Tu La Thù','tu-la-thu','cam','#ffbd68'],
  ['Cổ Thụ Tổ Linh','co-thu','son','#adf283'],
  ['Mã Lương','ma-luong','hai','#ffd272']
 ]
 const lookup=new Map(rows.map(r=>[r[0],r]))
 let selected=0,phase=false
 const preview=()=>!S&&!who&&typeof location!=='undefined'&&location.hash==='#do-giam'
 function render(row,strong,hp){
  const [name,id,key,color]=row
  const bg=PIC[key]||EXTRA[key]||PIC.hu
  const tint=strong?'#ff6546':color
  const motes=Array.from({length:22},(_,i)=>'<circle cx="'+(381+i*137%582)+'" cy="'+(90+i*79%522)+'" r="'+(2+i%4)+'"/>').join('')
  return `<svg viewBox="0 0 1344 756" role="img" aria-label="${name}">
   <image href="${bg}" width="1344" height="756"/>
   <defs><radialGradient id="mist46"><stop stop-color="${tint}" stop-opacity="${strong?.92:.68}"/><stop offset="1" stop-color="${tint}" stop-opacity="0"/></radialGradient></defs>
   <ellipse cx="672" cy="418" rx="${strong?422:350}" ry="352" fill="url(#mist46)"/>
   <ellipse cx="672" cy="677" rx="206" ry="24" fill="#0006"/>
   <g class="dust46" fill="${key==='m19'?'white':tint}" opacity=".82">${motes}</g>
   ${id==='minh-loi'?'<path class="bolt46" d="M380 0l160 155-53-9 137 175M1000 0L840 175l64-13-146 158" fill="none" stroke="#f7edff" stroke-width="7"/>':''}
   ${ally351()}<image class="mob" data-hp="${hp}" href="${MOB[name][0]}" x="366" y="94" width="612" height="612"/>
   <text x="36" y="68" font-family="Georgia" font-size="48" fill="#fff7df" stroke="#091e23" stroke-width="9" paint-order="stroke">${name}</text>
   ${strong?'<text x="1304" y="68" text-anchor="end" fill="#ffda92" stroke="#431b13" stroke-width="9" paint-order="stroke" font-size="44">Giai đoạn 2</text>':''}
  </svg>`
 }
 function scene(){
  if(preview())return render(rows[selected],phase,100)
  const r=S&&F?.sky&&lookup.get(F.n)
  return r&&EXTRA['boss-'+r[1]]?render(r,F.shifted,F.hp|0):''
 }
 function menu(){
  const name=rows[selected][0]
  return '<section class="card"><small>ĐỒ GIÁM · LINH GIỚI</small><h2>'+name+'</h2><p>'+skyTraits[name]+'</p><button onclick="art46.shift()">'+(phase?'Xem giai đoạn 1':'Xem giai đoạn 2')+'</button><div class="choices351">'+rows.map(([n],i)=>'<button class="'+(selected===i?'g':'')+'" onclick="art46.pick('+i+')">'+n+'</button>').join('')+'</div><hr><button onclick="location.hash=\'\'">Về màn hình đầu</button></section>'
 }
 return {preview,scene,menu,sprite:n=>EXTRA['boss-'+lookup.get(n)?.[1]],pick(i){selected=i;phase=false;draw()},shift(){phase=!phase;draw()}}
})()
