// At Hóa Thần a spirit retreat can advance three years at once.
function autoWarning(){
 if(S.squad43){auto=0;return true}
 const danger=wound42.warning()
 if(danger){auto=0;life40.reset();log('Auto dừng · '+danger);return true}
 const cap=life(),left=cap-16-S.m/12
 if(!Number.isFinite(cap))return false
 const risk=!F&&E==null&&S.x>=need()&&(MAJ[S.l]?penalty():skyGate()?10:0)
 if(left<=4){if(S.warned===cap)return false;S.warned=cap}
 else{if(left>risk||S.riskWarned===S.l)return false;S.riskWarned=S.l}
 auto=0
 log('Auto tạm dừng · còn '+Math.max(0,Math.ceil(left*12))+' tháng thọ. '+(left<=risk?'Phá quan thất bại có thể hết thọ. ':'')+'Bật lại để chấp nhận rủi ro.')
 return true
}
setInterval(()=>{if(auto&&S&&!busy){if(!autoWarning())life40.tick();if(auto&&S&&wound42.warning())autoWarning();draw()}},4000)
draw()
cloud35.start()
