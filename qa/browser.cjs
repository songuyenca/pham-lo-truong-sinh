// Optional smoke test. Run in an isolated Playwright browser, with no personal storage.
const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
const {resolve}=require('node:path')
const assert=require('node:assert/strict')
async function test(){
 const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})
 try{
  for(const width of [390,1366]){
   const p=await browser.newPage({viewport:{width,height:860},hasTouch:width<500,isMobile:width<500,acceptDownloads:true})
   p.setDefaultTimeout(8000)
   const errors=[]
   p.on('pageerror',e=>errors.push(e.message))
   p.on('dialog',d=>d.accept())
   const click=name=>p.getByRole('button',{name,exact:true}).first()[width<500?'tap':'click']()
   async function snapshot(k){
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),'Overflow '+k)
    await p.screenshot({path:'test-'+width+'-'+k+'.png',fullPage:true})
   }
   await p.goto(pathToFileURL(resolve(process.argv[2]||'Pham-Lo-Truong-Sinh-v29.html')).href)
   await p.locator('#who').fill('Lữ khách')
   await click('Vào game');await click('Nữ');await click('Trắc linh căn');await click('Nhập đạo')
   await snapshot('map')
   await click('Động phủ');await click('Bế quan 6 tháng');await click('Lĩnh thưởng')
   await snapshot('garden')
   await click('Tàn đồ');await click('Giữ bình, lần theo dấu chân')
   await click('Tấn công');await click('Thủ & phản kích')
   await snapshot('duel')
   await p.reload()
   await click('Tiếp tục')
   await click('Kiếm quyết ×2,45')
   await snapshot('return')
   const download=p.waitForEvent('download')
   await click('Xuất bản lưu')
   assert.match((await download).suggestedFilename(),/\.json$/)
   assert.deepEqual(errors,[])
   await p.context().close()
   console.log(width,'passed')
  }
 }finally{await browser.close()}
}
test().catch(e=>{console.error(e);process.exitCode=1})
