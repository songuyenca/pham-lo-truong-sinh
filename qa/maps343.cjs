const assert=require('node:assert/strict'),fs=require('fs')
const {run}=require('./engine.cjs')(process.argv[2],true)
run("S=fresh('An',1,0,EL);S.l=30;S.q=13;S.sky={i:0}")
for(let i=0;i<42;i++){
 const realm=[23,24,29,30].includes(i)?'ma':'linh'
 const html=run('S.sky.i='+i+';worldMap()')
 const path='art/extra/world-'+realm+'.webp'
 const url=html.match(/<img src="([^"]+)"/)[1]
 if(url.startsWith('data:'))assert(Buffer.from(url.split(',')[1],'base64').equals(fs.readFileSync(path)))
 else assert.equal(url,path)
 const pins=[...html.matchAll(/left:(\d+)%;top:(\d+)%" onclick="routeFocus\((\d)\)">([^<]+)/g)]
 assert.equal(pins.length,3)
 pins.forEach(([,x,y,k,label],j)=>{
  assert.equal(+k,j)
  assert.equal(label,run('fields['+Number(realm==='ma')+']['+j+']'))
  assert(+x>=19&&+x<=81&&+y>10&&+y<90)
 })
}
console.log('42 story stages and both maps passed',process.argv[2])
