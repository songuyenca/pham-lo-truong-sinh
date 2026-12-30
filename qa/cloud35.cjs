// Isolated Firebase emulators on localhost, Chromium and a local copy of the three SDK modules.
const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict')
const html=fs.readFileSync('index.html','utf8').replace('app.initializeApp(cfg)',"app.initializeApp({projectId:'demo-plts',apiKey:'test-only',appId:'test-app'})")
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
  page.setDefaultTimeout(9500)
  page.on('pageerror',e=>console.log('Browser error',e.message))
  page.on('console',m=>{if(m.type()==='error')console.log('Console',m.text().slice(0,420))})
  page.on('dialog',d=>{console.log('Dialog',d.message().slice(0,100));d.accept()})
  await page.route('**/*',r=>{
   const url=new URL(r.request().url())
   if(url.hostname==='127.0.0.1'&&url.port==='8181'){
    if(url.pathname==='/')return r.fulfill({body:html,contentType:'text/html'})
    if(url.pathname.startsWith('/art/'))return r.fulfill({path:'.'+url.pathname})
   }
   if(url.hostname==='www.gstatic.com'&&/firebase-(app|auth|firestore)\.js$/.test(url.pathname))return r.fulfill({path:process.env.SDK_DIR+'/'+url.pathname.split('/').pop(),contentType:'text/javascript',headers:{'Access-Control-Allow-Origin':'*'}})
   if(url.hostname==='127.0.0.1'&&['9098','8087'].includes(url.port))return r.continue()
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
  await button(page,'Nhập đạo');await page.waitForFunction(()=>!!S)
 }
 p=await freshPage(true);await p.waitForSelector('#email35')
 await button(p,'Chơi trên máy');await create(p,'Khách')
 await button(p,'Đăng xuất');await button(p,'Đăng nhập để đồng bộ')
 await login(p,true);assert.equal(await p.evaluate(()=>Object.keys(DB).length),0)
 await button(p,'Sao chép nhân vật lên Firebase');await sync(p)
 await create(p,'Sơn');await sync(p)
 await button(p,'Động phủ');await button(p,'Bế quan 6 tháng');await sync(p)
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=390))
 const uid=await p.evaluate(()=>test35.auth.currentUser.uid)
 console.log('Guest migration, password registration and character save passed')
 const q=await freshPage();await login(q)
 assert.equal(await q.evaluate(()=>DB['Sơn'].c.sit),1)
 await q.fill('#who','Đổi tên');await button(q,'Vào game')
 assert.equal(await q.evaluate(()=>n),1)
 await button(q,'← Quay lại đăng nhập')
 await q.evaluate(()=>{enter('Sơn');draw();sit();draw()});await sync(q)
 await p.evaluate(()=>{sit();draw()})
 assert.equal(await p.evaluate(()=>cloud35.flush()),false)
 await button(p,'Giữ cả hai');await p.waitForFunction(()=>S.name==='Sơn (2)');await sync(p)
 await p.reload();await p.waitForFunction(()=>cloud35.active)
 assert.equal(await p.evaluate(()=>Object.keys(DB).length),3)
 console.log('Shared rolls, 2 clients, conflict recovery and remembered login passed')
 await p.evaluate(()=>{enter('Sơn');draw()})
 await p.context().setOffline(true)
 await p.evaluate(()=>{sit();draw()})
 assert.equal(await p.evaluate(()=>cloud35.flush()),false)
 await p.context().setOffline(false);await sync(p)
 await button(p,'Đăng xuất tài khoản');await p.waitForSelector('#email35')
 await login(p,true,'khac'+email)
 assert.equal(await p.evaluate(()=>Object.keys(DB).length),0)
 assert.equal(await p.evaluate(async uid=>{const {api,fs}=test35;try{await api.getDocsFromServer(api.collection(fs,'users',uid,'characters'));return 'allowed'}catch(e){return e.code}},uid),'permission-denied')
 console.log('Offline retry, logout, isolated accounts and cross-user denial passed')
 }catch(e){if(p)console.log((await p.locator('body').innerText()).slice(0,400));throw e}
 finally{await browser.close()}
}
test().catch(e=>{console.error(e);process.exitCode=1})
