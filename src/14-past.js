// Store a compact recap, never a recursive copy of the previous save.
const past45=(()=>{
 const tokens=['Kiếm phổ · 2 phù','Đan thư · 2 Tụ Khí Đan','Hộp ngọc · 3 linh khoáng']
 const valid=(v,n)=>Number.isInteger(v)&&v>=0&&v<=n
 function read(t,p){
  if(!t.rebirth||!Array.isArray(p?.lives))return
  const lives=p.lives.slice(-20).filter(r=>Array.isArray(r)&&r.length===8&&r.every((x,j)=>valid(x,[t.rebirth,TOP,1e10,5,1e8,100,60,3][j])))
  if(!lives.length)return
  const leads=Array.isArray(p.leads)?p.leads.filter((x,i,a)=>valid(x,11)&&a.indexOf(x)===i):[]
  t.past45={lives,leads}
 }
 function inherit(old){
  const last=[S.rebirth,old.l,Math.floor(old.m),old.way||0,old.wins||0,old.craft44?.rep||0,old.path40?.wis||0,0]
  const p=S.past45={lives:[...(old.past45?.lives||[]),last].slice(-20),leads:[]}
  rivals()
  for(const [i,o] of (old.npc||[]).entries()){
   if(!o||o.dead||(!o.bond&&!old.path40?.ties?.includes(i)))continue
   const survivor=readRival(o,i)
   survivor.offset45=survivor.m
   S.npc[i]=survivor;p.leads.push(i)
  }
  // A remembered insight and a fraction of the best profession carry into one new life.
  if(last[6])life40.learn(Math.floor(last[6]/5))
  const xp=old.craft44?.xp
  if(xp?.length&&Math.max(...xp)>0){
   const j=xp.indexOf(Math.max(...xp))
   craft44.read(S,{xp:xp.map((x,i)=>i===j?Math.floor(x/5):0)})
  }
 }
 function claim(i){
  const last=S.past45?.lives.at(-1)
  if(!last||last[7]||!valid(i,2)||F||E!=null||S.mind||S.squad43||wound42.active())return
  last[7]=i+1
  if(i===0)S.i.phu+=2
  if(i===1)S.i.tk+=2
  if(i===2)S.ore=(S.ore||0)+3
  log('Di vật tiền kiếp · '+tokens[i])
 }
 function find(i,peace){
  const p=S.past45,o=S.npc?.[i]
  if(!p?.leads.includes(i)||!o||o.dead||S.m<12||F||E!=null||S.mind||S.squad43||wound42.active())return
  if(o.bond<0&&peace&&S.stone<20)return
  p.leads=p.leads.filter(j=>j!==i)
  if(o.bond<0){
   if(peace){S.stone-=20;o.bond=0;log('Bỏ 20 thạch hóa giải oán cũ với '+o.name+'.')}
   else{o.bond=-3;S.ore=(S.ore||0)+2;log('Đòi lại 2 khoáng, '+o.name+' ghi thù.')}
  }else if(peace){
   o.bond=Math.min(3,(o.bond||0)+1);life40.learn(5);log('Cùng '+o.name+' ôn chuyện xưa · +5 cảm ngộ.')
  }else{S.i.phu+=2;o.bond=0;log(o.name+' trả 2 phù, hai bên hết nợ.')}
  note(o,'Trùng phùng sau một kiếp');life40.remember(i,peace?4:5)
 }
 function recap(s){
  const lives=s.past45?.lives||[]
  return lives.slice().reverse().map(([n,l,m,w,k,r,h,d])=>'<p><b>Kiếp '+n+' · '+realm(l)+'</b><br>'+ (16+Math.floor(m/12))+' tuổi · '+WAYS[w][0]+' · '+k+' trận thắng · danh tiếng '+r+' · cảm ngộ '+h+(d?'<br>Di vật · '+tokens[d-1]:'')+'</p>').join('')
 }
 function panel(){
  const p=S.past45,last=p?.lives.at(-1)
  return '<div class="path40"><h2>Luân hồi · Kiếp '+((S.rebirth||0)+1)+'</h2><p>'+realm()+' · '+(S.wins||0)+' trận thắng. Chuyển sinh giữ truyền thừa cũ, một phần ký ức và dấu vết người còn sống.</p>'+
   (S.l===TOP?'<section>Đã phi thăng. Chỉ chọn chuyển sinh khi muốn bắt đầu lại từ Luyện Khí. Hãy xuất bản lưu trước.</section>'+btn('Xuất bản lưu','backupGame()')+btn('Tự nguyện chuyển sinh','rebirth(S.name)'):'')+
   (last&&!last[7]?'<section>Chọn một di vật, chỉ nhận một lần.<br>'+tokens.map((s,i)=>btn(s,'past45.claim('+i+')')).join('')+'</section>':'')+
   (p?.leads||[]).map(i=>{
    const o=S.npc[i],enemy=o.bond<0
    return '<section>'+esc(o.name)+' · '+(o.dead?'Đã khuất':realm(o.l)+' · '+(enemy?'Oán cũ':'Cố nhân')+'<br>'+
     (S.m<12?'Đủ 17 tuổi mới có thể gặp lại.':btn(enemy?'Hòa giải · 20 thạch':'Ôn chuyện · +5 cảm ngộ','past45.find('+i+',true)',enemy&&S.stone<20)+btn(enemy?'Đòi 2 khoáng · thù sâu':'Dứt duyên · 2 phù','past45.find('+i+',false)')))+'</section>'
   }).join('')+'<h3>Tiền kiếp</h3>'+(recap(S)||'Chưa có ký ức được ghi từ v45.')+'</div>'
 }
 return {inherit,claim,read,panel,find,recap}
})()
