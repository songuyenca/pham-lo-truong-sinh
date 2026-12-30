// Player and NPC use the same goals. Prioritize a completed objective before buying supplies.
function step(){
 const c=PER[S.p||0][3],hr=S.hp/hpMax()
 const hunt=k=>{
  if(S.l>=16&&k!=='cam')return hunt34(pick34(S))
  if(S.l>=13&&k==='son')return hunt34(pick34(S))
  tab=k;return go()
 }
 if(F){
  if(!F.field&&!F.sky&&hr<(F.boss?.2:c.f)&&!F.elite&&F.hp>force()*(F.focus===3?swordRate():.9)&&!S.i.phu)return fight('f')
  if(guardMove(intent())&&!F.blocked)return fight('g')
  if(F.trick!=null&&!F.turn&&!guardMove(intent())){const i=roots343()[0];if(i!=null)return fight('x'+i)}
  if(F.focus>=3)return fight('s')
  if(F.sky&&F.n==='Mã Lương'&&F.shifted&&!F.sundered)return fight('a')
  if(!sealLocked()&&!F.field&&(!F.sky||freeSeal()||S.sky.useSeal&&!F.used)&&(S.i.phu||freeSeal())&&(F.boss||c.p>2))return fight('p')
  return fight('a')
 }
 if(E>=5)return choose(S.p===7?1:0)
 if(E!=null)return choose(E>=2?1:Math.min(c.e,EV[E][1].length-1))
 if(skyOpen()&&S.l<TOP&&(busy||S.sky?.mode||S.sky?.hurt||skyDue()))return skyAuto()
 const q=Q[S.q]
 if(q&&!q[4]&&q[2]())return claim()
 if(!q&&S.b?.done>=S.b?.k){bounty();quest();return}
 if(hr<.7)return sit()
 if(!q){if(!S.b)return quest();reroute34();return hunt34(S.b.p)}
 if(q[4]&&q[2]()){
  if(S.i.phu<1&&shop('phu'))return
  if(hr<1)return sit()
  tab=S.q===3?'dong':'hu';return boss()
 }
 if(!S.c.sit)return sit()
 if(!S.firstPill&&S.q<=2){
  if(REC.tk[1]())return brew('tk')
  let j=S.plot.findIndex(p=>p?.n==='Linh thảo')
  if(j>=0)return S.lu>=1?drop(j):sit()
  if(S.stone<5)return hunt('son')
  if(S.plot.includes(null))return plant(S.plot.indexOf(null))
  // A player may have filled all three plots with valuable plants. Never uproot them automatically.
  return stopForGarden()
 }
 if(S.q===1&&!S.c.drop){const j=S.plot.findIndex(Boolean);if(j>=0)return S.lu>=1?drop(j):sit();if(S.stone<5)return hunt('son');return plant(0)}
 if(S.x>=need()&&S.l<22){
  const m=MAJ[S.l]
  if(!m)return chance()>=Math.min(c.m,70)?up():sit()
  if(S.i[m[0]]){
   if(unready())return sit()
   if(!busy&&S.pauseMajor){auto=0;tab='dong';return log('Đã chuẩn bị xong '+REC[m[0]][0]+'. Hãy tự phá quan.')}
   // Run the same three telegraphs, with a chance of misreading each.
   beginMind()
   cue351(8+S.mind.move)
   for(let j=0;j<3;j++)faceMind(R(1)<.72?S.mind.move:-1)
   return
  }
 }
 if(S.q===5&&S.c.main<3&&!S.i.tc&&S.l<13)return hunt('cam')
 if(S.q===7&&low34()<5&&!S.i.ht&&S.l<16)return hunt('hai')
 if(c.sell){for(const k of ['tk','hl','dt'])if(have(k)>3)return sell(k)}
 if(!S.sword&&S.stone>600&&shop('sword'))return
 if(!S.khien&&S.stone>1800&&shop('khien'))return
 if(S.i.phu<c.p&&S.stone>200&&shop('phu'))return
 for(const [k,ok] of [['hl',S.x<need()*.8&&S.tox<c.t],['tl',S.tox>c.t],['tho',1]])if(ok&&usable(k))return use(k)
 if(S.i.tk&&S.tox<c.t&&S.x<need()*.8&&S.l<TOP)return eat()
 const key=MAJ[S.l]?.[0]
 if(key&&!S.i[key]){
  const herbs=key==='tc'?MAIN:key==='ht'?['Linh thảo']:['Cửu Khúc Linh Sâm']
  const age={tc:300,ht:500,ka:1000,htd:1500}[key]
  if(key==='htd'&&!enough34()||key==='ht'&&low34()<5)return hunt('hai')
  if(key==='tc'&&S.c.main<3)return hunt('cam')
  if(key==='ka'&&!S.ma){if(shop('ma'))return;return hunt('hai')}
  if(key==='tc'&&availableSet().length){plantSet();if(S.lu>=1)waterSet();return}
  for(const h of herbs){
   if(S.plot.some(p=>p&&p.n===h))continue
   if(h!=='Linh thảo'&&!S.seed.includes(h)){
    if(shop(h))return
    if(MAIN.includes(h))return S.stone<price(h)?hunt('cam'):wait()
    return hunt('hai')
   }
   let j=S.plot.indexOf(null)
   if(j<0){
    j=S.plot.findIndex(p=>p.n==='Linh thảo'&&!herbs.includes(p.n))
    if(j<0)return stopForGarden()
    if(S.plot[j].age>=100){if(!busy)return stopForGarden()}
    S.plot[j]=null
   }
   if(h==='Linh thảo'&&S.stone<5)return hunt('son')
   return plant(j,h==='Linh thảo'?undefined:h)
  }
  if(REC[key][1]())return brew(key)
  const low=S.plot.findIndex(p=>p&&herbs.includes(p.n)&&p.age<age)
  if(low>=0){
   // A single job may include two half-retreats. Both still charge their full in-game cost.
   if(S.lu<1)sit()
   if(S&&!S.dead&&S.lu<1)sit()
   if(!S||S.dead)return
   if(key==='tc')return waterSet()
   return feed(low,age)
  }
  return sit()
 }
 if(S.l===TOP)return hunt('hu')
 if(S.stone<70||R(1)<c.h*.35)return hunt(S.l>=16?'hai':S.l>=13?'cam':'son')
 return sit()
}
function stopForGarden(){
 if(busy)return sit()
 tab='dong';auto=0;log('Auto tạm dừng để giữ dược liệu. Hãy giải phóng một ô trồng cây.')
}
