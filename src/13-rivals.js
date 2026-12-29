const Q_LV={3:3,9:16};
/* 12 đối thủ do máy điều khiển, tiến theo thời gian của người chơi */
const NAMES=['Lý Thanh Vân','Trần Mặc','Hạ Tiểu Nhu','Vương Lâm Phong','Đổng Như Yên','Phương Bất Bại','Lâm Tịch','Tô Vãn','Cố Trường An','Mộ Dung Tuyết','Diệp Khinh Chu','Hàn Thiết Sơn'];
const fresh=(name,r,p,e)=>({name,r,p,e,l:0,x:0,m:0,hp:60,stone:30,tox:0,lu:1,q:0,bn:0,plot:[null,null,null],seed:[],inv:{},got:{},i:{tk:0,tc:0,ht:0,ka:0,htd:0,phu:1},c:{sit:0,drop:0,brew:0,main:0,core:0},log:[]});
function asBot(o,fn){const save0=[S,F,E,tab,stall];S=o;F=o.F||null;E=o.E??null;tab=o.area||'dong';busy=1;try{fn()}finally{startFight();o.F=F;o.E=E;o.area=tab;[S,F,E,tab,stall]=save0;busy=0}}
function rivals(){S.npc??=NAMES.map((n,i)=>{const g=gen(),o=Object.assign(fresh(n,g.r,i,g.e),{bot:1});o.hp=60*(PER[i][2].hp||1)|0;return o});
 const stamp=Date.now(),base=S.rivalTime??S.t??S.at??stamp
 const hours=Math.min(12,Math.max(0,Math.floor((stamp-base)/3600000)))
 S.rivalTime=hours===12||base>stamp?stamp:base+hours*3600000
 S.rivalMonths=(S.rivalMonths||0)+hours*6
 const now=S.m+S.rivalMonths;for(const o of S.npc){for(let i=0;i<40&&!o.dead&&o.m<now;i++)asBot(o,step);o.log.length=0}}
function board(){const all=[S,...S.npc].sort((a,b)=>b.l-a.l||b.q-a.q||b.stone-a.stone);
 return '<h3>Tu Tiên Bảng</h3><small>Mỗi giờ thực, đối thủ có thêm 6 tháng tu luyện. Tối đa 12 giờ mỗi lần trở lại.</small>'+all.map((o,i)=>`<div>${i+1}. ${o===S?'<b>'+esc(o.name)+' (bạn)</b>':o.name} · ${realm(o.l)} · <small>${PER[o.p][0]}, ${ROOT[o.r][0]}${o.dead?' · đã tọa hóa':''}</small></div>`).join('')}
