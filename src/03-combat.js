// Telegraphs are deterministic for each monster. No random draw during rendering.
const BEHAVIOR={
 'Sói yêu':['normal','heavy','open'],
 'Ngô công độc':['venom','normal','heavy','open'],
 'Yêu thú biển':['heavy','open','normal','venom'],
 'Khôi lỗi thủ điện':['normal','heavy','open','heavy','open'],
 'Mặc đại phu':['venom','normal','heavy','open'],
 'Cực Âm lão tổ':['heavy','open','venom','normal','heavy','open']
}
const MOVES={break:['Phá thủ',1.18],normal:['Đánh thường',1],venom:['Độc châm',.78],heavy:['Trọng kích',1.85],open:['Lộ sơ hở',.42]}
const phase=()=>F.shifted?2:1
const patterns=[
 ['heavy','open','normal','venom','heavy','normal'],
 ['normal','heavy','venom','normal','open','heavy'],
 ['venom','heavy','normal','open','normal','heavy'],
 ['normal','venom','open','heavy','normal','heavy']
]
function intent(turn=F.turn||0){
 if(F.trick!=null)return tactics[F.trick][turn%4]
 if(F.sky){
  const seq=patterns[(F.pattern+S.sky.i+(F.shifted?1:0))%4]
  const j=turn-(F.shifted||0)
  return (F.shifted?['break',...seq,'open']:seq)[j%(F.shifted?8:6)]
 }
 if(F.boss){
  const i=F.pattern||0
  if(F.shifted)return ['break',...patterns[(i+1)%4],'break','open'][(turn-F.shifted)%9]
  return patterns[i][turn%6]
 }
 let seq=BEHAVIOR[F.n]||['normal'];return seq[turn%seq.length]}
const stance=()=>S.path||0
const spiritForce=()=>Math.floor(stagePower(S.l)[0]*(1+destiny38.bonus('atk')/100)*(P().at||1)*(1+combatXP()/100)*(1+(S.sword?.025:0)+(S.canh?.015:0)+.01*(S.relic||0)+.06*S.sky.learn+.05*S.sky.edge)*(stance()===1?1.1:1))
const force=()=>F?.field&&lands[F.field].g>=4?Math.floor(stagePower(S.l)[0]*(1+destiny38.bonus('atk')/100)*(P().at||1)*(1+combatXP()/100)*(1+(S.sword?.15:0)+(S.canh?.1:0)+.05*(S.relic||0))*(stance()===1?1.1:1)):F?.sky?spiritForce():Math.max(1,atk()*(1+.1*(S.relic||0))*(stance()==1?1.1:1)|0)
const enemyPower=()=>F.a*sense41.defense()*(F.broken?1.8:1)*(F.sky&&F.n==='Nguyên Sát'&&S.tox>30?1.25:1)*(F.sky?1-Math.min(.3,S.sky.ward*.03):1)*(F.shifted?1.15:1)*MOVES[intent()][1]*(S.khien?(F.sky?.96:.75):1)
const humanBoss=()=>F?.boss&&!F.sky&&(!F.field||lands[F.field].l<22)
const sealLocked=()=>humanBoss()&&(F.used||F.sealSpent)
function fight(k){
 if(k==='p'&&sealLocked())return
 const skill=/^x[0-7]$/.test(k)?Number(k[1]):-1
 if(skill>=0&&(!F||!roots343().includes(skill)||cooldown(skill)))return
 if(!F||skill<0&&!['a','s','p','g','f','d','e','r'].includes(k))return
 if(k==='e'&&F.dodged||k==='r'&&(!S.relic||F.cast))return
 const block=k==='g',move=intent(),parry=block&&parryMove(move)
 if((block&&F.blocked)||(k==='p'&&!S.i.phu&&!freeSeal())||(k==='s'&&!(F.focus>=3))||(k==='d'&&(!have('dt')||S.hp>=hpMax())))return
 F.focus??=0;F.turn??=0
 let d=0,heal=0,bonus=0,sign=''
 let reduce=1
 if(skill>=0){
  const [name,factor,guard,life]=skillSet[skill]
  F.cd??={};F.cd[skill]=F.turn+4
  d=force()*factor*affinity(skill);reduce=guard;bonus=1;heal=Math.min(hpMax()-S.hp,Math.round(life*hpMax()))
  sign=name+' · '
 }
 if(k==='f'){
  if(S.si||R(1)<.75){log('Độn tẩu thành công. Giữ được mạng mới là đại đạo.');F=null;return}
  sign='Độn thuật bị chặn. '
 }
 if(k==='r'){F.cast=true;d=force()*(1+.4*S.relic);sign='Thanh Lôi · ' }
 if(k==='e'){F.dodged=true;bonus=1;sign='Né đòn · '}
 if(k==='d'){add('dt',-1);heal=hpMax()-S.hp}
 if(k==='a'){d=force()*(.9+R(.2));bonus=1}
 const cancelled=k==='e'||k==='p'&&way(4)&&move==='break';if(k==='p'){if(humanBoss())F.used=true;if(freeSeal())F.sealSpent=true;else S.i.phu--;if(cancelled)sign='Phù trận hóa giải Phá thủ! ';d=force()*(F.sky?1.65:3);if(F.sky){bonus=1;F.used=true}}
 if(k==='s'){F.focus=0;d=force()*swordRate();sign='Kiếm khí bộc phát! '}
 if(block){bonus=parry?2:1;if((F.heals||0)<healMax()&&move!=='break')heal=Math.min(hpMax()-S.hp,Math.ceil(hpMax()*(stance()==2?.12:.07)));if(heal)F.heals=(F.heals||0)+1;if(parry){S.counters=(S.counters||0)+1;d=force()*(.85+colony()*.4);sign=colony()?'Phản kích cùng Phệ Kim Trùng! ':'Phản kích! '}}
 if(F.n==='Cực Âm lão tổ'){if(parry)F.sundered=true;else if(k==='a'&&!F.sundered)d*=.9}
 if(tuned(1))d*=1.05
 if(tuned(2)&&parry)heal=Math.min(hpMax()-S.hp,heal+Math.floor(hpMax()*.05))
 if(tuned(4)&&k==='s')d*=1.12
 if(F.sky&&S.tone&&EL[S.tone-1][0]===elements31[(S.sky.i+4)%5])d*=1.05
 if(move==='open'&&d){d*=1.5;sign+='Đánh trúng sơ hở! '}
 d=Math.floor(skyDamage(k,move,d,parry));F.hp-=d;combatFx(d,0);if(skill>=0)cue351(skill,heal);F.focus=Math.min(3,F.focus+bonus);S.hp+=heal
 if(F.hp<=0){
  const fallen=F
  log(sign+'Kết liễu '+fallen.n+' (−'+d+').')
  if(fallen.field)fieldWin(fallen)
  else if(fallen.sky)skyPass()
  else if(fallen.elite)finishTrial()
  else if(fallen.boss){questDone();if(S.q===10){S.lo=1;log('Đoạt được Thiên Diệp Lộ!')}}
  else win(fallen.lured)
  F=null;return
 }
 if(!cancelled)skyResponse(k,move)
 const reflect=move==='mirror'?Math.floor(d*.65):0
 const hit=cancelled?0:reflect+Math.floor(reduce*(tuned(5)?.95:1)*(k==='r'?.5:1)*enemyPower()*(.9+R(.2))*(block?move==='break'?2.1:(parry?.1:.25):1)*(stance()===1?1.1:1))
 F.broken=move==='rend'&&!block&&!cancelled
 if(move==='drain'&&!block)F.hp=Math.min(F.max,F.hp+hit)
 if(reflect)sign+='Phản lại '+reflect+'! '
 S.hp-=hit;combatFx(0,hit)
 if(move==='venom'&&!block&&!cancelled){if(F.n==='Mặc đại phu')F.hp=Math.min(F.max,F.hp+Math.ceil(.02*F.max));const n=tuned(3)?1:5;S.tox=Math.min(100,S.tox+n);sign+='Trúng độc +'+n+'. '}
 F.blocked=block;F.turn++
 if(F.boss&&!F.shifted&&F.hp<=F.max*.55){F.shifted=F.turn;sign+='Trùm vào giai đoạn 2, công +15%! '}
 log(sign+'Gây '+d+' • nhận '+hit+(heal?' • hồi '+heal:'')+' máu.')
 if(S.hp<=0){
  if(wound42.escape())return
  if(!F.sky)life37.note('f'+S.l)
  if(F.field){
   F=null;S.hp=1;S.stone-=Math.ceil(S.stone*.08);if(!busy)auto=0
   if(busy||S.bot)return time(6)
   wound42.hit(6,false);return log('Săn thất bại · mất 8% thạch. Cần dưỡng thương 6 tháng.')
  }
  const loss=Math.ceil(S.stone*(F.elite?.15:.5))
  if(F.sky){S.stone-=Math.ceil(S.stone*.1);F=null;return injured(false)}
  S.hp=1;S.stone-=loss;F=null;if(!busy)auto=0
  if(busy||S.bot)return time(24)
  wound42.hit(24,true);log('Trọng thương! Mất '+loss+' linh thạch. Dưỡng thương 2 năm.')
 }
}

function win(lured=false){S.ore=(S.ore||0)+1;seaLoot();S.wins=(S.wins||0)+1;if(way(5)&&S.wins%4===0)S.c.core++;const lv=lured?S.l:Math.min(S.l,({son:6,cam:12,hai:15,hu:18})[tab]??S.l),g=Math.floor((10+I(20)+lv*3)*(lv<13?1:lv<16?3:6)*originEffect36('hunt')*(1+destiny38.bonus('hunt')/100));S.stone+=g;log('Thắng! Được '+g+' linh thạch.');
 if(lured)reefLoot();else if(tab=='hai'&&(R(1)<.55||(S.noCore||0)>=2)){S.noCore=0;S.c.core++;log('Lấy được một viên nội đan.')}
 else if(tab=='hai')S.noCore=(S.noCore||0)+1;
 if(S.b&&S.b.p==tab)S.b.done++}
