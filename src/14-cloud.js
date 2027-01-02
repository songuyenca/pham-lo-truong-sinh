// v47. Authentication belongs to Firebase. Guest saves stay in pltsv29.
// v35.4 stored one JSON string. Encode each top-level field independently
// so Firestore can patch a single field even if it contains nested arrays.
const cloud35=(()=>{
 const hosted=typeof location!=='undefined'&&/^https?:$/.test(location.protocol)
 const cfg={apiKey:'AIzaSyCHGjDfgTQzFuFRIl_1QM1qJeVQTulYhvQ',authDomain:'pham-lo-truong-sinh.firebaseapp.com',projectId:'pham-lo-truong-sinh',storageBucket:'pham-lo-truong-sinh.firebasestorage.app',messagingSenderId:'581166009820',appId:'1:581166009820:web:cf4014671716e09077d319'}
 let api,auth,fs,user=null,account=null,mode=hosted?'loading':'guest',message='',authBusy=false,stopWatch
 let guestDB=DB,epoch=0,signingOut=false
 const blank=()=>Object.create(null)
 const id=name=>'c-'+encodeURIComponent(name)
 const nonce=()=>crypto.randomUUID()
 const ref=(a,name)=>api.doc(fs,'users',a.uid,'characters',id(name))
 const profile=a=>api.doc(fs,'users',a.uid)
 const current=a=>a&&a===account&&a.uid===auth.currentUser?.uid
 const prefix=a=>'plts35.pending.'+a.uid+'.'
 const error=e=>({
  'permission-denied':'Firestore từ chối truy cập. Kiểm tra Rules rồi thử lại.',
  'auth/unauthorized-domain':'Tên miền chưa được cấp quyền đăng nhập.',
  'auth/invalid-api-key':'Khóa Firebase không hợp lệ.',
  'auth/invalid-email':'Email chưa đúng định dạng.',
  'auth/weak-password':'Mật khẩu chưa đủ mạnh. Hãy dùng ít nhất 8 ký tự.',
  'auth/email-already-in-use':'Email đã đăng ký. Hãy đăng nhập hoặc đặt lại mật khẩu.',
  'auth/invalid-credential':'Email hoặc mật khẩu chưa đúng.',
  'auth/wrong-password':'Email hoặc mật khẩu chưa đúng.',
  'auth/too-many-requests':'Quá nhiều lần thử. Hãy đợi rồi thử lại.',
  'auth/popup-closed-by-user':'Đã đóng cửa sổ đăng nhập.',
  'auth/popup-blocked':'Hãy cho phép cửa sổ bật lên hoặc đăng nhập bằng email.',
  'auth/account-exists-with-different-credential':'Hãy dùng phương thức đăng nhập ban đầu của email này.',
  'auth/operation-not-allowed':'Phương thức đăng nhập chưa được bật.',
  'resource-exhausted':'Đã hết hạn mức Firebase. Hãy xuất bản lưu để dự phòng.',
  'invalid-save':'Dữ liệu chưa hợp lệ. Hãy xuất JSON để kiểm tra.',
  'conflict':'Có tiến độ khác trên máy chủ. Chọn Giữ cả hai để tách bản đang chơi.',
  'limit':'Nhân vật này đã dùng hết 5 lượt trắc. Bạn có thể nhập đạo với kết quả hiện tại.',
  'changed':'Dữ liệu đã đổi. Tải lại danh sách trước khi xóa.',
  'offline':'Đang ngoại tuyến. Dữ liệu chờ đồng bộ.',
  'blocked':'Bộ nhớ trình duyệt bị khóa hoặc đầy. Hãy xuất JSON dự phòng.'
 })[e?.code]||'Không thể kết nối Firebase. Kiểm tra mạng và thử lại.'
 function fail(code){throw Object.assign(Error(code),{code})}
 function notify(text,bad=false){
  message=text
  const node=$('cloudNote')
  if(node){node.textContent=text;node.style.color=bad?'#ffb391':''}
  syncLabel(bad?'Chưa đồng bộ':account?account.queue.size?'Chờ lưu':'Đã kết nối':'Tài khoản',bad)
 }
 function status(a){
  if(!current(a))return
  if(a.conflict)return notify(error({code:'conflict'}),true)
  if(a.failure)return notify(a.failure,true)
  if(a.diskError)return notify(error({code:'blocked'}),true)
  if(a.queue.size)return notify(navigator.onLine===false?'Đã lưu tạm trên máy · chờ mạng':'Đã lưu tạm · chờ đồng bộ')
  notify(a.last?'Đã đồng bộ · '+a.last.toLocaleTimeString('vi-VN'):'Đã tải từ Firebase')
  syncLabel('Đã đồng bộ')
 }
 function decode(raw){
  try{
   const rows=unpackGame(raw)
   if(rows.length!==1)fail('invalid-save')
   return rows[0]
  }catch{fail('invalid-save')}
 }
 function readRow(doc){
  const data=doc.data(),row=decode(typeof data.save==='string'?data.save:
   JSON.stringify(Object.fromEntries(Object.entries(data.save).map(([k,v])=>[k,JSON.parse(v)]))))
  if(doc.id!==id(row.name)||!data.rev||typeof data.rev!=='string')fail('invalid-save')
  return {row,rev:data.rev}
 }
 function noteKey(s){return [s.l,s.q,s.dead,s.rebirth,s.fail,s.sky?.i,s.sky?.storms,s.mind?.round].join('|')}
 function fingerprint(s){
  const {at,t,...game}=s
  return JSON.stringify(game)
 }
 function record(s,force=false){
  const a=account
  if(!current(a)||!s||s.bot)return
  const name=s.name,key=noteKey(s),important=a.keys[name]!==key
  const running=!!auto&&S===s,stopped=a.running===name&&!running
  const milestone=[s.l,s.dead,s.rebirth].join('|')
  const urgent=force||stopped||!a.revs[name]&&!a.queue.has(name)||
   (running?a.milestones[name]!==milestone:important)
  if(S===s)a.running=running?name:null
  a.keys[name]=key;a.milestones[name]=milestone
  const signature=fingerprint(s),prev=a.queue.get(name)
  if(a.signatures[name]===signature){
   if(prev&&urgent)flush()
   return
  }
  a.signatures[name]=signature
  const raw=JSON.stringify(s)
  if(!prev)a.since??=Date.now()
  const item={name,save:raw,base:a.revs[name]||null,rev:nonce(),slot:prev?.slot||prefix(a)+nonce()}
  a.queue.set(name,item)
  journal(a,item)
  status(a)
  if(urgent||a.diskError)flush()
 }
 function journal(a,item){
  try{localStorage.setItem(item.slot,JSON.stringify(item));a.diskError=false}
  catch{a.diskError=true}
 }
 function clearSlot(item){
  try{if(JSON.parse(localStorage.getItem(item.slot))?.rev===item.rev)localStorage.removeItem(item.slot)}catch{}
 }
 async function commit(a,item){
  const target=ref(a,item.name)
  await api.runTransaction(fs,async tx=>{
   const snap=await tx.get(target)
   if(!current(a))fail('changed')
   if(snap.exists()&&snap.data().rev===item.rev)return
   if(snap.exists()?snap.data().rev!==item.base:item.base!==null)fail('conflict')
   const next=Object.fromEntries(Object.entries(JSON.parse(item.save)).map(([k,v])=>[k,JSON.stringify(v)]))
   const meta={rev:item.rev,updatedAt:api.serverTimestamp()},old=snap.data()?.save
   if(!old||typeof old==='string')tx.set(target,{...meta,save:next})
   else{
    const patch={...meta}
    for(const key of new Set([...Object.keys(next),...Object.keys(old)])){
     if(!/^[a-zA-Z][a-zA-Z0-9_]*$/.test(key))fail('invalid-save')
     if(next[key]!==old[key])patch['save.'+key]=Object.hasOwn(next,key)?next[key]:api.deleteField()
    }
    tx.update(target,patch)
   }
  })
  if(!current(a))return
  a.revs[item.name]=item.rev;a.last=new Date()
  rank352.change(a,JSON.parse(item.save))
  const latest=a.queue.get(item.name)
  if(latest===item){a.queue.delete(item.name);clearSlot(item)}
  else if(latest){latest.base=item.rev;journal(a,latest)}
 }
 async function flush(){
  const a=account
  if(!current(a)||a.conflict)return false
  if(a.sending){a.again=true;return a.sending}
  a.sending=(async()=>{
   try{
    if(navigator.onLine===false&&a.queue.size)fail('offline')
    a.failure=''
    do{
     a.again=false
     for(const name of [...a.queue.keys()]){
     if(!current(a))return false
     const item=a.queue.get(name)
     if(!item)continue
     try{await commit(a,item)}
     catch(e){if(e.code==='conflict'&&current(a)){a.conflict=item.name;auto=0;const el=$('fork35');if(el)el.hidden=false}throw e}
     }
    }while(a.again&&a.queue.size)
    a.since=a.queue.size?Date.now():null
    return !!current(a)
   }catch(e){if(current(a))a.failure=error(e);return false}
   finally{status(a)}
  })()
  try{return await a.sending}finally{a.sending=null}
 }
 function unique(name,db){
  let copy=name,i=1
  while(Object.hasOwn(db,copy)){const tail=' ('+(++i)+')';copy=name.slice(0,20-tail.length)+tail}
  return copy
 }
 async function fork(){
  const a=account,name=a?.conflict
  if(!name||a.working||!confirm('Giữ nguyên bản trên máy chủ và lưu tiến độ máy này thành nhân vật mới?'))return
  a.working=true
  try{
   const snap=await api.getDocFromServer(ref(a,name))
   if(!current(a))return
   const remote=snap.exists()?readRow(snap):null
   const item=a.queue.get(name),local=DB[name],copy=unique(name,DB)
   a.queue.delete(name);delete DB[name];delete a.revs[name];delete a.signatures[name];delete a.milestones[name]
   if(remote){DB[name]=remote.row;a.revs[name]=remote.rev;a.keys[name]=noteKey(remote.row)}
   local.name=copy;DB[copy]=local;a.conflict=null;a.failure=''
   record(local,true)
   if(!a.diskError)clearSlot(item)
   draw();await flush()
  }catch(e){notify(error(e),true)}finally{a.working=false}
 }
 function recover(a,db){
  const waiting=[]
  try{
   for(let i=0;i<localStorage.length;i++){
    const slot=localStorage.key(i)
    if(slot?.startsWith(prefix(a)))waiting.push(slot)
   }
  }catch{a.diskError=true}
  for(const slot of waiting){
   const item=JSON.parse(localStorage.getItem(slot))
   if(!item||slot!==item.slot||!item.rev)fail('invalid-save')
   const s=decode(item.save),name=s.name
   if(name!==item.name)fail('invalid-save')
   if(a.revs[name]===item.rev){clearSlot(item);continue}
   if(a.queue.has(name)||item.base!==(a.revs[name]||null)){
    s.name=unique(name,db);item.name=s.name;item.base=null;item.save=JSON.stringify(s)
    a.recovered=true
   }
   db[s.name]=s;a.queue.set(s.name,item);a.keys[s.name]=noteKey(s)
  }
 }
 function setRoll(a,data){
  a.drafts=data?.drafts||[]
 }
 function resume(){
  if(account)useDraft392(account.drafts.find(d=>d.name===who))
 }
 async function rollCloud(){
  const a=account,name=who
  if(!current(a)||a.rolling||!name||S)return
  a.rolling=true
  try{
   const result=destiny38.rollNew()
   const quota=await api.runTransaction(fs,async tx=>{
    const target=profile(a),snap=await tx.get(target),data=quotaData(snap.data()),now=Date.now()
    if(!current(a)||who!==name)fail('changed')
    const prev=budget392(data.drafts.find(d=>d.name===name),now)
    if(prev.count>=5){setRoll(a,data);fail('limit')}
    const entry={name,roll:result,count:prev.count+1,end:prev.end||now+86400000}
    // Preserve every unfinished draft, including another device's latest roll.
    const q={drafts:[entry,...data.drafts.filter(d=>d.name!==name)]}
    tx.set(target,{draftJSON:JSON.stringify(q.drafts),updatedAt:api.serverTimestamp()},{merge:true})
    return q
   })
   if(current(a))setRoll(a,quota)
  }catch(e){if(current(a))alert(error(e))}
  finally{a.rolling=false;if(current(a))draw()}
 }
 function quotaData(data={}){
  const drafts=JSON.parse(data.draftJSON||'[]')
  if(!Array.isArray(drafts))fail('invalid-save')
  return {...data,drafts:drafts.map(d=>{
   const r=d.roll.r,parts=d.roll.e.map(x=>[...EL,...DI].find(v=>v[0]===x[0]))
   if(!Number.isInteger(r)||!ROOT[r]||parts.length!==ROOT[r][4]||parts.some(x=>!x))fail('invalid-save')
   return {name:d.name,...budget392(d),roll:{r,e:parts,seed38:destiny38.seed(d.roll,d.name)}}
  })}
 }
 function reset(){
  rank352.stop()
  auto=0;S=F=E=roll=null;who=view='';tab='map';n=0;allowance={count:0,end:0};account=null
  DB=guestDB
 }
 async function connect(u){
  const token=++epoch
  if(!account&&mode==='guest')guestDB=DB
  reset();user=u;authBusy=false;message=''
  if(!u){mode='login';syncLabel('Chưa đăng nhập');draw();return}
  mode='loading';draw()
  const a={uid:u.uid,revs:blank(),keys:blank(),signatures:blank(),milestones:blank(),queue:new Map()}
  try{
   const [docs,prof]=await Promise.all([api.getDocsFromServer(api.collection(fs,'users',u.uid,'characters')),api.getDocFromServer(profile(a))])
   if(token!==epoch||auth.currentUser?.uid!==u.uid)return
   const db=blank()
   docs.forEach(doc=>{
    const {row,rev}=readRow(doc)
    db[row.name]=row;a.revs[row.name]=rev;a.keys[row.name]=noteKey(row)
   })
   setRoll(a,quotaData(prof.data()))
   recover(a,db)
   for(const s of Object.values(db)){
    a.signatures[s.name]=fingerprint(s)
    a.milestones[s.name]=[s.l,s.dead,s.rebirth].join('|')
   }
   account=a;DB=db;mode='account'
   rank352.start(auth.app,a)
   draw();status(a)
   if(a.recovered)alert('Có tiến độ chờ lưu khác phiên bản trên máy chủ. Đã giữ cả hai bản trong danh sách.')
   if(a.queue.size)flush()
  }catch(e){
   if(token!==epoch)return
   mode='failed';message=error(e);syncLabel('Chưa kết nối',true);draw()
  }
 }
 async function start(){
  if(!hosted)return
  if(mode==='guest')guestDB=DB
  const token=++epoch
  mode='loading';message='';draw()
  try{
   if(!api){
    const cdn='https://www.gstatic.com/firebasejs/11.10.0/firebase-'
    const [app,authLib,storeLib]=await Promise.all(['app','auth','firestore'].map(x=>import(cdn+x+'.js')))
    if(token!==epoch)return
    const project=app.initializeApp(cfg)
    api={...authLib,...storeLib}
    auth=api.getAuth(project);fs=api.getFirestore(project)
   }
   if(token!==epoch)return
   stopWatch?.();stopWatch=api.onAuthStateChanged(auth,connect)
  }catch(e){
   if(token!==epoch)return
   mode='failed';message=error(e);draw()
  }
 }
 function guest(){
  if(account||authBusy)return
  ++epoch;stopWatch?.();stopWatch=null
  reset();user=null;mode='guest';message='';syncLabel('Lưu trên máy');draw()
 }
 async function sign(kind){
  if(authBusy||mode!=='login')return
  const email=$('email35').value.trim(),password=$('pass35').value
  if(kind!=='google'&&!$('email35').reportValidity())return
  if(kind==='new'&&password.length<8)return notify(error({code:'auth/weak-password'}),true)
  if(kind==='new'&&!confirm('Tạo tài khoản bằng email '+email+'?'))return
  authBusy=true;notify('Đang kết nối…')
  try{
   if(kind==='google')await api.signInWithPopup(auth,new api.GoogleAuthProvider())
   else if(kind==='reset'){
    await api.sendPasswordResetEmail(auth,email)
    notify('Nếu tài khoản tồn tại, hãy kiểm tra thư đặt lại mật khẩu và mục thư rác.')
   }else if(kind==='new')await api.createUserWithEmailAndPassword(auth,email,password)
   else await api.signInWithEmailAndPassword(auth,email,password)
  }catch(e){notify(error(e),true)}
  finally{authBusy=false}
 }
 async function leave(){
  if(signingOut||account?.working||account?.rolling)return
  signingOut=true
  try{
   if(S)logout()
   if(account&&!await flush()){
    if(!confirm('Chưa đồng bộ được. Bản chờ lưu chỉ nằm trên thiết bị này. Bạn nên xuất JSON trước. Vẫn đăng xuất?'))return
   }
   await rank352.stop()
   await api.signOut(auth)
  }catch(e){notify(error(e),true)}
  finally{signingOut=false;draw()}
 }
 async function reload(){
  const a=account
  if(S||who||a?.working||a?.rolling)return
  if(a&&!await flush())return
  if(!S&&!who&&current(a)&&!a.queue.size)connect(auth.currentUser)
 }
 async function remove(name){
  const a=account
  if(!current(a)||a.working||S||!confirm('Xóa vĩnh viễn '+name+' trên Firebase và các thiết bị đồng bộ?'))return
  a.working=true;draw()
  try{
   if(!await flush())return
   const updated=await api.runTransaction(fs,async tx=>{
    const target=ref(a,name),snap=await tx.get(target)
    if(!current(a)||!snap.exists()||snap.data().rev!==a.revs[name])fail('changed')
    const userDoc=profile(a),data=quotaData((await tx.get(userDoc)).data())
    const drafts=data.drafts.filter(d=>d.name!==name)
    if(drafts.length!==data.drafts.length)tx.update(userDoc,{draftJSON:JSON.stringify(drafts)})
    tx.delete(target)
    return {...data,drafts}
   })
   if(current(a)){setRoll(a,updated);delete DB[name];delete a.keys[name];delete a.revs[name];delete a.signatures[name];delete a.milestones[name];rank352.change(a,null,name)}
  }catch(e){alert(error(e))}
  finally{a.working=false;if(current(a))draw()}
 }
 function addRows(rows){
  const a=account
  if(!current(a))return
  for(const row of rows){
   row.name=unique(row.name,DB);DB[row.name]=row;record(row)
  }
  draw();flush()
 }
 function migrate(){
  if(!current(account)||S||who)return
  try{
   const rows=unpackGame(JSON.stringify({game:'PLTS',entries:Object.values(guestDB)}))
   if(confirm('Sao chép '+rows.length+' nhân vật trên máy vào '+user.email+'? Giữ bản cũ trên máy. Tên trùng sẽ được thêm số.'))addRows(rows)
  }catch{alert('Không đọc được một số nhân vật. Hãy xuất và nạp JSON riêng cho từng nhân vật.')}
 }
 function controls(){
  if(!account)return ''
  return '<div class="sync35"><span id="cloudNote" role="status">'+esc(message)+'</span><button onclick="cloud35.flush()">Lưu ngay</button><button class="g" id="fork35" '+(account.conflict?'':'hidden')+' onclick="cloud35.fork()">Giữ cả hai</button></div>'
 }
 function screen(){
  const note='<p role="status" id="cloudNote">'+esc(message)+'</p>'
  if(mode==='guest')return (hosted?'<button class="g" onclick="cloud35.start()">Đăng nhập để đồng bộ</button>':'<div class="card"><b>Bản offline · lưu trên máy</b><br><a href="https://songuyenca.github.io/pham-lo-truong-sinh/?v=47">Mở bản online để đăng nhập</a>. Dùng Xuất bản lưu để chuyển nhân vật.</div>')+loginView()
  if(mode==='failed'||mode==='loading')return '<section class="card access35"><h2>'+(mode==='failed'?'Chưa tải được tài khoản':user?'Đang tải nhân vật…':'Đang kết nối Firebase…')+'</h2>'+note+'<button onclick="cloud35.start()">Thử lại</button>'+(user?'<button onclick="cloud35.leave()">Đăng xuất</button>':'')+'<button onclick="cloud35.guest()">Chơi trên máy</button></section>'
  if(mode==='account'){
   if(account.working)return '<div class="card">Đang cập nhật nhân vật…</div>'
   return '<section class="card access35"><small>TÀI KHOẢN · FIREBASE</small><h2>'+esc(user.email||user.displayName||'Đạo hữu')+'</h2>'+controls()+'<button onclick="cloud35.reload()">Tải lại từ máy chủ</button><button onclick="cloud35.leave()">Đăng xuất tài khoản</button>'+(Object.keys(guestDB).length?'<p>Có '+Object.keys(guestDB).length+' nhân vật lưu riêng trên trình duyệt này.</p><button class="g" onclick="cloud35.migrate()">Sao chép nhân vật lên Firebase</button>':'')+'</section>'+loginView()
  }
  return `<section class="card access35">
   <small>PHÀM LỘ TRƯỜNG SINH　·　V47</small>
   <h2>Đăng nhập</h2>
   <p>Tiếp tục tu luyện trên điện thoại và máy tính.</p>
   <button class="google35" onclick="cloud35.sign('google')">Đăng nhập bằng Google</button>
   <div class="or35">hoặc dùng email</div>
   <form onsubmit="event.preventDefault();cloud35.sign('email')">
   <label>Email<input id="email35" type="email" autocomplete="email" placeholder="ten@example.com" required></label>
   <label>Mật khẩu<input id="pass35" type="password" autocomplete="current-password" placeholder="Tài khoản mới cần ít nhất 8 ký tự" required></label>
   <div class="actions"><button class="g" type="submit">Đăng nhập</button><button type="button" onclick="cloud35.sign('new')">Đăng ký</button></div>
   <button class="sub" type="button" onclick="cloud35.sign('reset')">Quên mật khẩu?</button></form>
   ${note}
   <hr><button onclick="cloud35.guest()">Chơi trên máy</button><button onclick="location.hash='linh-canh'">Xem 9 cảnh giới</button><button onclick="location.hash='#than-thong'">Xem thần thông</button><button onclick="location.hash='#do-giam'">Đồ giám 12 trùm</button><button onclick="location.hash='#dong-hanh'">Đồ giám đồng hành</button>
   <p><small>Nhân vật cũ vẫn ở trên máy. Đăng nhập rồi chọn sao chép để đồng bộ.</small></p>
  </section>`
 }
 if(hosted){
  setInterval(()=>{
   const a=account
   if(!a?.queue.size||a.sending)return
   if(Date.now()-(a.since??0)>=(a.running?300000:180000)){
    a.since=Date.now();flush()
   }
  },10000)
  addEventListener('online',()=>{if(account)flush();else if(mode==='failed')start()})
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&account)flush()})
  addEventListener('pagehide',()=>{if(account)flush()})
 }
 return {start,guest,sign,leave,screen,controls,record,flush,remove,addRows,migrate,reload,rollCloud,resume,fork,get active(){return !!account},get identity(){return account}}
})()
