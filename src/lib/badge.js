import { hrs, ymName } from './core.js';
import { month, calc } from './core.js';

/** Same drawing code as the original app; takes explicit inputs instead of globals. */
export function badgeStats(S, ym) {
  const m = month(S, ym); let onTime = 0, normDays = 0, bestD = '', bestOt = 0;
  m.list.forEach((r) => {
    const c = calc(S.set, r);
    if (c.ot > bestOt) { bestOt = c.ot; bestD = r.date; }
    if (r.status === 'present' && r.start && r.end) { normDays++; if (c.short <= 0) onTime++; }
  });
  return { m, onTime, normDays, pct: normDays > 0 ? Math.round((onTime / normDays) * 100) : 100, bestD, bestOt };
}

export function drawBadge(cv, ym, name, st) {
  
  var ctx=cv.getContext('2d'),W=900,H=1120;cv.width=W;cv.height=H;
  var m=st.m;
  var g=ctx.createLinearGradient(0,0,W,H);
  g.addColorStop(0,'#222559');g.addColorStop(0.55,'#2F3273');g.addColorStop(1,'#4D50A2');
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.fillStyle='rgba(249,223,119,0.09)';
  ctx.beginPath();ctx.arc(790,130,180,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc(110,980,210,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='rgba(249,223,119,0.35)';ctx.lineWidth=3;
  ctx.strokeRect(28,28,W-56,H-56);
  ctx.fillStyle='#F9DF77';ctx.font='700 26px system-ui,-apple-system,sans-serif';
  ctx.fillText('OFFICE TRACKER · MONTHLY BADGE',64,104);
  ctx.fillStyle='#FFFFFF';ctx.font='800 58px system-ui,-apple-system,sans-serif';
  ctx.fillText(ymName(ym),64,184);
  if(name){
    ctx.fillStyle='rgba(255,255,255,0.86)';ctx.font='600 32px system-ui,-apple-system,sans-serif';
    ctx.fillText(name,64,234);
  }
  function box(x,y,w,h,lbl,val,sub,gold){
    ctx.fillStyle='rgba(255,255,255,0.09)';
    ctx.beginPath();ctx.roundRect(x,y,w,h,24);ctx.fill();
    ctx.strokeStyle=gold?'rgba(249,223,119,0.55)':'rgba(255,255,255,0.16)';ctx.lineWidth=2;ctx.stroke();
    ctx.fillStyle='rgba(255,255,255,0.72)';ctx.font='600 24px system-ui,-apple-system,sans-serif';
    ctx.fillText(lbl,x+28,y+52);
    ctx.fillStyle=gold?'#F9DF77':'#FFFFFF';ctx.font='800 56px system-ui,-apple-system,sans-serif';
    ctx.fillText(val,x+28,y+126);
    if(sub){ctx.fillStyle='rgba(255,255,255,0.78)';ctx.font='600 22px system-ui,-apple-system,sans-serif';ctx.fillText(sub,x+28,y+168)}
  }
  var bw=372,bh=205,gx=64,gy=295,gap=28;
  box(gx,gy,bw,bh,'DAYS PRESENT',String(m.present)+'d',m.leave+' leave days',false);
  box(gx+bw+gap,gy,bw,bh,'TOTAL WORKED',hrs(m.work)+' h','Regular + OT',false);
  box(gx,gy+bh+gap,bw,bh,'OT HOURS',hrs(m.pot)+' h',m.otDays+' OT days',true);
  box(gx+bw+gap,gy+bh+gap,bw,bh,'PUNCTUALITY',st.pct+'%',st.onTime+'/'+st.normDays+' on-time',false);
  ctx.fillStyle='rgba(249,223,119,0.14)';
  ctx.beginPath();ctx.roundRect(64,775,W-128,150,24);ctx.fill();
  ctx.strokeStyle='rgba(249,223,119,0.4)';ctx.lineWidth=2;ctx.stroke();
  ctx.fillStyle='#F9DF77';ctx.font='700 24px system-ui,-apple-system,sans-serif';
  ctx.fillText('BEST OT DAY',94,826);
  ctx.fillStyle='#FFFFFF';ctx.font='800 40px system-ui,-apple-system,sans-serif';
  ctx.fillText(st.bestD?(st.bestD+' · '+hrs(st.bestOt)+' h OT'):'No OT recorded yet',94,886);
  ctx.fillStyle='rgba(255,255,255,0.62)';ctx.font='600 22px system-ui,-apple-system,sans-serif';
  ctx.fillText('Privacy-safe summary · Developed by Shakil',64,1048);
}
