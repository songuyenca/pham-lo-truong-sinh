/* LINH THẠCH & PHƯỜNG THỊ */
const money=v=>{v|=0;const o=[['cực phẩm',1e6],['thượng phẩm',1e4],['trung phẩm',100],['hạ phẩm',1]].map(([t,u])=>{const q=v/u|0;v%=u;return q?q+' '+t:''}).filter(x=>x);return (o.join(', ')||'0')+' linh thạch'};
// mã: [tên, giá gốc (hạ phẩm), công dụng]
const IT={htd:['Hóa Thần Đan',60000,'đột phá Hóa Thần'],phu:['Lôi Tiêu Phù',30,'đánh mạnh ×3'],tk:['Tụ Khí Đan',45,'+30% tu vi'],hl:['Hoàng Long Đan',90,'+20% tu vi, ít độc'],dt:['Dưỡng Tinh Đan',80,'hồi đầy máu'],tl:['Thanh Linh Tán',130,'xóa đan độc'],
'Ngọc Tủy Chi':['Mầm Ngọc Tủy Chi',220,'chủ dược'],'Tử Hầu Hoa':['Mầm Tử Hầu Hoa',220,'chủ dược'],'Thiên Linh Quả':['Mầm Thiên Linh Quả',220,'chủ dược'],
core:['Nội đan yêu thú',180,'luyện Hàng Trần Đan'],tc:['Trúc Cơ Đan',900,'đột phá Trúc Cơ'],ht:['Hàng Trần Đan',3500,'đột phá Kết Đan'],ka:['Cửu Khúc Linh Sâm Đan',20000,'đột phá Nguyên Anh'],
'Cửu Khúc Linh Sâm':['Mầm Cửu Khúc Linh Sâm',1800,'luyện đan Kết Anh'],ma:['Mã Não Giác',2500,'luyện đan Kết Anh'],
sword:['Thanh Trúc kiếm',400,'công +50%'],khien:['Bạch Lân Thuẫn',800,'giảm 25% sát thương'],canh:['Canh Tinh',2600,'công thêm +30%'],si:['Phong Lôi Sí',6000,'độn tẩu chắc chắn'],tho:['Thọ Nguyên Quả',5000,'+50 năm thọ']};
const GEAR=['sword','khien','canh','si','ma'];
const have=k=>GEAR.includes(k)?(S[k]?1:0):k=='core'?S.c.core:k in S.i?S.i[k]:IT[k][0].startsWith('Mầm')?S.seed.filter(x=>x==k).length:S.inv[k]||0;
function add(k,d){if(GEAR.includes(k))S[k]=d>0?1:0;else if(k=='core')S.c.core+=d;else if(k in S.i)S.i[k]+=d;else if(IT[k][0].startsWith('Mầm'))d>0?S.seed.push(k):S.seed.splice(S.seed.indexOf(k),1);else S.inv[k]=(S.inv[k]||0)+d}
function pruneMarket(o){
 o.got??={}
 for(const key of Object.keys(o.got))if(key.match(/^\d+/)?.[0]!==String(Math.floor(o.m/6)))delete o.got[key]
}
const per=()=>S.m/6|0;
const rnd=key=>{let h=2166136261;for(const c of S.name+per()+key)h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>15;h=Math.imul(h,2246822519);return ((h^h>>>13)>>>0)/4294967296};
const price=k=>IT[k][1]*(.85+rnd(k)*.35)*originEffect36('buy')*(k==='phu'?1-.02*craft44.rank(3):1)|0, sellp=k=>IT[k][1]*(.4+rnd('s'+k)*.2)*(way(2)&&['tk','hl','dt','tl','tc','ht','ka','htd'].includes(k)?1.2:1)*originEffect36('sell')*(1+.02*craft44.rank(5))|0;
const pick=(a,c,key)=>[...a].sort((x,y)=>rnd(key+x)-rnd(key+y)).slice(0,c);
// quầy: [tên, hàng luôn có, hàng luân phiên, số món luân phiên]
const STALL={dan:['Đan Dược Các',['tk','dt'],['hl','tl','tc','ht'],2],phu:['Phù Khí Phường',['phu','sword'],['khien','canh','si'],1],thao:['Linh Thảo Trai',[],['Ngọc Tủy Chi','Tử Hầu Hoa','Thiên Linh Quả','core','tho'],2]};
let stall='dan';
const goods=k=>{const q=STALL[k];let a=[...q[1],...pick(q[2],q[3],k)];if(k=='thao'&&S.q>=8)a.push('Cửu Khúc Linh Sâm','ma');return a};
const left=k=>(['phu','tk','dt'].includes(k)?5:1)-(S.got[per()+k]||0);
const full=k=>GEAR.includes(k)&&have(k);
function buy(k){const c=price(k);if(S.stone<c||left(k)<1||full(k))return;S.stone-=c;S.got[per()+k]=(S.got[per()+k]||0)+1;add(k,1);log('Mua '+IT[k][0]+'.')}
function sell(k){if(!have(k))return;if(MAIN.includes(k)&&S.l<=12&&!S.i.tc&&have(k)<=1&&!S.plot.some(p=>p?.n===k))return log('Giữ lại mầm cuối để luyện Trúc Cơ Đan.');const c=sellp(k);add(k,-1);S.stone+=c;log('Bán '+IT[k][0]+', được '+money(c)+'.')}
const herbp=p=>p.age*(p.n=='Linh thảo'?.4:p.n=='Cửu Khúc Linh Sâm'?2:1)|0;
function sellHerb(j){if(!S.plot[j])return;if(MAIN.includes(S.plot[j].n)&&S.l<=12&&!S.i.tc&&!have(S.plot[j].n))return log('Giữ lại cây cuối để luyện Trúc Cơ Đan.');if(!confirm('Bán cả cây, không giữ lại mầm?'))return;const p=S.plot[j],c=herbp(p);S.stone+=c;S.plot[j]=null;log('Bán '+p.n+' '+(p.age|0)+' năm, được '+money(c)+'.')}
function offers(){return [0,1].map(j=>{const get=pick(['tl','hl','tc','core','khien','Ngọc Tủy Chi','tho','canh'],2,'o')[j],pool=['phu','tk','dt','hl','core'].filter(x=>x!=get),give=pick(pool,1,'g'+j)[0];return{j,get,give,n:Math.max(1,Math.round(IT[get][1]*(.7+rnd('r'+j)*.4)/IT[give][1]))}})}
function swap(j){const o=offers()[j],key=per()+'o'+j;if(S.got[key]||have(o.give)<o.n||full(o.get))return;for(let i=0;i<o.n;i++)add(o.give,-1);add(o.get,1);S.got[key]=1;log('Trao đổi được '+IT[o.get][0]+'.')}
const lot=()=>pick(['tc','ht','canh','si','tho','khien'].filter(k=>!full(k)),1,'lot')[0];
function bid(m){const k=lot(),c=IT[k][1]*m|0,key=per()+'lot';if(S.got[key]||S.stone<c)return;S.got[key]=1;if(c>=IT[k][1]*(.7+rnd('rival')*.8+grudge343())){S.stone-=c;add(k,1);log('🔨 Đấu giá thành công: '+IT[k][0]+'!')}else log('Có người ra giá cao hơn. '+IT[k][0]+' đã thuộc về kẻ khác.')}
function wait(){time(6);if(S)log('Phường thị đã đổi đợt hàng mới.')}
function use(k){if(!usable(k))return;if(k=='tk')return eat();add(k,-1);if(k=='hl'){S.doses=(S.doses||0)+1;S.x=Math.min(need(),S.x+need()*.2*boost());S.tox=Math.min(100,S.tox+4)}if(k=='dt')S.hp=hpMax();if(k=='tl')S.tox=0;if(k=='tho')S.bonus=(S.bonus||0)+50;log('Dùng '+IT[k][0]+'.')}
function market(){const tabs=Object.entries({...STALL,tan:['Quầy tán tu'],dau:['Đấu giá hội'],ban:['Thu mua']}).map(([k,q])=>btn(q[0],`stall='${k}'`,0,k==stall?'g':'')).join('');
 let h=tabs+'<p><small>Đợt hàng '+(per()+1)+' · giá và hàng hiếm đổi mỗi 6 tháng</small></p>';
 if(STALL[stall])h+=goods(stall).map(k=>`<div>${ic(k)}${IT[k][0]} <small>(${IT[k][2]}) · ${money(price(k))} · còn ${full(k)?0:Math.max(0,left(k))}</small> ${btn('Mua','buy(\''+k+'\')',S.stone<price(k)||left(k)<1||full(k))}</div>`).join('');
 else if(stall=='tan')h+=offers().map(o=>`<div>Đổi ${o.n} × ${ic(o.give)}${IT[o.give][0]} (đang có ${have(o.give)}) lấy ${ic(o.get)}<b>${IT[o.get][0]}</b> ${btn('Đổi',`swap(${o.j})`,S.got[per()+'o'+o.j]||have(o.give)<o.n||full(o.get))}</div>`).join('');
 else if(stall=='dau'){const k=lot(),b=IT[k][1];h+=`<h3>Vật đấu giá: ${ic(k)}${IT[k][0]}</h3><small>${IT[k][2]} · giá tham khảo ${money(b)}. Mỗi đợt chỉ ra giá một lần. ${grudge343()?'Kẻ thù đẩy giá thêm 10% giá gốc.':''}</small><div>`+[['Dè dặt',.8],['Sòng phẳng',1.1],['Áp đảo',1.5]].map(([t,m])=>btn(t+': '+money(b*m),`bid(${m})`,S.got[per()+'lot']||S.stone<(b*m|0))).join('')+'</div>'}
 else h+=Object.keys(IT).filter(k=>have(k)>0).map(k=>`<div>${ic(k)}${IT[k][0]} × ${have(k)} ${btn('Bán: '+money(sellp(k)),`sell('${k}')`)}</div>`).join('')+S.plot.map((p,j)=>p?`<div>${ic(p.n)}${p.n} ${p.age|0} năm (trong dược viên) ${btn('Bán: '+money(herbp(p)),`sellHerb(${j})`)}</div>`:'').join('');
 return h+depot34()+'<hr>'+btn('Chờ đợt hàng mới (6 tháng)','wait()')}
