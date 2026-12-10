// QR info card canvas drawing: original code kept verbatim, wrapped so it receives its inputs explicitly.
import { qrMatrix, qrVCard as vcard } from './qr.js';

export function paintQRCard(cv, S) {
  /* eslint-disable */
  var qrOpen = true;
  function $() { return cv; }
  function qrVCard() { return vcard(S.set); }

  var cv=$('qr_cv');if(!cv||!qrOpen)return;
  var ctx=cv.getContext('2d'),W=800,H=1120;cv.width=W;cv.height=H;
  ctx.fillStyle='#FFFFFF';ctx.fillRect(0,0,W,H);

  // Sculpted Navy-Indigo Top Banner with Watermark Rings & Double Ribbon
  var g=ctx.createLinearGradient(0,0,W,280);
  g.addColorStop(0,'#171A45');g.addColorStop(0.55,'#2A2E6E');g.addColorStop(1,'#4D50A2');
  ctx.fillStyle=g;
  ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(W,0);ctx.lineTo(W,190);
  ctx.bezierCurveTo(W*0.68,260,W*0.32,120,0,210);ctx.closePath();ctx.fill();

  // Subtle concentric watermark arcs top-right
  ctx.strokeStyle='rgba(249,223,119,0.14)';ctx.lineWidth=3;
  for(var a=1;a<=3;a++){ctx.beginPath();ctx.arc(W-40,30,45*a,0,Math.PI*2);ctx.stroke()}

  // Parallel Gold + Indigo double ribbon along curve
  ctx.strokeStyle='#F9DF77';ctx.lineWidth=7;
  ctx.beginPath();ctx.moveTo(0,210);ctx.bezierCurveTo(W*0.32,120,W*0.68,260,W,190);ctx.stroke();
  ctx.strokeStyle='rgba(77,80,162,0.30)';ctx.lineWidth=3;
  ctx.beginPath();ctx.moveTo(0,224);ctx.bezierCurveTo(W*0.32,134,W*0.68,274,W,204);ctx.stroke();

  // Top-left Organization Tag
  ctx.textAlign='left';
  ctx.fillStyle='#F9DF77';ctx.font='800 19px system-ui,-apple-system,sans-serif';
  ctx.fillText((S.set.qrOrg||'DIGITAL CONTACT CARD').toUpperCase(),48,68);
  ctx.fillStyle='rgba(255,255,255,0.75)';ctx.font='600 15px system-ui,-apple-system,sans-serif';
  ctx.fillText('INSTANT VCARD',48,94);

  // Floating Monogram Crest overlapping the wave
  var mx=W/2,my=196,mr=52;
  ctx.fillStyle='#FFFFFF';ctx.beginPath();ctx.arc(mx,my,mr+8,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#1B1E4F';ctx.beginPath();ctx.arc(mx,my,mr,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#F9DF77';ctx.lineWidth=4;ctx.stroke();
  ctx.textAlign='center';ctx.fillStyle='#F9DF77';ctx.font='800 46px system-ui,-apple-system,sans-serif';
  ctx.fillText(((S.set.name||'U').trim()[0]||'U').toUpperCase(),mx,my+16);

  // Name & Outlined Designation Pill
  ctx.fillStyle='#1B1E4F';ctx.font='800 42px system-ui,-apple-system,sans-serif';
  ctx.fillText(S.set.name||'Your Name',W/2,306);
  var role=S.set.qrRole||'Contact Card';
  ctx.font='700 20px system-ui,-apple-system,sans-serif';
  var rw=Math.min(520,Math.max(180,ctx.measureText(role).width+52));
  ctx.fillStyle='#F4F5FB';ctx.beginPath();ctx.roundRect(W/2-rw/2,326,rw,40,20);ctx.fill();
  ctx.strokeStyle='#4D50A2';ctx.lineWidth=1.6;ctx.stroke();
  ctx.fillStyle='#2F3273';ctx.fillText(role,W/2,353);

  // Elevated QR Frame with Gold Corner Viewfinder Brackets
  var mat=qrMatrix(qrVCard()),n=mat.length,box=384,bx=(W-box)/2,by=396,cell=Math.floor(box/(n+8)),qsz=cell*n,ox=bx+Math.floor((box-qsz)/2),oy=by+Math.floor((box-qsz)/2);
  ctx.imageSmoothingEnabled=false;
  ctx.save();
  ctx.shadowColor='rgba(27,30,79,0.14)';ctx.shadowBlur=26;ctx.shadowOffsetY=10;
  ctx.fillStyle='#FFFFFF';ctx.beginPath();ctx.roundRect(bx,by,box,box,24);ctx.fill();
  ctx.restore();
  ctx.strokeStyle='#DCE0F2';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(bx,by,box,box,24);ctx.stroke();

  // Gold Viewfinder Corner Brackets around QR box
  ctx.strokeStyle='#EAB820';ctx.lineWidth=6;ctx.lineCap='round';
  var bl=28,padO=10,x1=bx-padO,y1=by-padO,x2=bx+box+padO,y2=by+box+padO;
  ctx.beginPath();
  ctx.moveTo(x1,y1+bl);ctx.lineTo(x1,y1);ctx.lineTo(x1+bl,y1);
  ctx.moveTo(x2-bl,y1);ctx.lineTo(x2,y1);ctx.lineTo(x2,y1+bl);
  ctx.moveTo(x1,y2-bl);ctx.lineTo(x1,y2);ctx.lineTo(x1+bl,y2);
  ctx.moveTo(x2-bl,y2);ctx.lineTo(x2,y2);ctx.lineTo(x2,y2-bl);
  ctx.stroke();

  ctx.fillStyle='#000000';
  for(var r=0;r<n;r++)for(var c=0;c<n;c++)if(mat[r][c])ctx.fillRect(ox+c*cell,oy+r*cell,cell,cell);

  // Scan Pill
  ctx.fillStyle='#1B1E4F';ctx.beginPath();ctx.roundRect(W/2-155,810,310,40,20);ctx.fill();
  ctx.fillStyle='#F9DF77';ctx.font='800 17px system-ui,-apple-system,sans-serif';
  ctx.fillText('SCAN TO SAVE CONTACT',W/2,836);

  // Two-column Contact Tiles with Accent Dots
  function qTile(x,y,w,lbl,val){
    ctx.fillStyle='#F6F7FC';ctx.beginPath();ctx.roundRect(x,y,w,94,18);ctx.fill();
    ctx.strokeStyle='#DCE0F2';ctx.lineWidth=1.5;ctx.stroke();
    ctx.fillStyle='#4D50A2';ctx.fillRect(x+18,y+24,5,46);
    ctx.textAlign='left';
    ctx.fillStyle='#6B7094';ctx.font='700 15px system-ui,-apple-system,sans-serif';ctx.fillText(lbl,x+34,y+36);
    ctx.fillStyle='#1B1E4F';
    var maxW=w-52,txt=String(val||'');
    ctx.font='800 22px system-ui,-apple-system,sans-serif';
    while(txt.length>4&&ctx.measureText(txt).width>maxW)txt=txt.slice(0,-2)+'…';
    ctx.fillText(txt,x+34,y+70);
  }
  qTile(54,878,336,'PHONE / MOBILE',S.set.qrPhone||'Not set');
  qTile(410,878,336,'EMAIL',S.set.qrEmail||'Not set');

  // Asymmetrical Bottom Accents (Left Navy Wave + Right Gold Arc)
  ctx.fillStyle='#1B1E4F';
  ctx.beginPath();ctx.moveTo(0,H-110);ctx.bezierCurveTo(100,H-95,95,H-25,175,H);ctx.lineTo(0,H);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#F9DF77';ctx.lineWidth=6;
  ctx.beginPath();ctx.moveTo(0,H-110);ctx.bezierCurveTo(100,H-95,95,H-25,175,H);ctx.stroke();
  ctx.strokeStyle='#F9DF77';ctx.lineWidth=20;
  ctx.beginPath();ctx.arc(W-40,H+20,105,Math.PI,Math.PI*1.65,false);ctx.stroke();

  ctx.textAlign='center';ctx.fillStyle='#6B7094';ctx.font='600 17px system-ui,-apple-system,sans-serif';
  ctx.fillText('Offline vCard QR',W/2,1048);
  ctx.textAlign='left';

}
