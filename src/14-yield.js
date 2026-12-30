// Saved separately so ordinary v33 cores, plants and recipes keep their value.
const wealth34=o=>o.stock34??={mat:{},cores:{},kills:{},find:{},focus:0,last:''}
const price34=[10,25,50,90,150,240,360,550]
const herb34=['Sương diệp','Bích chi','Hải liên','Hàn sâm','Ngũ sắc lan','Hư linh quả','Ma tâm liên','Long tu thảo']
const herbsAge=[50,300,500,1000,3000,5000,8000,10000]
function stockLoad(t,o,check){
 const v=o.stock34
 if(v==null)return
 if(typeof v!=='object'||Array.isArray(v))throw Error('Kho vùng sai')
 const w=wealth34(t)
 for(const k of ['mat','cores','kills','find']){
  const src=v[k]??{}
  if(typeof src!=='object'||Array.isArray(src))throw Error('Vật tư sai')
  for(const [key,n] of Object.entries(src)){
   if(k==='cores'?!/^[1-7]$/.test(key)||+key>grade34(t.l):!Object.hasOwn(lands,key)||!open34(t,lands[key]))throw Error('Chiến lợi phẩm sai vùng')
   check(n,k==='find'?3:1e7,true);w[k][key]=n
  }
 }
 check(v.focus??0,1,true);w.focus=v.focus||0
 if(v.last&&Object.hasOwn(lands,v.last)&&open34(t,lands[v.last]))w.last=v.last
}
function surveyUI(p){
 const m=wealth34(S).find[p.key]||0
 return '<details data-panel="find'+p.id+'"><summary>Kỳ ngộ · '+((m&1)+(m>>1))+'/2</summary><p>'+herb34[p.g]+' '+herbsAge[p.g]+' năm bên khe đá. Dùng tại chỗ hồi 50% máu, giảm 15 độc hoặc đổi lấy đặc sản.</p>'+btn('Dùng linh dược','survey34(0,0)',m&1||fieldBlocked())+btn('Đổi 2 '+p.mat,'survey34(0,1)',m&1||fieldBlocked())+'<p>Sứ giả lạc đường cầu viện. Hộ tống mất nửa năm, nhận linh thạch. Dò đường giúp tích đầy kiếm ý cho một trận săn vùng.</p>'+btn('Hộ tống · +'+price34[p.g]*4,'survey34(1,0)',m&2||fieldBlocked())+btn('Dò đường','survey34(1,1)',m&2||fieldBlocked()||wealth34(S).focus)+'</details>'
}
function survey34(j,opt){
 const p=lands[tab],w=wealth34(S)
 if(!open34(S,p)||fieldBlocked()||![0,1].includes(j)||![0,1].includes(opt)||w.find[tab]&1<<j||j&&opt&&w.focus)return
 w.find[tab]=(w.find[tab]||0)|1<<j
 if(!j&&!opt){S.tox=Math.max(0,S.tox-15);S.hp=Math.min(hpMax(),S.hp+Math.ceil(hpMax()/2))}
 if(!j&&opt)w.mat[tab]=(w.mat[tab]||0)+2
 if(j&&opt)w.focus=1
 if(j&&!opt){S.stone+=price34[p.g]*4;time(6)}
 if(S)log('Cơ duyên · '+p.name+' · '+(j?opt?'Đã dò đường':'Đã hộ tống':opt?'Nhận 2 '+p.mat:'Đã dùng '+herb34[p.g]))
}
function localDeal(key,act){
 if(F||E!=null||auto||!Object.hasOwn(lands,key))return
 const p=lands[key],w=wealth34(S),g=p.g
 if(!open34(S,p))return
 const s=S.sky
 if(act===0&&w.mat[key]){w.mat[key]--;S.stone+=price34[g];return log('Bán '+p.mat+' · +'+price34[g]+' linh thạch.')}
 if(act===1&&w.cores[g]){w.cores[g]--;S.stone+=price34[g]*2;return log('Bán nội đan '+tierNames[g]+' · +'+price34[g]*2+' linh thạch.')}
 if(act===2&&w.mat[key]>=2&&w.cores[g]&&S.tox>0){
  w.mat[key]-=2;w.cores[g]--;S.tox=Math.max(0,S.tox-8*g);return log('Thanh độc · giảm tối đa '+8*g+' độc.')
 }
 if(act===3&&s&&g>=4&&g===grade34(S.l)&&!skyDue()&&!s.ready&&!s.hurt&&S.l<TOP&&w.mat[key]&&w.cores[g]){
  const [x,y]=kitNeeds()
  if(s.ore>=x&&s.herb>=y)return
  w.mat[key]--;w.cores[g]--;s.ore=Math.min(x,s.ore+3);s.herb=Math.min(y,s.herb+3);return log('Tiếp tế · thêm tối đa 3 khoáng và 3 thảo.')
 }
 if(act===4&&w.mat[key]>=2&&S.lu<3){w.mat[key]-=2;S.lu=Math.min(3,S.lu+1);return log('Đổi hai đặc sản lấy một giọt lục dịch.')}
}
function depot34(){
 const w=wealth34(S),s=S.sky
 let rows=''
 for(let g=1;g<=7;g++)if(w.cores[g]){
  const p=Object.values(lands).find(v=>v.g===g&&open34(S,v))
  if(p)rows+='<div class="option">Nội đan '+tierNames[g]+' ×'+w.cores[g]+btn('Bán 1 · '+price34[g]*2,"localDeal('"+p.key+"',1)")+'</div>'
 }
 for(const [key,n] of Object.entries(w.mat))if(n){
  const p=lands[key],g=p.g,act=(a,t,c)=>btn(t,"localDeal('"+key+"',"+a+")",c)
  rows+='<div class="plot"><b>'+p.mat+' ×'+n+'</b> · '+p.name+'<br>'+act(0,'Bán 1 · '+price34[g])+act(4,'2 → 1 lục dịch',n<2||S.lu>=3)+(g?act(2,'2 + 1 đan → −'+g*8+' độc',n<2||!w.cores[g]||!S.tox):'')+(s&&g===grade34(S.l)&&!s.ready&&S.l<TOP?act(3,'1 + 1 đan → tiếp tế',!w.cores[g]||skyDue()||s.hurt):'')+'</div>'
 }
 return '<details data-panel="stock"><summary>Kho đặc sản & nội đan · '+money(S.stone)+'</summary><p>Giá tính bằng linh thạch hạ phẩm. Đổi vật tư cần đan cùng bậc. Nội đan cũ ×'+S.c.core+' vẫn dùng được. Hàng Trần Đan dùng 5 nội đan thường, Trúc Cơ hoặc Kết Đan. Hóa Thần Đan dùng 8 nội đan thường hoặc bù phần thiếu bằng nội đan Nguyên Anh.</p>'+(rows||'Thắng một trận săn vùng để thu đặc sản.')+'</details>'
}
const enough34=()=>S.c.core+(S.stock34?.cores[3]||0)>=8
function useCores34(){
 const common=Math.min(8,S.c.core)
 S.c.core-=common
 if(common<8)S.stock34.cores[3]-=8-common
}
const low34=()=>S.c.core+(S.stock34?.cores[1]||0)+(S.stock34?.cores[2]||0)
function useLow34(){
 let left=5
 for(const g of [1,2]){
  const n=Math.min(left,S.stock34?.cores[g]||0)
  if(n){S.stock34.cores[g]-=n;left-=n}
 }
 S.c.core-=left
}
