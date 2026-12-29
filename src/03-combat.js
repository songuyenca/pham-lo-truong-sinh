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
function intent(){
 if(F.sky){
  const seq=patterns[(F.pattern+S.sky.i+(F.shifted?1:0))%4]
  const j=(F.turn||0)-(F.shifted||0)
  return (F.shifted?['break',...seq,'open']:seq)[j%(F.shifted?8:6)]
 }
 if(F.boss){
  const i=F.pattern||0
  if(F.shifted)return ['break',...patterns[(i+1)%4],'break','open'][(F.turn-F.shifted)%9]
  return patterns[i][(F.turn||0)%6]
 }
 let seq=BEHAVIOR[F.n]||['normal'];return seq[(F.turn||0)%seq.length]}
const stance=()=>S.path||0
const force=()=>Math.max(1,atk()*(F?.sky?1+.05*S.sky.edge:1)*(1+.1*(S.relic||0))*(stance()==1?1.1:1)|0)
const enemyPower=()=>F.a*(F.sky&&F.n==='Nguyên Sát'&&S.tox>30?1.25:1)*(F.sky?1-Math.min(.3,S.sky.ward*.03):1)*(F.shifted?1.15:1)*MOVES[intent()][1]*(S.khien?.75:1)
function fight(k){
 if(!F||!['a','s','p','g','f','d'].includes(k))return
 const block=k==='g',move=intent(),parry=block&&move==='heavy'
 if((block&&F.blocked)||(k==='p'&&!S.i.phu&&!freeSeal())||(k==='s'&&!(F.focus>=3))||(k==='d'&&(!have('dt')||S.hp>=hpMax())))return
 F.focus??=0;F.turn??=0
 let d=0,heal=0,bonus=0,sign=''
 if(k==='f'){
  if(S.si||R(1)<.75){log('Độn tẩu thành công. Giữ được mạng mới là đại đạo.');F=null;return}
  sign='Độn thuật bị chặn. '
 }
 if(k==='d'){add('dt',-1);heal=hpMax()-S.hp}
 if(k==='a'){d=force()*(.9+R(.2));bonus=1}
 const cancelled=k==='p'&&way(4)&&move==='break';if(k==='p'){if(freeSeal())F.sealSpent=true;else S.i.phu--;if(cancelled)sign='Phù trận hóa giải Phá thủ! ';d=force()*3}
 if(k==='s'){F.focus=0;d=force()*swordRate();sign='Kiếm khí bộc phát! '}
 if(block){bonus=parry?2:1;if((F.heals||0)<healMax()&&move!=='break')heal=Math.min(hpMax()-S.hp,Math.ceil(hpMax()*(stance()==2?.12:.07)));if(heal)F.heals=(F.heals||0)+1;if(parry){S.counters=(S.counters||0)+1;d=force()*(.85+colony()*.4);sign=colony()?'Phản kích cùng Phệ Kim Trùng! ':'Phản kích! '}}
 if(move==='open'&&d){d*=1.5;sign+='Đánh trúng sơ hở! '}
 d=Math.floor(skyDamage(k,move,d,parry));F.hp-=d;F.focus=Math.min(3,F.focus+bonus);S.hp+=heal
 if(F.hp<=0){
  const fallen=F
  log(sign+'Kết liễu '+fallen.n+' (−'+d+').')
  if(fallen.sky)skyPass()
  else if(fallen.elite)finishTrial()
  else if(fallen.boss){questDone();if(S.q===10){S.lo=1;log('Đoạt được Thiên Diệp Lộ!')}}
  else win(fallen.lured)
  F=null;return
 }
 skyResponse(k,move)
 const hit=cancelled?0:Math.floor(enemyPower()*(.9+R(.2))*(block?move==='break'?2.1:(parry?.1:.25):1)*(stance()===1?1.1:1))
 S.hp-=hit
 if(move==='venom'&&!block){S.tox=Math.min(100,S.tox+5);sign+='Trúng độc +5. '}
 F.blocked=block;F.turn++
 if(F.boss&&!F.shifted&&F.hp<=F.max*.55){F.shifted=F.turn;sign+='Trùm vào giai đoạn 2, công +15%! '}
 log(sign+'Gây '+d+' • nhận '+hit+(heal?' • hồi '+heal:'')+' máu.')
 if(S.hp<=0){
  const loss=Math.ceil(S.stone*(F.elite?.15:.5))
  if(F.sky)tab='map'
  S.hp=1;S.stone-=loss;F=null;if(!busy)auto=0
  log('Trọng thương! Mất '+loss+' linh thạch. Dưỡng thương 2 năm.');time(24)
 }
}

function win(lured=false){S.ore=(S.ore||0)+1;seaLoot();S.wins=(S.wins||0)+1;if(way(5)&&S.wins%4===0)S.c.core++;const g=(10+I(20)+S.l*3)*(S.l<13?1:S.l<16?3:6);S.stone+=g;log('Thắng! Được '+g+' linh thạch.');
 if(lured)reefLoot();else if(tab=='hai'&&(R(1)<.55||(S.noCore||0)>=2)){S.noCore=0;S.c.core++;log('Lấy được một viên nội đan.')}
 else if(tab=='hai')S.noCore=(S.noCore||0)+1;
 if(S.b&&S.b.p==tab)S.b.done++}
