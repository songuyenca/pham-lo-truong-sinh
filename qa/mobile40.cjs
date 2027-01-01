// CHROME_PATH=/path/to/chromium node qa/mobile40.cjs
const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--no-sandbox','--disable-gpu']})
 try{
  const p=await b.newPage({viewport:{width:360,height:740},isMobile:true,hasTouch:true})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.setDefaultTimeout(5000)
  await p.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort())
  await p.goto('file://'+process.cwd()+'/index.html')
  const tap=name=>p.getByRole('button',{name,exact:true}).first().tap()
  const fits=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('.path40 button')].every(el=>el.getBoundingClientRect().right<=innerWidth+1)))
  for(const width of [320,360,390,430]){
   await p.setViewportSize({width,height:760})
   await p.evaluate(()=>{auto=0;view='';F=E=null;tab='map';S=fresh('Sơn Ca',0,0,EL.slice());S.hp=hpMax();draw()})
   await tap('Thần thức');await tap('Minh Tâm Quyết');await p.locator('.path40 summary').first().tap();await fits();assert(await p.evaluate(()=>S.art41===1))
   await tap('Nhân mạch');await p.locator('.path40 summary').first().tap();await fits()
   await tap('Thăm nhà · 3 tháng, 10 thạch')
   await tap('Tu luyện · Auto');await tap('Cảm ngộ')
   await p.locator('.path40 input').evaluate(el=>{el.value=36;el.dispatchEvent(new Event('change'))})
   await fits()
   assert(await p.locator('.warn40').count())
   await tap('Bế quan 36 tháng')
   assert(await p.evaluate(()=>S.m===39&&S.path40.wis===12))
   await tap('Nhân mạch');await tap('Mở thư nhà · +1 đan')
   assert(await p.evaluate(()=>S.i.tk===1))
   await p.locator('#road37').tap();await fits()
   await p.evaluate(()=>document.querySelector('#book37').close())
   await tap('Tu luyện · Auto');await tap('Lịch luyện');await fits()
   await tap('Xuất hành');assert(await p.evaluate(()=>!!F.field))
   await p.evaluate(()=>{S.hp=1;F.a=9999;F.trick=0;F.hp=9999;F.turn=0;fight('a');draw()})
   await fits();await tap('Dưỡng thương · 6 tháng');assert(await p.evaluate(()=>!wound42.active()&&S.hp===hpMax()))
   console.log(width,'passed')
  }
  assert.deepEqual(errors,[])
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
