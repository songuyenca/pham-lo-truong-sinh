/* LỊCH LUYỆN */
const EV=[
['Một tán tu bị thương cầu cứu.',[['Cứu (mất 1 đan)',()=>{if(!S.i.tk)return 'Ngươi không có đan, đành rời đi.';S.i.tk--;S.stone+=50+S.l*15;return 'Hắn tạ ơn bằng túi linh thạch.'}],['Đoạt túi',()=>{if(R(1)<.5){S.hp=Math.max(1,S.hp-hpMax()*.5|0);return 'Bẫy! Ngươi bị phản đòn.'}S.stone+=90+S.l*20;return 'Đắc thủ, nhưng đạo tâm nặng thêm (đan độc +10).'+(S.tox=Math.min(100,S.tox+10),'')}],['Lặng lẽ tránh đi',()=>'Cẩn tắc vô áy náy.']]],
['Một động phủ cổ còn cấm chế mờ nhạt.',[['Phá cấm',()=>{if(R(1)<.4+luck()){S.x=Math.min(need(),S.x+need()*.5*boost());S.i.phu+=2;return 'Được ngọc giản và 2 Lôi Tiêu Phù.'}S.hp=Math.max(1,S.hp-hpMax()*.4|0);return 'Cấm chế phản phệ!'}],['Ghi nhớ rồi đi',()=>'Chưa đủ lực thì chưa tham.']]]];
function go(){if(!PLACE[tab]?.[4]||S.l<PLACE[tab][3]||F||E!=null)return;time(3);if(!S)return;if(resolveFate())return;const p=PLACE[tab],r=R(1);
 if(tab=='cam'&&S.c.main<3&&(r<.35+luck()||(S.dry||0)>=4)){const nm=MAIN[S.c.main++];S.dry=0;S.seed.push(nm);return log('Đào được mầm '+nm+'! Hãy trồng ở dược viên.')}
 if(tab=='cam'&&S.c.main<3)S.dry=(S.dry||0)+1;
 if(r<(way(5)?.30:.20)+originEffect36('event',0)+(destiny38.bonus('event')+craft44.rank(7))/100){E=regionEvent();log('Gặp cơ duyên tại '+p[0]+'.');return}
 if(r<.4+luck()){const g=15+I(20);S.stone+=g;return log('Hái được linh vật, bán '+g+' linh thạch.')}
 const k=.8+R(.4);const enemy=[p[4],...SPECIES[tab]][I(3)];log('Chạm trán '+enemy+' tại '+p[0]+'.');F={n:enemy,hp:p[5]*k|0,max:p[5]*k|0,a:p[6]*k|0};trainEnemy(tab,k)}
// Original optional campaign. Four chapters per cycle, preserving all main-story rewards.
const TRAIL=[
 ['son','Vết mực dưới trăng','Trên tấm da cũ, dấu chân sói vòng quanh một gốc tùng. Bên dưới là nét bút còn ướt.','Dùng lục dịch hiện chữ','1 giọt', 'Giữ bình, lần theo dấu chân','Mộc ấn','Mở thế Hồi Xuân. Khi thủ, hồi 12% thay cho 7% máu.'],
 ['cam','Khế ước trong hang','Cạnh Tử Hầu Hoa có một vỏ xác rỗng. Hơi thở người hái thuốc yếu dần sau vách đá.','Dùng đan cứu người','1 Tụ Khí Đan','Đi thẳng vào ổ độc','Hỏa ấn','Mở thế Đan Tâm. Luyện đan thêm 8 điểm phần trăm.'],
 ['hai','Tiếng chuông đáy biển','Một mảnh hải đồ chìm dưới xoáy nước. Trên thuyền, lão lái đò gõ nhịp gọi một con thú khổng lồ.','Dùng phù phân nước','1 Lôi Tiêu Phù','Lặn theo tiếng chuông','Thủy ấn','Nhận thêm 1 nội đan sau mỗi 3 lần thắng yêu thú biển.'],
 ['hu','Người giữ lời hẹn','Bốn đường mực gặp nhau trên cửa điện. Khôi lỗi cúi đầu. “Ta chờ một người biết giữ lời.”','Mua lại chìa khóa','300 linh thạch','Phá khóa, nhận thử thách','Kim ấn','Khai chiến với 1 điểm kiếm ý. Mở vòng thử thách kế tiếp.']
]
const PATHS=[['Bình Tâm','Không thay đổi công thủ.'],['Kiếm Phong','Công +10%, nhận thêm 10% sát thương.'],['Hồi Xuân','Thủ hồi 12% máu.'],['Đan Tâm','Thành đan +8 điểm phần trăm.']]
const marks=()=>S.marks||0,part=()=>marks()%4,cycle=()=>Math.floor(marks()/4)
const unlocked=p=>p<2||marks()>=p-1
function setPath(p){if(!F&&E==null&&unlocked(p)){S.path=p;log('Đổi sang '+PATHS[p][0]+'.')}}
function readyTrail(){return !F&&E==null&&S.q>0&&S.l>=PLACE[TRAIL[part()][0]][3]&&(!cycle()||S.l>=22)}
function offerTrail(){return [S.lu>=1,S.i.tk>0,S.i.phu>0,S.stone>=300][part()]}
function trial(calm){
 if(!readyTrail()||auto||calm&&!offerTrail())return
 const j=part(),p=PLACE[TRAIL[j][0]]
 if(calm)[()=>S.lu--,()=>S.i.tk--,()=>S.i.phu--,()=>S.stone-=300][j]()
 tab=TRAIL[j][0];view='';time(3);if(!S)return
 const k=(calm?1:1.38)*(1+cycle()*.15),hp=Math.floor(Math.max(p[5],stagePower(S.l)[0]*5)*k)
 F={n:p[4],elite:true,calm:!!calm,max:hp,hp,a:Math.floor(Math.max(p[6],hpMax()*.135)*k),focus:calm?3:(marks()>=4?1:0)}
 log(calm?'Chế ngự được trận nhãn. Kiếm ý đã đầy.':'Chấp nhận hiểm cảnh. Thắng sẽ được thêm chiến lợi phẩm.')
}
function finishTrial(){
 const t=TRAIL[part()],gold=(40+S.l*10)*(F.calm?1:2)
 S.stone+=gold;S.marks=marks()+1;S.chests=(S.chests||0)+(F.calm?1:2)
 log('Thu '+t[6]+' • +'+gold+' linh thạch. Chọn thưởng trong Tàn đồ.')
 if(part()===0)log('Bốn ấn quy nhất. Tàn đồ vòng '+cycle()+' đã khép lại.')
}
function treasure(j){
 if(!S.chests||F||E!=null||![0,1,2].includes(j))return
 if(j===0){if(S.lu>2)return;S.lu++}
 if(j===1)S.i.phu+=2
 if(j===2){if(S.l>=13)S.c.core++;else S.i.tk+=2}
 S.chests--;log('Mở hộp nhận '+['1 giọt lục dịch','2 Lôi Tiêu Phù',S.l>=13?'1 nội đan':'2 Tụ Khí Đan'][j]+'.')
}
EV.push(
 ['Thương lái bỏ lại một lò đan đang nguội. Dưới nắp lò còn một viên chưa thành hình.',[
  ['Nhỏ 1 giọt lục dịch',()=>{if(S.lu<1)return 'Bình đã cạn.';S.lu--;S.i.tk++;S.i.phu++;return 'Đan kết lại. Trong lò còn một lá phù.'}],
  ['Bán lò lấy 35 linh thạch',()=>{S.stone+=35;return 'Đổi lò lấy 35 linh thạch.'}]]],
 ['Một người chèo đò xin 30 linh thạch để chuộc lại hải đồ. Ông hứa sẽ dẫn đường vào ngày khác.',[
  ['Giúp ông lão',()=>{if(S.stone<30||S.favor)return 'Chưa thể trao tiền.';S.stone-=30;S.favor=1;return 'Nhận tín vật. Lần tới thắng ở Loạn Tinh Hải sẽ có thêm 2 nội đan.'}],
  ['Hỏi đường rồi rời đi',()=>{S.x=Math.min(need(),S.x+need()*.08);return 'Nghe chỉ dẫn, ngộ thêm tối đa 8% tu vi.'}]]],
 ['Dưới gốc tùng là một thanh kiếm gãy. Dấu khắc trên thân vẫn lóe sáng.',[
  ['Tìm hiểu kiếm quyết',()=>{S.nextFocus=3;return 'Trận thường hoặc trận trùm tiếp theo khởi đầu với đầy kiếm ý.'}],
  ['Đổi lấy 1 Lôi Tiêu Phù',()=>{S.i.phu++;return 'Đã cất phù vào túi.'}]]]
)
function startFight(){if(!F)return;if(F.focus==null){F.focus=S.nextFocus||(marks()>=4?1:0);S.nextFocus=0}if(way(1)&&!F.primed){F.primed=true;F.focus=Math.min(3,F.focus+1)}}
function seaLoot(){
 if(tab!=='hai')return
 S.sea=(S.sea||0)+1
 if(S.favor){S.favor=0;S.repaid=true;S.c.core+=2;log('Ông lão giữ lời. Nhận thêm 2 nội đan.')}
 if(marks()>=3&&S.sea%3===0){S.c.core++;log('Thủy ấn cộng hưởng. Thêm 1 nội đan.')}
}
function rebirth(name){
 const old=DB[name]
 if(!old||!old.dead&&old.l!==TOP)return
 if(!confirm('Chuyển sinh sẽ thay thế kiếp cũ. Giữ truyền thừa từ Trúc Cơ, các ấn Tàn đồ và cộng 50 linh thạch mỗi kiếp, tối đa 250. Nên xuất bản lưu trước.'))return
 const g=destiny38.rollNew();S=fresh(name,g.r,I(PER.length),g.e);S.seed38=g.seed38
 birth36(old.origin36)
 S.legacy=[...new Set([...(old.legacy||[]),...(old.way&&old.l>=13?[old.way]:[])])];S.g=old.g||'nam';S.rebirth=(old.rebirth||0)+1;S.marks=old.marks||0;S.stone+=Math.min(250,50*S.rebirth);S.hp=hpMax()
 auto=0;F=E=null;tab='map';view='past45';page='home';past45.inherit(old);log('Kiếp thứ '+(S.rebirth+1)+'. Bình cũ vẫn còn trên tay.')
}

function choose(j){const result=EV[E][1][j][1]();life37.choice(E,j,result);log(result);E=null}
