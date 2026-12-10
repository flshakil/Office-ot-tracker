// ID card canvas drawing: original code kept verbatim, wrapped so it receives its inputs explicitly.
import { qrMatrix, qrVCard as vcard } from './qr.js';

export function createIdPainter(cv, S) {
  /* eslint-disable */
  var idOpen = true;
  function $() { return cv; }
  function qrVCard() { return vcard(S.set); }
function drawIDBarcode(ctx,W,y,h,col){
  var bars=[],totW=0;
  for(var i=0;i<34;i++){var bw=((i*7+3)%4)+2,gp=(i%3)+4;bars.push([bw,gp]);totW+=bw+(i<33?gp:0)}
  var bx=Math.round((W-totW)/2);
  ctx.fillStyle=col;
  for(var i=0;i<bars.length;i++){ctx.fillRect(bx,y,bars[i][0],h);bx+=bars[i][0]+bars[i][1]}
}
function paintIDCard(img){
  var _tp=S.set.idTpl||'classic';if(_tp==='classic'){paintIDClassicFront(img);return}if(_tp==='pro'){paintIDProFront(img);return}
  var cv=$('id_cv');if(!cv||!idOpen)return;
  var ctx=cv.getContext('2d'),W=720,H=1140;cv.width=W;cv.height=H;
  // White base (swapped from Navy)
  ctx.fillStyle='#FFFFFF';ctx.fillRect(0,0,W,H);
  // Top curved Navy-Indigo wave (swapped from White)
  var g=ctx.createLinearGradient(0,0,W,340);
  g.addColorStop(0,'#1D2052');g.addColorStop(0.55,'#262966');g.addColorStop(1,'#4D50A2');
  ctx.fillStyle=g;
  ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(W,0);ctx.lineTo(W,185);
  ctx.bezierCurveTo(W*0.72,225,W*0.30,105,0,340);ctx.closePath();ctx.fill();
  var cx=W/2,cy=238,R=108,ringR=138,lw=24;
  ctx.strokeStyle='#FFFFFF';ctx.lineWidth=lw;ctx.lineCap='butt';
  ctx.beginPath();ctx.arc(cx,cy,ringR,-Math.PI,0,false);ctx.stroke();
  ctx.strokeStyle='#F9DF77';ctx.lineWidth=lw;
  ctx.beginPath();ctx.moveTo(cx-ringR,0);ctx.lineTo(cx-ringR,cy);ctx.stroke();
  ctx.beginPath();ctx.arc(cx,cy,ringR,0,Math.PI,false);ctx.stroke();
  ctx.save();ctx.beginPath();ctx.arc(cx,cy,R,0,Math.PI*2);ctx.clip();
  if(img){ctx.drawImage(img,cx-R,cy-R,R*2,R*2)}
  else{
    ctx.fillStyle='#ECEEF9';ctx.fillRect(cx-R,cy-R,R*2,R*2);
    ctx.fillStyle='#2F3273';ctx.font='800 80px system-ui,-apple-system,sans-serif';ctx.textAlign='center';
    ctx.fillText(((S.set.name||'U').trim()[0]||'U').toUpperCase(),cx,cy+28);
  }
  ctx.restore();
  ctx.strokeStyle='#FFFFFF';ctx.lineWidth=5;ctx.beginPath();ctx.arc(cx,cy,R+2,0,Math.PI*2);ctx.stroke();
  ctx.textAlign='center';
  ctx.fillStyle='#1D2052';ctx.font='800 42px system-ui,-apple-system,sans-serif';
  ctx.fillText(S.set.name||'Your Name',W/2,442);
  var role=S.set.qrRole||'Employee';
  ctx.font='700 22px system-ui,-apple-system,sans-serif';
  var rw=Math.min(540,Math.max(180,ctx.measureText(role).width+52));
  ctx.fillStyle='#EEF0FA';ctx.beginPath();ctx.roundRect(W/2-rw/2,462,rw,42,21);ctx.fill();
  ctx.strokeStyle='#CBD0EA';ctx.lineWidth=1.5;ctx.stroke();
  ctx.fillStyle='#4D50A2';ctx.fillText(role,W/2,490);
  function cell(x,y,lbl,val,bg,bd,lfg,vfg){
    ctx.fillStyle=bg||'#F6F7FC';ctx.beginPath();ctx.roundRect(x,y,296,98,18);ctx.fill();
    ctx.strokeStyle=bd||'#DCE0F2';ctx.lineWidth=1.5;ctx.stroke();
    ctx.textAlign='left';
    ctx.fillStyle=lfg||'#6B7094';ctx.font='700 17px system-ui,-apple-system,sans-serif';ctx.fillText(lbl,x+20,y+34);
    ctx.fillStyle=vfg||'#1D2052';ctx.font='800 26px system-ui,-apple-system,sans-serif';ctx.fillText(val,x+20,y+74);
  }
  cell(52,530,'ID NUMBER',S.set.idNo||'EMP-001');
  cell(372,530,'BLOOD GROUP',S.set.idBlood||'AB+','#FFF3F2','#F5C2C0','#B42318','#B42318');
  cell(52,644,'EMERGENCY / PHONE',S.set.qrPhone||'Not set');
  cell(372,644,'DEPARTMENT',S.set.idDept||'Graphics');
  var mat=qrMatrix(qrVCard()),n=mat.length,cellSz=Math.floor(240/(n+8)),qsz=cellSz*n,boxS=240,boxX=W/2-boxS/2,boxY=770,qx=W/2-Math.floor(qsz/2),qy=boxY+Math.floor((boxS-qsz)/2);
  ctx.fillStyle='#FFFFFF';ctx.beginPath();ctx.roundRect(boxX,boxY,boxS,boxS,20);ctx.fill();
  ctx.strokeStyle='#DCE0F2';ctx.lineWidth=2;ctx.stroke();
  ctx.fillStyle='#1D2052';
  for(var r=0;r<n;r++)for(var c=0;c<n;c++)if(mat[r][c])ctx.fillRect(qx+c*cellSz,qy+r*cellSz,cellSz,cellSz);
  ctx.textAlign='center';ctx.fillStyle='#6B7094';ctx.font='600 18px system-ui,-apple-system,sans-serif';
  ctx.fillText('Scan QR to save contact',W/2,1054);
  ctx.fillStyle='#262966';
  ctx.beginPath();ctx.moveTo(0,H-95);ctx.quadraticCurveTo(95,H-75,150,H);ctx.lineTo(0,H);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#F9DF77';ctx.lineWidth=22;
  ctx.beginPath();ctx.arc(W-45,H+22,118,Math.PI,Math.PI*1.65,false);ctx.stroke();
  ctx.textAlign='left';
}
function paintIDBack(){
  var _tp=S.set.idTpl||'classic';if(_tp==='classic'){paintIDClassicBack();return}if(_tp==='pro'){paintIDProBack();return}
  var cv=$('id_cv');if(!cv||!idOpen)return;
  var ctx=cv.getContext('2d'),W=720,H=1140;cv.width=W;cv.height=H;
  // White base
  ctx.fillStyle='#FFFFFF';ctx.fillRect(0,0,W,H);
  // Distinct mirrored Navy wave at top (complements Front without being 100% identical)
  var g=ctx.createLinearGradient(0,0,W,260);
  g.addColorStop(0,'#4D50A2');g.addColorStop(0.45,'#262966');g.addColorStop(1,'#1D2052');
  ctx.fillStyle=g;
  ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(W,0);ctx.lineTo(W,270);
  ctx.bezierCurveTo(W*0.68,145,W*0.32,210,0,155);ctx.closePath();ctx.fill();
  var cx=W/2,cy=210,ringR=126,lw=22;
  ctx.fillStyle='#FFFFFF';ctx.beginPath();ctx.arc(cx,cy,ringR-lw/2,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#FFFFFF';ctx.lineWidth=lw;ctx.lineCap='butt';
  ctx.beginPath();ctx.arc(cx,cy,ringR,-Math.PI,0,false);ctx.stroke();
  ctx.strokeStyle='#F9DF77';ctx.lineWidth=lw;
  ctx.beginPath();ctx.moveTo(cx-ringR,0);ctx.lineTo(cx-ringR,cy);ctx.stroke();
  ctx.beginPath();ctx.arc(cx,cy,ringR,0,Math.PI,false);ctx.stroke();
  ctx.textAlign='center';
  ctx.fillStyle='#1D2052';ctx.font='800 24px system-ui,-apple-system,sans-serif';
  ctx.fillText((S.set.qrOrg||'OFFICE ID').toUpperCase(),cx,cy+2);
  ctx.fillStyle='#4D50A2';ctx.font='700 16px system-ui,-apple-system,sans-serif';
  ctx.fillText('IDENTITY CARD',cx,cy+30);
  function rowBox(y,lbl,val){
    ctx.fillStyle='#F6F7FC';ctx.beginPath();ctx.roundRect(52,y,W-104,96,18);ctx.fill();
    ctx.strokeStyle='#DCE0F2';ctx.lineWidth=1.5;ctx.stroke();
    ctx.textAlign='left';
    ctx.fillStyle='#6B7094';ctx.font='700 16px system-ui,-apple-system,sans-serif';ctx.fillText(lbl,76,y+30);
    ctx.fillStyle='#1D2052';
    var maxW=W-152,txt=String(val||'');
    ctx.font='700 23px system-ui,-apple-system,sans-serif';
    if(ctx.measureText(txt).width<=maxW){ctx.fillText(txt,76,y+68);return}
    ctx.font='700 19px system-ui,-apple-system,sans-serif';
    var words=txt.split(/\s+/),l1='',l2='',i=0;
    for(;i<words.length;i++){var test=l1?l1+' '+words[i]:words[i];if(ctx.measureText(test).width<=maxW){l1=test}else{break}}
    if(!l1){l1=txt.slice(0,32);l2=txt.slice(32)}else{l2=words.slice(i).join(' ')}
    while(l2&&ctx.measureText(l2).width>maxW)l2=l2.slice(0,-2)+'…';
    if(l2){ctx.fillText(l1,76,y+56);ctx.fillText(l2,76,y+81)}else{ctx.fillText(l1,76,y+68)}
  }
  rowBox(372,'EMAIL ADDRESS',S.set.qrEmail||'Not set');
  rowBox(478,'OFFICE / ADDRESS',S.set.idAddr||'Dhaka, Bangladesh');
  rowBox(584,'EMERGENCY CONTACT',S.set.qrPhone||'Not set');
  ctx.fillStyle='#FFF8E1';ctx.beginPath();ctx.roundRect(52,698,W-104,136,18);ctx.fill();
  ctx.strokeStyle='#F2D04E';ctx.lineWidth=1.5;ctx.stroke();
  ctx.textAlign='center';
  ctx.fillStyle='#8A6300';ctx.font='800 18px system-ui,-apple-system,sans-serif';ctx.fillText('IMPORTANT NOTICE',W/2,734);
  ctx.fillStyle='#4A3800';ctx.font='600 20px system-ui,-apple-system,sans-serif';
  ctx.fillText('This card is the property of the issuing office.',W/2,772);
  ctx.fillText('If found, please return or call the number above.',W/2,804);
  ctx.strokeStyle='#CBD0EA';ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(90,926);ctx.lineTo(310,926);ctx.stroke();
  ctx.beginPath();ctx.moveTo(410,926);ctx.lineTo(630,926);ctx.stroke();
  ctx.fillStyle='#2F3273';ctx.font='italic 700 26px Georgia,serif';
  ctx.fillText(S.set.name||'Holder',200,912);ctx.fillText('Authorized',520,912);
  ctx.fillStyle='#6B7094';ctx.font='700 16px system-ui,-apple-system,sans-serif';
  ctx.fillText('HOLDER SIGNATURE',200,954);ctx.fillText('ISSUING AUTHORITY',520,954);
  drawIDBarcode(ctx,W,990,46,'#1D2052');
  ctx.fillStyle='#6B7094';ctx.font='700 16px system-ui,-apple-system,sans-serif';
  ctx.fillText((S.set.idNo||'EMP-001')+' · '+(S.set.idBlood||'AB+'),W/2,1064);
  ctx.strokeStyle='#F9DF77';ctx.lineWidth=22;
  ctx.beginPath();ctx.arc(45,H+22,118,Math.PI*1.35,Math.PI*2,false);ctx.stroke();
  ctx.fillStyle='#262966';
  ctx.beginPath();ctx.moveTo(W,H-95);ctx.quadraticCurveTo(W-95,H-75,W-150,H);ctx.lineTo(W,H);ctx.closePath();ctx.fill();
  ctx.textAlign='left';
}
function paintIDClassicFront(img){
  var cv=$('id_cv');if(!cv||!idOpen)return;
  var ctx=cv.getContext('2d'),W=720,H=1140;cv.width=W;cv.height=H;
  ctx.fillStyle='#FFFFFF';ctx.fillRect(0,0,W,H);

  // Top Organic S-Curve Navy Wave (matching reference)
  var g=ctx.createLinearGradient(0,0,W,260);
  g.addColorStop(0,'#1B1E4F');g.addColorStop(0.6,'#2F3273');g.addColorStop(1,'#4D50A2');
  ctx.fillStyle=g;
  ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(W,0);ctx.lineTo(W,60);
  ctx.bezierCurveTo(W*0.62,40,W*0.48,235,0,220);ctx.closePath();ctx.fill();

  // Gold Ribbon Border along Top Wave
  ctx.strokeStyle='#F9DF77';ctx.lineWidth=8;
  ctx.beginPath();ctx.moveTo(0,220);ctx.bezierCurveTo(W*0.48,235,W*0.62,40,W,60);ctx.stroke();

  // Bottom-Right Organic Corner Wave + Gold Border
  ctx.fillStyle='#1B1E4F';
  ctx.beginPath();ctx.moveTo(W,H-170);ctx.bezierCurveTo(W-135,H-160,W-120,H-40,W-235,H);ctx.lineTo(W,H);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#F9DF77';ctx.lineWidth=7;
  ctx.beginPath();ctx.moveTo(W,H-170);ctx.bezierCurveTo(W-135,H-160,W-120,H-40,W-235,H);ctx.stroke();

  // Top-Left Concentric Ring Brand Mark + Company Name
  ctx.strokeStyle='#F9DF77';ctx.lineWidth=4;ctx.beginPath();ctx.arc(62,76,20,0,Math.PI*2);ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,0.6)';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(62,76,12,0,Math.PI*2);ctx.stroke();
  ctx.textAlign='left';ctx.fillStyle='#FFFFFF';ctx.font='800 24px system-ui,-apple-system,sans-serif';
  ctx.fillText((S.set.qrOrg||'OFFICE ID').toUpperCase(),96,84);

  // Lanyard slot
  ctx.fillStyle='rgba(255,255,255,0.9)';ctx.beginPath();ctx.roundRect(W/2-46,24,92,15,7);ctx.fill();

  // Portrait Circle + Floating Small Gold Accent Ring (reference detail)
  var cx=W/2,cy=266,R=112;
  ctx.fillStyle='#FFFFFF';ctx.beginPath();ctx.arc(cx,cy,R+10,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#DCE0F2';ctx.lineWidth=4;ctx.stroke();
  ctx.save();ctx.beginPath();ctx.arc(cx,cy,R,0,Math.PI*2);ctx.clip();
  if(img){ctx.drawImage(img,cx-R,cy-R,R*2,R*2)}
  else{ctx.fillStyle='#E8EAF6';ctx.fillRect(cx-R,cy-R,R*2,R*2);ctx.fillStyle='#2F3273';ctx.font='800 84px system-ui,-apple-system,sans-serif';ctx.textAlign='center';ctx.fillText(((S.set.name||'U').trim()[0]||'U').toUpperCase(),cx,cy+30)}
  ctx.restore();
  // Floating Gold/Indigo ring at bottom-right of portrait
  ctx.fillStyle='#FFFFFF';ctx.beginPath();ctx.arc(cx+96,cy+84,26,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#4D50A2';ctx.lineWidth=7;ctx.beginPath();ctx.arc(cx+96,cy+84,24,0,Math.PI*2);ctx.stroke();

  // Name & Outlined Designation Pill (keeping existing text & colors)
  ctx.textAlign='center';
  ctx.fillStyle='#1B1E4F';ctx.font='800 42px system-ui,-apple-system,sans-serif';ctx.fillText(S.set.name||'Your Name',W/2,442);
  var role=S.set.qrRole||'Employee';ctx.font='700 21px system-ui,-apple-system,sans-serif';
  var rw=Math.min(540,Math.max(180,ctx.measureText(role).width+52));
  ctx.fillStyle='#F4F5FB';ctx.beginPath();ctx.roundRect(W/2-rw/2,462,rw,42,21);ctx.fill();
  ctx.strokeStyle='#4D50A2';ctx.lineWidth=1.8;ctx.stroke();
  ctx.fillStyle='#2F3273';ctx.fillText(role,W/2,490);

  // Clean 2x2 Info Cards (keeping existing text & colors)
  function cell(x,y,lbl,val,hl){
    ctx.fillStyle=hl?'#FFF3F2':'#F6F7FC';ctx.beginPath();ctx.roundRect(x,y,296,98,18);ctx.fill();
    ctx.strokeStyle=hl?'#F5C2C0':'#DCE0F2';ctx.lineWidth=1.5;ctx.stroke();
    ctx.textAlign='left';
    ctx.fillStyle=hl?'#B42318':'#6B7094';ctx.font='700 16px system-ui,-apple-system,sans-serif';ctx.fillText(lbl,x+20,y+34);
    ctx.fillStyle=hl?'#B42318':'#1B1E4F';ctx.font='800 26px system-ui,-apple-system,sans-serif';ctx.fillText(val,x+20,y+74);
  }
  cell(52,532,'ID NUMBER',S.set.idNo||'EMP-001',false);
  cell(372,532,'BLOOD GROUP',S.set.idBlood||'AB+',true);
  cell(52,646,'EMERGENCY / PHONE',S.set.qrPhone||'Not set',false);
  cell(372,646,'DEPARTMENT',S.set.idDept||'Graphics',false);

  // Centered Scannable QR Code
  var mat=qrMatrix(qrVCard()),n=mat.length,cellSz=Math.floor(240/(n+8)),qsz=cellSz*n,boxS=240,boxX=W/2-boxS/2,boxY=772,qx=W/2-Math.floor(qsz/2),qy=boxY+Math.floor((boxS-qsz)/2);
  ctx.imageSmoothingEnabled=false;
  ctx.fillStyle='#FFFFFF';ctx.beginPath();ctx.roundRect(boxX,boxY,boxS,boxS,20);ctx.fill();
  ctx.strokeStyle='#DCE0F2';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#000000';
  for(var r=0;r<n;r++)for(var c=0;c<n;c++)if(mat[r][c])ctx.fillRect(qx+c*cellSz,qy+r*cellSz,cellSz,cellSz);
  ctx.textAlign='center';ctx.fillStyle='#6B7094';ctx.font='600 17px system-ui,-apple-system,sans-serif';ctx.fillText('Scan QR to save contact',W/2,1050);
  ctx.textAlign='left';
}
function paintIDClassicBack(){
  var cv=$('id_cv');if(!cv||!idOpen)return;
  var ctx=cv.getContext('2d'),W=720,H=1140;cv.width=W;cv.height=H;
  ctx.fillStyle='#FFFFFF';ctx.fillRect(0,0,W,H);

  // Top-Left Organic Navy Corner Wave + Gold Border (matching reference Back Side)
  ctx.fillStyle='#1B1E4F';
  ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(255,0);ctx.bezierCurveTo(175,75,155,140,0,155);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#F9DF77';ctx.lineWidth=7;
  ctx.beginPath();ctx.moveTo(255,0);ctx.bezierCurveTo(175,75,155,140,0,155);ctx.stroke();

  // Bottom Large Organic S-Curve Navy Wave + Gold Border (matching reference Back Side)
  var bg=ctx.createLinearGradient(0,H-240,W,H);
  bg.addColorStop(0,'#2F3273');bg.addColorStop(0.55,'#1B1E4F');bg.addColorStop(1,'#151842');
  ctx.fillStyle=bg;
  ctx.beginPath();ctx.moveTo(0,H-45);ctx.bezierCurveTo(W*0.42,H-55,W*0.48,H-225,W,H-210);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#F9DF77';ctx.lineWidth=8;
  ctx.beginPath();ctx.moveTo(0,H-45);ctx.bezierCurveTo(W*0.42,H-55,W*0.48,H-225,W,H-210);ctx.stroke();

  // Lanyard slot & Top Title
  ctx.fillStyle='#E6E8F5';ctx.beginPath();ctx.roundRect(W/2-46,24,92,15,7);ctx.fill();
  ctx.textAlign='center';ctx.fillStyle='#1B1E4F';ctx.font='800 22px system-ui,-apple-system,sans-serif';
  ctx.fillText('CARD HOLDER INFORMATION',W/2,126);

  function rowBox(y,lbl,val){
    ctx.fillStyle='#F6F7FC';ctx.beginPath();ctx.roundRect(52,y,W-104,94,18);ctx.fill();
    ctx.strokeStyle='#DCE0F2';ctx.lineWidth=1.5;ctx.stroke();ctx.textAlign='left';
    ctx.fillStyle='#6B7094';ctx.font='700 15px system-ui,-apple-system,sans-serif';ctx.fillText(lbl,76,y+29);
    ctx.fillStyle='#1B1E4F';var maxW=W-152,txt=String(val||'');
    ctx.font='700 22px system-ui,-apple-system,sans-serif';
    if(ctx.measureText(txt).width<=maxW){ctx.fillText(txt,76,y+66);return}
    ctx.font='700 18px system-ui,-apple-system,sans-serif';
    var words=txt.split(/\s+/),l1='',l2='',i=0;
    for(;i<words.length;i++){var test=l1?l1+' '+words[i]:words[i];if(ctx.measureText(test).width<=maxW){l1=test}else{break}}
    if(!l1){l1=txt.slice(0,32);l2=txt.slice(32)}else{l2=words.slice(i).join(' ')}
    while(l2&&ctx.measureText(l2).width>maxW)l2=l2.slice(0,-2)+'…';
    if(l2){ctx.fillText(l1,76,y+54);ctx.fillText(l2,76,y+78)}else{ctx.fillText(l1,76,y+66)}
  }
  rowBox(172,'EMAIL ADDRESS',S.set.qrEmail||'Not set');
  rowBox(280,'OFFICE / ADDRESS',S.set.idAddr||'Dhaka, Bangladesh');
  rowBox(388,'EMERGENCY CONTACT',S.set.qrPhone||'Not set');

  ctx.fillStyle='#FFF8E1';ctx.beginPath();ctx.roundRect(52,502,W-104,136,18);ctx.fill();
  ctx.strokeStyle='#F2D04E';ctx.lineWidth=1.8;ctx.stroke();ctx.textAlign='center';
  ctx.fillStyle='#8A6300';ctx.font='800 18px system-ui,-apple-system,sans-serif';ctx.fillText('IMPORTANT NOTICE',W/2,538);
  ctx.fillStyle='#4A3800';ctx.font='600 19px system-ui,-apple-system,sans-serif';
  ctx.fillText('This card is the property of the issuing office.',W/2,576);
  ctx.fillText('If found, please return or call the number above.',W/2,608);

  ctx.strokeStyle='#CBD0EA';ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(90,746);ctx.lineTo(310,746);ctx.stroke();
  ctx.beginPath();ctx.moveTo(410,746);ctx.lineTo(630,746);ctx.stroke();
  ctx.fillStyle='#2F3273';ctx.font='italic 700 26px Georgia,serif';
  ctx.fillText(S.set.name||'Holder',200,732);ctx.fillText('Authorized',520,732);
  ctx.fillStyle='#6B7094';ctx.font='700 15px system-ui,-apple-system,sans-serif';
  ctx.fillText('HOLDER SIGNATURE',200,774);ctx.fillText('ISSUING AUTHORITY',520,774);

  drawIDBarcode(ctx,W,808,46,'#1B1E4F');
  ctx.fillStyle='#6B7094';ctx.font='700 16px system-ui,-apple-system,sans-serif';
  ctx.fillText((S.set.idNo||'EMP-001')+' · '+(S.set.idBlood||'AB+'),W/2,882);

  // Bottom Wave Brand Mark (inside bottom Navy wave)
  ctx.strokeStyle='#F9DF77';ctx.lineWidth=4;ctx.beginPath();ctx.arc(W/2-75,H-78,20,0,Math.PI*2);ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,0.6)';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(W/2-75,H-78,12,0,Math.PI*2);ctx.stroke();
  ctx.textAlign='left';ctx.fillStyle='#FFFFFF';ctx.font='800 26px system-ui,-apple-system,sans-serif';
  ctx.fillText((S.set.qrOrg||'OFFICE ID').toUpperCase(),W/2-40,H-69);
}
function paintIDProFront(img){
  var cv=$('id_cv');if(!cv||!idOpen)return;
  var ctx=cv.getContext('2d'),W=720,H=1140;cv.width=W;cv.height=H;
  ctx.fillStyle='#FFFFFF';ctx.fillRect(0,0,W,H);

  // Reference Subtle Diagonal Two-Tone Split
  ctx.fillStyle='#F4F6FB';
  ctx.beginPath();ctx.moveTo(W*0.16,H);ctx.lineTo(W,H*0.38);ctx.lineTo(W,H);ctx.closePath();ctx.fill();

  // Top-Right Indigo Secondary Wing
  ctx.fillStyle='#4D50A2';
  ctx.beginPath();ctx.moveTo(W-210,0);ctx.lineTo(W,0);ctx.lineTo(W,68);ctx.lineTo(W-260,68);ctx.closePath();ctx.fill();

  // Top-Left Deep Navy Geometric Header with Rounded Diagonal Corner
  var g=ctx.createLinearGradient(0,0,W*0.85,160);
  g.addColorStop(0,'#13163D');g.addColorStop(1,'#262966');
  ctx.fillStyle=g;
  ctx.beginPath();
  ctx.moveTo(0,0);ctx.lineTo(W-120,0);ctx.lineTo(W-235,118);
  ctx.quadraticCurveTo(W-262,146,W-302,146);
  ctx.lineTo(0,146);ctx.closePath();ctx.fill();

  // Thin Gold Accent Line along Top Navy Edge
  ctx.strokeStyle='#F9DF77';ctx.lineWidth=4;
  ctx.beginPath();ctx.moveTo(0,146);ctx.lineTo(W-302,146);
  ctx.quadraticCurveTo(W-262,146,W-235,118);ctx.lineTo(W-120,0);ctx.stroke();

  // Lanyard Slot & Top-Left Company Name
  ctx.fillStyle='rgba(255,255,255,0.28)';ctx.beginPath();ctx.roundRect(W/2-48,18,96,12,6);ctx.fill();
  ctx.textAlign='left';
  ctx.fillStyle='#FFFFFF';ctx.font='800 24px system-ui,-apple-system,sans-serif';
  ctx.fillText((S.set.qrOrg||'OFFICE ID').toUpperCase(),46,92);

  // Reference Square Portrait with Left Vertical Accent Bar
  var ps=204,px=W/2-ps/2,py=176;
  ctx.fillStyle='#DCE0F2';ctx.beginPath();ctx.roundRect(px-22,py+6,7,ps-12,3.5);ctx.fill();
  ctx.fillStyle='#F9DF77';ctx.beginPath();ctx.roundRect(px-22,py+6,7,44,3.5);ctx.fill();

  ctx.save();ctx.shadowColor='rgba(19,22,61,0.14)';ctx.shadowBlur=16;ctx.shadowOffsetY=6;
  ctx.fillStyle='#FFFFFF';ctx.beginPath();ctx.roundRect(px-4,py-4,ps+8,ps+8,10);ctx.fill();
  ctx.restore();
  ctx.strokeStyle='#DCE0F2';ctx.lineWidth=2;ctx.stroke();
  ctx.save();ctx.beginPath();ctx.roundRect(px,py,ps,ps,8);ctx.clip();
  if(img){ctx.drawImage(img,px,py,ps,ps)}
  else{
    ctx.fillStyle='#ECEEF9';ctx.fillRect(px,py,ps,ps);
    ctx.fillStyle='#2F3273';ctx.font='800 84px system-ui,-apple-system,sans-serif';ctx.textAlign='center';
    ctx.fillText(((S.set.name||'U').trim()[0]||'U').toUpperCase(),W/2,py+ps/2+28);
  }
  ctx.restore();

  // Name, Role & Reference Short Divider Line
  ctx.textAlign='center';
  ctx.fillStyle='#2F3273';ctx.font='800 40px system-ui,-apple-system,sans-serif';
  ctx.fillText(S.set.name||'Your Name',W/2,434);
  ctx.fillStyle='#6B7094';ctx.font='700 19px system-ui,-apple-system,sans-serif';
  ctx.fillText((S.set.qrRole||'Employee').toUpperCase(),W/2,468);
  ctx.strokeStyle='#CBD0EA';ctx.lineWidth=2.5;
  ctx.beginPath();ctx.moveTo(W/2-75,490);ctx.lineTo(W/2+75,490);ctx.stroke();

  // Exact Same 2x2 Info Grid (Soft-Red Blood Group)
  function cell(x,y,lbl,val,bg,bd,lfg,vfg){
    ctx.fillStyle=bg||'#FFFFFF';ctx.beginPath();ctx.roundRect(x,y,296,94,16);ctx.fill();
    ctx.strokeStyle=bd||'#DCE0F2';ctx.lineWidth=1.5;ctx.stroke();
    ctx.textAlign='left';
    ctx.fillStyle=lfg||'#6B7094';ctx.font='700 16px system-ui,-apple-system,sans-serif';ctx.fillText(lbl,x+20,y+33);
    ctx.fillStyle=vfg||'#171A45';ctx.font='800 25px system-ui,-apple-system,sans-serif';ctx.fillText(val,x+20,y+70);
  }
  cell(52,516,'ID NUMBER',S.set.idNo||'EMP-001');
  cell(372,516,'BLOOD GROUP',S.set.idBlood||'AB+','#FFF3F2','#F5C2C0','#B42318','#B42318');
  cell(52,626,'DEPARTMENT',S.set.idDept||'Graphics');
  cell(372,626,'PHONE',S.set.qrPhone||'Not set');

  // Centered Scannable QR Code
  var mat=qrMatrix(qrVCard()),n=mat.length,box=226,cellSz=Math.floor(box/(n+8)),qsz=cellSz*n,bx=W/2-box/2,by=744,qx=W/2-Math.floor(qsz/2),qy=by+Math.floor((box-qsz)/2);
  ctx.imageSmoothingEnabled=false;
  ctx.fillStyle='#FFFFFF';ctx.beginPath();ctx.roundRect(bx,by,box,box,18);ctx.fill();
  ctx.strokeStyle='#DCE0F2';ctx.lineWidth=2;ctx.stroke();
  ctx.fillStyle='#000000';
  for(var r=0;r<n;r++)for(var c=0;c<n;c++)if(mat[r][c])ctx.fillRect(qx+c*cellSz,qy+r*cellSz,cellSz,cellSz);
  ctx.textAlign='center';ctx.fillStyle='#6B7094';ctx.font='600 17px system-ui,-apple-system,sans-serif';
  ctx.fillText('Scan QR to save contact',W/2,1006);

  // Reference Bottom Geometric Cut (Indigo Wing Left + Deep Navy Block Right)
  ctx.fillStyle='#4D50A2';
  ctx.beginPath();ctx.moveTo(0,H-104);ctx.lineTo(220,H-104);ctx.lineTo(95,H);ctx.lineTo(0,H);ctx.closePath();ctx.fill();

  var bg2=ctx.createLinearGradient(120,H-104,W,H);
  bg2.addColorStop(0,'#262966');bg2.addColorStop(1,'#13163D');
  ctx.fillStyle=bg2;
  ctx.beginPath();
  ctx.moveTo(W,H);ctx.lineTo(120,H);ctx.lineTo(228,H-78);
  ctx.quadraticCurveTo(256,H-104,296,H-104);
  ctx.lineTo(W,H-104);ctx.closePath();ctx.fill();

  ctx.strokeStyle='#F9DF77';ctx.lineWidth=4;
  ctx.beginPath();ctx.moveTo(120,H);ctx.lineTo(228,H-78);
  ctx.quadraticCurveTo(256,H-104,296,H-104);ctx.lineTo(W,H-104);ctx.stroke();
  ctx.textAlign='left';
}
function paintIDProBack(){
  var cv=$('id_cv');if(!cv||!idOpen)return;
  var ctx=cv.getContext('2d'),W=720,H=1140;cv.width=W;cv.height=H;
  ctx.fillStyle='#FFFFFF';ctx.fillRect(0,0,W,H);

  // Matching Subtle Diagonal Two-Tone Split
  ctx.fillStyle='#F4F6FB';
  ctx.beginPath();ctx.moveTo(W*0.16,H);ctx.lineTo(W,H*0.38);ctx.lineTo(W,H);ctx.closePath();ctx.fill();

  // Matching Top Geometric Header
  ctx.fillStyle='#4D50A2';
  ctx.beginPath();ctx.moveTo(W-210,0);ctx.lineTo(W,0);ctx.lineTo(W,68);ctx.lineTo(W-260,68);ctx.closePath();ctx.fill();
  var g=ctx.createLinearGradient(0,0,W*0.85,160);
  g.addColorStop(0,'#13163D');g.addColorStop(1,'#262966');
  ctx.fillStyle=g;
  ctx.beginPath();
  ctx.moveTo(0,0);ctx.lineTo(W-120,0);ctx.lineTo(W-235,118);
  ctx.quadraticCurveTo(W-262,146,W-302,146);
  ctx.lineTo(0,146);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#F9DF77';ctx.lineWidth=4;
  ctx.beginPath();ctx.moveTo(0,146);ctx.lineTo(W-302,146);
  ctx.quadraticCurveTo(W-262,146,W-235,118);ctx.lineTo(W-120,0);ctx.stroke();

  ctx.fillStyle='rgba(255,255,255,0.28)';ctx.beginPath();ctx.roundRect(W/2-48,18,96,12,6);ctx.fill();
  ctx.textAlign='left';
  ctx.fillStyle='#FFFFFF';ctx.font='800 24px system-ui,-apple-system,sans-serif';
  ctx.fillText((S.set.qrOrg||'OFFICE ID').toUpperCase(),46,84);
  ctx.fillStyle='#F9DF77';ctx.font='700 14px system-ui,-apple-system,sans-serif';
  ctx.fillText('IDENTITY CREDENTIAL · TERMS',46,114);

  function rowBox(y,lbl,val){
    ctx.fillStyle='#FFFFFF';ctx.beginPath();ctx.roundRect(52,y,W-104,96,16);ctx.fill();
    ctx.strokeStyle='#DCE0F2';ctx.lineWidth=1.5;ctx.stroke();
    ctx.textAlign='left';
    ctx.fillStyle='#6B7094';ctx.font='700 16px system-ui,-apple-system,sans-serif';ctx.fillText(lbl,74,y+30);
    ctx.fillStyle='#171A45';
    var maxW=W-148,txt=String(val||'');
    ctx.font='700 23px system-ui,-apple-system,sans-serif';
    if(ctx.measureText(txt).width<=maxW){ctx.fillText(txt,74,y+68);return}
    ctx.font='700 19px system-ui,-apple-system,sans-serif';
    var words=txt.split(/\s+/),l1='',l2='',i=0;
    for(;i<words.length;i++){var test=l1?l1+' '+words[i]:words[i];if(ctx.measureText(test).width<=maxW){l1=test}else{break}}
    if(!l1){l1=txt.slice(0,32);l2=txt.slice(32)}else{l2=words.slice(i).join(' ')}
    while(l2&&ctx.measureText(l2).width>maxW)l2=l2.slice(0,-2)+'…';
    if(l2){ctx.fillText(l1,74,y+56);ctx.fillText(l2,74,y+80)}else{ctx.fillText(l1,74,y+68)}
  }
  rowBox(192,'EMAIL ADDRESS',S.set.qrEmail||'Not set');
  rowBox(304,'OFFICE / ADDRESS',S.set.idAddr||'Dhaka, Bangladesh');
  rowBox(416,'EMERGENCY CONTACT',S.set.qrPhone||'Not set');

  ctx.fillStyle='#FFF8E1';ctx.beginPath();ctx.roundRect(52,540,W-104,136,18);ctx.fill();
  ctx.strokeStyle='#F2D04E';ctx.lineWidth=1.5;ctx.stroke();
  ctx.textAlign='center';
  ctx.fillStyle='#8A6300';ctx.font='800 18px system-ui,-apple-system,sans-serif';ctx.fillText('IMPORTANT NOTICE',W/2,576);
  ctx.fillStyle='#4A3800';ctx.font='600 20px system-ui,-apple-system,sans-serif';
  ctx.fillText('This card is the property of the issuing office.',W/2,614);
  ctx.fillText('If found, please return or call the number above.',W/2,646);

  ctx.strokeStyle='#CBD0EA';ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(90,786);ctx.lineTo(310,786);ctx.stroke();
  ctx.beginPath();ctx.moveTo(410,786);ctx.lineTo(630,786);ctx.stroke();
  ctx.fillStyle='#2F3273';ctx.font='italic 700 26px Georgia,serif';
  ctx.fillText(S.set.name||'Holder',200,772);ctx.fillText('Authorized',520,772);
  ctx.fillStyle='#6B7094';ctx.font='700 16px system-ui,-apple-system,sans-serif';
  ctx.fillText('HOLDER SIGNATURE',200,816);ctx.fillText('ISSUING AUTHORITY',520,816);

  drawIDBarcode(ctx,W,866,48,'#171A45');
  ctx.fillStyle='#6B7094';ctx.font='700 16px system-ui,-apple-system,sans-serif';
  ctx.fillText((S.set.idNo||'EMP-001')+' · '+(S.set.idBlood||'AB+'),W/2,942);

  // Matching Bottom Geometric Cut
  ctx.fillStyle='#4D50A2';
  ctx.beginPath();ctx.moveTo(0,H-104);ctx.lineTo(220,H-104);ctx.lineTo(95,H);ctx.lineTo(0,H);ctx.closePath();ctx.fill();
  var bg2=ctx.createLinearGradient(120,H-104,W,H);
  bg2.addColorStop(0,'#262966');bg2.addColorStop(1,'#13163D');
  ctx.fillStyle=bg2;
  ctx.beginPath();
  ctx.moveTo(W,H);ctx.lineTo(120,H);ctx.lineTo(228,H-78);
  ctx.quadraticCurveTo(256,H-104,296,H-104);
  ctx.lineTo(W,H-104);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#F9DF77';ctx.lineWidth=4;
  ctx.beginPath();ctx.moveTo(120,H);ctx.lineTo(228,H-78);
  ctx.quadraticCurveTo(256,H-104,296,H-104);ctx.lineTo(W,H-104);ctx.stroke();
  ctx.textAlign='left';
}
  return { front: paintIDCard, back: paintIDBack };
}
