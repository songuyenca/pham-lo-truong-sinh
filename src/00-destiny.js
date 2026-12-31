// Persist a single roll seed. Keep the tables and selection order stable for v38 saves.
const destiny38=(()=>{
 const paths=[
  ['Kiếm Tâm','atk',10,4,1,['Kim','Lôi'],'Khi vạn âm cùng lặng, vẫn nghe được tiếng kiếm rời vỏ.'],
  ['Đan Hà','brew',4,2,2,['Mộc','Hỏa'],'Nhìn sắc khói, biết lúc nào lửa nên tàn.'],
  ['Bất Động Sơn','hp',12,4,3,['Thổ','Băng'],'Đá núi chịu ngàn năm mưa gió, trong lòng vẫn còn hơi ấm.'],
  ['Thiên Cơ','gate',4,2,4,['Thủy','Lôi'],'Giữa muôn đường bế tắc, thoáng thấy một khe sinh cơ.'],
  ['Vân Du','event',6,2,5,['Phong','Mộc'],'Nơi người khác thấy đường cùng, lại có dấu chân dẫn lối.']
 ]
 const gifts=[
  ['Hậu Tích','sit',18],['Trường Xuân','life',15],['Kim Cốt','hp',9],
  ['Ngộ Đạo','gate',3],['Tầm Bảo','hunt',15],['Dược Linh','brew',3],
  ['Kiếm Cốt','atk',10],['Hữu Duyên','event',5]
 ]
 const units={atk:'% công cơ bản',hp:'% khí huyết tối đa',brew:' điểm % thành đan',gate:' điểm % phá đại ải có đan và phá quan Linh Giới',event:' điểm % cơ duyên thám hiểm thường',hunt:'% linh thạch săn thường',life:' năm thọ nguyên trước Luyện Hư',sit:'% tu vi bế quan và vận công Linh Giới'}
 const valid=v=>Number.isInteger(v)&&v>=1&&v<=0xffffffff
 function seed(s,name){
  if(valid(s.seed38))return s.seed38
  // Existing heroes and old unfinished drafts get a stable preview, independent of time.
  let h=2166136261
  for(const c of [name,s.r,...s.e.map(x=>x[0]),s.rebirth||0].join('|'))h=Math.imul(h^c.codePointAt(0),16777619)
  return (h>>>0)||1
 }
 function rollNew(){return {...gen(),seed38:1+Math.floor(Math.random()*0xffffffff)}}
 function build(s,name=s.name){
  let x=seed(s,name)
  function pick(n){
   x^=x<<13;x^=x>>>17;x^=x<<5
   return (x>>>0)%n
  }
  const path=paths[pick(paths.length)]
  const [title,key,base,step,way,elements]=path
  const match=s.e.some(e=>elements.includes(e[0])),aligned=s.way===way
  const amounts={[key]:base+step*(Number(match)+Number(aligned))}
  const pool=gifts.filter(g=>g[1]!==key),extra=[]
  const slots=s.r<=1?2:s.r===2?1+pick(2):s.r===3?1:pick(2)
  for(let i=0;i<slots;i++){
   const g=pool.splice(pick(pool.length),1)[0]
   extra.push(g)
   amounts[g[1]]=g[2]
  }
  return {path,match,aligned,extra,amounts}
 }
 const cache=new WeakMap()
 function bonus(k){
  if(!S||S.bot||!valid(S.seed38))return 0
  let item=cache.get(S)
  if(!item||item.seed!==S.seed38||item.way!==S.way||item.e!==S.e||item.r!==S.r){
   item={seed:S.seed38,way:S.way,e:S.e,r:S.r,amounts:build(S).amounts}
   cache.set(S,item)
  }
  return item.amounts[k]||0
 }
 function awaken(){
  if(!S||S.bot||valid(S.seed38)||F||E!=null||S.mind||S.dead)return
  const old=hpMax()
  S.seed38=seed(S,S.name)
  S.hp+=hpMax()-old
  log('Mệnh cách thức tỉnh · '+build(S).path[0])
 }
 const value=(key,v)=>'+'+v+units[key]
 function panel(s,preview=false,fixed=false){
  if(!s||s.bot||!s.e)return ''
  const active=valid(s.seed38)
  const {path,match,aligned,extra,amounts}=build(s,preview?who:s.name)
  const [title,key,base,step,way,elements,line]=path
  return '<div class="destiny38"><small>'+(fixed?'Khởi đầu cố định':preview?'Kết quả trắc':active?'Mệnh cách':'Mệnh cách tiềm ẩn')+' · '+(1+extra.length)+' đặc tính</small>'+
   '<h3>'+title+' · '+value(key,amounts[key])+'</h3><i>'+line+'</i>'+
   '<p>Gốc +'+base+' · '+elements.join(' hoặc ')+' '+(match?'✓':'○')+' · '+WAYS[way][0]+' '+(aligned?'✓':'○')+'<br>Mỗi dấu ✓ cộng '+value(key,step)+'. Đã tính vào tổng trên.</p>'+
   extra.map(([n,k,v])=>'<div><b>'+n+'</b> · '+value(k,v)+'</div>').join('')+
   (fixed?'':preview?'<small>Trắc lại sẽ thay cả linh căn và đặc tính. Tải lại giữ kết quả.</small>':active?'':'<small>Chưa áp dụng. Thức tỉnh miễn phí một lần ngoài giao chiến và sự kiện.</small>'+btn('Thức tỉnh mệnh cách','destiny38.awaken()',!!F||E!=null||!!S.mind,'g'))+'</div>'
 }
 return {valid,seed,rollNew,build,bonus,awaken,panel}
})()
