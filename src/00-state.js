const MOB={'Sói yêu':['@@wolf.png@@',357,302],'Ngô công độc':['@@centipede.png@@',359,371],'Yêu thú biển':['@@sea-beast.png@@',354,372],'Khôi lỗi thủ điện':['@@sentinel.png@@',333,364],'Mặc đại phu':['@@boss-mo.png@@',220,346],'Cực Âm lão tổ':['@@boss-ji.png@@',352,385]};
const HERO='@@nam1.png@@';
const HALLIMG='@@hall.jpg@@';
const PIC={hu:'@@ruin.jpg@@',hai:'@@sea.jpg@@',cam:'@@cave.jpg@@',son:'@@forest.jpg@@'};
const CHOIMG='@@market.jpg@@';
const BG={dong:['@@home.jpg@@',580,495]};
const TITLEIMG='@@title.jpg@@';
const MAPIMG='@@world.jpg@@';
const $=i=>document.getElementById(i),KEY='pltsv2',R=n=>Math.random()*n,I=n=>Math.floor(R(n));
const EL=[['Kim','#f6e7a1'],['Mộc','#8fe09a'],['Thủy','#8cc8ff'],['Hỏa','#ff9b7a'],['Thổ','#d8b58a']],DI=[['Lôi','#c9a8ff'],['Băng','#d5f6ff'],['Phong','#b8ffe4']];
// [tên, tỉ lệ %, tốc độ, cơ duyên, số hệ]
const ROOT=[['Ngụy linh căn (ngũ hệ)',34,1,.25,5],['Ngụy linh căn (tứ hệ)',32,1.3,.18,4],['Chân linh căn (tam hệ)',20,1.7,.1,3],['Chân linh căn (song hệ)',10,2.3,.05,2],['Dị linh căn',3,3,0,1],['Thiên linh căn',1,3.8,0,1]];
const PLACE={dong:['Động phủ','#98c3b9','#f5e5be'],cho:['Phường thị','#c9834f','#f7e0b0'],son:['Rừng Thái Nam','#7fb58f','#e8efc0',0,'Sói yêu',50,8],cam:['Huyết Sắc Cấm Địa','#7a3440','#e8a070',7,'Ngô công độc',160,26],hai:['Loạn Tinh Hải','#24527a','#9fd0d8',13,'Yêu thú biển',330,52],hu:['Hư Thiên Điện','#1d1c44','#8a6fb0',16,'Khôi lỗi thủ điện',600,85]};
let S=null,roll=null,n=0,F=null,E=null,tab='map',who='',DB={};
const EXTRA=@@optional@@
function art(id,alt,cls='extra'){
 return EXTRA[id]?'<img class="'+cls+'" alt="'+alt+'" src="'+EXTRA[id]+'">':''
}

// Vector emblems with contrasting shapes at inventory scale.
const emblems={
 'seal-son':['#388566','M32 10L13 34H23L11 46H29V54H35V46H53L41 34H51Z'],
 'seal-cam':['#b13e21','M30 9Q36 28 21 30L18 23Q4 49 32 54Q61 48 42 23L39 33Q41 17 30 9Z'],
 'seal-hai':['#167fa4','M32 9Q55 12 52 34Q49 54 30 49Q16 45 21 30Q26 19 37 27Q43 34 33 38Q38 29 30 32Q25 39 34 42Q47 42 44 28Q39 14 21 22L12 35Q10 13 32 9Z'],
 'seal-hu':['#98602e','M29 29A12 12 0 1 1 37 35L21 51L12 42L18 36L22 40L25 37L21 33L25 29Z M39 17A5 5 0 1 0 40 17Z'],
 'move-normal':['#9dc4d8','M4 55Q20 18 60 5Q27 27 22 47Z'],
 'move-heavy':['#ff5726','M24 3H40V29H56L32 60L8 29H24Z'],
 'move-break':['#ffae34','M4 14L27 32L4 50V39L14 32L4 25Z M60 14L37 32L60 50V39L50 32L60 25Z M31 2H44L33 26H40L23 62L28 36H21Z'],
 'move-open':['#41bbff','M6 10L32 3L22 30L30 31L20 51Q5 40 6 10Z M41 6L58 10Q57 46 27 60L41 26H33Z'],
 'move-venom':['#ca80ff','M3 57L48 4L58 14Z M47 28Q25 56 47 59Q68 56 47 28Z']
}
for(const [id,[color,path]] of Object.entries(emblems)){
 if(EXTRA[id])continue
 const seal=id.startsWith('seal')
 const frame=seal?'<path d="M32 2L59 17V47L32 62L5 47V17Z" fill="'+color+'" stroke="#f5cc83" stroke-width="3"/>':''
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'+frame+'<path fill-rule="evenodd" fill="'+(seal?'#fff2bd':color)+'" stroke="'+(seal?'#583d22':'#fff3cf')+'" stroke-width="2" stroke-linejoin="round" d="'+path+'"/></svg>'
 EXTRA[id]='data:image/svg+xml;base64,'+btoa(svg)
}
