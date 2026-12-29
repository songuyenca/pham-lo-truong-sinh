setInterval(()=>{if(auto&&S&&!busy){if(16+S.m/12>=life()-4&&S.l<TOP&&S.warned!==life()){S.warned=life();auto=0;log('Auto tạm dừng. Còn tối đa 4 năm thọ. Bật lại để chấp nhận rủi ro.')}else step();draw()}},4000);
draw();
