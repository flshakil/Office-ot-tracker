import { hrs, month, money, ymName } from './core.js';
import { adjSum, loanDed, snapFor } from './helpers.js';

/** Same drawing code as the original app, with inputs passed in. */
export function drawShareCard(cv, S, ym, cur) {
 var ctx=cv.getContext('2d'),W=900,H=1120;cv.width=W;cv.height=H;
 var m=month(S,ym),aj=adjSum(S,ym),lnD=loanDed(),sn=snapFor(S,ym,cur),sal=sn.sal!=null?sn.sal:S.set.salary,oe=m.pot*sn.rate;
 var est=Math.max(0,sal+oe+m.eidPay-m.adj+aj.net-lnD);
 var g=ctx.createLinearGradient(0,0,W,H);
 g.addColorStop(0,'#222559');g.addColorStop(0.55,'#2F3273');g.addColorStop(1,'#4D50A2');
 ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 ctx.fillStyle='rgba(249,223,119,0.09)';
 ctx.beginPath();ctx.arc(790,130,180,0,Math.PI*2);ctx.fill();
 ctx.beginPath();ctx.arc(110,980,210,0,Math.PI*2);ctx.fill();
 ctx.strokeStyle='rgba(249,223,119,0.35)';ctx.lineWidth=3;ctx.strokeRect(28,28,W-56,H-56);
 ctx.fillStyle='#F9DF77';ctx.font='700 26px system-ui,-apple-system,sans-serif';
 ctx.fillText('OFFICE REPORT · SALARY SUMMARY',64,104);
 ctx.fillStyle='#FFFFFF';ctx.font='800 56px system-ui,-apple-system,sans-serif';
 ctx.fillText(ymName(ym),64,182);
 if(S.set.name){ctx.fillStyle='rgba(255,255,255,0.86)';ctx.font='600 32px system-ui,-apple-system,sans-serif';ctx.fillText(S.set.name,64,232)}
 function box(x,y,w,h,lbl,val,sub,gold){
   ctx.fillStyle='rgba(255,255,255,0.09)';
   ctx.beginPath();ctx.roundRect(x,y,w,h,24);ctx.fill();
   ctx.strokeStyle=gold?'rgba(249,223,119,0.55)':'rgba(255,255,255,0.16)';ctx.lineWidth=2;ctx.stroke();
   ctx.fillStyle='rgba(255,255,255,0.72)';ctx.font='600 24px system-ui,-apple-system,sans-serif';
   ctx.fillText(lbl,x+28,y+52);
   ctx.fillStyle=gold?'#F9DF77':'#FFFFFF';ctx.font='800 46px system-ui,-apple-system,sans-serif';
   ctx.fillText(val,x+28,y+122);
   if(sub){ctx.fillStyle='rgba(255,255,255,0.78)';ctx.font='600 22px system-ui,-apple-system,sans-serif';ctx.fillText(sub,x+28,y+166)}
 }
 var bw=372,bh=205,gx=64,gy=292,gap=28;
 box(gx,gy,bw,bh,'BASE SALARY',money(sal),m.present+' days present · '+m.leave+' leave',false);
 box(gx+bw+gap,gy,bw,bh,'OT EARNINGS',money(oe),hrs(m.pot)+' h OT ('+m.otDays+' days)',true);
 box(gx,gy+bh+gap,bw,bh,'TOTAL WORKED',hrs(m.work)+' h','Late: '+hrs(m.short)+' h',false);
 box(gx+bw+gap,gy+bh+gap,bw,bh,'ATTENDANCE',m.present+' days',m.eid?(m.eid+' Eid duty'):'Estimate summary',false);
 ctx.fillStyle='rgba(249,223,119,0.16)';
 ctx.beginPath();ctx.roundRect(64,772,W-128,160,24);ctx.fill();
 ctx.strokeStyle='rgba(249,223,119,0.55)';ctx.lineWidth=2.5;ctx.stroke();
 ctx.fillStyle='#F9DF77';ctx.font='700 24px system-ui,-apple-system,sans-serif';
 ctx.fillText('ESTIMATED TOTAL SALARY',94,826);
 ctx.fillStyle='#FFFFFF';ctx.font='800 58px system-ui,-apple-system,sans-serif';
 ctx.fillText(money(est),94,898);
 ctx.fillStyle='rgba(255,255,255,0.62)';ctx.font='600 22px system-ui,-apple-system,sans-serif';
 ctx.fillText('Estimate only · Developed by Shakil',64,1048);
}
