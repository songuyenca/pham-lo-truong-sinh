const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const {run,ctx,D,db,timers}=require('./engine.cjs')(process.argv[2],true)
let n=0
function ok(x){assert(run(x),x);n++}
function buttons(){
 const ui=D.app.innerHTML+' '+D.scene.innerHTML
 const b=[...ui.matchAll(/<button ([^>]*?)onclick="([^"]+)">([\s\S]*?)<\/button>/g)].map(m=>({title:m[3].replace(/<[^>]+>/g,'').trim(),code:m[2],disabled:m[1].includes('disabled')}))
 for(const a of b){new vm.Script(a.code);assert(!a.title.includes('undefined'))}
 return b
}
function tap(title){let b=buttons().find(v=>v.title.startsWith(title)&&!v.disabled);assert(b,'Missing '+title+JSON.stringify(buttons().map(b=>b.title)));run(b.code);n++}
function setup(cmd){run(cmd+';draw()');buttons()}
ctx.modeSeed=32;run('Math.random=()=>((modeSeed=Math.imul(modeSeed,1664525)+1013904223>>>0)/4294967296)')
run("$('who').value='Tán tu'")
tap('Vào game');tap('Nữ');tap('Trắc linh căn');tap('Nhập đạo')
ok("S.g==='nu'&&S.q===0&&S.npc.length===12")
tap('Động phủ');tap('Bế quan 6 tháng');tap('Gieo');tap('Thúc tới');tap('Luyện 90')
ok('S.c.drop===1&&S.master.tk===1')
tap('Bản đồ');tap('Lĩnh thưởng');tap('Lĩnh thưởng')
ok('S.q===2');if(run('S.firstPill'))tap('Lĩnh thưởng')
tap('Tàn đồ');tap('Giữ bình')
ok('F.elite&&!F.calm')
tap('Tấn công');tap('Thủ & phản')
ok('F.blocked&&F.focus===3')
tap('Đăng xuất');tap('Tiếp tục')
ok('F.elite&&F.focus===3&&intent()==="open"')
tap('Kiếm quyết')
for(let i=0;i<10&&run('!!F');i++)tap(run('intent()==="heavy"')?'Thủ':'Tấn công')
ok('S.marks===1&&S.chests===2')
tap('Tàn đồ');tap('2 Lôi');tap('2 Tụ Khí')
ok('!S.chests&&S.i.tk>=2')
tap('Hành trang');tap('Hồi Xuân');ok('S.path===2')
tap('Phường thị')
for(const label of ['Quầy tán tu','Đấu giá hội','Thu mua','Linh Thảo Trai','Phù Khí Phường','Đan Dược Các'])tap(label)
tap('Tu Tiên Bảng');tap('Chỉ dẫn');tap('Hướng dẫn')
setup("S.l=7;S.hp=hpMax();tab='map';view='';S.lu=3;S.i.tk=1;S.i.phu=6;S.stone=2000")
for(let j=1;j<4;j++){
 setup('S.l='+[0,7,13,16][j]+';S.hp=hpMax()')
 tap('Tàn đồ');run('trial(true);draw()');ok('F.calm&&F.focus===3')
 for(let i=0;i<15&&run('!!F');i++)tap(run("intent()==='heavy'&&!F.blocked?'Thủ':F.focus===3?'Kiếm quyết':S.i.phu?'Lôi Tiêu':'Tấn công'"))
 ok('marks()==='+ (j+1))
}
ok('!readyTrail()');setup("S.l=22;S.hp=hpMax();S.q=13;home()");ok('readyTrail()')
tap('Tàn đồ');tap('Dùng lục dịch');ok('F.elite&&F.max>100')
setup("F=null;S.b=null;S.l=12;S.q=6;S.x=need();S.hp=hpMax();S.i.tc=0;S.tox=0;S.i.tk=2;S.lu=3;S.seed=[...MAIN];S.plot=[null,null,null];home('dong')")
run('eat()');ok('S.i.tk===2&&S.tox===0')
ctx.confirm=()=>false;tap('Đột phá');ok('S.l===12&&!S.fail');ctx.confirm=()=>true
for(let i=0;i<3;i++){tap('Trồng '+['Ngọc','Tử','Thiên'][i]);tap('Thúc tới 300');if(i<2)run('S.lu=3;draw()')}
ok('REC.tc[1]()');run('let rng=Math.random;Math.random=()=>.999;brew("tc");Math.random=rng')
ok('S.pity.tc===1&&S.master.tc===1&&S.seed.length===3&&brewRate("tc")>.6')
run('S.i.tc=1;Math.random=()=>.999;up();Math.random=rng')
ok('S.l===12&&S.fail===1&&S.i.tc===0&&chance()===1')
run("S.l=13;S.q=7;S.fail=0;S.c.core=3;claim()");ok("S.q===7")
run("S.c.core=5;claim()");ok("S.q===8")
setup("S.hp=hpMax();tab='hai';S.favor=1;S.noCore=2;S.sea=2;win()");ok("S.c.core===9&&!S.favor&&S.noCore===0")
setup("S.x=0;S.t=Date.now()-3600000;idle()");ok('S.x>=irate()*.999')
run("let fromFile=unpackGame(JSON.stringify(DB))[0]");ok("fromFile.name===S.name&&fromFile.marks===4&&fromFile.sea===3&&fromFile.i.tc===0")
assert.throws(()=>run("unpackGame('[{}]')"))
setup("S.m=life()*12-193;time(2)");ok("S===null&&DB['Tán tu'].dead")
tap('Chuyển sinh');ok('S.l===0&&S.rebirth===1&&marks()===4')
tap('Auto tu luyện');for(let i=0;i<10;i++)timers[4000]()
ok("!!S&&S.m>0")
console.log(n,'assertions and UI actions passed')
