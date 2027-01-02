// Record only button actions with a fixed dispatch table. No commands from save files.
const recent343=new WeakMap()
const replayOps={plant,drop,feed,plantSet,waterSet,brew,go,hunt34,travel}
function action343(code){
 const m=/^(plant|drop|feed|plantSet|waterSet|brew|go|hunt34|travel)\(([^()]*)\)$/.exec(code)
 if(!m)return code
 const group=m[1]==='brew'?'oven':['go','hunt34','travel'].includes(m[1])?'trip':'farm'
 return "remember343('"+group+"','"+m[1]+"',["+m[2]+"])"
}
function remember343(group,op,args){
 const owner=S,book=recent343.get(S)||{},key=group==='trip'?tab+':'+(S.sky?.i||0):group
 const before=JSON.stringify([S.plot,S.lu,S.m,S.i])
 const plantName=['drop','feed'].includes(op)?S.plot[args[0]]?.n:null
 replayOps[op](...args)
 if(!S||S!==owner||before===JSON.stringify([S.plot,S.lu,S.m,S.i]))return
 rank352.work(group)
 if(book.last!==key||book.done||!book[group])book[group]=[]
 book[group].push({op,args,plantName})
 book[group]=book[group].slice(-6)
 book.last=key;book.done=false
 if(group==='trip')book.route=key
 recent343.set(S,book)
}
function recentList(group){
 const b=recent343.get(S)
 return group==='trip'&&b?.route!==tab+':'+(S.sky?.i||0)?[]:b?.[group]||[]
}
function repeatBtn(group){
 const list=recentList(group)
 return btn('Làm lại chuỗi vừa rồi · '+list.length,"repeat343('"+group+"')",!list.length||unsafe343(),'sub')
}
const unsafe343=()=>!S||S.squad43||wound42.active()||S.dead||F||E!=null||S.mind||S.hp<hpMax()*.7||S.tox>30||S.sky?.hurt||skyDue()||life()-16-S.m/12<=1||(!view&&invitation()&&!(invitation().type===2&&S.got[per()+'lot']))
function repeat343(group){
 const list=recentList(group)
 if(!list.length||unsafe343())return
 recent343.get(S).done=true
 for(const {op,args,plantName} of list){
  if(unsafe343()||plantName&&S.plot[args[0]]?.n!==plantName)break
  if(op==='travel'&&S.sky.next-S.m<=(args[0]===2?12:6))return log('Dừng chuỗi · chuyến đi sẽ gặp thiên kiếp.')
  if(op==='go'&&pending(tab)>=0)return log('Dừng chuỗi · có nhân quả đang chờ, hãy tự thám hiểm.')
  const before=JSON.stringify([S.plot,S.lu,S.m,S.i])
  replayOps[op](...args)
  if(!S||F||E!=null||S.log[0]?.startsWith('Đào được mầm')||op==='brew'&&S.pity?.[args[0]]>0||unsafe343())return
  if(before===JSON.stringify([S.plot,S.lu,S.m,S.i]))return log('Dừng chuỗi · chưa đủ điều kiện hoặc nguyên liệu.')
 }
}
// An unanswered invitation stays with its sender until a decision or their death.
function invitation(){
 if(!S||busy||!S.npc?.length||S.m<(S.mailAt??60))return
 const seq=S.mailCount||0
 for(let j=0;j<S.npc.length;j++){
  const o=S.npc[(seq+j)%S.npc.length]
  if(!o.dead)return {o,type:seq%3}
 }
}
function letter343(){
 const a=invitation()
 if(!a||F||E!=null||S.mind||view||skyDue())return ''
 const {o,type}=a,k=lot(),spent=S.got[per()+'lot']
 if(type===2&&spent)return ''
 const cost=Math.ceil(IT[k][1]*1.25)
 const text=['thách đấu tranh 3 linh khoáng. Thắng '+duelOdds(o)+'%.','cầu cứu, cần 30 linh thạch.','tranh mua '+IT[k][0]+' ở phiên này.'][type]
 return '<details class="ribbon" data-panel="letter'+type+'"><summary>Thư · <b>'+esc(o.name)+'</b> '+text+'</summary>'+btn(['Ứng chiến','Cứu giúp','Vượt giá · '+cost][type],'reply343(1)',type===1?S.stone<30:type===2?S.stone<cost:false)+btn(type===2?'Nhường vật':'Từ chối','reply343(0)')+'<small> Giao tình '+(o.bond||0)+' · Bạn hữu gửi quà, kẻ thù đẩy giá phiên sau.</small></details>'
}
function reply343(accept){
 const a=invitation()
 if(!a||F||E!=null||S.mind||skyDue())return
 const {o,type}=a
 let delta=accept?1:-1,result='Từ chối'
 if(type===0&&accept){
  const won=R(100)<duelOdds(o)
  const winner=won?S:o
  winner.ore=(winner.ore||0)+3
  result=won?'Bạn thắng, +3 khoáng':'Đối thủ thắng, nhận 3 khoáng'
 }else if(type===1&&accept){
  if(S.stone<30)return
  S.stone-=30;o.stone+=30;result='Cứu viện −30 thạch'
 }else if(type===2){
  const k=lot(),cost=Math.ceil(IT[k][1]*1.25),key=per()+'lot'
  if(S.got[key]||accept&&S.stone<cost)return
  S.got[key]=1;delta=accept?-1:1
  if(accept){S.stone-=cost;add(k,1)}
  else if(GEAR.includes(k))o[k]=1
  else if(k in o.i)o.i[k]++
  else o.inv[k]=(o.inv[k]||0)+1
  result=(accept?'Mua ':'Nhường ')+IT[k][0]
 }
 o.bond=Math.max(-3,Math.min(3,(o.bond||0)+delta))
 life40.remember(S.npc.indexOf(o),delta>0?2:3)
 S.mailAt=S.m+96;S.mailCount=(S.mailCount||0)+1
 if(o.bond>0)S.returnGift={i:S.npc.indexOf(o),at:S.m+48}
 note(o,result);log(o.name+' · '+result+' · Giao tình '+o.bond)
}
function gift343(){
 const g=S.returnGift
 if(!g||S.m<g.at||busy)return
 delete S.returnGift
 const o=S.npc?.[g.i]
 if(!o||o.dead||!(o.bond>0))return
 S.i.phu++;note(o,'Gửi phù đáp lễ');log(o.name+' gửi 1 Lôi Tiêu Phù đáp lễ.')
}
const grudge343=()=>S.npc?.some(o=>!o.dead&&o.bond<0)&&!sense41.hidden()?.1:0
