// Public summary is an allowlist. Never copy a game object to RTDB.
const rank352=(()=>{
 const url='https://pham-lo-truong-sinh-default-rtdb.asia-southeast1.firebasedatabase.app'
 const compare=(a,b)=>Number(!!a.dead)-Number(!!b.dead)||b.level-a.level||b.progress-a.progress||a.age-b.age||a.name.localeCompare(b.name,'vi')
 const summary=s=>({name:s.name,dead:!!s.dead,level:s.l,progress:s.l>=TOP?10000:Math.min(10000,Math.max(0,Math.floor(10000*s.x/needAt(s.l)))),age:16+Math.floor(s.m/12),gender:s.g==='nu'?'nu':'nam',root:s.r,way:s.way||0,rebirth:s.rebirth||0})
 const verbs=['Tu luyện','Chiến đấu','Đối diện Tâm Ma','Độ kiếp','Dược viên','Luyện đan','Phường thị','Thám hiểm','Động phủ']
 const keyOf=(uid,name)=>JSON.stringify([uid,name])
 const slot=name=>'c-'+encodeURIComponent(name).replaceAll('.','%2E')
 let state=null,live=false
 function mode(v){return v?.mode==='auto'?'Auto':v?.mode==='away'?'Tạm vắng':v?'Online':'Offline'}
 function render(){
  const a=state,dlg=$('board352')
  if(!dlg)return
  const ready=a?.connected&&a.ranks&&a.online&&!a.error
  const people=new Map(),records=new Map()
  if(ready)for(const [uid,devices] of Object.entries(a.online)){
   const sessions=Object.values(devices).sort((x,y)=>Number(x.mode==='away')-Number(y.mode==='away')||y.time-x.time)
   for(const session of sessions){
    const key=keyOf(uid,session.name)
    if(!people.has(key))people.set(key,{...session,uid})
   }
  }
  if(ready){
   const insert=(uid,v)=>records.set(keyOf(uid,v.name),{...v,uid})
   for(const [uid,v] of Object.entries(a.ranks))if(uid!==a.uid&&!a.publicRows?.[uid])insert(uid,v)
   for(const [uid,heroes] of Object.entries(a.publicRows||{})){
    for(const v of Object.values(heroes))insert(uid,v)
   }
   if(!a.publicRows||!a.published)for(const v of a.heroes.values())insert(a.uid,v)
  }
  const rows=[...records].sort((x,y)=>compare(x[1],y[1])||x[0].localeCompare(y[0]))
  const active=ready&&S&&!S.dead?keyOf(a.uid,S.name):null
  const rank=rows.findIndex(([key])=>key===active)+1
  const total=rows.filter(([,v])=>!v.dead).length
  $('place352').textContent=rank?'#'+rank:'—'
  $('count352').textContent='● Online · '+(ready?people.size:'—')
  $('count352').className=ready?'connected':''
  if(!dlg.open)return
  $('all352').className=live?'':'g';$('live352').className=live?'g':''
  const box=$('list352')
  $('hint352').textContent=!ready?(!a?'Đăng nhập trên bản online để xem người chơi thật.':a.error||'Đang kết nối Thiên Đạo Bảng…'):live?'Đang vào game · '+people.size+' nhân vật':(rank?S.name+' · Hạng '+rank+' / '+total:total+' nhân vật đang xếp hạng')+' · Chọn một đạo hiệu để xem hồ sơ'
  $('foot352').textContent=a.legacy?'Đang dùng bảng cũ cho tài khoản khác. Cần cập nhật Rules v35.3.':live?'Mỗi nhân vật tính một lần, kể cả khi mở nhiều thiết bị.':'Xếp theo cảnh giới, tiến độ rồi tuổi thấp hơn. Nhân vật đã mất hiện cuối bảng.'
  if(!ready){box.innerHTML=a?.error?'<button onclick="rank352.retry()">Thử lại</button>':'';return}
  const expanded=new Set([...box.querySelectorAll('details[open]')].map(n=>n.dataset.uid)),top=box.scrollTop
  const list=live?[...people].sort((x,y)=>y[1].level-x[1].level||x[1].name.localeCompare(y[1].name,'vi')):rows
  box.innerHTML=list.map(([key,v],j)=>{
   const own=v.uid===a.uid,current=key===active,p=!v.dead&&people.get(key),flag=v.dead?'Đã mất':mode(p)
   const status='<span class="stat352 '+(!p?'off':p.mode)+'">'+flag+'</span>'
   const left=live?'◆':v.dead?'—':j+1
   const middle='<span><b>'+esc(v.name)+(current?' · Bạn':own?' · Của bạn':'')+'</b><br><small>'+realm(v.level)+'</small></span>'
   const end='<span class="right352">'+status+'<br><small>'+(live?verbs[v.activity]:(v.progress/100).toLocaleString('vi-VN')+'%')+'</small></span>'
   const row='<strong>'+left+'</strong>'+middle+end
   if(live)return '<div class="row352 '+(current?'self352':'')+'">'+row+'</div>'
   return '<details data-uid="'+esc(key)+'" '+(expanded.has(key)?'open':'')+'><summary class="row352 '+(current?'self352':'')+'">'+row+'</summary><div class="profile352"><img alt="" src="'+hero(v.gender,undefined,v.level)[0]+'"><span>'+v.age+' tuổi · '+v.rebirth+' lần chuyển sinh<br>'+ROOT[v.root][0]+'<br>'+WAYS[v.way][0]+'</span></div></details>'
  }).join('')||'<p>'+(live?'Chưa có ai vào game.':'Chưa có nhân vật được đồng bộ.')+'</p>'
  box.scrollTop=top
 }
 function open(i){live=!!i;if(!$('board352').open)$('board352').showModal();render();$('list352').querySelector('.self352')?.scrollIntoView({block:'nearest'})}
 function fail(a,e){
  if(a!==state)return
  a.error=/permission/i.test(String(e))?'Chưa có quyền truy cập. Quản trị viên cần công bố Rules của Realtime Database.':'Không tải được bảng. Hãy kiểm tra mạng.'
  render()
 }
 function remember(a,s,name){
  if(!s||s.bot)a.heroes.delete(name)
  else a.heroes.set(s.name,summary(s))
 }
 function publish(a){
  if(a!==state||!a.connected||!a.ranks||!a.publicRows||a.error)return
  const patch={}
  const existing=a.publicRows[a.uid]||{}
  const path='heroRanks/'+a.uid+'/'
  if(!a.published){
   if(a.ranks[a.uid])patch['ranks/'+a.uid]=null
   for(const k of Object.keys(existing))if(!a.heroes.has(existing[k].name))patch[path+k]=null
   for(const name of a.heroes.keys())a.dirty.add(name)
   a.published=true
  }
  for(const name of a.dirty){
   const k=slot(name),v=a.heroes.get(name),prev=existing[k]
   if(v?(!prev||Object.keys(v).some(f=>v[f]!==prev[f])):!!prev)patch[path+k]=v||null
  }
  a.dirty.clear()
  if(Object.keys(patch).length){
   try{a.api.update(a.ref(),patch).catch(e=>fail(a,e))}catch(e){fail(a,e)}
  }
 }
 function change(account,s,name){
  if(!state||state.account!==account)return
  name=name||s?.name
  remember(state,s,name)
  state.dirty.add(name)
  publish(state)
  render()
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
  render()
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
  const a=state={app,account,uid:account.uid,unsub:[],heroes:new Map(),dirty:new Set()}
  try{
   for(const s of Object.values(DB))remember(a,s,s.name)
   render()
   const api=await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-database.js')
   if(state!==a)return
   const db=api.getDatabase(app,url)
   a.api=api;a.ref=path=>path?api.ref(db,path):api.ref(db)
   const watch=(path,fn)=>a.unsub.push(api.onValue(a.ref(path),snap=>{
    if(state===a){fn(snap.val());render()}
   },e=>{if(path==='heroRanks'&&a===state&&/permission/i.test(String(e))){a.legacy=true;render()}else fail(a,e)}))
   watch('ranks',v=>{a.ranks=v||{};publish(a)})
   watch('heroRanks',v=>{a.publicRows=v||{};publish(a)})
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
