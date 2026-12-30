// Local origin at the meditation mat. No game RNG or per-frame JS.
const auraLevels=[0,13,16,19,22,25,28,31,32]
const auraNames=['Luyện Khí','Trúc Cơ','Kết Đan','Nguyên Anh','Hóa Thần','Luyện Hư','Hợp Thể','Đại Thừa','Phi Thăng']
const auraIndex=l=>auraLevels.filter(n=>l>=n).length-1
const auraColor=['#68ffcd','#7fffe3','#ffc548','#c6a1ff','#83eaff','#abbbff','#ffd058','#ffedab','#caffff']
const repeatFX=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
function auraScene(l,g,e,title){
 const k=auraIndex(l),c=auraColor[k],bg=BG.dong,[url,w,h=300,dy=0]=hero(g,undefined,l)
 const star='<path d="M0 -16 Q2 -2 10 0 Q2 2 0 16 Q-2 2 -10 0 Q-2 -2 0 -16" fill="#fffde2"/>'
 const at=(x,y,s)=>`<g transform="translate(${x} ${y})">${s}</g>`
 const turn=(a,s)=>`<g transform="rotate(${a})">${s}</g>`
 const anim=(name,s,delay=0)=>`<g class="fx-${name}" style="animation-delay:-${delay}s">${s}</g>`
 const light=r=>`<circle r="${r}" fill="url(#qiLight)"/>`
 const circle=(r,sw=2,extra='')=>`<circle r="${r}" fill="none" stroke="${c}" stroke-width="${sw}" ${extra}/>`
 const mote=light(20)+star
 const crest='<path d="M0 -36 Q24 -10 0 0 Q-24 -10 0 -36Z" fill="url(#qiLight)" stroke="currentColor" stroke-width="2"/>'
 const lotus=repeatFX(7,i=>turn((i-3)*23,'<path d="M0 0 Q-27 -17 0 -51 Q27 -17 0 0" stroke="currentColor" stroke-width="2" fill="url(#qiLight)"/>'))
 const ring=circle(190)+circle(176,4,'stroke-dasharray="6 12"')+repeatFX(8,i=>turn(i*45,at(0,-169,crest)))
 const spirit='<g fill="currentColor" stroke="#fff9d9" stroke-width="2"><circle cy="-80" r="9"/><ellipse cy="-59" rx="18" ry="21"/><path d="M-11 -39 Q-30 -37 -34 -18 L-53 -11 Q-44 -2 -29 -6 Q-74 21 0 15 Q74 21 29 -6 Q44 -2 53 -11 L34 -18 Q30 -37 11 -39Z"/></g><path d="M-11 -38 L7 -17 M11 -38 L-15 -8 M-29 -6 Q0 -19 29 -6" fill="none" stroke="#845531" stroke-width="2"/>'
 let back=at(0,-150,light(255)),front=''
 if(k===0||k===8){
  back+=repeatFX(k===0?6:10,i=>at((i%2?1:-1)*(104+(i*47)%157),-24-i*15,anim('rise',light(21)+(k?star:'<path d="M0 -11 Q10 2 0 18 Q-7 -2 0 -11" fill="#acffda"/>'),i*.81)))
 }
 if(k>=1){
  back+='<g transform="scale(1 .24)">'+anim('orbit',ring)+'</g>'
 }
 if(k===2){
  front=at(-190,-154,anim('float',anim('pulse',light(92))+'<circle r="33" fill="url(#pill)" stroke="#fff6a8" stroke-width="3"/>'+anim('spin','<path d="M-28 4 Q-15 -13 0 0 T28 -4 M-21 15 Q0 31 21 15" stroke="#fff7af" stroke-width="3" fill="none"/>'+at(0,-42,star))))
 }
 if(k===3)back+=at(-174,-240,anim('float',at(0,-35,light(132)+circle(71)+anim('orbit',circle(79,3,'stroke-dasharray="28 14"')))+spirit+at(0,45,lotus)))
 if(k===4)back+=at(0,-191,repeatFX(3,i=>anim('wave',circle(215,3)+circle(205,1),i*2)))
 if(k===5){
  back+=at(0,-175,anim('warp',circle(226)+circle(210,4,'stroke-dasharray="120 20 12 20"'))+anim('orbit',repeatFX(5,i=>turn(i*72,`<path d="M0 -208 Q98 -207 159 -130" fill="none" stroke="${EL[i][1]}" stroke-width="5"/>`+at(0,-208,`<circle r="23" fill="${EL[i][1]}" stroke="#ffffe0" stroke-width="3"/>`+star)))))
 }
 if(k===6){
  back+=at(0,-254,anim('pulse',light(290)+circle(215,3)+circle(223,1)+repeatFX(16,i=>turn(i*22.5,at(0,-211,crest)))+'<g transform="scale(2.94)" opacity=".62">'+spirit+'</g>'))
  front=at(0,-151,anim('pulse','<path d="M-173 80 Q-233 -93 -74 -179 M173 80 Q233 -93 74 -179" fill="none" stroke="#ffe696" stroke-width="5"/>'))
 }
 if(k===7){
  back+=at(0,-151,repeatFX(6,i=>turn([12,38,153,178,206,335][i],'<path d="M465 -12 Q381 -82 240 -28 T32 0 Q125 36 243 -19 T465 -12" fill="url(#qiFlow)"/>'+at(224,-24,anim('gather',mote,i*.69)))))
 }
 if(k===8){
  back='<path d="M-102 -582 H102 L217 10 H-217Z" fill="url(#heaven)"/>'+at(0,-180,anim('pulse',circle(206)+circle(214,3,'stroke-dasharray="1 8"')+light(284)))+back
  front=at(0,25,'<g transform="scale(2.6 1.2)">'+lotus+'</g>')
 }
 // Preserve the innate roots independently of the five-element display.
 const roots=e.map((x,j)=>at((j-(e.length-1)/2)*34,51-Math.abs(j-(e.length-1)/2)*3,`<circle r="9" fill="${x[1]}" stroke="#1d3434" stroke-width="2"/>`)).join('')
 return `<svg class="aura" data-stage="${k}" role="img" aria-label="${title} · ${auraNames[k]}" viewBox="0 0 1344 756" color="${c}">
 <defs><radialGradient id="qiLight"><stop stop-color="${c}" stop-opacity=".72"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>
 <radialGradient id="pill" cx=".34" cy=".28" r=".74"><stop stop-color="white"/><stop offset=".42" stop-color="#ffdd52"/><stop offset="1" stop-color="#c05604"/></radialGradient>
 <linearGradient id="qiFlow"><stop stop-color="#fff"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient>
 <linearGradient id="heaven" x2="0" y2="1"><stop stop-color="#fff9ce" stop-opacity=".78"/><stop offset="1" stop-color="#adfff8" stop-opacity=".04"/></linearGradient></defs>
 <image href="${bg[0]}" width="1344" height="756"/>
 <g transform="translate(${bg[1]} 570)"><ellipse rx="143" ry="23" fill="#071c2890"/>${back}
 ${anim('breathe',`<image href="${url}" x="${-w/2}" y="${8+dy-h}" width="${w}" height="${h}"/>`)}${front}${roots}</g>
 <text x="40" y="72" font-family="Georgia" font-size="46" fill="#fff" stroke="#123" stroke-width="1">${title}</text></svg>`
}
let previewStage=0,previewSex='nu'
function preview342(){
 return '<section class="card"><h2>'+auraNames[previewStage]+'</h2><p>Xem thử tại Động phủ · Không dùng bản lưu</p>'+
 ['nu','nam'].map((g,i)=>btn(i?'Nam':'Nữ',"previewSex='"+g+"'",false,previewSex===g?'g':'')).join('')+
 '<div class="fx-grid">'+auraNames.map((v,i)=>btn(v,'previewStage='+i,false,previewStage===i?'g':'')).join('')+'</div>'+btn('Xem thần thông và thiên kiếp',"location.hash='#than-thong'")+btn('Về màn hình đầu',"location.hash=''")+'</section>'
}
const showPreview=()=>!S&&!who&&typeof location!=='undefined'&&location.hash==='#linh-canh'
addEventListener('hashchange',()=>{if(!S&&!who)draw()})
// One observer for the scene container, including after tab changes.
if(typeof IntersectionObserver!=='undefined'){
 const container=$('scene')
 new IntersectionObserver(([entry])=>container.classList.toggle('fx-offscreen',!entry.isIntersecting)).observe(container)
}
