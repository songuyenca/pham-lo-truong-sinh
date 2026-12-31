// Public summary is an allowlist. Never copy a game object to RTDB.
const rank352=(()=>{
 const url='https://pham-lo-truong-sinh-default-rtdb.asia-southeast1.firebasedatabase.app'
 const compare=(a,b)=>b.level-a.level||b.progress-a.progress||a.age-b.age||a.name.localeCompare(b.name,'vi')
 const summary=s=>({name:s.name,level:s.l,progress:s.l>=TOP?10000:Math.min(10000,Math.max(0,Math.floor(10000*s.x/needAt(s.l)))),age:16+Math.floor(s.m/12),gender:s.g==='nu'?'nu':'nam',root:s.r,way:s.way||0,rebirth:s.rebirth||0})
 const verbs=['Tu luyện','Chiến đấu','Đối diện Tâm Ma','Độ kiếp','Dược viên','Luyện đan','Phường thị','Thám hiểm','Động phủ']
 let state=null,live=false
 function mode(v){return v?.mode==='auto'?'Auto':v?.mode==='away'?'Tạm vắng':v?'Online':'Offline'}
 function render(){
  const a=state,dlg=$('board352')
  if(!dlg)return
  const ready=a?.connected&&a.ranks&&a.online&&!a.error
  const people=new Map()
  if(ready)for(const [uid,devices] of Object.entries(a.online)){
   const sessions=Object.values(devices).sort((x,y)=>Number(x.mode==='away')-Number(y.mode==='away')||y.time-x.time)
   if(sessions.length)people.set(uid,sessions[0])
  }
  const rows=ready?Object.entries(a.ranks).sort((x,y)=>compare(x[1],y[1])||x[0].localeCompare(y[0])):[]
  const rank=rows.findIndex(([id])=>id===a.uid)+1
  $('place352').textContent=rank?'#'+rank:'—'
  $('count352').textContent='● Online · '+(ready?people.size:'—')
  $('count352').className=ready?'connected':''
  if(!dlg.open)return
  $('all352').className=live?'':'g';$('live352').className=live?'g':''
  const box=$('list352')
  $('hint352').textContent=!ready?(!a?'Đăng nhập trên bản online để xem người chơi thật.':a.error||'Đang kết nối Thiên Đạo Bảng…'):live?'Đang vào game · '+people.size+' tài khoản':(rank?'Bạn đứng thứ '+rank+' / '+rows.length:'Chưa có hạng')+' · Chọn một đạo hiệu để xem hồ sơ'
  $('foot352').textContent=live?'Mỗi tài khoản tính một lần. Tạm vắng khi chuyển sang tab khác.':'Nhân vật còn sống mạnh nhất sau khi đồng bộ. Xét cảnh giới, tiến độ rồi tuổi thấp hơn.'
  if(!ready){box.innerHTML=a?.error?'<button onclick="rank352.retry()">Thử lại</button>':'';return}
  const expanded=new Set([...box.querySelectorAll('details[open]')].map(n=>n.dataset.uid)),top=box.scrollTop
  const list=live?[...people].sort((x,y)=>y[1].level-x[1].level||x[1].name.localeCompare(y[1].name,'vi')):rows
  box.innerHTML=list.map(([uid,v],j)=>{
   const p=people.get(uid),own=uid===a.uid,flag=mode(p)
   const status='<span class="stat352 '+(!p?'off':p.mode)+'">'+flag+'</span>'
   const left=live?'◆':j+1
   const middle='<span><b>'+esc(v.name)+(own?' · Bạn':'')+'</b><br><small>'+realm(v.level)+'</small></span>'
   const end='<span class="right352">'+status+'<br><small>'+(live?verbs[v.activity]:(v.progress/100).toLocaleString('vi-VN')+'%')+'</small></span>'
   const row='<strong>'+left+'</strong>'+middle+end
   if(live)return '<div class="row352 '+(own?'self352':'')+'">'+row+'</div>'
   return '<details data-uid="'+esc(uid)+'" '+(expanded.has(uid)?'open':'')+'><summary class="row352 '+(own?'self352':'')+'">'+row+'</summary><div class="profile352"><img alt="" src="'+hero(v.gender,undefined,v.level)[0]+'"><span>'+v.age+' tuổi · '+v.rebirth+' lần chuyển sinh<br>'+ROOT[v.root][0]+'<br>'+WAYS[v.way][0]+'</span></div></details>'
  }).join('')||'<p>'+(live?'Chưa có ai vào game.':'Chưa có nhân vật được đồng bộ.')+'</p>'
  box.scrollTop=top
 }
 function open(i){live=!!i;if(!$('board352').open)$('board352').showModal();render()}
 function fail(a,e){
  if(a!==state)return
  a.error=/permission/i.test(String(e))?'Chưa có quyền truy cập. Quản trị viên cần công bố Rules của Realtime Database.':'Không tải được bảng. Hãy kiểm tra mạng.'
  render()
 }
 function remember(a,s,name){
  if(!s||s.dead||s.bot)a.heroes.delete(name)
  else a.heroes.set(s.name,summary(s))
 }
 function publish(a){
  if(a!==state||!a.connected||!a.ranks||a.error)return
  const best=[...a.heroes.values()].sort(compare)[0]||null
  const key=JSON.stringify(best)
  if(a.sent===key)return
  a.sent=key
  const prev=a.ranks[a.uid]||null
  if((best&&prev&&Object.keys(best).every(k=>best[k]===prev[k]))||(!best&&!prev))return
  a.api.set(a.ref('ranks/'+a.uid),best).catch(e=>fail(a,e))
 }
 function change(account,s,name){
  if(!state||state.account!==account)return
  remember(state,s,name||s?.name)
  publish(state)
 }
 function work(group){if(state)state.task={group,time:Date.now()}}
 function activity(){
  const a=state
  if(!a?.armed||!a.connected||a.error)return
  const task=a.task&&Date.now()-a.task.time<15000?a.task.group:''
  const playing=S&&!S.bot&&!S.dead
  const data=playing?{name:S.name,level:S.l,mode:document.hidden?'away':auto?'auto':'active',activity:F?1:S.mind?2:skyDue()||S.sky?.ready&&skyRow()?.[5]==='trial'?3:tab==='dong'&&task==='farm'?4:tab==='dong'&&task==='oven'?5:tab==='cho'?6:tab==='dong'?8:tab==='map'?0:7}:null
  const key=JSON.stringify(data)
  if(key===a.last)return
  a.last=key
  a.api.set(a.session,data?{...data,time:a.api.serverTimestamp()}:null).catch(e=>fail(a,e))
 }
 async function stop(){
  const a=state
  if(!a)return
  state=null
  a.unsub.forEach(f=>f())
  render()
  if(a.connected&&a.session){
   const cleanup=a.api.remove(a.session).then(()=>a.hook.cancel()).catch(()=>{})
   await Promise.race([cleanup,new Promise(resolve=>setTimeout(resolve,1200))])
  }
 }
 async function start(app,account){
  const a=state={app,account,uid:account.uid,unsub:[],heroes:new Map()}
  try{
   for(const s of Object.values(DB))remember(a,s,s.name)
   render()
   const api=await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-database.js')
   if(state!==a)return
   const db=api.getDatabase(app,url)
   a.api=api;a.ref=path=>api.ref(db,path)
   const watch=(path,fn)=>a.unsub.push(api.onValue(a.ref(path),snap=>{
    if(state===a){fn(snap.val());render()}
   },e=>fail(a,e)))
   watch('ranks',v=>{a.ranks=v||{};publish(a)})
   watch('online',v=>a.online=v||{})
   watch('.info/connected',v=>{
    a.connected=!!v;a.armed=false;a.last=''
    if(!v)return
    publish(a)
    const session=a.session=api.push(a.ref('online/'+a.uid))
    a.hook=api.onDisconnect(session)
    a.hook.remove().then(()=>{
     if(a===state&&a.session===session){a.armed=true;activity()}
    }).catch(e=>fail(a,e))
   })
  }catch(e){fail(a,e)}
 }
 function retry(){const a=state;if(a){stop();start(a.app,a.account)}}
 document.addEventListener('visibilitychange',activity)
 return {start,stop,work,activity,change,open,retry}
})()
