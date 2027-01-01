// Isolated Firebase emulators on localhost, Chromium and a local copy of the three SDK modules.
const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict')
const html=fs.readFileSync('index.html','utf8').replace('app.initializeApp(cfg)',"app.initializeApp({projectId:'demo-plts',apiKey:'test-only',appId:'test-app'})")
 .replace('const db=api.getDatabase(app,url)',"const db=api.getDatabase(app,'https://demo-plts-default-rtdb.firebaseio.com');api.connectDatabaseEmulator(db,'127.0.0.1',9000);window.rt={api,db}")
 .replace('return {start,stop,work,activity','window.watches=()=>[...state.listeners.keys(),...(state.readers||[]).map(()=>"young")];return {start,stop,work,activity')
 .replace('fs=api.getFirestore(project)',"fs=api.getFirestore(project);api.connectAuthEmulator(auth,'http://127.0.0.1:9098',{disableWarnings:true});api.connectFirestoreEmulator(fs,'127.0.0.1',8087);window.test35={api,auth,fs}")
assert(html.includes('connectAuthEmulator'))
const email='dao'+Date.now()+'@example.test'
const button=(p,name)=>p.getByRole('button',{name,exact:true}).first().click()
async function test(){
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--no-sandbox','--disable-gpu','--no-proxy-server']})
 let p
 try{
 const freshPage=async (mobile=false)=>{
  const page=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1280,height:850},isMobile:mobile})
  const cdp=await page.context().newCDPSession(page)
  await cdp.send('Browser.setPermission',{permission:{name:'loopback-network'},setting:'granted',origin:'http://127.0.0.1:8181',browserContextId:(await cdp.send('Target.getTargetInfo')).targetInfo.browserContextId}).catch(()=>{})
  page.setDefaultTimeout(18000)
  page.on('pageerror',e=>console.log('Browser error',e.message))
  page.on('console',m=>{if(m.type()==='error')console.log('Console',m.text().slice(0,420))})
  page.on('dialog',d=>{console.log('Dialog',d.message().slice(0,100));d.accept()})
  await page.route('**/*',r=>{
   const url=new URL(r.request().url())
   if(url.hostname==='127.0.0.1'&&url.port==='8181'){
    if(url.pathname==='/')return r.fulfill({body:html,contentType:'text/html'})
    if(url.pathname.startsWith('/art/'))return r.fulfill({path:'.'+url.pathname})
   }
   if(url.hostname==='www.gstatic.com'&&/firebase-(app|auth|firestore|database)\.js$/.test(url.pathname))return r.fulfill({path:process.env.SDK_DIR+'/'+url.pathname.split('/').pop(),contentType:'text/javascript',headers:{'Access-Control-Allow-Origin':'*'}})
   if(url.hostname==='127.0.0.1'&&['9098','8087','9000'].includes(url.port))return r.continue()
   return r.abort()
  })
  await page.goto('http://127.0.0.1:8181/')
  return page
 }
 async function login(page,register=false,mail=email){
  await page.locator('#email35').fill(mail);await page.locator('#pass35').fill('demo-only-35')
  assert.equal(await page.inputValue('#email35'),mail);assert.equal(await page.inputValue('#pass35'),'demo-only-35')
  await button(page,register?'Đăng ký':'Đăng nhập')
  await page.waitForFunction(()=>cloud35.active)
 }
 const sync=async page=>{assert(await page.evaluate(()=>cloud35.flush()))}
 const create=async(page,name)=>{
  await page.fill("#who",name);await button(page,'Vào game');await button(page,'Trắc linh căn')
  await page.waitForSelector("#home36")
  const rolls=await page.evaluate(()=>n)
  const birth=await page.evaluate(()=>[roll.seed38,destiny38.build(roll,who).amounts])
  assert(birth[0]>0)
  assert(await page.isVisible('.destiny38'))
  await page.selectOption('#home36','3')
  assert.equal(await page.evaluate(()=>n),rolls)
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  await button(page,'Nhập đạo');await page.waitForFunction(()=>!!S)
  assert.equal(await page.evaluate(()=>S.origin36),3)
  assert.deepEqual(await page.evaluate(()=>[S.seed38,destiny38.build(S).amounts]),birth)
  await page.click('#road37')
  assert.equal(await page.innerText('#title37'),name+' Tiên Lộ')
  assert.match(await page.innerText('#story37'),/16 tuổi.*Luyện Khí tầng 1/s)
  assert(await page.evaluate(()=>document.querySelector('#book37').scrollWidth<=innerWidth))
  await page.click('[aria-label="Đóng Tiên Lộ"]')
 }
 p=await freshPage(true);await p.waitForSelector('#email35')
 await button(p,'Chơi trên máy');await create(p,'Khách')
 await button(p,'Đăng xuất');await button(p,'Đăng nhập để đồng bộ')
 await login(p,true);assert.equal(await p.evaluate(()=>Object.keys(DB).length),0)
 await button(p,'Sao chép nhân vật lên Firebase');await sync(p)
 await create(p,'Sơn')
 await p.click('.news39')
 assert(await p.isVisible('.dyn39'))
 assert.equal(await p.locator('.dyn39 details').count(),6)
 await p.locator('.dyn39 section button').last().click()
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=390&&S.world39.recent.length===1))
 await p.click('.close')
 await p.evaluate(()=>{E=4;choose(0);draw()});await sync(p)
 await button(p,'Động phủ');await button(p,'Bế quan 6 tháng');await sync(p)
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=390))
 assert.deepEqual(await p.evaluate(()=>watches()),[])
 assert.equal(await p.locator("#count352").innerText(),"● Online")
 await p.click('#bar352 button');await p.waitForSelector('#list352 summary');await p.click('#list352 summary');assert.equal(await p.locator('#list352 summary').count(),2);await p.screenshot({path:'/tmp/rank352.png'});await p.click('[aria-label="Đóng bảng"]')
 await p.waitForFunction(()=>!watches().length)
 await p.evaluate(()=>{logout();enter('Khách');draw()})
 await p.click('#bar352 button')
 await p.waitForFunction(()=>document.querySelector('#place352').textContent==='#2')
 assert.match(await p.locator('summary.self352').innerText(),/Khách.*Bạn/s)
 assert.match(await p.locator('summary.self352').innerText(),/Online/)
 assert.match(await p.locator('#list352 summary').first().innerText(),/Offline/)
 await p.screenshot({path:'/tmp/second353.png'})
 await p.click('[aria-label="Đóng bảng"]')
 await p.evaluate(()=>{logout();enter('Sơn');draw()});await sync(p)
 const uid=await p.evaluate(()=>test35.auth.currentUser.uid)
 console.log('Guest migration, password registration and character save passed')
 const q=await freshPage();await login(q)
 assert.equal(await q.evaluate(()=>DB['Sơn'].origin36),3)
 assert.deepEqual(await q.evaluate(()=>DB['Sơn'].world39),await p.evaluate(()=>DB['Sơn'].world39))
 assert(await q.evaluate(()=>!dynasty39.live(DB['Sơn'])))
 const fate=()=>[DB['Sơn'].seed38,destiny38.build(DB['Sơn']).amounts]
 assert.deepEqual(await q.evaluate(fate),await p.evaluate(fate))
 assert(await q.evaluate(()=>life37.render(DB['Sơn']).includes('kiếm đã gãy')))
 assert.equal(await q.evaluate(()=>DB['Sơn'].c.sit),1)
 await q.fill('#who','Đổi tên');await button(q,'Vào game')
 assert.equal(await q.evaluate(()=>n),0)
 await button(q,'← Quay lại đăng nhập')
 await q.evaluate(()=>{enter('Sơn');draw();sit();draw()});await sync(q)
 await q.evaluate(()=>{logout();enter('Khách');draw()})
 await p.click("#count352")
 await p.waitForFunction(()=>document.querySelector('#count352').textContent.endsWith('2'))
 await q.evaluate(()=>{logout();enter('Sơn');draw()})
 await p.waitForFunction(()=>document.querySelector('#count352').textContent.endsWith('1'))
 await p.click('[aria-label="Đóng bảng"]')
 await p.evaluate(()=>{sit();draw()})
 assert.equal(await p.evaluate(()=>cloud35.flush()),false)
 await button(p,'Giữ cả hai');await p.waitForFunction(()=>S.name==='Sơn (2)');await sync(p)
 // Restore a v35.4 document from the same character, then migrate on the next change.
 await p.evaluate(async()=>{
  const {api,fs,auth}=test35
  const ref=api.doc(fs,'users',auth.currentUser.uid,'characters','c-'+encodeURIComponent('Sơn'))
  const {save}= (await api.getDocFromServer(ref)).data()
  if(typeof save!=='object')throw Error('Expected v35.5 document')
  const raw=JSON.stringify(Object.fromEntries(Object.entries(save).map(([k,v])=>[k,JSON.parse(v)])))
  await api.updateDoc(ref,{save:raw})
 })
 await p.reload();await p.waitForFunction(()=>cloud35.active)
 assert.equal(await p.evaluate(()=>Object.keys(DB).length),3)
 console.log('Separate rolls, 2 clients, conflict recovery and remembered login passed')
 await p.evaluate(()=>{enter('Sơn');draw()})
 await p.context().setOffline(true)
 await p.evaluate(()=>{sit();draw()})
 assert.equal(await p.evaluate(()=>cloud35.flush()),false)
 await p.context().setOffline(false);await sync(p)
 assert(await p.evaluate(async()=>{
  const {api,fs,auth}=test35
  const ref=api.doc(fs,'users',auth.currentUser.uid,'characters','c-'+encodeURIComponent('Sơn'))
  const {save}= (await api.getDocFromServer(ref)).data()
  return typeof save==='object'&&JSON.parse(save.name)===S.name&&JSON.parse(save.m)===S.m
 }))
 console.log('Legacy Firestore string migration passed')
 await button(p,'Đăng xuất tài khoản');await p.waitForSelector('#email35')
 await login(p,true,'khac'+email)
 assert.equal(await p.evaluate(()=>Object.keys(DB).length),0)
 assert.equal(await p.evaluate(async uid=>{const {api,fs}=test35;try{await api.getDocsFromServer(api.collection(fs,'users',uid,'characters'));return 'allowed'}catch(e){return e.code}},uid),'permission-denied')
 await create(p,'Mộc');await sync(p)
 await p.click('#count352')
 await p.waitForSelector('#list352 .row352:nth-child(2)')
 assert.equal(await p.locator('#list352 .row352').count(),2)
 assert.deepEqual(await p.evaluate(()=>watches()),['online'])
 await p.click('#all352')
 await p.waitForFunction(()=>document.querySelectorAll("#list352 summary").length===4)
 assert.equal(await p.locator('#list352 summary').count(),4)
 assert((await p.locator('#list352 summary').first().innerText()).includes('Sơn'))
 assert.equal(await p.evaluate(async uid=>{
  const {api,db}=rt
  const forbidden=[['heroRanks/'+uid,null],['heroRanks/'+test35.auth.currentUser.uid+'/c-M%E1%BB%99c/level',99],['ranks/'+uid,null],['ranks/'+test35.auth.currentUser.uid+'/level',99],['ranks/'+test35.auth.currentUser.uid+'/email','leak'],['online/'+uid+'/fake',{name:'fake',time:api.serverTimestamp(),level:1,activity:1,mode:'active'}]]
  for(const [key,v] of forbidden){
   try{await api.set(api.ref(db,key),v);return key}catch(e){if(!/permission/i.test(String(e)))throw e}
  }
  return 'denied'
 },uid),'denied')
 await q.close()
 await p.waitForFunction(()=>document.querySelector('#count352').textContent.endsWith('1'))
 assert.equal(await p.locator('#list352 summary').count(),4)
 console.log('Two accounts, rank order, invalid writes, session disconnect passed')
 // A real successful gate, then a better result and an attempted regression.
 await p.evaluate(()=>{
  S.l=12;S.x=need();S.m=125;S.hp=hpMax();S.q=6;S.i.tc=1;S.tox=0
  const rnd=Math.random
  try{Math.random=()=>0;up()}finally{Math.random=rnd}
  if(S.l!==13||S.ages354[13]!==317)throw Error('No breakthrough recorded')
  draw()
 })
 await sync(p)
 await p.click('#young354')
 await p.waitForFunction(()=>document.querySelector('.medal354')?.innerText.includes('26 tuổi 5 tháng'))
 assert.deepEqual(await p.evaluate(()=>watches()),Array(8).fill('young'))
 assert.equal(await p.locator('.medal354').count(),80)
 await p.evaluate(async()=>{
  const {api,db}=rt,ref=api.ref(db,'youngest/13/'+test35.auth.currentUser.uid)
  await api.set(ref,{name:'Thử',score:290,yearOnly:false})
  for(const v of [null,{name:'Khác',score:291,yearOnly:false},{name:'Sai',score:100,yearOnly:false}]){
   let denied=false
   try{await api.set(ref,v)}catch(e){denied=/permission/i.test(String(e))}
   if(!denied)throw Error('rules')
  }
 })
 await p.waitForFunction(()=>document.querySelector('.medal354')?.innerText.includes('24 tuổi 2 tháng'))
 for(let i=0;i<10;i++){
  const t=await freshPage()
  await login(t,true,'test'+i+email)
  await t.waitForFunction(()=>!!window.rt)
  await t.evaluate(async i=>{
   const {api,db}=rt
   await Promise.all(gates354.map(level=>api.set(api.ref(db,'youngest/'+level+'/'+test35.auth.currentUser.uid),
    {name:'Test '+i,score:([289,270,320][i]??320+Math.floor(i/3)),yearOnly:false})))
  },i)
  await t.close()
 }
 await p.waitForFunction(()=>document.querySelector('.medal354')?.innerText.includes('Test 1'))
 await p.waitForFunction(()=>document.querySelector('.podium354 b')?.innerText==='Test 1'&&!document.querySelector('.podium354').innerText.includes('Chưa có')&&document.querySelector('.podium354').innerText.includes('Test 8'))
 const winners=await p.locator('.podium354').first().locator('b').allTextContents()
 assert.deepEqual(winners.slice(0,3),['Test 1','Test 0','Thử · Bạn'])
 assert.equal(new Set(winners).size,10)
 assert(!winners.includes('Test 9'))
 await p.waitForFunction(()=>[...document.querySelectorAll('.medal354 b')].every(b=>!['Chưa có','Đang tải…'].includes(b.innerText)))
 for(const box of await p.locator('.podium354').all())assert.equal(new Set(await box.locator('b').allTextContents()).size,10)
 await p.screenshot({path:'/tmp/medals.png'})
 await p.click('[aria-label="Đóng bảng"]')
 await p.waitForFunction(()=>watches().length===0)
 console.log('Youngest 10 of 11 accounts, live gate, best-only rules passed')
 console.log('Offline retry, logout, isolated accounts and cross-user denial passed')
 // Existing account, two new names, independent windows and server enforcement.
 await p.close()
 p=await freshPage(true)
 await login(p,false,'khac'+email)
 const old=await p.evaluate(()=>[DB['Mộc'].l,DB['Mộc'].m,DB['Mộc'].seed38])
 const draft=async(page,name)=>{
  await page.fill('#who',name);await button(page,'Vào game')
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 }
 const spend=async(page,i)=>{
  await button(page,i===1?'Trắc linh căn':'Trắc lại')
  await page.waitForFunction(k=>n===k&&!cloud35.identity.rolling,i)
 }
 await draft(p,'Mới')
 assert(await p.evaluate(()=>n===0&&!roll))
 for(let i=1;i<=5;i++)await spend(p,i)
 assert(await p.getByRole('button',{name:'Trắc lại',exact:true}).isDisabled())
 const saved=await p.evaluate(()=>[allowance.end,roll.seed38])
 await button(p,'← Quay lại đăng nhập')
 await draft(p,'Thêm')
 assert(await p.evaluate(()=>n===0&&!roll))
 for(let i=1;i<=4;i++)await spend(p,i)
 const other=await freshPage()
 await login(other,false,'khac'+email)
 await draft(other,'Thêm')
 assert.equal(await other.evaluate(()=>n),4)
 await Promise.all([spend(p,5),spend(other,5)])
 const seed=await p.evaluate(()=>roll.seed38)
 assert.equal(await other.evaluate(()=>roll.seed38),seed)
 await other.close()
 await p.selectOption('#home36','2')
 await button(p,'Nhập đạo')
 await p.waitForFunction(()=>S?.name==='Thêm');await sync(p)
 await p.reload();await p.waitForSelector('#who')
 await draft(p,'Mới')
 assert.deepEqual(await p.evaluate(()=>[allowance.end,roll.seed38]),saved)
 assert.equal(await p.evaluate(()=>n),5)
 await button(p,'Nhập đạo');await p.waitForFunction(()=>S?.name==='Mới');await sync(p)
 await p.reload();await p.waitForSelector('#who')
 assert.deepEqual(await p.evaluate(()=>[DB['Mộc'].l,DB['Mộc'].m,DB['Mộc'].seed38]),old)
 assert.deepEqual(await p.evaluate(()=>[DB['Mới'].seed38,DB['Thêm'].seed38,DB['Thêm'].origin36]),[saved[1],seed,2])
 console.log('v39.2: five rolls each, concurrent last roll, reload, three distinct saves passed')
 await p.evaluate(()=>{enter('Mới');draw();life40.meet(0,4);life40.config('goal',2);life40.config('months',12);life40.perform();draw()})
 await sync(p)
 await p.reload();await p.waitForSelector('#who')
 assert.deepEqual(await p.evaluate(()=>[DB['Mới'].path40.wis,DB['Mới'].npc[0].bond,DB['Mới'].path40.months]),[4,1,12])
 console.log('v40: relations and insight persisted on Firestore emulator')
 await p.evaluate(()=>{enter('Mới');sense41.select(3);S.hp=1;tab='son';F={n:'Sói yêu',a:5000,hp:9999,max:9999};fight('a');draw()})
 await sync(p)
 await p.reload();await p.waitForSelector('#who')
 assert.deepEqual(await p.evaluate(()=>[DB['Mới'].art41,DB['Mới'].trauma42,DB['Mới'].root42-DB['Mới'].m]),[3,24,36])
 console.log('v42: technique, wounds and root recovery persisted')
 }catch(e){if(p)console.log((await p.locator('body').innerText()).slice(0,400));throw e}
 finally{await browser.close()}
}
test().catch(e=>{console.error(e);process.exitCode=1})
