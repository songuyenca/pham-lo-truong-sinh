// Expeditions are separate from story bosses. All combat state is per character.
const squad43=(()=>{
 const forms=['Phong Tiễn · công +20%','Huyền Vũ · giảm 25% sát thương','Tụ Linh · thêm 1 linh lực mỗi lượt']
 const actions=['Tấn công','Kiếm trận · 3 lực','Hộ đội · 2 lực','Pháp bảo · 4 lực','Đốt tinh huyết · 15% máu','Độn thuật']
 const pet=()=>colony()?'Phệ Kim Trùng':'Linh hồ dẫn đường'
 const eligible=o=>o&&!o.dead&&(o.bond||0)>0
 const forbidden=()=>!S||S.bot||busy||fieldBlocked()||S.mind||S.dead||wound42.active()||S.l>=TOP
 const count=a=>a.filter(v=>v>0).length
 function read(t,b){
  if(!b||t.enc||t.mind||t.dead||t.trauma42||t.sky?.hurt||!t.npc)return
  const valid=(x,n)=>Number.isInteger(x)&&x>=0&&x<=n
  if(!valid(b.friend,12)||!valid(b.form,2)||!valid(b.mp,8)||!valid(b.round,99)||!valid(b.cd,3)||!valid(b.target,2))return
  if(![2,3].includes(b.foe?.length)||!Array.isArray(b.foe)||!Array.isArray(b.ally)||b.ally.length!==b.foe.length-1||b.foe.length===3&&b.friend===12)return
  if(![...b.foe,...b.ally].every(x=>valid(x,100))||!b.foe[b.target]||b.friend<12&&!t.npc[b.friend])return
  t.squad43={friend:b.friend,form:b.form,mp:b.mp,round:b.round,cd:b.cd,target:b.target,foe:b.foe,ally:b.ally}
 }
 function start(n,friend,form){
  if(forbidden()||S.squad43||![2,3].includes(n)||![0,1,2].includes(form)||!Number.isInteger(friend))return
  if(!(n===2&&friend===12)&&!eligible(S.npc[friend]))return log('Chọn một đạo hữu để cùng linh thú lập đội 3v3.')
  if(S.hp<hpMax()*.7||16+(S.m+3)/12>=life()||S.sky&&S.m+3>=S.sky.next)return
  auto=0;life40.reset();time(3)
  S.squad43={friend,form,round:0,mp:4,cd:0,target:0,foe:Array(n).fill(100),ally:Array(n-1).fill(100)}
  view='';log('Vào trận · Chọn mục tiêu rồi ra chiêu.')
 }
 const aim=(b,i)=>{
  const live=[0,...b.ally.map((v,j)=>v?j+1:0)].filter((x,k)=>x||!k)
  return live[(b.round+i)%live.length]
 }
 const heavy=(b,i)=>(b.round+i)%3===2
 function target(i){
  const b=S.squad43
  if(Number.isInteger(i)&&b?.foe[i]>0)b.target=i
 }
 function disabled(b,k){
  return k===1&&b.mp<3||k===2&&b.mp<2||k===3&&(!S.relic||b.mp<4||b.cd)||k===4&&(S.hp<=Math.ceil(.15*hpMax())||b.mp>=8)
 }
 function act(k){
  const b=S.squad43
  if(!b||forbidden()||!Number.isInteger(k)||!actions[k]||disabled(b,k))return
  if(k===5){delete S.squad43;return log('Độn thuật · rút cả đội, không nhận chiến lợi phẩm.')}
  const n=b.foe.length,o=S.npc[b.friend],a=b.form===0?1.2:1
  const targets=b.foe.map((_,i)=>aim(b,i))
  const strike=(i,d)=>{if(b.foe[i])b.foe[i]=Math.max(0,b.foe[i]-Math.round(d*a))}
  const strength=(1+.02*craft44.rank(1))*Math.min(1.55,atk()/stagePower(S.l)[0])
  if(k===0)strike(b.target,24*strength)
  if(k===1)b.foe.forEach((_,i)=>strike(i,22*strength))
  if(k===3){strike(b.target,55+S.relic*6);b.cd=4}
  if(k===4)S.hp-=Math.ceil(.15*hpMax())
  b.mp=Math.min(8,b.mp+[2,-3,-2,-4,5][k]+Number(b.form===2))
  b.cd=Math.max(0,b.cd-1)
  b.ally.forEach((v,j)=>{
   if(!v)return
   const i=b.foe[b.target]?b.target:b.foe.findIndex(Boolean)
   const npc=o&&j===0
   const amount=npc?17+2*o.bond+Math.max(-5,Math.min(5,o.l-S.l)):16+colony()*3+craft44.rank(4)
   if(npc&&b.round%3===2&&S.hp<hpMax()*.55)S.hp=Math.min(hpMax(),S.hp+Math.ceil(.18*hpMax()))
   else strike(i,amount)
  })
  if(!count(b.foe)){
   delete S.squad43
   const gold=(n-1)*(25+S.l*3)
   S.stone+=gold;S.ore=(S.ore||0)+n-1;S.wins=(S.wins||0)+1;life40.learn(n)
   if(o){o.bond=Math.min(3,o.bond+1);note(o,'Cùng phá trận');life40.remember(b.friend,10)}
   return log('Phá trận · +'+gold+' linh thạch, +'+(n-1)+' khoáng, +'+n+' cảm ngộ.')
  }
  let loss=0
  b.foe.forEach((v,i)=>{
   if(!v)return
   const j=targets[i],d=(heavy(b,i)?36:17)*(k===2?.2-.02*craft44.rank(2):1)*(b.form===1?.75:1)*(S.art41===3&&b.round<2?.85:1)
   if(j)b.ally[j-1]=Math.max(0,b.ally[j-1]-Math.ceil(d))
   else loss+=Math.ceil(hpMax()*d/100)
  })
  S.hp-=loss
  if(S.hp<=0){
   delete S.squad43
   if(wound42.escape(true))return
   S.hp=1;wound42.hit(6,false);return log('Đội tan vỡ · dưỡng thương 6 tháng.')
  }
  if(++b.round>=100){delete S.squad43;return log('Trận pháp tan, hai bên rút lui.')}
  if(!b.foe[b.target])b.target=b.foe.findIndex(Boolean)
  log(actions[k]+' · mất '+loss+' máu.')
 }
 function panel(){
  const b=S.squad43
  if(!b){
   const friends=S.npc.map((o,i)=>eligible(o)?'<option value="'+i+'">'+esc(o.name)+' · '+realm(o.l)+'</option>':'').join('')
   const stop=forbidden()||S.hp<hpMax()*.7||16+(S.m+3)/12>=life()||S.sky&&S.m+3>=S.sky.next
   const launch=n=>btn(n+'v'+n+' · 3 tháng',"squad43.start("+n+",+$('mate43').value,+$('form43').value)",stop||n===3&&!friends,'g')
   return '<div class="path40"><h2>Tổ đội · Phá trận</h2><p>2v2 cùng một bạn hoặc linh thú. 3v3 cần một bạn có giao tình dương và tự gọi '+pet()+'. Đồng đội chữa thương khi bạn yếu, linh thú tập trung đánh cùng mục tiêu.</p><label>Đồng hành<select id="mate43">'+friends+'<option value="12">'+pet()+' · chỉ 2v2</option></select></label><label>Trận pháp<select id="form43">'+forms.map((f,i)=>'<option value="'+i+'">'+f+'</option>').join('')+'</select></label><p>'+launch(2)+launch(3)+'</p><small>'+(stop?'Cần 70% máu và đủ 3 tháng an toàn. ':'')+'Thắng được khoáng, linh thạch và cảm ngộ. Thua có thể trọng thương. Độn thuật rút cả đội.</small></div>'
  }
  const names=['Bạn',S.npc[b.friend]?.name||pet(),pet()]
  const enemies=lands[pick34(S)].names
  return '<section class="paper path40"><h3>Phá trận · lượt '+(b.round+1)+'</h3><b>Linh lực '+b.mp+'/8 · '+forms[b.form]+'</b><p>'+b.ally.map((v,i)=>esc(names[i+1])+' '+v+'%').join(' · ')+'</p>'+
   b.foe.map((v,i)=>btn(enemies[i]+' '+v+'%'+(v?' · '+(heavy(b,i)?'Trọng kích':'Đánh')+' → '+esc(names[aim(b,i)]):''),'squad43.target('+i+')',!v,b.target===i?'g':'')).join('')+
   '<div class="actions">'+actions.map((t,k)=>btn(t+(k===3?(b.cd?' · hồi '+b.cd:!S.relic?' · cần rèn':''):''),'squad43.act('+k+')',disabled(b,k))).join('')+'</div><small>Đánh +2 lực · Kiếm trận đánh cả nhóm · Hộ đội giảm 80% · Đốt máu +5 lực. Đồng đội hành động sau bạn.</small></section>'
 }
 function scene(){
  const b=S.squad43,p=lands[pick34(S)],o=S.npc[b.friend],spirit=EXTRA[colony()?'swarm':'pet-fox']
  const allies=[hero()[0],o?art47.src(b.friend)||hero(o.g||'nam',undefined,o.l)[0]:spirit,spirit]
  const unit=(src,x,y,hp,marked)=>'<g opacity="'+(hp?1:.25)+'">'+
   '<ellipse cx="'+x+'" cy="'+y+'" rx="102" ry="23" fill="#011b26aa" stroke="'+(marked?'#ffda72':'#83ffe2')+'" stroke-width="'+(marked?9:3)+'"/>'+
   actor351(src,x,y,265)+'<rect x="'+(x-75)+'" y="'+(y+22)+'" width="150" height="13" fill="#142329"/><rect x="'+(x-75)+'" y="'+(y+22)+'" width="'+1.5*hp+'" height="13" fill="'+(x<672?'#89eaba':'#ff9479')+'"/></g>'
  return '<svg viewBox="0 0 1344 756"><image href="'+PIC[p.key]+'" width="1344" height="756"/><rect width="1344" height="756" fill="#00132055"/>'+
   b.foe.map((hp,i)=>unit(allies[i],175+165*i,365+160*i,i?b.ally[i-1]:100*S.hp/hpMax(),false)+
    unit(MOB[p.names[i]][0],1169-165*i,365+160*i,hp,i===b.target)).join('')+'</svg>'
 }
 return {start,act,target,panel,read,scene}
})()
