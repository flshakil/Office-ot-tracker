import { qrMatrix } from './qr.js';

export const PAY_METHODS = ['bKash', 'Nagad', 'Rocket', 'Bank'];
export const payTypes = (method) => (method === 'Bank' ? ['Savings', 'Current', 'Salary'] : ['Personal', 'Agent', 'Merchant']);
export const activePayNo = (set) => (set.payMethod === 'Bank' ? set.payBankNum || '' : set.payNum || '');
export function maskAcct(no) {
  const t = String(no || '').trim(); if (!t) return 'Not set';
  return t.length <= 4 ? t : '\u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 ' + t.slice(-4);
}
export function payQRText(set) {
  const mt = set.payMethod || 'bKash', no = activePayNo(set) || 'Not set', nm = set.name || 'Account Holder';
  if (mt === 'Bank') return 'BANK: ' + (set.payBank || 'Bank') + (set.payBranch ? ' (' + set.payBranch + ')' : '') + '\nA/C: ' + no + '\nNAME: ' + nm;
  return no;
}
/** Switching method keeps the account type valid for that method (same rule as the original). */
export function methodPatch(set, m) {
  const p = { payMethod: PAY_METHODS.includes(m) ? m : 'bKash' };
  if (m === 'Bank' && ['Personal', 'Agent', 'Merchant'].includes(set.payType)) p.payType = 'Savings';
  if (m !== 'Bank' && ['Savings', 'Current', 'Salary'].includes(set.payType)) p.payType = 'Personal';
  return p;
}

/** Same drawing code as the original app, with the settings passed in. */
export function drawPayCard(cv, set) {
  var ctx=cv.getContext('2d'),W=960,H=580;cv.width=W;cv.height=H;
  var g=ctx.createLinearGradient(0,0,W,H);
  g.addColorStop(0,'#171A45');g.addColorStop(0.5,'#2A2E6E');g.addColorStop(1,'#46499A');
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.fillStyle='rgba(249,223,119,0.08)';
  ctx.beginPath();ctx.arc(840,90,210,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc(140,520,180,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='rgba(249,223,119,0.35)';ctx.lineWidth=3;
  ctx.beginPath();ctx.roundRect(14,14,W-28,H-28,28);ctx.stroke();

  var isBk=set.payMethod==='Bank',bkNm=(set.payBank||'').trim(),mt=(isBk?(bkNm?'BANK - '+bkNm.toUpperCase():'BANK'):(set.payMethod||'bKash').toUpperCase()),tp=(set.payType||(isBk?'Savings':'Personal')).toUpperCase();
  ctx.textAlign='left';
  ctx.fillStyle='#F9DF77';
  var fz=34;ctx.font='800 '+fz+'px system-ui,-apple-system,sans-serif';
  while(fz>20&&ctx.measureText(mt).width>510){fz-=2;ctx.font='800 '+fz+'px system-ui,-apple-system,sans-serif'}
  ctx.fillText(mt,52,82);
  ctx.fillStyle='rgba(255,255,255,0.78)';ctx.font='700 17px system-ui,-apple-system,sans-serif';
  ctx.fillText(tp+' ACCOUNT',52,110);

  // Gold EMV Chip
  var cx=52,cy=156,cw=76,ch=56;
  var cg=ctx.createLinearGradient(cx,cy,cx+cw,cy+ch);
  cg.addColorStop(0,'#FCEB9C');cg.addColorStop(0.5,'#F2CF52');cg.addColorStop(1,'#C99E2C');
  ctx.fillStyle=cg;ctx.beginPath();ctx.roundRect(cx,cy,cw,ch,10);ctx.fill();
  ctx.strokeStyle='rgba(23,26,69,0.45)';ctx.lineWidth=2;
  ctx.beginPath();
  ctx.moveTo(cx+24,cy);ctx.lineTo(cx+24,cy+ch);
  ctx.moveTo(cx+52,cy);ctx.lineTo(cx+52,cy+ch);
  ctx.moveTo(cx,cy+28);ctx.lineTo(cx+24,cy+28);
  ctx.moveTo(cx+52,cy+28);ctx.lineTo(cx+cw,cy+28);
  ctx.stroke();

  ctx.strokeStyle='rgba(255,255,255,0.72)';ctx.lineWidth=3;ctx.lineCap='round';
  for(var w=0;w<3;w++){ctx.beginPath();ctx.arc(154,184,12+w*10,-0.65,0.65,false);ctx.stroke()}

  // Account / Mobile Number (masked for Bank when payMask is ON)
  var rawNo=activePayNo(set).trim();
  var dispNo=!rawNo?(isBk?'•••• •••• 0000':'017XXXXXXXX'):((isBk&&set.payMask!==false)?maskAcct(rawNo):(rawNo.length>=10&&/^\d+$/.test(rawNo)?rawNo.replace(/(\d{4})(?=\d)/g,'$1 '):rawNo));
  ctx.fillStyle='#FFFFFF';ctx.font='700 36px ui-monospace,SFMono-Regular,Menlo,monospace';
  ctx.fillText(dispNo,52,298);

  ctx.fillStyle='rgba(255,255,255,0.62)';ctx.font='700 15px system-ui,-apple-system,sans-serif';
  ctx.fillText('ACCOUNT HOLDER',52,372);
  ctx.fillStyle='#FFFFFF';ctx.font='800 28px system-ui,-apple-system,sans-serif';
  ctx.fillText((set.name||'Your Name').toUpperCase(),52,408);

  var subLbl=isBk?'BRANCH':'REFERENCE';
  var subVal=isBk?(set.payBranch||set.payBank||'Main Branch'):(set.payNote||'Send Money / Payment');
  ctx.fillStyle='rgba(255,255,255,0.62)';ctx.font='700 15px system-ui,-apple-system,sans-serif';
  ctx.fillText(subLbl,52,468);
  ctx.fillStyle='#F9DF77';ctx.font='700 22px system-ui,-apple-system,sans-serif';
  ctx.fillText(subVal,52,500);

  // QR encodes clean copyable number/info with full 4-module white quiet zone & #000 contrast
  var qrPayload=rawNo?((isBk&&set.payMask!==false)?('BANK: '+(set.payBank||'Bank')+(set.payBranch?' ('+set.payBranch+')':'')+'\nA/C: ****'+rawNo.slice(-4)+'\nNAME: '+(set.name||'Holder')):payQRText(set)):'Set your payment number';
  var mat=qrMatrix(qrPayload),n=mat.length,box=354,bx=562,by=66,cell=Math.floor(box/(n+8)),qsz=cell*n,ox=bx+Math.floor((box-qsz)/2),oy=by+Math.floor((box-qsz)/2);
  ctx.imageSmoothingEnabled=false;
  ctx.fillStyle='#FFFFFF';ctx.beginPath();ctx.roundRect(bx,by,box,box,22);ctx.fill();
  ctx.fillStyle='#000000';
  for(var r=0;r<n;r++)for(var c=0;c<n;c++)if(mat[r][c])ctx.fillRect(ox+c*cell,oy+r*cell,cell,cell);

  ctx.fillStyle='rgba(249,223,119,0.20)';ctx.beginPath();ctx.roundRect(bx+57,444,240,42,21);ctx.fill();
  ctx.strokeStyle='rgba(249,223,119,0.58)';ctx.lineWidth=1.5;ctx.stroke();
  ctx.textAlign='center';ctx.fillStyle='#F9DF77';ctx.font='800 18px system-ui,-apple-system,sans-serif';
  ctx.fillText(isBk?'SCAN FOR INFO':'SCAN FOR NUMBER',bx+box/2,471);
  ctx.textAlign='left';
}
