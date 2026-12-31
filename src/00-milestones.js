// Ages in months since birth. v35.3 journals recorded only completed years.
const gates354=[13,16,19,22,25,28,31,32]
function reached354(){
 life37.note('l'+S.l)
 if(!busy&&S&&!S.bot&&gates354.includes(S.l)){
  S.ages354??={}
  S.ages354[S.l]=192+Math.floor(S.m)
 }
}
function history354(s){
 const result={}
 for(const level of gates354){
  if(level>s.l)break
  const exact=s.ages354?.[level]
  if(Number.isSafeInteger(exact)&&exact>=192&&exact<=192+s.m){
   result[level]={name:s.name,score:exact,yearOnly:false}
   continue
  }
  if(level===32)continue
  const event=level<=22?'⚡ Đột phá! Ngươi đã là '+realm(level)+' · Công +':'Phá quan thành công · '+realm(level)
  for(const entry of s.pages||[]){
   const match=/^(\d+) tuổi · (.*)$/.exec(entry)
   if(!match||!(level<=22?match[2].startsWith(event):match[2]===event))continue
   const year=Number(match[1])
   if(year>=16&&year<=16+Math.floor(s.m/12))result[level]={name:s.name,score:year*12+11.5,yearOnly:true}
   break
  }
 }
 return result
}
