// Fixed encounter strength at area unlock. Both exploration and ordinary field hunts use it.
const tactics=[
 ['rend','heavy','open','normal'],
 ['mirror','open','heavy','normal'],
 ['drain','normal','heavy','open'],
 ['charge','charge','crush','open']
]
Object.assign(MOVES,{rend:['Phá giáp',1.1],mirror:['Phản đòn',.55],drain:['Hút máu',1.4],charge:['Tụ lực',0],crush:['Thiên chấn',5.6]})
const warnings={
 rend:'Thủ hoặc né để tránh bị phá giáp (+80% sát thương lượt sau).',
 mirror:'Thủ hoặc né. Đòn gây sát thương sẽ bị phản lại 65%.',
 drain:'Thủ hoặc né để chặn hút máu bằng sát thương nhận.',
 charge:'Tấn công tích kiếm ý. Sau hai lượt tụ lực sẽ có Thiên chấn.',
 crush:'Thủ để phản kích hoặc né Thiên chấn.'
}
function trainEnemy(z,scale){
 const p=lands[z],j=p?.names.indexOf(F.n)
 if(!p||![1,2,3,4,7].includes(p.id)||j<0||j>2)return
 const [a,h]=stagePower(p.l)
 F.trick=(zones.includes(z)?zones.indexOf(z):2)+j
 F.trick%=4
 F.max=F.hp=Math.round(5*a*scale)
 F.a=Math.round(({son:.168,cam:.16,hai:.155,hu:.177,m3:.157})[z]*h*scale)
}
const parryMove=m=>m==='heavy'||m==='crush'
const guardMove=m=>parryMove(m)||['drain','rend','mirror'].includes(m)
const skillSet=[
 ['Xuyên Kim',1.72,1,0],['Mộc Sinh',1.05,1,.16],['Thủy Kính',1.2,.4,0],
 ['Liệt Hỏa',1.94,1,0],['Thổ Thành',.9,.16,0],['Lôi Kích',1.85,.75,0],
 ['Hàn Băng',1.15,.22,0],['Phong Nhận',1.4,.5,0]
]
const roots343=()=>[...EL,...DI].map(([name],i)=>(i<5?hasElement(S,i):S.e.some(x=>x[0]===name))?i:-1).filter(i=>i>=0)
const enemyRoot=()=>F.sky?EL.findIndex(x=>x[0]===elements31[S.sky.i%5]):Array.from(F.n).reduce((v,c)=>v+c.charCodeAt(0),0)%5
const affinity=i=>{
 const j=enemyRoot(),k=[0,1,2,3,4,0,2,1][i],beats=[1,4,3,0,2]
 return beats[k]===j?1.35:beats[j]===k?.75:1
}
const cooldown=i=>Math.max(0,(F.cd?.[i]||0)-(F.turn||0))
function skillPanel(){
 return '<small>Địch hệ '+EL[enemyRoot()]?.[0]+' · Khắc +35%, bị khắc −25%. Lôi/Băng/Phong tính theo Kim/Thủy/Mộc. Nghỉ 3 lượt mỗi chiêu.</small><div class="actions">'+roots343().map(i=>{
  const [name,d,guard,h]=skillSet[i]
  return btn(art(skillIds351[i],"","sigil351")+[...EL,...DI][i][0]+' · '+name+' '+(cooldown(i)?'⏳ '+cooldown(i):'×'+(d*affinity(i)).toFixed(2)+(h?' hồi 16%':guard<1?' đỡ '+Math.round(100-guard*100)+'%':'')),"fight('x"+i+"')",cooldown(i))
 }).join('')+'</div>'
}
const mindMoves=[['Vọng niệm','Trảm niệm'],['Oán khí','Thủ tâm'],['Ảo ảnh','Chiếu phá']]
function beginMind(){
 if(F||E!=null||S.mind)return
 S.mind={round:0,hits:0,move:I(3)}
 if(!busy&&!auto)view=''
}
function faceMind(i){
 const b=S.mind
 if(!b||!MAJ[S.l]||F||E!=null)return
 if(i===b.move){b.hits++;log('Hóa giải '+mindMoves[b.move][0]+'!')}else log('Tâm Ma lấn át · lượt này không có trợ lực.')
 if(++b.round<3){b.move=I(3);return}
 life37.mind(b.hits)
 delete S.mind
 up(5*b.hits)
}
function mindUI(){
 const b=S.mind
 return '<section class="paper duel"><h2>Tâm Ma · '+(b.round+1)+'/3</h2><p>Ý đồ · <b>'+mindMoves[b.move][0]+'</b></p><p>Đã phá '+b.hits+' lớp · '+(chance()>1?'Tỉ lệ hiện tại '+Math.min(100,chance()+5*b.hits)+'%. Mỗi lần hóa giải +5 điểm %, tối đa 100%.':'Không có đan, chỉ 1% dù phá được Tâm Ma.')+'</p>'+mindMoves.map((v,i)=>btn(v[1],'faceMind('+i+')')).join('')+'<p class="lore">Dùng Thủ tâm chống oán khí, Chiếu phá để giải ảo ảnh, Trảm niệm để dứt vọng niệm. Phá quan ngay sau lượt ba.</p></section>'
}

for(const [k,v] of Object.entries({rend:'break',mirror:'normal',drain:'venom',charge:'open',crush:'heavy'}))EXTRA['move-'+k]=EXTRA['move-'+v]
