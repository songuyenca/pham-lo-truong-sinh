// Transient display only. No gameplay timers, save mutations or game RNG.
const skillIds351='kim moc thuy hoa tho loi bang phong'.split(' ').map(k=>'skill-'+k)
const demo351=()=>!S&&!who&&typeof location!=='undefined'&&location.hash==='#than-thong'
let selected351=0,pending351=null,frame351=0,last351=null
function cue351(id,heal=0){
 if(busy||!S||S.bot||typeof requestAnimationFrame!=='function')return
 if(id>=8)special351(id)
 pending351={id,heal,owner:S,before:SC.v}
}
function menu351(){
 const labels=[...skillSet.map(a=>a[0]),...mindMoves.map(a=>a[0]),'Tiểu thiên kiếp','Đại thiên kiếp','Phi thăng']
 const group=(a,b)=>'<div class="choices351">'+labels.slice(a,b).map((label,j)=>{
  const i=a+j
  return '<button class="'+(i===selected351?'g':'')+'" onclick="selected351='+i+';last351=null;draw()">'+(i<8?art(skillIds351[i],'','sigil351'):'')+label+'</button>'
 }).join('')+'</div>'
 return '<section class="card"><small>XEM THỬ · KHÔNG DÙNG BẢN LƯU</small><h2>'+labels[selected351]+'</h2>'+group(0,8)+'<h3>Tâm Ma</h3>'+group(8,11)+'<h3>Thiên kiếp</h3>'+group(11,14)+'<hr><button onclick="location.hash=\'\'">Về màn hình đầu</button></section>'
}
function actor351(src,x,y,h){
 return '<image href="'+src+'" x="'+(x-h/2)+'" y="'+(y-h)+'" width="'+h+'" height="'+h+'" preserveAspectRatio="xMidYMax meet"/>'
}
function ally351(){return actor351(hero(S?.g||previewSex,undefined,S?.l??25)[0],235,672,320)}
function special351(forced=-1){
 let i=-1
 if(forced>=0)i=forced
 else if(demo351())i=selected351
 else if(S&&!F&&S.mind)i=8+S.mind.move
 else if(S&&!F&&tab==='map'&&S.sky&&!S.sky.hurt&&S.l<TOP&&(skyDue()||skyRow()?.[5]==='trial'&&S.sky.ready))i=skyWave().end?13:S.l<25?11:12
 if(i<0)return false
 const bg=i<8?PIC.son:EXTRA[i<11?'mind-realm':'tribulation-0'+(i-10)]
 const figure=i<8?ally351()+actor351(MOB['Sói yêu'][0],672,685,520):
 i<11?actor351(EXTRA['mind-'+['desire','wrath','illusion'][i-8]],672,652,610):
 actor351(hero(S?.g||previewSex,undefined,S?.l??[22,28,32][i-11])[0],672,i===12?550:601,295)
 SC.h='<svg class="spectacle351" data-show="'+i+'" viewBox="0 0 1344 756"><image width="1344" height="756" preserveAspectRatio="xMidYMid slice" href="'+bg+'"/>'+figure+'</svg>'
 return true
}
function animate351(){
 if(typeof requestAnimationFrame!=='function')return
 const el=$('scene'),svg=el.querySelector('svg'),q=pending351?.owner===S?pending351:null
 pending351=null
 const i=q?.id??Number(svg?.dataset.show??-1)
 if(!q&&last351===svg&&svg)return
 last351=svg
 cancelAnimationFrame(frame351)
 el.querySelectorAll('.fx351').forEach(n=>n.remove())
 if(i<0||!svg&&!q)return
 const final=!!q&&(i<8?!F:!svg?.dataset.show)
 if(final&&q.before?.startsWith('<svg')){
  SC.h=q.before
  last351=el.querySelector('svg')
 }
 const canvas=document.createElement('canvas'),c=canvas.getContext('2d')
 if(!c)return
 canvas.width=864;canvas.height=486;canvas.className='fx351';el.append(canvas)
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
 const loop=!final&&i>=8, duration=i===13?2900:i>=11?1700:1150
 let start=performance.now(),prev=-100,shook=false
 const shade=idImage()
 function idImage(){if(i<8||i>10)return null;const img=new Image();img.src=EXTRA['mind-'+['desire','wrath','illusion'][i-8]];return img}
 function finish(){canvas.remove();if(final&&q.owner===S&&SC.v===q.before){last351=null;scene();animate351()}}
 function tick(now){
  if(!canvas.isConnected)return
  const ms=now-start
  if(!loop&&ms>duration)return finish()
  if((final||!document.hidden)&&!el.classList.contains('fx-offscreen')&&ms-prev>=31){
   prev=ms
   const t=reduced?.42:loop?(ms%4000)/duration:ms/duration
   c.setTransform(.9,0,0,.9,0,0);c.clearRect(0,0,960,540);c.save()
   if(shade?.naturalWidth){
    c.globalAlpha=i===10?.29:.16
    for(const sign of [-1,1])c.drawImage(shade,309+sign*(185+32*Math.sin(reduced?0:ms/830)),98,342,342)
    c.globalAlpha=1
   }
   render351(c,i,t,reduced?1:ms/1000,q?.heal||0)
   c.restore()
   if(!reduced&&!shook&&t>.25&&(i===5||i>=11)){
    shook=true
    el.animate?.([{transform:'translateX(0)'},{transform:'translateX(-4px)'},{transform:'translateX(3px)'},{transform:'none'}],190)
    if(i>=11){strike343(108);if(q&&!muted343)navigator.vibrate?.(35)}
   }
  }
  if(!reduced||prev<0)frame351=requestAnimationFrame(tick)
  else if(!loop)setTimeout(()=>{if(canvas.isConnected)finish()},650)
 }
 frame351=requestAnimationFrame(tick)
}
function render351(c,id,t,s,heal){
 const {cos,sin,PI}=Math,tau=2*PI,cap=x=>Math.min(1,Math.max(0,x)),fade=cap(4-4*t)
 const each=(n,f)=>{for(let j=0;j<n;j++)f(j,j*tau/n)}
 function glow(x,y,r,color,a=1){
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,color);g.addColorStop(1,color+'00')
  c.save();c.globalAlpha*=cap(a);c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore()
 }
 function line(points,color,w,fill=false){
  c.beginPath();points.forEach(([x,y])=>c.lineTo(x,y))
  if(fill){c.fillStyle=color;c.fill()}else{c.strokeStyle=color;c.lineWidth=w;c.stroke()}
 }
 function ring(x,y,r,h,color,w){
  c.beginPath();c.ellipse(x,y,r,h,0,0,tau);c.strokeStyle=color;c.lineWidth=w;c.stroke()
 }
 function bolt(x,y,X,Y,k,deep=true){
  let pts=[[x,y]]
  each(13,j=>{
   const u=(j+1)/14,b=x+(X-x)*u+sin(37*j+k)*sin(PI*u)*46,d=y+(Y-y)*u
   pts.push([b,d])
   if(deep&&j%4===2)bolt(b,d,b+110*cos(j+k),d+90,k+j,false)
  })
  pts.push([X,Y]);line(pts,'#a77aff7f',deep?21:7);line(pts,'#ecdbff',deep?6:2);line(pts,'#ffffff',deep?3:1)
 }
 c.lineCap='round'
 if(id<8)c.globalAlpha=fade
 if(id===0){
  each(3,j=>{
   let p=cap((t-j*.09)*1.6),x=40+p*1050,y=510-p*550+60*(j-1)
   c.save();c.translate(x,y);c.rotate(-.49)
   glow(-70,0,115,'#ffd747',.65)
   line([[-350,0],[-70,-14],[65,0],[-70,14]],'#ffa215ab',0,true)
   line([[-183,0],[-52,-7],[65,0],[-52,7]],'#fffbd0',0,true);c.restore()
  });glow(480,280,120,'#fff7aa',sin(PI*cap((t-.32)*3)))
 }else if(id===1){
  glow(169,369,174,'#5bff99',.65)
  each(21,(j,a)=>{
   const u=(t+j*.37)%1
   c.save();c.translate(168+125*cos(a+4*t)*(1-u*.35),480-u*302+23*sin(a+4*t));c.rotate(a+t*6)
   c.fillStyle=j%2?'#74ff97':'#d4ffaf';c.beginPath();c.moveTo(-15,0);c.quadraticCurveTo(3,-16,15,0);c.quadraticCurveTo(0,15,-15,0);c.fill();c.restore()
  })
  if(heal){c.fillStyle='#baffac';c.font='bold 36px system-ui';c.fillText('+'+heal,130,256-t*90)}
 }else if(id===2){
  each(5,j=>{let u=cap(t*1.7-.16*j);glow(340,372,240,'#40cfff',.12);ring(340,372,u*460,u*129,'#71ebff99',10*(1-u)+.2);ring(340,370,u*460,u*129,'#ebffff',2)})
 }else if(id===3){
  const u=cap((t-.24)*1.6)
  glow(168+312*cap(t*4),350-75*cap(t*4),84,'#ffad23')
  each(38,(j,a)=>{
   let r=(86+j%7*23)*u,x=480+r*cos(a),y=280+r*sin(a)-95*u*u
   glow(x,y,68-46*u,j%2?'#ff4809':'#ffad09',.82);glow(x,y,25-19*u,'#fffbbc')
  });glow(480,259,163,'#fffbd0',1-u)
 }else if(id===4){
  glow(168,355,183,'#ffc042',.62)
  each(10,(j,a)=>{
   const x=168+135*cos(a),y=356+148*sin(a)+360*(1-cap(t*4-j*.06))
   c.save();c.translate(x,y);c.rotate(a)
   const p=[[-24,-31],[19,-43],[34,7],[15,43],[-23,32],[-24,-31]]
   line(p,'#936242',0,true);line(p,'#ffe392',4);line([p[0],p[1],[1,6]],'#d49d63',0,true);c.restore()
  })
 }else if(id===6){
  glow(480,330,252,'#95e5ff',.67)
  each(13,(j,a)=>{
   c.save();c.translate(480+175*cos(a),394+65*sin(a));c.rotate(.56*cos(a))
   let h=(114+j%4*40)*cap(t*3-.07*j)
   line([[-30,0],[-24,-h*.6],[0,-h],[30,-h*.4],[20,0]],'#9aeaffbc',0,true)
   line([[0,-h],[0,0],[26,-h*.4]],'#419cf9bb',0,true);line([[-29,0],[-24,-h*.6],[0,-h],[26,-h*.4]],'#ecffff',4);c.restore()
  })
 }else if(id===7){
  each(3,(j,a)=>{
   c.save();c.translate(150+520*t,306+65*sin(a+t*7));c.rotate(a+t*9)
   c.beginPath();c.moveTo(-145,0);c.quadraticCurveTo(0,-206,145,0);c.quadraticCurveTo(0,-135,-145,0)
   c.fillStyle='#74ffdece';c.fill();c.strokeStyle='#eafff9';c.lineWidth=4;c.stroke();c.restore()
  })
 }else if(id>=8&&id<=10){
  const color=['#dfa2ff','#ff6748','#a3eaff'][id-8]
  each(32,(j,a)=>{
   const u=(s*.17+.381*j)%1
   glow(480+(j%2?1:-1)*(165+160*u+44*sin(a+s)),485-350*u,65+50*u,'#130920',.54*sin(u*PI))
   glow(480+300*cos(a+s*.25),416-220*u+45*sin(a),j%4+3,color,sin(u*PI))
  })
  ring(480,446,185+11*sin(s*2),33,color+'91',2)
 }else{
  const sky=id>=11,y=sky?(id===12?296:330):270
  if(sky&&id!==13)each(74,j=>{
   const x=(j*157+960-(s*96)%960)%960,b=(j*93+s*(415+42*(j%5)))%540
   line([[x,b],[x-5,b+22]],'#dce4ff80',1.6)
  })
  if(t>.16&&t<.5){
   glow(480,y,208,'#e4ccff',sin((t-.16)*9)*.75)
   bolt(480,sky?65:0,480,y,Math.floor(t*11))
  }
  if(id===13){
   const g=c.createLinearGradient(345,0,615,0)
   ;['#ffbb2400','#ffe37790','#fffeeccc','#ffe37790','#ffbb2400'].forEach((v,j)=>g.addColorStop(j/4,v))
   c.globalAlpha=.48+.16*sin(3*s);c.fillStyle=g;c.fillRect(345,0,270,410)
   c.globalAlpha=1
   each(54,(j,a)=>{
    const u=(s*.33+j*.382)%1,x=480+(164+24*cos(6*u))*cos(a+s)*(1-u*.6),y=421-427*u
    glow(x,y,12,'#ffb513');glow(x,y,6,'#ffffff')
   })
   ring(480,410,163,36,'#fffdec',4)
  }
 }
}
