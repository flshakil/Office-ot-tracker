// @ts-nocheck
// Exact 1:1 preserved runtime engine from Office_OT_Tracker.html.
// Wrapped in mountTrackerEngine() for React 18 StrictMode-safe mount/unmount.
export function mountTrackerEngine(): () => void {
var KEY='otv1',DAYS=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
var DEF={salary:0,start:'07:00',end:'15:30',std:8.5,rh:8,stdV:2,weekly:0,policy:'A',cur:'BDT',tz:'Asia/Dhaka',theme:'light',themeV:3,lang:'en',late:'offset',name:'',onb:'',duaMode:'off',duaDay:'',duaV:2,lvQuota:22,lvQV:2,hideSal:true,payRule:'hold1',namazCity:'dhaka',namazAsr:'hanafi',namazAdj:0,nmzV:2,otGoal:40,payday:7,qrRole:'',qrPhone:'',qrEmail:'',qrOrg:'',idNo:'',idBlood:'AB+',idPhoto:'',idDept:'',idAddr:'',idTpl:'classic',bgV:2,payMethod:'bKash',payType:'Personal',payNum:'',payBankNum:'',payBank:'',payBranch:'',payNote:'',payMask:true,gmail:''};
var S={set:Object.assign({},DEF),rec:{},snap:{},demo:false,adj:[],hol:[],pre:[],skip:[],loans:[],lends:[],exp:[],salRx:{},blood:[],lock:null},view='dash',editDate='',calYM='',repYM='',msg=null,flt='all',q='',csv='';
try{var raw=localStorage.getItem(KEY);if(raw){var p=JSON.parse(raw);S.set=Object.assign({},DEF,p.set);if(!(p.set&&p.set.themeV===3)){S.set.theme='light';S.set.themeV=3;}if(!(p.set&&p.set.duaV===2)){S.set.duaMode='off';S.set.duaV=2;}if(!(p.set&&p.set.lvQV===2)){S.set.lvQuota=22;S.set.lvQV=2;}if(!(p.set&&p.set.stdV===2))S.set.std=8.5;if(!(p.set&&p.set.nmzV===2)){S.set.namazCity='dhaka';S.set.namazAsr='shafi';S.set.nmzV=2;}if(!(p.set&&p.set.bgV===2)){S.set.idBlood='AB+';S.set.bgV=2;}S.rec=p.rec||{};S.snap=p.snap||{};S.demo=!!p.demo;S.adj=p.adj||[];S.hol=p.hol||[];S.pre=Array.isArray(p.pre)?p.pre:[];S.skip=Array.isArray(p.skip)?p.skip:[];S.loans=Array.isArray(p.loans)?p.loans:[];S.lends=Array.isArray(p.lends)?p.lends:[];S.exp=Array.isArray(p.exp)?p.exp:[];S.exp=Array.isArray(p.exp)?p.exp:[];S.salRx=(p.salRx&&typeof p.salRx==='object')?p.salRx:{};S.blood=Array.isArray(p.blood)?p.blood:[];if(S.set.idPhoto&&String(S.set.idPhoto).indexOf('data:image/')!==0)S.set.idPhoto='';S.lock=p.lock||null;Object.keys(S.rec).forEach(function(k){if(S.rec[k]&&S.rec[k].status==='absent')S.rec[k].status='leave'})}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){msg=['er','Could not save in this browser.']}}
function today(){var p={};new Intl.DateTimeFormat('en-US',{timeZone:S.set.tz||'Asia/Dhaka',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).forEach(function(x){p[x.type]=x.value});return p.year+'-'+p.month+'-'+p.day}
var TODAY=today();calYM=repYM=TODAY.slice(0,7);editDate=TODAY;
function dow(d){return new Date(d+'T00:00:00Z').getUTCDay()}
function mins(t){var a=t.split(':');return +a[0]*60+ +a[1]}
function money(n){return '৳'+(Math.round(n*100)/100).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}
function pm(n){return S.set.hideSal?'৳••••••':money(n)}
function toggleHideSal(){S.set.hideSal=!S.set.hideSal;save();render()}
function hrs(n){var sg=n<0?'-':'',tm=Math.round(Math.abs(+n||0)*60),h=Math.floor(tm/60),m=tm%60;return sg+h+'.'+(m<10?'0':'')+m}
function rate(sal){return sal/30/(+S.set.rh||8)}
function calc(r){
  var z={work:0,ot:0,reg:0,sun:0,oth:0,short:0};
  if(!r||r.status==='absent'||r.status==='leave'||!r.start||!r.end)return z;
  var w=((mins(r.end)-mins(r.start)+1440)%1440)/60,std=+S.set.std,ot;
  if(r.status==='eid3'){z.work=w;z.reg=w;return z}
  var wk=r.status==='weekly'||dow(r.date)===+S.set.weekly;
  z.work=w;
  if(wk){z.sun=w;ot=S.set.policy==='A'?w:S.set.policy==='B'?Math.max(w-std,0):0}
  else{ot=Math.max(w-std,0);if(r.status==='custom')z.oth=w;else z.short=Math.max(std-w,0)}
  z.ot=ot;z.reg=w-ot;return z}
function month(ym){
  var list=Object.keys(S.rec).filter(function(d){return d.indexOf(ym)===0}).sort().map(function(d){return S.rec[d]});
  var m={list:list,adj:0,short:0,pot:0,present:0,work:0,reg:0,ot:0,abs:0,leave:0,sun:0,oth:0,eid:0,eidPay:0,otDays:0,lateDays:0};
  list.forEach(function(r){var c=calc(r);
    if(r.status==='absent')m.abs++;else if(r.status==='leave')m.leave++;else if(r.status==='eid3'){m.present++;m.eid++}else if(c.work>0||r.status==='present')m.present++;
    if(c.ot>0)m.otDays++;
    if(c.short>0)m.lateDays++;
    m.work+=c.work;m.reg+=c.reg;m.ot+=c.ot;m.short+=c.short;m.sun+=c.sun;m.oth+=c.oth});
  var sn0=S.snap[ym],sal0=sn0?sn0.sal:S.set.salary,r0=sn0?sn0.rate:rate(S.set.salary),pl=S.set.late;
  m.pot=pl==='offset'?Math.max(m.ot-m.short,0):m.ot;m.adj=pl==='deduct'?m.short*r0:0;
  m.eidPay=m.eid*3*(sal0/30);
  return m}
function snapFor(ym){
  if(ym>=TODAY.slice(0,7)||!S.snap[ym]&&S.set.salary<=0)return {sal:S.set.salary,rate:rate(S.set.salary),live:true};
  if(!S.snap[ym]){S.snap[ym]={sal:S.set.salary,rate:rate(S.set.salary)};save()}
  return S.snap[ym]}
function ymAdd(ym,n){var a=ym.split('-'),d=new Date(Date.UTC(+a[0],+a[1]-1+n,1));return d.toISOString().slice(0,7)}
function ymName(ym){var a=ym.split('-');return new Date(Date.UTC(+a[0],+a[1]-1,1)).toLocaleString('en-US',{month:'long',year:'numeric',timeZone:'UTC'})}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function m12(t){if(!t)return '—';var h=+t.slice(0,2),s=h<12?'AM':'PM';return ((h+11)%12+1)+':'+t.slice(3)+' '+s}
function K(l,v,w){return '<div class="k'+(w?' w':'')+'"><small>'+l+'</small><b>'+v+'</b></div>'}
function M(){var x=msg;msg=null;return x?'<div class="msg '+x[0]+'">'+esc(x[1])+'</div>':''}
function bn(){return S.demo?'<div class="banner">Demo data is loaded — not real records. Clear it in Settings.</div>':''}

var more=false,rmore=false;
var IC={home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',att:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 14l2 2 4-4"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',rep:'<path d="M5 20V11M12 20V4M19 20v-6"/>',set:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',wallet:'<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M16 13h2M3 10h18"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',coin:'<circle cx="12" cy="12" r="9"/><path d="M14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-1.5 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1 2-2.5 2c-1 0-2-.5-2.5-1.5M12 6v2M12 16v2"/>',down:'<path d="M6 9l6 6 6-6"/>',up:'<path d="M6 15l6-6 6 6"/>',print:'<path d="M6 9V3h12v6M6 18H4v-7h16v7h-2"/><rect x="6" y="14" width="12" height="7"/>',plus:'<path d="M12 5v14M5 12h14"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/>',moon:'<path d="M20 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 10 10z"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',in:'<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3"/>',out:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',ok:'<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',no:'<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',upf:'<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6"/>',eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',eyeo:'<path d="M17.94 17.94A10.9 10.9 0 0 1 12 19c-6.5 0-10-7-10-7a18.5 18.5 0 0 1 5.06-5.94M9.9 4.24A10.6 10.6 0 0 1 12 4c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19M1 1l22 22"/>'};
function ic(n){return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">'+IC[n]+'</svg>'}
function key(i,l,v,c,oc,sub,tr){return '<div class="key"'+(oc?' onclick="'+oc+'" style="cursor:pointer"':'')+'>'+(tr?'<span class="key-tr">'+tr+'</span>':'')+'<div class="bub" style="background:color-mix(in srgb,'+c+' 16%,transparent);color:'+c+'">'+ic(i)+'</div><div style="min-width:0;flex:1"><small>'+l+'</small><b>'+v+'</b>'+(sub?'<span class="key-sub">'+sub+'</span>':'')+'</div></div>'}
function stat(i,l,v,c,oc,sub){return '<div class="k"'+(oc?' role="button" tabindex="0" onclick="'+oc+'"':'')+' style="display:flex;flex-direction:column;gap:10px;padding:14px'+(oc?';cursor:pointer':'')+'"><div class="bub" style="width:40px;height:40px;background:color-mix(in srgb,'+c+' 16%,transparent);color:'+c+'">'+ic(i)+'</div><div><small>'+l+'</small><b style="font-size:24px">'+v+'</b>'+(sub?'<small style="margin-top:2px;font-weight:600;color:var(--pri)">'+sub+'</small>':(oc?'<small style="margin-top:2px">Tap to see all leave</small>':''))+'</div></div>'}
function nowT(){return new Date().toLocaleTimeString('en-GB',{timeZone:S.set.tz||'Asia/Dhaka',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})}
function ed(){go('att',TODAY)}
function openRec(){var d=today(),r=S.rec[d];if(r&&r.start&&!r.end)return r;var y=new Date(d+'T00:00:00Z');y.setUTCDate(y.getUTCDate()-1);r=S.rec[y.toISOString().slice(0,10)];return r&&r.start&&!r.end?r:null}
function liveOT(ym){var o=openRec();if(!o||(ym&&o.date.slice(0,7)!==ym))return {ot:0,work:0,has:false,rec:null};if(o.status==='absent'||o.status==='leave'||o.status==='eid3')return {ot:0,work:0,has:false,rec:o};var w=((mins(nowT())-mins(o.start)+1440)%1440)/60,std=+S.set.std;var wk=o.status==='weekly'||dow(o.date)===+S.set.weekly;var ot=wk?(S.set.policy==='A'?w:S.set.policy==='B'?Math.max(w-std,0):0):Math.max(w-std,0);return {ot:ot,work:w,has:ot>0,rec:o}}
var ciPick=false,editInOpen=false;
function ci(customT){TODAY=today();if(openRec()){msg=['er','You are already checked in.'];return render()}var r=S.rec[TODAY],t=customT||nowT();S.rec[TODAY]={date:TODAY,status:(r&&(r.status==='weekly'||r.status==='custom'))?r.status:(holName(TODAY)?'custom':'present'),start:t,end:'',notes:(r&&r.notes)||''};ciPick=false;save();msg=['ok','Checked in at '+m12(t)+'. Have a good day!'];render()}
function ciAt(){var el=$('ci_t'),t=el?el.value:'';if(!t){msg=['er','Select your arrival time.'];return render()}ci(t)}
function saveLiveIn(){var o=openRec(),el=$('lv_in_t'),t=el?el.value:'';if(!o||!t){msg=['er','Select check-in time.'];return render()}o.start=t;editInOpen=false;save();msg=['ok','Check-in time updated to '+m12(t)+'.'];render()}
function co(){TODAY=today();var r=openRec(),t=nowT();if(!r)return;if(t===r.start){msg=['er','Check-out time is the same as check-in. Wait a minute and try again.'];return render()}r.end=t;editInOpen=false;save();var c=calc(r);msg=['ok','Checked out at '+m12(t)+' · '+hrs(c.work)+' h worked, '+hrs(c.ot)+' h OT'];render()}
function qc(){var o=openRec(),r=S.rec[TODAY],std=S.set.std;
 if(o){var e=((mins(nowT())-mins(o.start)+1440)%1440)/60,tm=Math.round(e*60),sm=Math.round(std*60),rem=sm-tm,otH=Math.max(e-std,0),otEarn=otH*rate(S.set.salary),pct=sm>0?Math.min(100,Math.round((tm/sm)*100)):100;
  var baseSoFar=(std>0?Math.min(e,std)/std:1)*(S.set.salary/30),todayEarn=baseSoFar+otEarn;
  var earnTag=S.set.salary>0?'<span class="qc-live-tag earn" style="margin-left:auto">💵 '+pm(todayEarn)+'</span>':'';
  var leftPill=rem>0?('<span class="qc-live-tag">⏳ '+Math.floor(rem/60)+'h '+(rem%60)+'m left in shift</span>'):('<span class="qc-live-tag ot"><i class="live-dot"></i>Live OT: +'+hrs(otH)+'h'+(S.set.salary>0?' · +'+pm(otEarn):'')+'</span>');
  var liveRow='<div class="qc-live-row">'+leftPill+earnTag+'</div>';
  var edBox=editInOpen?'<div class="qc-in-row"><input id="lv_in_t" type="time" value="'+esc(o.start)+'"><button onclick="saveLiveIn()">Save</button><button class="s" onclick="editInOpen=false;render()">✕</button></div>':'';
  return '<div class="qc live" style="flex-wrap:wrap"><div style="min-width:0;flex:1"><small>Checked in at '+m12(o.start)+(o.date!==TODAY?' ('+o.date+')':'')+' <button type="button" class="qc-sub-btn np" style="margin:0 0 0 4px;padding:2px 8px" onclick="editInOpen=!editInOpen;render()">✎ Edit</button></small><b>'+Math.floor(tm/60)+'h '+(tm%60)+'m</b><div class="qc-mini"><i class="'+(rem<=0?'ot':'')+'" style="width:'+pct+'%"></i></div></div><button class="co" onclick="co()">'+ic('out')+' Check Out</button>'+liveRow+edBox+'</div>'}
 if(r&&(r.status==='absent'||r.status==='leave'))return '<div class="qc"><div><small>Today</small><b style="text-transform:capitalize">Marked '+r.status+'</b></div><button class="s" onclick="ed()">Edit</button></div>';
 if(r&&r.start&&r.end){var c=calc(r);return '<div class="qc"><div><small>Today is done</small><b>'+m12(r.start)+' → '+m12(r.end)+'</b><small>'+hrs(c.work)+' h worked · '+hrs(c.ot)+' h OT</small></div><button class="s" onclick="ed()">Edit</button></div>'}
 var pickBox=ciPick?'<div class="qc-in-row"><input id="ci_t" type="time" value="'+esc(S.set.start||'07:00')+'"><button onclick="ciAt()">Start</button><button class="s" onclick="ciPick=false;render()">✕</button></div>':'';
 return '<div class="qc" style="flex-wrap:wrap"><div style="min-width:0;flex:1"><small>Ready to start?</small><b>Not checked in</b><div><button type="button" class="qc-sub-btn np" onclick="ciPick=!ciPick;render()">🕒 Set In-Time</button></div></div><button class="ci" onclick="ci()">'+ic('in')+' Check In</button>'+pickBox+'</div>'}
function stl(x){return x==='weekly'?'Weekly Off':x==='eid3'?'Eid (+3d)':x}
function tgl(v,k){return '<button class="more np" onclick="'+k+'=!'+k+';render()">'+(v?'See less '+ic('up'):'See more '+ic('down'))+'</button>'}
var dashYM='',dashAll=false,attMode='one';
function syncM(ym){calYM=ym;repYM=ym;dashYM=(ym===TODAY.slice(0,7))?'':ym;dashAll=false;shr='';pan='';
 if(editDate.slice(0,7)!==ym){var a=ym.split('-'),dim=new Date(Date.UTC(+a[0],+a[1],0)).getUTCDate(),dd=Math.min(+editDate.slice(8),dim);editDate=ym===TODAY.slice(0,7)?TODAY:ym+'-'+(dd<10?'0':'')+dd}}
function setYM(ym){syncM(ym);render()}
function dashTo(n){setYM(ymAdd(dashYM||TODAY.slice(0,7),n))}
function dashNow(){setYM(TODAY.slice(0,7))}
function greet(){var h=+nowT().slice(0,2);return h>=5&&h<12?'Good morning':h<16&&h>=12?'Good afternoon':h>=16&&h<19?'Good evening':'Good night'}
function openRep(ym){repMode='m';repYM=ym;go('rep')}
function leg(w){return '<div class="lg"><span><i style="background:#117a45"></i>OT day</span><span><i style="background:#d9730d"></i>Leave</span>'+(w?'<span><i style="background:#b42318"></i>Weekly off</span>':'')+'</div>'}
function calSum(){var m=month(calYM),sn=snapFor(calYM);return '<div class="grid" style="margin-top:12px">'+K('Days present',m.present)+K('Leave days',m.leave)+K('OT hours',hrs(m.pot)+' h')+K('OT earnings',pm(m.pot*sn.rate))+'</div><button class="s np" style="margin-top:10px" onclick="openRep(calYM)">Open full report</button>'}

var logPop='',logPopYM='';
function openLogPop(tp,ym){logPop=tp||'ot';logPopYM=ym||dashYM||TODAY.slice(0,7);render()}
function closeLogPop(){logPop='';calPop='';calEditMode=false;render()}
function logPopEdit(ds){calPop=ds;calEditMode=true;render()}
function logPopHtml(){
  if(!logPop)return '';
  var ym=logPopYM||TODAY.slice(0,7),m=month(ym),sn=snapFor(ym),isOt=(logPop==='ot'),isMs=(logPop==='miss');
  var missRows=m.list.slice().reverse().filter(function(r){return inc(r)});
  var rows=isMs?missRows:m.list.slice().reverse().filter(function(r){var c=calc(r);return isOt?(c.ot>0):(c.short>0)});
  var lv=isOt?liveOT(ym):{ot:0,work:0,has:false,rec:null};
  var totH=isOt?(m.pot+lv.ot):m.short,dispOtDays=rows.length+(lv.has?1:0),cls=isMs?'ms':(isOt?'ot':'lt');
  var seg='<div class="seg np"><button class="'+(isOt?'on':'')+'" onclick="logPop=\'ot\';render()">OT Days</button><button class="'+((!isOt&&!isMs)?'on':'')+'" onclick="logPop=\'late\';render()">Late Arrival</button><button class="'+(isMs?'on':'')+'" onclick="logPop=\'miss\';render()">No Out'+(missRows.length?' ('+missRows.length+')':'')+'</button></div>';
  var hdr=isMs
    ?('<div class="lp-hero ms"><small>'+ymName(ym)+' · Missing Check-Out</small><b>'+missRows.length+'</b><span class="lp-sub">'+(missRows.length?'Tap any date below to add check-out time':'All days have check-out times')+'</span></div>')
    :('<div class="lp-hero '+cls+'"><small>'+ymName(ym)+' · '+(isOt?'Total OT':'Total Late Arrival')+'</small><b>'+hrs(totH)+' h</b><span class="lp-sub">'+(isOt?(dispOtDays+' OT day'+(dispOtDays===1?'':'s')+' · '+pm((m.pot+lv.ot)*sn.rate)+(lv.has?' · <span class="live-ot-pill"><i class="live-dot"></i>Live +'+hrs(lv.ot)+' h</span>':'')+' <button type="button" class="eye-btn np" style="width:26px;height:26px;min-height:0;padding:0;margin-left:3px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--ok) 15%,transparent);color:var(--ok);border:1px solid color-mix(in srgb,var(--ok) 28%,transparent)" onclick="event.stopPropagation();toggleHideSal()" aria-label="Show or hide OT earnings">'+ic(S.set.hideSal?'eyeo':'eye')+'</button>'):(rows.length+' late day'+(rows.length===1?'':'s')))+'</span></div>');
  var warn=(!isMs&&missRows.length)?('<div class="msg er" style="margin:10px 0 0;cursor:pointer;display:flex;justify-content:space-between;align-items:center" onclick="logPop=\'miss\';render()"><span>⚠ '+missRows.length+' day'+(missRows.length>1?'s':'')+' missing check-out</span><b>View ›</b></div>'):'';
  var liveRowHtml=(isOt&&lv.has)?('<div class="lp-li ot" onclick="closeLogPop()"><div class="lp-db ot"><b>'+(+lv.rec.date.slice(8))+'</b><small>'+MON[+lv.rec.date.slice(5,7)-1]+'</small></div><div class="lt"><b>'+DAYF[dow(lv.rec.date)]+' <span class="live-ot-pill"><i class="live-dot"></i>Live</span></b><small>'+m12(lv.rec.start)+' → Now · '+hrs(lv.work)+' h · '+pm(lv.ot*sn.rate)+'</small></div><span class="lp-pill ot">+'+hrs(lv.ot)+' h</span></div>'):'';
  var listHtml=(liveRowHtml||rows.length)?(liveRowHtml+(rows.length?rows.map(function(r){
    var c=calc(r),v=isOt?c.ot:c.short;
    var sub=isMs?('In: '+m12(r.start)+' · Out: Missing'):(m12(r.start)+' → '+m12(r.end)+' · '+hrs(c.work)+' h'+(isOt?' · '+pm(v*sn.rate):''));
    var pill=isMs?'Add Out':((isOt?'+':'−')+hrs(v)+' h');
    return '<div class="lp-li '+cls+'" onclick="logPopEdit(\''+r.date+'\')">'+
      '<div class="lp-db '+cls+'"><b>'+(+r.date.slice(8))+'</b><small>'+MON[+r.date.slice(5,7)-1]+'</small></div>'+
      '<div class="lt"><b>'+DAYF[dow(r.date)]+'</b><small>'+sub+'</small></div>'+
      '<span class="lp-pill '+cls+'">'+pill+'</span>'+
    '</div>'}).join(''):'')):'<div class="card note" style="text-align:center;margin-top:12px">'+(isMs?'No missing check-outs in '+ymName(ym)+'.':'No '+(isOt?'OT':'late arrival')+' recorded in '+ymName(ym)+'.')+'</div>';
  var ttl=isMs?'Missing Check-Out':(isOt?'OT Details':'Late Arrival Details');
  return '<div class="ov np"><div class="ovh"><button onclick="closeLogPop()">‹ Back</button><b>'+ttl+'</b><span style="width:56px"></span></div><div class="ovb">'+M()+seg+hdr+warn+'<div style="margin-top:14px">'+listHtml+'</div></div></div>'}



var masOpen=false,masCat='All',masPage=1,masExp={};
var MAS_DUAS=[
  // Morning
  {id:1,c:'Morning',t:'ঘুম থেকে ওঠার দোয়া',ar:'اَلْحَمْدُ لِلّٰهِ الَّذِيْ أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُوْرُ',uc:'আলহামদুলিল্লা-হিল্লাযী আহইয়া-না- বা‘দা মা- আমা-তানা- ওয়া ইলাইহিন নুশূর।',or:'সমস্ত প্রশংসা সেই আল্লাহর জন্য, যিনি আমাদেরকে মৃত্যুর (ঘুমের) পর পুনরায় জীবিত করলেন এবং তাঁরই দিকে আমাদের প্রত্যাবর্তন।'},
  {id:2,c:'Morning',t:'সায়্যিদুল ইস্তেগফার',ar:'اَللَّهُمَّ أَنْتَ رَبِّىْ لآ إِلهَ إلاَّ أَنْتَ خَلَقْتَنِىْ وَأَنَا عَبْدُكَ وَأَنَا عَلى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوْذُبِكَ مِنْ شَرِّمَا صَنَعْتُ، أبُوْءُ لَكَ بِنِعْمَتِكَ عَلَىَّ وَأَبُوْءُ بِذَنْبِىْ فَاغْفِرْلِىْ، فَإِنَّهُ لاَيَغْفِرُ الذُّنُوْبَ إِلاَّ أَنْتَ',uc:'আল্লা-হুম্মা আনতা রব্বী লা ইলা-হা ইল্লা আনতা খালাক্বতানী, ওয়া আনা ‘আবদুকা ওয়া আনা ‘আলা ‘আহদিকা ওয়া ওয়া‘দিকা মাসতাত্বা‘তু, আ‘ঊযুবিকা মিন শার্রি মা ছানা‘তু। আবূউ লাকা বিনি‘মাতিকা ‘আলাইয়া ওয়া আবূউ বিযাম্বী ফাগফিরলী ফাইন্নাহূ লা ইয়াগফিরুয্ যুনূবা ইল্লা আনতা।',or:'হে আল্লাহ! তুমি আমার পালনকর্তা। তুমি ব্যতীত কোনো উপাস্য নেই। তুমি আমাকে সৃষ্টি করেছ, আমি তোমার দাস। আমি আমার সাধ্যমতো তোমার অঙ্গীকারে দৃঢ় আছি। আমার কৃতকর্মের অনিষ্ট থেকে তোমার আশ্রয় চাই এবং তোমার নেয়ামত ও আমার গোনাহ স্বীকার করছি, আমাকে ক্ষমা কর।'},
  {id:3,c:'Morning',t:'দরুদ শরীফ',ar:'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ ۩ اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',uc:'আল্লাহুম্মা সাল্লি আলা মুহাম্মাদিঁউ ওয়া আলা আলি মুহাম্মাদিন কামা সাল্লাইতা আলা ইবরাহিমা ওয়া আলা আলি ইবরাহিমা ইন্নাকা হামিদুম মাজিদ। আল্লাহুম্মা বারিক আলা মুহাম্মাদিঁউ ওয়া আলা আলি মুহাম্মাদিন কামা বারাকতা আলা ইবরাহিমা ওয়া আলা আলি ইবরাহিমা ইন্নাকা হামিদুম মাজিদ।',or:'হে আল্লাহ! মুহাম্মদ (সা.) ও তাঁর বংশধরদের ওপর রহমত ও বরকত নাজিল করুন, যেভাবে ইবরাহিম (আ.) ও তাঁর বংশধরদের ওপর নাজিল করেছিলেন। নিশ্চয়ই আপনি প্রশংসিত ও সম্মানিত।'},
  {id:4,c:'Morning',t:'আয়াতুল কুরসি',ar:'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',uc:'আল্লাহু লা ইলাহা ইল্লা হুওয়াল হাইয়্যুল কাইয়ুম। লা তাখুযুহু সিনাতুওঁ ওয়ালা নাউম। লাহু মা ফিস সামাওয়াতি ওয়ামা ফিল আরদ। মান যাল্লাযী ইয়াশফা‘উ ইনদাহু ইল্লা বিইযনিহি। ইয়া‘লামু মা বাইনা আইদীহিম ওয়ামা খালফাহুম। ওয়ালা ইউহীতূনা বিশাইইম মিন ইলমিহী ইল্লা বিমা শাআ। ওয়াসি‘আ কুরসিয়্যুহুছ সামাওয়াতি ওয়াল আরদা। ওয়ালা ইয়াঊদুহু হিফজুহুমা। ওয়া হুওয়াল আলিয়্যুল আজীম।',or:'আল্লাহ ছাড়া কোনো উপাস্য নেই, তিনি চিরঞ্জীব ও সবকিছুর ধারক। তন্দ্রা বা নিদ্রা তাঁকে স্পর্শ করে না। আসমান ও জমিনের সবকিছু তাঁরই। তাঁর কুরসি আসমান ও জমিনকে পরিবেষ্টিত করে আছে।'},

  // Namaz
  {id:5,c:'Namaz',t:'মসজিদে প্রবেশের দোয়া',ar:'اَللّٰهُمَّ افْتَحْ لِيْ أَبْوَابَ رَحْمَتِكَ',uc:'আল্লা-হুম্মাফতাহ লী আবওয়া-বা রহমাতিক।',or:'হে আল্লাহ! আমার জন্য আপনার রহমতের দরজাগুলো খুলে দিন।'},
  {id:6,c:'Namaz',t:'মসজিদ থেকে বের হওয়ার দোয়া',ar:'اَللّٰهُمَّ إِنِّيْ أَسْأَلُكَ مِنْ فَضْلِكَ',uc:'আল্লা-হুম্মা ইন্নী আসআলুকা মিন ফাদ্বলিক।',or:'হে আল্লাহ! নিশ্চয়ই আমি আপনার অনুগ্রহ ও রিজিক প্রার্থনা করছি।'},
  {id:7,c:'Namaz',t:'আত্তাহিয়্যাতু (তাশাহহুদ)',ar:'اَلتَّحِيَّاتُ لِلّٰهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، اَلسَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ، اَلسَّلَامُ عَلَيْنَا وَعَلٰى عِبَادِ اللّٰهِ الصَّالِحِيْنَ، أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُوْلُهُ',uc:'আত্তাহিয়্যা-তু লিল্লা-হি ওয়াস্‌সালাওয়া-তু ওয়াত্তায়্যিবা-তু, আস্‌সালা-মু ‘আলাইকা আইয়্যুহান্নাবিয়্যু ওয়া রাহমাতুল্লা-হি ওয়া বারাকা-তুহু, আস্‌সালা-মু ‘আলাইনা- ওয়া ‘আলা- ‘ইবা-দিল্লা-হিস্‌সা-লিহীন। আশহাদু আল্লা- ইলা-হা ইল্লাল্লা-হু ওয়া আশহাদু আন্না মুহাম্মাদান ‘আবদুহু ওয়া রাসূলুহু।',or:'সকল মৌখিক, শারীরিক ও আর্থিক ইবাদত আল্লাহর জন্য। হে নবী! আপনার ওপর শান্তি, রহমত ও বরকত বর্ষিত হোক। আমি সাক্ষ্য দিচ্ছি যে আল্লাহ ছাড়া কোনো ইলাহ নেই এবং মুহাম্মদ (সা.) তাঁর বান্দা ও রাসূল।'},
  {id:8,c:'Namaz',t:'দরুদে ইব্রাহিম',ar:'اَللّٰهُمَّ صَلِّ عَلٰى مُحَمَّدٍ وَّعَلٰى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلٰى إِبْرَاهِيْمَ وَعَلٰى آلِ إِبْرَاهِيْمَ إِنَّكَ حَمِيْدٌ مَّجِيْدٌ، اَللّٰهُمَّ بَارِكْ عَلٰى مُحَمَّدٍ وَّعَلٰى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلٰى إِبْرَاهِيْمَ وَعَلٰى آلِ إِبْرَاهِيْمَ إِنَّكَ حَمِيْدٌ مَّجِيْدٌ',uc:'আল্লা-হুম্মা ছাল্লি ‘আলা- মুহাম্মাদিওঁ ওয়া ‘আলা- আ-লি মুহাম্মাদিন কামা- ছাল্লাইতা ‘আলা- ইবরা-হীমা ওয়া ‘আলা- আ-লি ইবরা-হীমা ইন্নাকা হামীদুম মাজীদ। আল্লা-হুম্মা বা-রিক ‘আলা- মুহাম্মাদিওঁ ওয়া ‘আলা- আ-লি মুহাম্মাদিন কামা- বা-রাকতা ‘আলা- ইবরা-হীমা ওয়া ‘আলা- আ-লি ইবরা-হীমা ইন্নাকা হামীদুম মাজীদ।',or:'হে আল্লাহ! মুহাম্মদ (সা.) ও তাঁর পরিবারের ওপর রহমত ও বরকত বর্ষণ করুন যেভাবে ইবরাহিম (আ.) ও তাঁর পরিবারের ওপর করেছিলেন।'},
  {id:9,c:'Namaz',t:'দোয়া মাসূরা',ar:'اَللّٰهُمَّ إِنِّيْ ظَلَمْتُ نَفْسِيْ ظُلْمًا كَثِيْرًا وَلَا يَغْفِرُ الذُّنُوْبَ إِلَّا أَنْتَ فَاغْفِرْ لِيْ مَغْفِرَةً مِّنْ عِنْدِكَ وَارْحَمْنِيْ إِنَّكَ أَنْتَ الْغَفُوْرُ الرَّحِيْمُ',uc:'আল্লা-হুম্মা ইন্নী যলামতু নাফসী যুলমান কাছীরাঁও ওয়া লা- ইয়াগফিরুয যুনূবা ইল্লা- আনতা, ফাগফিরলী মাগফিরাতাম মিন ‘ইনদিকা ওয়ারহামনী, ইন্নাকা আনতাল গাফূরুর রাহীম।',or:'হে আল্লাহ! আমি নিজের ওপর অনেক জুলুম করেছি। আপনি ছাড়া গোনাহ ক্ষমা করার কেউ নেই। আমাকে ক্ষমা করুন ও দয়া করুন।'},
  {id:10,c:'Namaz',t:'সানা',ar:'سُبْحَانَكَ اللّٰهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالٰى جَدُّكَ وَلَا إِلٰهَ غَيْرُكَ',uc:'সুবহা-নাকাল্লা-হুম্মা ওয়া বিহামদিকা ওয়া তাবা-রাকাসমুকা ওয়া তা‘আ-লা- জাদ্দুকা ওয়া লা- ইলা-হা গাইরুক।',or:'হে আল্লাহ! আপনি পবিত্র ও প্রশংসাময়। আপনার নাম বরকতময়, আপনার মর্যাদা সুউচ্চ এবং আপনি ব্যতীত কোনো উপাস্য নেই।'},
  {id:11,c:'Namaz',t:'রুকুর তাসবিহ',ar:'سُبْحَانَ رَبِّيَ الْعَظِيْمِ',uc:'সুবহা-না রব্বিয়াল ‘আযীম (৩ বার)।',or:'মহান আমার রব, তিনি সব ত্রুটি থেকে পবিত্র।'},
  {id:12,c:'Namaz',t:'রুকু থেকে ওঠার দোয়া',ar:'سَمِعَ اللّٰهُ لِمَنْ حَمِدَهُ ۩ رَبَّنَا وَلَكَ الْحَمْدُ',uc:'সামি‘আল্লা-হু লিমান হামিদাহ; রব্বানা- ওয়া লাকাল হামদ।',or:'আল্লাহ তার কথা শোনেন যে তাঁর প্রশংসা করে। হে আমাদের রব! সমস্ত প্রশংসা আপনারই জন্য।'},
  {id:13,c:'Namaz',t:'সিজদার তাসবিহ',ar:'سُبْحَانَ رَبِّيَ الْأَعْلٰى',uc:'সুবহা-না রব্বিয়াল আ‘লা- (৩ বার)।',or:'সর্বোচ্চ মহান আমার রব, তিনি সব ত্রুটি থেকে পবিত্র।'},
  {id:14,c:'Namaz',t:'দুই সিজদার মাঝের দোয়া',ar:'رَبِّ اغْفِرْ لِيْ وَارْحَمْنِيْ وَاجْبُرْنِيْ وَاهْدِنِيْ وَارْزُقْنِيْ',uc:'রব্বিগফিরলী ওয়ারহামনী ওয়াজবুরনী ওয়াহদিনী ওয়ারযুকনী।',or:'হে আমার রব! আমাকে ক্ষমা করুন, দয়া করুন, আমার ক্ষতি পূরণ দিন, হিদায়াত দিন এবং রিজিক দান করুন।'},

  // Daily
  {id:15,c:'Daily',t:'ঘুমানোর দোয়া',ar:'اَللّٰهُمَّ بِاسْمِكَ أَمُوْتُ وَأَحْيَا',uc:'আল্লা-হুম্মা বিসমিকা আমূতু ওয়া আহইয়া-।',or:'হে আল্লাহ! আপনার নামেই আমি ঘুমাই (মৃত্যুবরণ করি) এবং আপনার নামেই জাগি।'},
  {id:16,c:'Daily',t:'খাবার শুরুর দোয়া',ar:'بِسْمِ اللّٰهِ وَعَلٰى بَرَكَةِ اللّٰهِ',uc:'বিসমিল্লা-হি ওয়া ‘আলা- বারাকাতিল্লা-হ।',or:'আল্লাহর নামে এবং আল্লাহর বরকতে খাওয়া শুরু করছি।'},
  {id:17,c:'Daily',t:'খাবার শেষের দোয়া',ar:'اَلْحَمْدُ لِلّٰهِ الَّذِيْ أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِيْنَ',uc:'আলহামদুলিল্লা-হিল্লাযী আত‘আমানা- ওয়া সাকা-না- ওয়া জা‘আলানা- মুসলিমীন।',or:'সমস্ত প্রশংসা সেই আল্লাহর যিনি আমাদের খাওয়ালেন, পান করালেন এবং মুসলিম বানালেন।'},
  {id:18,c:'Daily',t:'বাড়ি থেকে বের হওয়ার দোয়া',ar:'بِسْمِ اللّٰهِ تَوَكَّلْتُ عَلَى اللّٰهِ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ',uc:'বিসমিল্লা-হি তাওয়াক্কালতু ‘আলাল্লা-হি ওয়া লা- হাওলা ওয়া লা- কুওয়াতা ইল্লা- বিল্লা-হ।',or:'আল্লাহর নামে বের হচ্ছি, আল্লাহর ওপরই ভরসা করলাম। আল্লাহ ছাড়া কোনো শক্তি নেই।'},
  {id:19,c:'Daily',t:'বাড়িতে প্রবেশের দোয়া',ar:'بِسْمِ اللّٰهِ وَلَجْنَا وَبِسْمِ اللّٰهِ خَرَجْنَا وَعَلٰى رَبِّنَا تَوَكَّلْنَا',uc:'বিসমিল্লা-হি ওয়ালাজনা- ওয়া বিসমিল্লা-হি খারাজনা- ওয়া ‘আলা- রব্বিনা- তাওয়াক্কালনা-।',or:'আল্লাহর নামে প্রবেশ করলাম, আল্লাহর নামেই বের হয়েছিলাম এবং রবের ওপর ভরসা করলাম।'},

  // Travel
  {id:20,c:'Travel',t:'যানবাহনে ওঠার দোয়া',ar:'سُبْحَانَ الَّذِيْ سَخَّرَ لَنَا هٰذَا وَمَا كُنَّا لَهُ مُقْرِنِيْنَ وَإِنَّا إِلٰى رَبِّنَا لَمُنْقَلِبُوْنَ',uc:'সুবহা-নাল্লাযী সাখখারা লানা- হা-যা- ওয়া মা- কুন্না- লাহু মুকরিনীন, ওয়া ইন্না- ইলা- রব্বিনা- লামুনকালিবূন।',or:'পবিত্র মহান সেই সত্তা, যিনি একে আমাদের বশীভূত করে দিয়েছেন; নিশ্চয়ই আমরা রবের কাছে ফিরে যাব।'},
  {id:21,c:'Travel',t:'সফরের দোয়া',ar:'اَللّٰهُمَّ إِنَّا نَسْأَلُكَ فِيْ سَفَرِنَا هٰذَا الْبِرَّ وَالتَّقْوٰى وَمِنَ الْعَمَلِ مَا تَرْضٰى',uc:'আল্লা-হুম্মা ইন্না- নাসআলুকা ফী সাফারিনা- হা-যাল বিররা ওয়াত্তাকওয়া- ওয়া মিনাল ‘আমালি মা- তারদ্বা-।',or:'হে আল্লাহ! আমাদের এই সফরে আপনার কাছে নেকী, তাকওয়া ও আপনার পছন্দনীয় আমল কামনা করছি।'},
  {id:22,c:'Travel',t:'সফর থেকে ফেরার দোয়া',ar:'آيِبُوْنَ تَائِبُوْنَ عَابِدُوْنَ لِرَبِّنَا حَامِدُوْنَ',uc:'আ-য়িবূনা তা-য়িবূনা ‘আ-বিদূনা লিরব্বিনা- হা-মিদূন।',or:'আমরা প্রত্যাবর্তনকারী, তওবাকারী, ইবাদতকারী এবং আমাদের রবের প্রশংসাকারী।'},

  // Hardship
  {id:23,c:'Hardship',t:'বৃষ্টি দেখার দোয়া',ar:'اَللّٰهُمَّ صَيِّبًا نَافِعًا',uc:'আল্লা-হুম্মা সাইয়্যিবান না-ফি‘আ-।',or:'হে আল্লাহ! এই বৃষ্টিকে উপকারী ও কল্যাণকর করুন।'},
  {id:24,c:'Hardship',t:'দুশ্চিন্তা ও বিপদমুক্তির দোয়া',ar:'اَللّٰهُمَّ إِنِّيْ أَعُوْذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَأَعُوْذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ',uc:'আল্লা-হুম্মা ইন্নী আ‘ঊযুবিকা মিনাল হাম্মি ওয়াল হাযান, ওয়া আ‘ঊযুবিকা মিনাল ‘আজযি ওয়াল কাসাল।',or:'হে আল্লাহ! আমি আপনার কাছে দুশ্চিন্তা, দুঃখ, অক্ষমতা ও অলসতা থেকে আশ্রয় প্রার্থনা করছি।'},
  {id:25,c:'Hardship',t:'দোয়া ইউনুস',ar:'لَا إِلٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّيْ كُنْتُ مِنَ الظَّالِمِيْنَ',uc:'লা- ইলা-হা ইল্লা- আনতা সুবহা-নাকা ইন্নী কুনতু মিনায যা-লিমীন।',or:'আপনি ছাড়া কোনো ইলাহ নেই, আপনি পবিত্র মহান; নিশ্চয়ই আমি অন্যায়কারীদের অন্তর্ভুক্ত ছিলাম।'},
  {id:26,c:'Hardship',t:'ঋণমুক্তির দোয়া',ar:'اَللّٰهُمَّ اكْفِنِيْ بِحَلَالِكَ عَنْ حَرَامِكَ وَأَغْنِنِيْ بِفَضْلِكَ عَمَّنْ سِوَاكَ',uc:'আল্লা-হুম্মাকফিনী বিহালা-লিকা ‘আন হারা-মিকা ওয়া আগনিনী বিফাদ্বলিকা ‘আম্মান সিওয়া-ক।',or:'হে আল্লাহ! আপনার হালাল রিজিক দিয়ে আমাকে হারাম থেকে রক্ষা করুন এবং আপনার অনুগ্রহে অন্যের মুখাপেক্ষিতা থেকে মুক্ত করুন।'},
  {id:27,c:'Hardship',t:'রিজিক বৃদ্ধির দোয়া',ar:'اَللّٰهُمَّ إِنِّيْ أَسْأَلُكَ عِلْمًا نَافِعًا وَرِزْقًا طَيِّبًا وَعَمَلًا مُتَقَبَّلًا',uc:'আল্লা-হুম্মা ইন্নী আসআলুকা ‘ইলমান না-ফি‘আঁও ওয়া রিযকান ত্বায়্যিবাঁও ওয়া ‘আমালাম মুতাকাব্বালা-।',or:'হে আল্লাহ! আমি আপনার কাছে উপকারী জ্ঞান, পবিত্র রিজিক ও কবুলযোগ্য আমল প্রার্থনা করছি।'},
  {id:28,c:'Hardship',t:'অসুস্থতা থেকে সুস্থতার দোয়া',ar:'اَللّٰهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَأْسَ وَاشْفِ أَنْتَ الشَّافِيْ لَا شِفَاءَ إِلَّا شِفَاؤُكَ شِفَاءً لَا يُغَادِرُ سَقَمًا',uc:'আল্লা-হুম্মা রব্বান্না-সি আযহিবিল বা’সা ওয়াশফি আনতাশ শা-ফী, লা- শিফা-আ ইল্লা- শিফা-উকা শিফা-আল লা- ইয়ুগা-দিরু সাকামা-।',or:'হে মানুষের রব! কষ্ট দূর করুন ও আরোগ্য দান করুন; আপনিই আরোগ্যদাতা, এমন আরোগ্য দিন যা কোনো রোগ বাকি রাখে না।'},
  {id:29,c:'Hardship',t:'পিতা-মাতার জন্য দোয়া',ar:'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِيْ صَغِيْرًا',uc:'রব্বির হামহুমা- কামা- রব্বাইয়া-নী ছাগীরা-।',or:'হে আমার রব! তাদের উভয়ের প্রতি দয়া করুন যেভাবে তাঁরা শৈশবে আমাকে লালন-পালন করেছেন।'},
  {id:30,c:'Hardship',t:'জান্নাত লাভের দোয়া',ar:'اَللّٰهُمَّ إِنِّيْ أَسْأَلُكَ الْجَنَّةَ',uc:'আল্লা-হুম্মা ইন্নী আসআলুকাল জান্নাহ (৩ বার)।',or:'হে আল্লাহ! আমি আপনার কাছে জান্নাত প্রার্থনা করছি।'},
  {id:31,c:'Hardship',t:'জাহান্নাম থেকে মুক্তির দোয়া',ar:'اَللّٰهُمَّ أَجِرْنِيْ مِنَ النَّارِ',uc:'আল্লা-হুম্মা আজিরনী মিনান্না-র (৭ বার)।',or:'হে আল্লাহ! আমাকে জাহান্নামের আগুন থেকে রক্ষা করুন।'},

  // Important Surah
  {id:32,c:'Important Surah',t:'সূরা আল-মুলক (৬৭:১–২ · ৩০ আয়াত)',ar:'تَبَارَكَ الَّذِيْ بِيَدِهِ الْمُلْكُ وَهُوَ عَلٰى كُلِّ شَيْءٍ قَدِيْرٌ ۝ الَّذِيْ خَلَقَ الْمَوْتَ وَالْحَيٰوةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا',uc:'তাবা-রাকাল্লাযী বিইয়াদিহিল মুলকু ওয়া হুয়া ‘আলা- কুল্লি শাইইন ক্বাদীর। আল্লাযী খালাক্বাল মাওতা ওয়াল হায়া-তা লিয়াবলুয়াকুম আইয়্যুকুম আহসানু ‘আমালা-।',or:'ফজিলত: প্রতি রাতে পাঠ করলে কবরের আজাব থেকে রক্ষা করে। অর্থ: বরকতময় তিনি যার হাতে সর্বময় কর্তৃত্ব; যিনি মৃত্যু ও জীবন সৃষ্টি করেছেন পরীক্ষা করার জন্য কে আমলে উত্তম।'},
  {id:33,c:'Important Surah',t:'সূরা ইয়াসিন (৩৬:১–৪ · ৮৩ আয়াত)',ar:'يٰسٓ ۝ وَالْقُرْآنِ الْحَكِيْمِ ۝ إِنَّكَ لَمِنَ الْمُرْسَلِيْنَ ۝ عَلٰى صِرَاطٍ مُّسْتَقِيْمٍ',uc:'ইয়া-সীন। ওয়াল ক্বুরআ-নিল হাকীম। ইন্নাকা লামিনাল মুরসালীন। ‘আলা- ছিরা-ত্বিম মুস্তাক্বীম।',or:'ফজিলত: কুরআনের হৃদয়; সকাল ও সন্ধ্যায় পাঠে দিনের কাজে বরকত হয়। অর্থ: ইয়া-সীন। প্রজ্ঞাময় কুরআনের শপথ, নিশ্চয়ই আপনি রাসূলগণের অন্তর্ভুক্ত, সরল পথে প্রতিষ্ঠিত।'},
  {id:34,c:'Important Surah',t:'সূরা আর-রহমান (৫৫:১–৪ · ৭৮ আয়াত)',ar:'اَلرَّحْمٰنُ ۝ عَلَّمَ الْقُرْآنَ ۝ خَلَقَ الْإِنْسَانَ ۝ عَلَّمَهُ الْبَيَانَ',uc:'আর-রাহমা-ন। ‘আল্লামাল ক্বুরআ-ন। খালাক্বাল ইনসা-ন। ‘আল্লামাহুল বায়া-ন। (فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ)',or:'অর্থ: পরম করুণাময় আল্লাহ, তিনি কুরআন শিক্ষা দিয়েছেন, মানুষ সৃষ্টি করেছেন এবং তাকে কথা বলার শক্তি দান করেছেন।'},
  {id:35,c:'Important Surah',t:'সূরা আল-ওয়াকিয়াহ (৫৬:১–৩ · ৯৬ আয়াত)',ar:'إِذَا وَقَعَتِ الْوَاقِعَةُ ۝ لَيْسَ لِوَقْعَتِهَا كَاذِبَةٌ ۝ خَافِضَةٌ رَّافِعَةٌ',uc:'ইযা- ওয়াক্বা‘আতিল ওয়া-ক্বি‘আহ। লাইসা লিওয়াক্ব‘আতিহা- কা-যিবাহ। খা-ফিদ্বাতুর রা-ফি‘আহ।',or:'ফজিলত: প্রতি রাতে সূরা ওয়াকিয়াহ পাঠ করলে দারিদ্র্য ও অভাব স্পর্শ করে না। অর্থ: যখন কিয়ামত সংঘটিত হবে, তার সংঘটন মিথ্যা নয়।'},
  {id:36,c:'Important Surah',t:'সূরা কাহফ (১৮:১–২ ও ১০ · ১১০ আয়াত)',ar:'اَلْحَمْدُ لِلّٰهِ الَّذِيْ أَنْزَلَ عَلٰى عَبْدِهِ الْكِتَابَ وَلَمْ يَجْعَلْ لَّهُ عِوَجًا ۝ رَبَّنَا آتِنَا مِنْ لَّدُنْكَ رَحْمَةً وَّهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا',uc:'আলহামদুলিল্লা-হিল্লাযী আনযালা ‘আলা- ‘আবদিহিল কিতা-বা ওয়া লাম ইয়াজ‘আল লাহু ‘ইওয়াজা-। (আয়াত ১০): রব্বানা- আ-তিনা- মিল্লাদুনকা রাহমাতাঁও ওয়া হাইয়্যি’ লানা- মিন আমরিনা- রাশাদা-।',or:'ফজিলত: প্রতি জুমার দিন পাঠ করলে দুই জুমার মাঝখানে নূর থাকে ও দাজ্জালের ফিতনা থেকে রক্ষা মেলে।'},
  {id:37,c:'Important Surah',t:'সূরা ইখলাস (১১২)',ar:'قُلْ هُوَ اللّٰهُ أَحَدٌ ۝ اللّٰهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُوْلَدْ ۝ وَلَمْ يَكُنْ لَّهُ كُفُوًا أَحَدٌ',uc:'ক্বুল হুওয়াল্লা-হু আহাদ। আল্লা-হুছ ছামাদ। লাম ইয়ালিদ ওয়া লাম ইঊলাদ। ওয়া লাম ইয়াকুল্লাহু কুফুওয়ান আহাদ।',or:'বলুন, তিনি আল্লাহ, এক ও অদ্বিতীয়। আল্লাহ অমুখাপেক্ষী। তিনি কাউকে জন্ম দেননি এবং কারো থেকে জন্ম নেননি। তাঁর সমকক্ষ কেউ নেই।'},
  {id:38,c:'Important Surah',t:'সূরা ফালাক (১১৩)',ar:'قُلْ أَعُوْذُ بِرَبِّ الْفَلَقِ ۝ مِنْ شَرِّ مَا خَلَقَ ۝ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ',uc:'ক্বুল আ‘ঊযু বিরব্বিল ফালাক্ব। মিন শাররি মা- খালাক্ব। ওয়া মিন শাররি গা-সিক্বিন ইযা- ওয়াক্বাব। ওয়া মিন শাররিন নাফফা-ছা-তি ফিল ‘উক্বাদ। ওয়া মিন শাররি হা-সিদিন ইযা- হাসাদ।',or:'বলুন, আমি আশ্রয় চাই ভোরের রবের, তাঁর সৃষ্টির অনিষ্ট, অন্ধকার রাত, জাদুকরী ও হিংসুকের হিংসার অনিষ্ট থেকে।'},
  {id:39,c:'Important Surah',t:'সূরা নাস (১১৪)',ar:'قُلْ أَعُوْذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلٰهِ النَّاسِ ۝ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِيْ يُوَسْوِسُ فِيْ صُدُوْرِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ',uc:'ক্বুল আ‘ঊযু বিরব্বিন্না-স। মালিকিন্না-স। ইলা-হিন্না-স। মিন শাররিল ওয়াসওয়া-সিল খান্না-স। আল্লাযী ইউওয়াসউইসু ফী ছুদূরিন্না-স। মিনাল জিন্নাতি ওয়ান্না-স।',or:'বলুন, আমি আশ্রয় চাই মানুষের রব, অধিপতি ও ইলাহের কাছে—গোপন কুমন্ত্রণাদানকারীর অনিষ্ট থেকে, যে মানুষের অন্তরে কুমন্ত্রণা দেয় জিন ও মানুষের মধ্য থেকে।'},
  {id:40,c:'Important Surah',t:'সূরা কাফিরুন (১০৯)',ar:'قُلْ يَا أَيُّهَا الْكَافِرُوْنَ ۝ لَا أَعْبُدُ مَا تَعْبُدُوْنَ ۝ وَلَا أَنْتُمْ عَابِدُوْنَ مَا أَعْبُدُ ۝ وَلَا أَنَا عَابِدٌ مَّا عَبَدْتُّمْ ۝ وَلَا أَنْتُمْ عَابِدُوْنَ مَا أَعْبُدُ ۝ لَكُمْ دِيْنُكُمْ وَلِيَ دِيْنِ',uc:'ক্বুল ইয়া- আইয়্যুহাল কা-ফিরূন। লা- আ‘বুদু মা- তা‘বুদূন। ওয়া লা- আনতুম ‘আ-বিদূনা মা- আ‘বুদ। ওয়া লা- আনা ‘আ-বিদুম মা- ‘আবাদত্তুম। ওয়া লা- আনতুম ‘আ-বিদূনা মা- আ‘বুদ। লাকুম দীনুকুম ওয়া লিয়া দীন।',or:'বলুন, হে কাফিররা! তোমরা যার ইবাদত কর আমি তার ইবাদত করি না। তোমাদের দ্বীন তোমাদের জন্য এবং আমার দ্বীন আমার জন্য।'},
  {id:41,c:'Important Surah',t:'সূরা কাউসার (১০৮)',ar:'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ ۝ فَصَلِّ لِرَبِّكَ وَانْحَرْ ۝ إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ',uc:'ইন্না- আ‘ত্বাইনা-কাল কাওছার। ফাছাল্লি লিরব্বিকা ওয়ানহার। ইন্না শা-নিআকা হুওয়াল আবতার।',or:'নিশ্চয়ই আমি আপনাকে কাউসার দান করেছি। অতএব আপনার রবের উদ্দেশ্যে নামাজ পড়ুন ও কুরবানি করুন। আপনার শত্রুই তো নির্বংশ।'},
  {id:42,c:'Important Surah',t:'সূরা আসর (১০৩)',ar:'وَالْعَصْرِ ۝ إِنَّ الْإِنْسَانَ لَفِيْ خُسْرٍ ۝ إِلَّا الَّذِيْنَ آمَنُوْا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ',uc:'ওয়াল ‘আছর। ইন্নাল ইনসা-না লাফী খুসর। ইল্লাল্লাযীনা আ-মানূ ওয়া ‘আমিলুছ ছালিহা-তি ওয়া তাওয়া-ছাও বিল হাক্কি ওয়া তাওয়া-ছাও বিছ ছাবর।',or:'সময়ের শপথ! নিশ্চয়ই মানুষ ক্ষতিগ্রস্ত; তবে তারা ব্যতীত যারা ঈমান এনেছে, সৎকাজ করেছে এবং পরস্পরকে সত্য ও ধৈর্যের উপদেশ দিয়েছে।'},
  {id:43,c:'Important Surah',t:'সূরা নাসর (১১০)',ar:'إِذَا جَاءَ نَصْرُ اللّٰهِ وَالْفَتْحُ ۝ وَرَأَيْتَ النَّاسَ يَدْخُلُوْنَ فِيْ دِيْنِ اللّٰهِ أَفْوَاجًا ۝ فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ إِنَّهُ كَانَ تَوَّابًا',uc:'ইযা- জা-আ নাছরুল্লা-হি ওয়াল ফাতহু। ওয়া রআইতান্না-সা ইয়াদখুলূনা ফী দীনিল্লা-হি আফওয়া-জা-। ফাসাব্বিহ বিহামদি রব্বিকা ওয়াসতাগফিরহু ইন্নাহু কা-না তাওওয়া-বা-।',or:'যখন আল্লাহর সাহায্য ও বিজয় আসবে এবং মানুষ দলে দলে আল্লাহর দ্বীনে প্রবেশ করবে, তখন রবের প্রশংসা ও ক্ষমা প্রার্থনা করুন।'},
  {id:44,c:'Important Surah',t:'সূরা ফিল (১০৫)',ar:'أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيْلِ ۝ أَلَمْ يَجْعَلْ كَيْدَهُمْ فِيْ تَضْلِيْلٍ ۝ وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيْلَ ۝ تَرْمِيْهِمْ بِحِجَارَةٍ مِّنْ سِجِّيْلٍ ۝ فَجَعَلَهُمْ كَعَصْفٍ مَّأْكُوْلٍ',uc:'আলাম তারা কাইফা ফা‘আলা রব্বুকা বিআছহা-বিল ফীল। আলাম ইয়াজ‘আল কাইদাহুম ফী তাদ্বলীল। ওয়া আরসালা ‘আলাইহিম ত্বাইরান আবা-বীল। তারমীহিম বিহিজা-রাতিম মিন সিজ্জীল। ফাজা‘আলাহুম কা‘আছফিম মা’কূল।',or:'আপনি কি দেখেননি আপনার রব হস্তীবাহিনীর সাথে কিরূপ আচরণ করেছেন? তিনি তাদের চক্রান্ত ব্যর্থ করে দিয়েছেন এবং ঝাঁকে ঝাঁকে পাখি পাঠিয়ে তাদের চর্বিত ভুষির মতো করেছেন।'},
  {id:45,c:'Important Surah',t:'সূরা কুরাইশ (১০৬)',ar:'لِإِيْلَافِ قُرَيْشٍ ۝ إِيْلَافِهِمْ رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ ۝ فَلْيَعْبُدُوْا رَبَّ هٰذَا الْبَيْتِ ۝ الَّذِيْ أَطْعَمَهُمْ مِّنْ جُوْعٍ وَّآمَنَهُمْ مِّنْ خَوْفٍ',uc:'লিঈলা-ফি ক্বুরাইশ। ঈলা-ফিহিম রিহলাতাশ শিতা-ই ওয়াছ ছাইফ। ফালইয়া‘বুদূ রব্বা হা-যাল বাইত। আল্লাযী আত্ব‘আমাহুম মিন জূ‘ইঁও ওয়া আ-মানাহুম মিন খাওফ।',or:'কুরাইশের আসক্তির কারণে—শীত ও গ্রীষ্মের সফরে তাদের আসক্তির কারণে, তারা যেন এই ঘরের রবের ইবাদত করে, যিনি তাদের ক্ষুধায় আহার ও ভয় থেকে নিরাপত্তা দিয়েছেন।'}
];

var QARI_AUD={
  4:'https://everyayah.com/data/Alafasy_128kbps/002255.mp3',
  20:'https://everyayah.com/data/Alafasy_128kbps/043013.mp3',
  25:'https://everyayah.com/data/Alafasy_128kbps/021087.mp3',
  29:'https://everyayah.com/data/Alafasy_128kbps/017024.mp3',
  32:'https://server8.mp3quran.net/afs/067.mp3',
  33:'https://server8.mp3quran.net/afs/036.mp3',
  34:'https://server8.mp3quran.net/afs/055.mp3',
  35:'https://server8.mp3quran.net/afs/056.mp3',
  36:'https://server8.mp3quran.net/afs/018.mp3',
  37:'https://server8.mp3quran.net/afs/112.mp3',
  38:'https://server8.mp3quran.net/afs/113.mp3',
  39:'https://server8.mp3quran.net/afs/114.mp3',
  40:'https://server8.mp3quran.net/afs/109.mp3',
  41:'https://server8.mp3quran.net/afs/108.mp3',
  42:'https://server8.mp3quran.net/afs/103.mp3',
  43:'https://server8.mp3quran.net/afs/110.mp3',
  44:'https://server8.mp3quran.net/afs/105.mp3',
  45:'https://server8.mp3quran.net/afs/106.mp3'
};
var audPlayId=null,audEl=null;
function stopDuaAudio(){
  audPlayId=null;
  if(audEl){try{audEl.pause();audEl.currentTime=0}catch(e){}audEl=null}
  document.querySelectorAll('.aud-btn.on').forEach(function(b){b.classList.remove('on');b.textContent=b.dataset.lbl||'🔊 তিলাওয়াত'});
}
function playQariUrl(url,key,btn){
  if(audPlayId===key){stopDuaAudio();return}
  stopDuaAudio();
  if(!url)return;
  audPlayId=key;
  if(btn){btn.classList.add('on');btn.textContent='⏳ লোড হচ্ছে...'}
  var a=new Audio(url);audEl=a;
  a.onplaying=function(){if(btn&&audPlayId===key)btn.textContent='⏹ থামান'};
  a.onended=function(){if(audPlayId===key)stopDuaAudio()};
  a.onerror=function(){if(audPlayId===key){stopDuaAudio();if(typeof msg!=='undefined')toast&&toast('Internet connection needed for Tilawat.')}};
  var p=a.play();
  if(p&&p.catch)p.catch(function(){if(audPlayId===key)stopDuaAudio()});
}
function playDuaAudio(id,btn){playQariUrl(QARI_AUD[id],'m_'+id,btn)}
function playMorningAudio(idx,text,btn){if(idx===4)playQariUrl(QARI_AUD[4],'md_4',btn)}
function openMasnoon(){masOpen=true;masPage=1;render(true)}
function closeMasnoon(){stopDuaAudio();masOpen=false;render()}
function setMasCat(c){stopDuaAudio();masCat=c;masPage=1;var ov=document.querySelector('#masnoonbox .ovb');if(ov)ov.scrollTop=0;render(true)}
function setMasPage(p){stopDuaAudio();masPage=p;var ov=document.querySelector('#masnoonbox .ovb');if(ov)ov.scrollTop=0;render(true)}
function togMasOr(id,btn){
  masExp[id]=!masExp[id];
  var box=$('mas_or_'+id);
  if(box){box.style.display=masExp[id]?'block':'none';if(btn)btn.textContent=masExp[id]?'অর্থ লুকাও ▴':'অর্থ দেখো ▾';return}
  render(true);
}
function masnoonHtml(){
  if(!masOpen)return '';
  var cats=['All','Morning','Namaz','Daily','Travel','Hardship','Important Surah'];
  var pills='<div class="qjp" style="padding:0 0 10px">'+cats.map(function(c){return '<button class="'+(masCat===c?'on':'')+'" onclick="setMasCat(\''+c+'\')">'+c+'</button>'}).join('')+'</div>';
  var list=MAS_DUAS.filter(function(d){return masCat==='All'||d.c===masCat});
  var per=10,totP=Math.max(1,Math.ceil(list.length/per));
  if(masPage>totP)masPage=totP;if(masPage<1)masPage=1;
  var slice=list.slice((masPage-1)*per,masPage*per);
  var pgHtml='';
  if(totP>1){
    var pBtns='';
    for(var p=1;p<=totP;p++){pBtns+='<button type="button" class="'+(masPage===p?'on':'')+'" onclick="setMasPage('+p+')">'+p+'</button>'}
    pgHtml='<div class="mas-pg">'+pBtns+'</div>';
  }
  var cards=slice.map(function(d){
    return '<div class="card" style="margin-bottom:10px"><div style="display:flex;align-items:center;justify-content:space-between;gap:8px"><b>'+esc(d.t)+'</b><span class="adj-tag a" style="flex:none">'+esc(d.c)+'</span></div>'+
      '<div class="mas-ar" dir="rtl" lang="ar">'+d.ar+'</div>'+
      '<p class="mas-uc"><b>উচ্চারণ:</b> '+d.uc+'</p>'+
      '<div class="mas-acts">'+(QARI_AUD[d.id]?'<button type="button" class="aud-btn" data-lbl="🔊 তিলাওয়াত" onclick="playDuaAudio('+d.id+',this)">🔊 তিলাওয়াত</button>':'')+'<button type="button" class="s" style="width:auto;min-height:34px;padding:6px 10px;font-size:12px" onclick="togMasOr('+d.id+',this)">'+(masExp[d.id]?'অর্থ লুকাও ▴':'অর্থ দেখো ▾')+'</button></div>'+
      '<div id="mas_or_'+d.id+'" class="mas-or" style="display:'+(masExp[d.id]?'block':'none')+'"><b>অর্থ:</b> '+d.or+'</div>'+
    '</div>';
  }).join('');
  return '<div class="ov np"><div class="ovh"><button onclick="closeMasnoon()">‹ Back</button><b>Masnoon Dua & Surah ('+list.length+')</b><span style="width:56px"></span></div><div class="ovb">'+pills+(totP>1?'<div class="mas-pg" style="margin:0 0 10px">'+pgHtml.replace('<div class="mas-pg">','').replace('</div>','')+'</div>':'')+cards+pgHtml+'</div></div>';
}
var bldOpen=false;
function openBlood(){bldOpen=true;render()}
function closeBlood(){bldOpen=false;render()}
function addBlood(){
  var d=$('bl_d').value||TODAY,loc=($('bl_l').value||'').trim(),nt=($('bl_n').value||'').trim(),bg=S.set.idBlood||'AB+';
  if(!d)return flash(['er','Select donation date.']);
  S.blood.push({id:Date.now(),date:d,blood:bg,loc:loc,note:nt});
  save();flash(['ok','Blood donation logged!']);
}
function delBlood(id){
  cfAsk={title:'Delete log?',msg:'Remove this blood donation record?',fn:function(){
    S.blood=(S.blood||[]).filter(function(x){return x.id!==id});save();flash(['ok','Record removed.'])}};
  drawCf();
}
function bloodHtml(){
  if(!bldOpen)return '';
  var bg=S.set.idBlood||'AB+';
  var list=(S.blood||[]).slice().sort(function(a,b){return a.date<b.date?1:-1});
  var statHtml='<small style="opacity:.85">No donation logged yet</small><b style="font-size:20px;display:block;margin-top:4px">Ready to donate</b>';
  if(list.length){
    var last=list[0].date,t0=new Date(last+'T00:00:00Z'),t1=new Date(TODAY+'T00:00:00Z'),next=new Date(t0.getTime()+120*864e5);
    var daysAgo=Math.max(0,Math.round((t1-t0)/864e5)),daysLeft=Math.max(0,Math.ceil((next-t1)/864e5)),pct=Math.min(100,Math.round((daysAgo/120)*100));
    var nextStr=next.toISOString().slice(0,10);
    statHtml='<small style="opacity:.88">Last donated: '+esc(last)+' ('+daysAgo+' days ago)</small>'+
      '<b style="font-size:20px;display:block;margin-top:3px">'+(daysLeft>0?('⏳ Eligible in '+daysLeft+' days ('+nextStr+')'):'✅ Ready to donate now!')+'</b>'+
      '<div class="bld-trk"><div class="bld-bar" style="width:'+pct+'%"></div></div>'+
      '<small style="opacity:.82">'+pct+'% of 120-day recovery complete</small>';
  }
  var rows=list.length?list.map(function(x){
    return '<div class="pay-hist-row"><div><b>'+esc(x.date)+' · '+esc(x.blood||bg)+'</b><small>'+(x.loc?esc(x.loc):'Blood Donation')+(x.note?' · '+esc(x.note):'')+'</small></div>'+
      '<button type="button" class="x np" aria-label="Delete" onclick="delBlood('+x.id+')">×</button></div>';
  }).join(''):'<div class="card note" style="text-align:center">No blood donations recorded yet.</div>';
  return '<div class="ov np"><div class="ovh"><button onclick="closeBlood()">‹ Back</button><b>Blood Donation Log</b><span style="width:56px"></span></div><div class="ovb">'+M()+
    '<div class="bld-hero"><div class="bld-top"><div><small style="opacity:.85;display:block">Donor Profile · Total: '+list.length+'</small></div><span class="bld-bg">🩸 '+esc(bg)+'</span></div><div style="margin-top:8px">'+statHtml+'</div></div>'+
    '<div class="card"><h3>+ Log Blood Donation</h3>'+
      '<div class="row"><div><label>Donation Date</label><input id="bl_d" type="date" value="'+TODAY+'"></div><div><label>Hospital / Place</label><input id="bl_l" maxlength="50" placeholder="e.g. Dhaka Medical"></div></div>'+
      '<label>Note (optional)</label><input id="bl_n" maxlength="60" placeholder="e.g. Emergency / Voluntary">'+
      '<button style="margin-top:10px" onclick="addBlood()">Save Donation</button></div>'+
    '<h2 style="margin-top:14px">Donation History ('+list.length+')</h2>'+rows+'</div></div>';
}

var idOpen=false,idImgCache=null,idSide='front',idFlipping=false;
function openIDCard(){idOpen=true;idFlipping=false;render();setTimeout(drawIDCard,30)}
function closeIDCard(){idOpen=false;idFlipping=false;render()}
function saveIDFields(){
  if($('id_nm'))S.set.name=$('id_nm').value.trim().slice(0,40);
  if($('id_rl'))S.set.qrRole=$('id_rl').value.trim().slice(0,50);
  if($('id_og'))S.set.qrOrg=$('id_og').value.trim().slice(0,50);
  if($('id_no'))S.set.idNo=$('id_no').value.trim().slice(0,25);
  if($('id_dp'))S.set.idDept=$('id_dp').value.trim().slice(0,30);
  if($('id_bl'))S.set.idBlood=$('id_bl').value;
  if($('id_ph'))S.set.qrPhone=$('id_ph').value.trim().slice(0,30);
  if($('id_em'))S.set.qrEmail=$('id_em').value.trim().slice(0,60);
  if($('id_ad'))S.set.idAddr=$('id_ad').value.trim().slice(0,80);
  save();drawIDCard();
}
function onIDPhoto(file){
  if(!file)return;
  var rd=new FileReader();
  rd.onload=function(e){
    var img=new Image();
    img.onload=function(){
      var cv=document.createElement('canvas'),sz=360;cv.width=sz;cv.height=sz;
      var ctx=cv.getContext('2d'),minS=Math.min(img.width,img.height),sx=(img.width-minS)/2,sy=(img.height-minS)/2;
      ctx.drawImage(img,sx,sy,minS,minS,0,0,sz,sz);
      S.set.idPhoto=cv.toDataURL('image/jpeg',0.85);
      idImgCache=null;save();msg=['ok','Photo added to ID Card.'];render();setTimeout(drawIDCard,30);
    };
    img.src=e.target.result;
  };
  rd.readAsDataURL(file);
}
function rmIDPhoto(){S.set.idPhoto='';idImgCache=null;save();render();setTimeout(drawIDCard,30)}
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
function setIDSide(sd){idSide=sd;render();setTimeout(drawIDCard,20)}
function flipIDSide(){
  if(idFlipping)return;
  var cv=$('id_cv');if(!cv){setIDSide(idSide==='front'?'back':'front');return}
  idFlipping=true;
  cv.style.transition='transform .22s cubic-bezier(.4,0,1,1)';
  cv.style.transform='rotateY(90deg) scale(0.96)';
  setTimeout(function(){
    idSide=(idSide==='front'?'back':'front');
    drawIDCard();
    var fb=$('id_flip_b'),tg=$('id_side_tg');
    if(fb)fb.innerHTML=ic(idSide==='back'?'eyeo':'eye');
    if(tg)tg.textContent=(idSide==='back'?'Back':'Front');
    cv.style.transition='none';
    cv.style.transform='rotateY(-90deg) scale(0.96)';
    void cv.offsetWidth;
    cv.style.transition='transform .26s cubic-bezier(0,0,.2,1)';
    cv.style.transform='rotateY(0deg) scale(1)';
    setTimeout(function(){idFlipping=false},270);
  },220);
}
function setIDTpl(tp){S.set.idTpl=tp;save();render();setTimeout(drawIDCard,20)}
function drawIDCard(){
  if(!idOpen)return;
  if(idSide==='back'){paintIDBack();return}
  if(!S.set.idPhoto){paintIDCard(null);return}
  if(idImgCache&&idImgCache._src===S.set.idPhoto){paintIDCard(idImgCache);return}
  var img=new Image();
  img.onload=function(){img._src=S.set.idPhoto;idImgCache=img;paintIDCard(img)};
  img.src=S.set.idPhoto;
}
function dlIDCard(){
  var cv=$('id_cv');if(!cv)return;
  var a=document.createElement('a');a.download=(idSide==='back'?'Office_ID_Back.png':'Office_ID_Front.png');a.href=cv.toDataURL('image/png');a.click();
  msg=['ok','Office ID Card PNG downloaded.'];render();setTimeout(drawIDCard,30);
}
function idHtml(){
  if(!idOpen)return '';
  var bgs=['A+','A-','B+','B-','O+','O-','AB+','AB-'].map(function(b){return '<option value="'+b+'"'+(S.set.idBlood===b?' selected':'')+'>'+b+'</option>'}).join('');
  return '<div class="ov np"><div class="ovh"><button onclick="closeIDCard()">‹ Back</button><b>Office ID Card</b><span style="width:56px"></span></div><div class="ovb">'+M()+
    '<div class="seg dua-seg" style="max-width:320px;margin:0 auto 8px"><button class="'+((S.set.idTpl||'classic')==='classic'?'on':'')+'" onclick="setIDTpl(\'classic\')">Template 1</button><button class="'+(S.set.idTpl==='pro'?'on':'')+'" onclick="setIDTpl(\'pro\')">Template 2</button><button class="'+(S.set.idTpl==='modern'?'on':'')+'" onclick="setIDTpl(\'modern\')">Template 3</button></div>'+
    '<div class="bdg-wrap"><div class="id-stage"><span id="id_side_tg" class="id-side-tag">'+(idSide==='back'?'Back':'Front')+'</span><button id="id_flip_b" type="button" class="id-flip-btn" onclick="flipIDSide()" aria-label="Flip ID Card" title="Flip Front / Back">'+ic(idSide==='back'?'eyeo':'eye')+'</button><canvas id="id_cv" class="bdg-cv" style="max-width:320px"></canvas></div>'+
    '<input type="file" id="id_pf" accept="image/*" style="display:none" onchange="onIDPhoto(this.files[0]);this.value=\'\'">'+
    '<div class="id-acts" style="grid-template-columns:'+(S.set.idPhoto?'1fr 1fr':'1fr')+'"><button class="s" onclick="$(\'id_pf\').click()">📷 '+(S.set.idPhoto?'Change Photo':'Upload Photo')+'</button>'+(S.set.idPhoto?'<button class="d" onclick="rmIDPhoto()">Remove</button>':'')+'</div>'+
    '<div class="id-acts"><button onclick="dlIDCard()">Download PNG</button><button class="s" onclick="closeIDCard();openBlood()">🩸 Blood Log</button></div></div>'+
    '<div class="card" style="margin-top:14px"><h3>ID Card Details</h3>'+
    '<label>Full Name</label><input id="id_nm" value="'+esc(S.set.name||'')+'" placeholder="Your name" oninput="saveIDFields()">'+
    '<div class="row"><div><label>ID Number</label><input id="id_no" value="'+esc(S.set.idNo||'')+'" placeholder="e.g. EMP-1024" oninput="saveIDFields()"></div><div><label>Blood Group</label><select id="id_bl" onchange="saveIDFields()">'+bgs+'</select></div></div>'+
    '<label>Designation / Role</label><input id="id_rl" value="'+esc(S.set.qrRole||'')+'" placeholder="e.g. Executive / Officer" oninput="saveIDFields()">'+
    '<div class="row"><div><label>Company / Office</label><input id="id_og" value="'+esc(S.set.qrOrg||'')+'" placeholder="e.g. ABC Ltd." oninput="saveIDFields()"></div><div><label>Department</label><input id="id_dp" value="'+esc(S.set.idDept||'')+'" placeholder="e.g. Graphics" oninput="saveIDFields()"></div></div>'+
    '<div class="row"><div><label>Phone / Emergency</label><input id="id_ph" value="'+esc(S.set.qrPhone||'')+'" placeholder="+880 1..." oninput="saveIDFields()"></div><div><label>Email</label><input id="id_em" value="'+esc(S.set.qrEmail||'')+'" placeholder="you@email.com" oninput="saveIDFields()"></div></div>'+
    '<label>Address (Back Side)</label><input id="id_ad" value="'+esc(S.set.idAddr||'')+'" placeholder="e.g. Dhaka, Bangladesh" oninput="saveIDFields()">'+
    '</div></div></div>';
}


var payQrOpen=false;
function openPayQR(){payQrOpen=true;render();setTimeout(drawPayQRCard,30)}
function closePayQR(){payQrOpen=false;render()}
function activePayNo(){return S.set.payMethod==='Bank'?(S.set.payBankNum||''):(S.set.payNum||'')}
function savePayQRFields(){
  if($('pq_nm'))S.set.name=$('pq_nm').value.trim().slice(0,40);
  if($('pq_mt'))S.set.payMethod=$('pq_mt').value;
  if($('pq_tp'))S.set.payType=$('pq_tp').value;
  if($('pq_no')){
    var v=$('pq_no').value.trim().slice(0,40);
    if(S.set.payMethod==='Bank')S.set.payBankNum=v;else S.set.payNum=v;
  }
  if($('pq_bk'))S.set.payBank=$('pq_bk').value.trim().slice(0,50);
  if($('pq_br'))S.set.payBranch=$('pq_br').value.trim().slice(0,50);
  if($('pq_nt'))S.set.payNote=$('pq_nt').value.trim().slice(0,50);
  save();drawPayQRCard();
}
function setPayQRMt(m){
  S.set.payMethod=m;
  if(m==='Bank'&&['Personal','Agent','Merchant'].indexOf(S.set.payType)>-1)S.set.payType='Savings';
  if(m!=='Bank'&&['Savings','Current','Salary'].indexOf(S.set.payType)>-1)S.set.payType='Personal';
  save();render();setTimeout(drawPayQRCard,20);
}
function togglePayMask(){S.set.payMask=!S.set.payMask;save();render();setTimeout(drawPayQRCard,20)}
function maskAcct(no){
  var t=String(no||'').trim();if(!t)return 'Not set';
  if(t.length<=4)return t;
  return '•••• •••• '+t.slice(-4);
}
function payQRText(){
  var mt=S.set.payMethod||'bKash',no=activePayNo()||'Not set',nm=S.set.name||'Account Holder';
  if(mt==='Bank')return 'BANK: '+(S.set.payBank||'Bank')+(S.set.payBranch?' ('+S.set.payBranch+')':'')+'\nA/C: '+no+'\nNAME: '+nm;
  return no;
}
function drawPayQRCard(){
  var cv=$('payqr_cv');if(!cv||!payQrOpen)return;
  var ctx=cv.getContext('2d'),W=960,H=580;cv.width=W;cv.height=H;
  var g=ctx.createLinearGradient(0,0,W,H);
  g.addColorStop(0,'#171A45');g.addColorStop(0.5,'#2A2E6E');g.addColorStop(1,'#46499A');
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.fillStyle='rgba(249,223,119,0.08)';
  ctx.beginPath();ctx.arc(840,90,210,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc(140,520,180,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='rgba(249,223,119,0.35)';ctx.lineWidth=3;
  ctx.beginPath();ctx.roundRect(14,14,W-28,H-28,28);ctx.stroke();

  var isBk=S.set.payMethod==='Bank',bkNm=(S.set.payBank||'').trim(),mt=(isBk?(bkNm?'BANK - '+bkNm.toUpperCase():'BANK'):(S.set.payMethod||'bKash').toUpperCase()),tp=(S.set.payType||(isBk?'Savings':'Personal')).toUpperCase();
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
  var rawNo=activePayNo().trim();
  var dispNo=!rawNo?(isBk?'•••• •••• 0000':'017XXXXXXXX'):((isBk&&S.set.payMask!==false)?maskAcct(rawNo):(rawNo.length>=10&&/^\d+$/.test(rawNo)?rawNo.replace(/(\d{4})(?=\d)/g,'$1 '):rawNo));
  ctx.fillStyle='#FFFFFF';ctx.font='700 36px ui-monospace,SFMono-Regular,Menlo,monospace';
  ctx.fillText(dispNo,52,298);

  ctx.fillStyle='rgba(255,255,255,0.62)';ctx.font='700 15px system-ui,-apple-system,sans-serif';
  ctx.fillText('ACCOUNT HOLDER',52,372);
  ctx.fillStyle='#FFFFFF';ctx.font='800 28px system-ui,-apple-system,sans-serif';
  ctx.fillText((S.set.name||'Your Name').toUpperCase(),52,408);

  var subLbl=isBk?'BRANCH':'REFERENCE';
  var subVal=isBk?(S.set.payBranch||S.set.payBank||'Main Branch'):(S.set.payNote||'Send Money / Payment');
  ctx.fillStyle='rgba(255,255,255,0.62)';ctx.font='700 15px system-ui,-apple-system,sans-serif';
  ctx.fillText(subLbl,52,468);
  ctx.fillStyle='#F9DF77';ctx.font='700 22px system-ui,-apple-system,sans-serif';
  ctx.fillText(subVal,52,500);

  // QR encodes clean copyable number/info with full 4-module white quiet zone & #000 contrast
  var qrPayload=rawNo?((isBk&&S.set.payMask!==false)?('BANK: '+(S.set.payBank||'Bank')+(S.set.payBranch?' ('+S.set.payBranch+')':'')+'\nA/C: ****'+rawNo.slice(-4)+'\nNAME: '+(S.set.name||'Holder')):payQRText()):'Set your payment number';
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
function dlPayQR(){
  var cv=$('payqr_cv');if(!cv)return;
  var a=document.createElement('a');a.download='Payment_QR_Card.png';a.href=cv.toDataURL('image/png');a.click();
  msg=['ok','Payment QR Card PNG downloaded.'];render();setTimeout(drawPayQRCard,30);
}
function copyPayNum(){
  var t=activePayNo();if(!t){msg=['er','Enter account number first.'];return render()}
  try{navigator.clipboard.writeText(t)}catch(e){}
  msg=['ok','Copied: '+t];render();setTimeout(drawPayQRCard,30);
}
function sharePayCard(){
  var cv=$('payqr_cv');if(!cv)return;
  var txt=(S.set.payMethod||'bKash')+' ('+(S.set.payType||'Personal')+'): '+activePayNo();
  if(navigator.share&&cv.toBlob){
    cv.toBlob(function(blob){
      try{
        var f=new File([blob],'Payment_QR_Card.png',{type:'image/png'});
        if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({title:'Payment Info',text:txt,files:[f]});return}
      }catch(e){}
      try{navigator.share({title:'Payment Info',text:txt});return}catch(e){}
      window.open('https://wa.me/?text='+encodeURIComponent(txt),'_blank');
    });
  }else{window.open('https://wa.me/?text='+encodeURIComponent(txt),'_blank')}
}
function payQrHtml(){
  if(!payQrOpen)return '';
  var isBk=S.set.payMethod==='Bank',curNo=activePayNo();
  var mts=['bKash','Nagad','Rocket','Bank'].map(function(m){return '<button type="button" class="'+((S.set.payMethod||'bKash')===m?'on':'')+'" onclick="setPayQRMt(\''+m+'\')">'+m+'</button>'}).join('');
  var tpList=isBk?['Savings','Current','Salary']:['Personal','Agent','Merchant'];
  var tps=tpList.map(function(t){return '<option value="'+t+'"'+((S.set.payType||tpList[0])===t?' selected':'')+'>'+t+'</option>'}).join('');
  return '<div class="ov np"><div class="ovh"><button onclick="closePayQR()">‹ Back</button><b>Payment QR Card</b><span style="width:56px"></span></div><div class="ovb">'+M()+
    '<div class="bdg-wrap"><canvas id="payqr_cv" class="bdg-cv" style="max-width:380px"></canvas>'+
    '<div class="id-acts" style="grid-template-columns:1fr 1fr 1fr;max-width:360px"><button onclick="dlPayQR()">Download</button><button class="s" onclick="copyPayNum()">Copy No</button><button class="s" onclick="sharePayCard()">Share</button></div>'+
    (isBk?'<button type="button" class="s" style="max-width:360px;min-height:34px;padding:6px 10px;font-size:12px" onclick="togglePayMask()">'+(S.set.payMask!==false?'👁 Show Full Bank A/C on Card':'🔒 Mask Bank A/C (•••• '+esc(curNo.slice(-4)||'0000')+')')+'</button>':'')+
    '</div>'+
    '<div class="card" style="margin-top:14px"><h3>Payment Details</h3>'+
    '<label>Method</label><div class="seg dua-seg">'+mts+'</div>'+
    '<div class="row"><div><label>Account Type</label><select id="pq_tp" onchange="savePayQRFields()">'+tps+'</select></div><div><label>Holder Name</label><input id="pq_nm" value="'+esc(S.set.name||'')+'" placeholder="Your name" oninput="savePayQRFields()"></div></div>'+
    '<label>'+(isBk?'Bank Account Number':'Mobile Number ('+esc(S.set.payMethod||'bKash')+')')+'</label><input id="pq_no" value="'+esc(curNo)+'" placeholder="'+(isBk?'e.g. 1234567890123':'e.g. 017XXXXXXXX')+'" oninput="savePayQRFields()">'+
    (isBk?'<div class="row"><div><label>Bank Name</label><input id="pq_bk" value="'+esc(S.set.payBank||'')+'" placeholder="e.g. DBBL / BRAC" oninput="savePayQRFields()"></div><div><label>Branch Name</label><input id="pq_br" value="'+esc(S.set.payBranch||'')+'" placeholder="e.g. Uttara / Motijheel" oninput="savePayQRFields()"></div></div>':'')+
    '<label>Note / Reference (optional)</label><input id="pq_nt" value="'+esc(S.set.payNote||'')+'" placeholder="e.g. Send Money / Design Fee" oninput="savePayQRFields()">'+
    '<p class="note" style="margin:8px 0 0">QR encodes your '+(isBk?'bank details':'mobile number')+' as plain text so any phone camera can scan & copy it offline.</p>'+
    '</div></div></div>';
}
var qrOpen=false;
function openQR(){qrOpen=true;render();setTimeout(drawQRCard,30)}
function closeQR(){qrOpen=false;render()}
function saveQRFields(){
  if($('qr_nm'))S.set.name=$('qr_nm').value.trim().slice(0,40);
  if($('qr_rl'))S.set.qrRole=$('qr_rl').value.trim().slice(0,50);
  if($('qr_ph'))S.set.qrPhone=$('qr_ph').value.trim().slice(0,30);
  if($('qr_em'))S.set.qrEmail=$('qr_em').value.trim().slice(0,60);
  if($('qr_og'))S.set.qrOrg=$('qr_og').value.trim().slice(0,50);
  save();drawQRCard();
}
function qrMatrix(text){
  var bytes=[];
  for(var i=0;i<text.length;i++){
    var c=text.charCodeAt(i);
    if(c<128)bytes.push(c);
    else if(c<2048){bytes.push(192|(c>>6),128|(c&63))}
    else{bytes.push(224|(c>>12),128|((c>>6)&63),128|(c&63))}
  }
  // Version capacities for ECC-L (data codewords, ec codewords per block, num blocks)
  var VER=[
    null,
    [19,7,1],[34,10,1],[55,15,1],[80,20,1],[108,26,1],
    [136,18,2],[156,20,2],[194,24,2],[232,30,2],[274,18,4]
  ];
  var v=1;
  for(;v<=10;v++){if(bytes.length+3<=VER[v][0])break}
  if(v>10)v=10;
  var dc=VER[v][0],ec=VER[v][1],nb=VER[v][2];
  var bits=[];
  function pushB(val,len){for(var i=len-1;i>=0;i--)bits.push((val>>i)&1)}
  pushB(4,4);
  pushB(bytes.length,v<10?8:16);
  for(var i=0;i<bytes.length&&i<dc-3;i++)pushB(bytes[i],8);
  for(var i=0;i<4&&bits.length<dc*8;i++)bits.push(0);
  while(bits.length%8!==0)bits.push(0);
  var pad=[0xEC,0x11],pi=0;
  while(bits.length<dc*8){pushB(pad[pi&1],8);pi++}
  var data=[];
  for(var i=0;i<dc;i++){var b=0;for(var j=0;j<8;j++)b=(b<<1)|bits[i*8+j];data.push(b)}
  // GF(256) with 0x11D
  var EXP=new Array(512),LOG=new Array(256),x=1;
  for(var i=0;i<255;i++){EXP[i]=x;LOG[x]=i;x<<=1;if(x&256)x^=0x11D}
  for(var i=255;i<512;i++)EXP[i]=EXP[i-255];
  function gfMul(a,b){return (a&&b)?EXP[LOG[a]+LOG[b]]:0}
  function rsPoly(deg){
    var p=[1];
    for(var i=0;i<deg;i++){
      var np=new Array(p.length+1).fill(0);
      for(var j=0;j<p.length;j++){np[j]^=p[j];np[j+1]^=gfMul(p[j],EXP[i])}
      p=np;
    }
    return p;
  }
  function rsRem(msg,gen){
    var res=msg.slice();
    for(var i=0;i<gen.length-1;i++)res.push(0);
    for(var i=0;i<msg.length;i++){
      var f=res[i];
      if(f)for(var j=0;j<gen.length;j++)res[i+j]^=gfMul(gen[j],f);
    }
    return res.slice(msg.length);
  }
  var gen=rsPoly(ec),bs=Math.floor(dc/nb),rem=dc%nb,blocks=[],ecs=[],idx=0;
  for(var b=0;b<nb;b++){
    var len=bs+(b>=nb-rem?1:0),blk=data.slice(idx,idx+len);
    idx+=len;blocks.push(blk);ecs.push(rsRem(blk,gen));
  }
  var cw=[];
  for(var i=0;i<bs+1;i++)for(var b=0;b<nb;b++)if(i<blocks[b].length)cw.push(blocks[b][i]);
  for(var i=0;i<ec;i++)for(var b=0;b<nb;b++)cw.push(ecs[b][i]);
  var sz=v*4+17,mat=[],resM=[];
  for(var i=0;i<sz;i++){mat.push(new Array(sz).fill(0));resM.push(new Array(sz).fill(false))}
  function setF(r,c,val){if(r>=0&&r<sz&&c>=0&&c<sz){mat[r][c]=val?1:0;resM[r][c]=true}}
  function finder(r,c){
    for(var dr=-1;dr<=7;dr++)for(var dc=-1;dc<=7;dc++){
      var rr=r+dr,cc=c+dc;
      if(rr<0||rr>=sz||cc<0||cc>=sz)continue;
      var on=(dr>=0&&dr<=6&&dc>=0&&dc<=6)&&((dr===0||dr===6||dc===0||dc===6)||(dr>=2&&dr<=4&&dc>=2&&dc<=4));
      setF(rr,cc,on);
    }
  }
  finder(0,0);finder(0,sz-7);finder(sz-7,0);
  for(var i=8;i<sz-8;i++){setF(6,i,i%2===0);setF(i,6,i%2===0)}
  setF(sz-8,8,1);
  // Alignment patterns for v>=2
  var AP=[null,[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50]];
  var ap=AP[v];
  for(var i=0;i<ap.length;i++)for(var j=0;j<ap.length;j++){
    var ar=ap[i],ac=ap[j];
    if(resM[ar][ac])continue;
    for(var dr=-2;dr<=2;dr++)for(var dc=-2;dc<=2;dc++){
      setF(ar+dr,ac+dc,Math.max(Math.abs(dr),Math.abs(dc))!==1);
    }
  }
  for(var i=0;i<9;i++){if(i!==6){if(!resM[8][i])resM[8][i]=true;if(!resM[i][8])resM[i][8]=true}}
  for(var i=sz-8;i<sz;i++){if(!resM[8][i])resM[8][i]=true;if(!resM[i][8])resM[i][8]=true}
  if(v>=7){for(var i=0;i<6;i++)for(var j=0;j<3;j++){resM[i][sz-11+j]=true;resM[sz-11+j][i]=true}}
  var bi=0,up=true;
  for(var c=sz-1;c>=1;c-=2){
    if(c===6)c--;
    for(var cnt=0;cnt<sz;cnt++){
      var r=up?(sz-1-cnt):cnt;
      for(var dc=0;dc<2;dc++){
        var cc=c-dc;
        if(!resM[r][cc]){
          var bit=bi<cw.length*8?((cw[bi>>3]>>(7-(bi&7)))&1):0;
          bi++;
          if((r+cc)%2===0)bit^=1;
          mat[r][cc]=bit;
        }
      }
    }
    up=!up;
  }
  // Format info for ECC-L (01) + Mask 0 (000) => 111011111000100
  var fmt='111011111000100';
  for(var i=0;i<6;i++){mat[8][i]=+fmt[i];mat[sz-1-i][8]=+fmt[i]}
  mat[8][7]=+fmt[6];mat[8][8]=+fmt[7];mat[7][8]=+fmt[8];
  mat[sz-7][8]=+fmt[6];
  for(var i=0;i<6;i++){mat[5-i][8]=+fmt[9+i];mat[8][sz-6+i]=+fmt[9+i]}
  mat[8][sz-8]=+fmt[7];mat[8][sz-7]=+fmt[8];
  return mat;
}
function qrVCard(){
  var nm=S.set.name||'Office User',rl=S.set.qrRole||'',ph=S.set.qrPhone||'',em=S.set.qrEmail||'',og=S.set.qrOrg||'';
  var lines=['BEGIN:VCARD','VERSION:3.0','FN:'+nm];
  if(og)lines.push('ORG:'+og);
  if(rl)lines.push('TITLE:'+rl);
  if(ph)lines.push('TEL;TYPE=CELL:'+ph);
  if(em)lines.push('EMAIL:'+em);
  lines.push('END:VCARD');
  return lines.join('\n');
}
function drawQRCard(){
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
function dlQR(){
  var cv=$('qr_cv');if(!cv)return;
  var a=document.createElement('a');a.download='My_QR_Card.png';a.href=cv.toDataURL('image/png');a.click();
  msg=['ok','QR Card PNG downloaded.'];render();setTimeout(drawQRCard,30);
}
function qrHtml(){
  if(!qrOpen)return '';
  return '<div class="ov np"><div class="ovh"><button onclick="closeQR()">‹ Back</button><b>Offline QR Info Card</b><span style="width:56px"></span></div><div class="ovb">'+M()+
    '<div class="bdg-wrap"><canvas id="qr_cv" class="bdg-cv"></canvas>'+
    '<div class="row" style="width:100%;max-width:380px"><button onclick="dlQR()">Download QR PNG</button></div></div>'+
    '<div class="card" style="margin-top:14px"><h3>Card Details</h3>'+
    '<label>Name</label><input id="qr_nm" value="'+esc(S.set.name||'')+'" placeholder="Your name" oninput="saveQRFields()">'+
    '<label>Designation / Role</label><input id="qr_rl" value="'+esc(S.set.qrRole||'')+'" placeholder="e.g. Executive / Engineer" oninput="saveQRFields()">'+
    '<label>Company / Office</label><input id="qr_og" value="'+esc(S.set.qrOrg||'')+'" placeholder="e.g. ABC Ltd." oninput="saveQRFields()">'+
    '<div class="row"><div><label>Phone</label><input id="qr_ph" value="'+esc(S.set.qrPhone||'')+'" placeholder="+880 1..." oninput="saveQRFields()"></div><div><label>Email</label><input id="qr_em" value="'+esc(S.set.qrEmail||'')+'" placeholder="you@email.com" oninput="saveQRFields()"></div></div>'+
    '</div></div></div>';
}

var otgEdit=false;
function toggleOtgEdit(){otgEdit=!otgEdit;render()}
function saveOtgInline(){var v=parseFloat($('otg_inp').value||'0');S.set.otGoal=isNaN(v)||v<0?0:Math.min(500,v);otgEdit=false;save();msg=['ok','OT target updated.'];render()}
function otGoalCard(ym,m,rt){
  var g=+S.set.otGoal||0;if(g<=0&&!otgEdit)return '';
  var pct=g>0?Math.min(100,Math.round((m.pot/g)*100)):0,done=g>0&&m.pot>=g,rem=Math.max(0,g-m.pot),ext=Math.max(0,m.pot-g);
  var editBox=otgEdit?('<div class="row" style="margin-top:8px;align-items:center"><input id="otg_inp" type="number" min="0" max="500" step="1" inputmode="decimal" placeholder="e.g. 40" value="'+esc(g||'')+'" style="margin:0"><button style="flex:0 0 84px" onclick="saveOtgInline()">Save</button></div>'):'';
  if(g<=0)return '<div class="card"><div class="otg-hd"><span class="otg-ttl">🎯 Monthly OT Target</span><button type="button" class="otg-ed np" onclick="toggleOtgEdit()">Close</button></div>'+editBox+'</div>';
  return '<div class="card"><div class="otg-hd"><span class="otg-ttl">🎯 Monthly OT Target</span><button type="button" class="otg-ed np" onclick="toggleOtgEdit()">'+(otgEdit?'Cancel':'Edit')+'</button></div>'+
    '<div class="otg-row"><div><b>'+hrs(m.pot)+' h</b> <small class="note">/ '+hrs(g)+' h</small></div><span class="otg-pct'+(done?' ok':'')+'">'+(done?'100% · Done':pct+'%')+'</span></div>'+
    '<div class="otg-trk"><div class="otg-bar'+(done?' ok':'')+'" style="width:'+pct+'%"></div></div>'+
    '<small class="note" style="display:block;font-weight:600;color:'+(done?'var(--ok)':'var(--mut)')+'">'+(done?('🎉 Target reached (+'+hrs(ext)+' h extra)'):(hrs(rem)+' h left to reach target'+(S.set.salary>0?' · +'+pm(rem*rt):'')))+'</small>'+editBox+'</div>';
}
function dash(){
  var cur=TODAY.slice(0,7),ym=dashYM||cur,isCur=ym===cur,m=month(ym),lv=isCur?liveOT(ym):{ot:0,work:0,has:false,rec:null},aj=adjSum(ym),lnD=loanDed(ym),sn=snapFor(ym),sal=sn.sal||S.set.salary,rt=sn.rate||rate(S.set.salary),oe=(m.pot+lv.ot)*rt,tr=S.rec[TODAY],tc=calc(tr);
  var dim=new Date(Date.UTC(+ym.slice(0,4),+ym.slice(5),0)).getUTCDate(),dd=+TODAY.slice(8),st=tr?tr.status:'No record yet';
  var daysLeft=Math.max(0,dim-dd),mShort=new Date(Date.UTC(+ym.slice(0,4),+ym.slice(5)-1,1)).toLocaleString('en-US',{month:'short',timeZone:'UTC'});
  var cdPill='<div class="hero-pills">'+(isCur?'<span class="cd-pill">📅 '+(daysLeft===0?'Last day of '+mShort:daysLeft+(daysLeft===1?' day left in ':' days left in ')+mShort)+'</span>':'')+'<button type="button" class="bdg-pill np" onclick="openBadge(\''+ym+'\')">Monthly Badge</button></div>';
  var ex='<div class="grid" style="margin:0 0 10px">'+K('Days present',m.present)+K('Working hours',hrs(m.work)+' h')+K('Hourly OT rate',pm(rt))+K('Leave days',m.leave)+'</div>'+
   '<p class="note">Estimated salary only — not an official payroll statement.</p>';
  function qb(i,l,v,d){return '<button onclick="go(\''+v+'\''+(d?',TODAY':'')+')">'+ic(i)+l+'</button>'}
  var nav='<div class="row np" style="align-items:center;margin-bottom:10px"><button class="s" style="flex:0 0 52px" aria-label="Previous month" onclick="dashTo(-1)">‹</button><button class="s" style="flex:1" onclick="dashNow()">'+(isCur?'This month':'Back to this month')+'</button><button class="s" style="flex:0 0 52px" aria-label="Next month" onclick="dashTo(1)">›</button></div>';
  var list=m.list.slice().reverse(),endD=isCur?TODAY:(ym<cur?ym+'-'+(dim<10?'0':'')+dim:''),sd=new Date((endD||'1970-01-01')+'T00:00:00Z');sd.setUTCDate(sd.getUTCDate()-6);
  var startD=sd.toISOString().slice(0,10),wkList=list.filter(function(r){return endD&&r.date>=startD&&r.date<=endD}),shown=dashAll?list:wkList;
  return bn()+M()+nav+'<div class="hero hero-id1"><svg class="h-id1-top" viewBox="0 0 190 150" aria-hidden="true"><circle class="h-id1-arc-in" cx="176" cy="14" r="46" fill="none" stroke="rgba(249,223,119,0.24)" stroke-width="1.2"/><circle class="h-id1-arc-dash" cx="176" cy="14" r="78" fill="none" stroke="rgba(249,223,119,0.16)" stroke-width="1" stroke-dasharray="4 5"/><circle class="h-id1-arc-out" cx="176" cy="14" r="112" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1"/><path class="h-id1-sp1" d="M132,36 L134,42 L140,44 L134,46 L132,52 L130,46 L124,44 L130,42 Z" fill="rgba(249,223,119,0.72)"/><path class="h-id1-sp2" d="M164,66 L165.4,70 L169.4,71.4 L165.4,72.8 L164,76.8 L162.6,72.8 L158.6,71.4 L162.6,70 Z" fill="rgba(249,223,119,0.55)"/><circle class="h-id1-dot" cx="106" cy="24" r="1.7" fill="rgba(249,223,119,0.55)"/></svg>'+'<div class="hero-top"><b style="font-size:21px;margin:0"><span>'+greet()+(S.set.name?', '+esc(S.set.name):'')+'</span></b><div class="hero-acts np"><button class="calc-btn" onclick="openCalc()">Calc</button><button class="dua-btn" onclick="openDua()">✦ দোয়া</button></div></div>'+'<small>'+(isCur?DAYS[dow(TODAY)]+' · '+TODAY:(ym<cur?'Past month details':'Upcoming month'))+'</small><b>'+ymName(ym)+'</b><small>'+(isCur?'Today: <span style="text-transform:capitalize">'+esc(st)+'</span> · '+hrs(tc.work)+' h worked · '+hrs(tc.ot)+' h OT':m.present+' days present · '+hrs(m.work)+' h worked')+'</small>'+cdPill+'</div>'+
   (isCur?qc()+incWarn():'')+(S.set.salary>0?'':'<div class="msg er">Set your monthly base salary in Settings to see earnings.</div>')+
   '<div class="grid kgrid">'+key('wallet','Base salary',pm(sal),'#4D50A2')+key('coin','OT earnings',pm(oe),'#d4a017')+'</div>'+
   key('clock','OT hours',hrs(m.pot+lv.ot)+' h','#117a45',"openLogPop('ot','"+ym+"')",lv.has?'<span class="live-ot-pill"><i class="live-dot"></i>Live +'+hrs(lv.ot)+' h</span>':'')+
   key('no','Late Arrival',hrs(m.short)+' h','#b42318',"openLogPop('late','"+ym+"')",m.lateDays+' '+(m.lateDays===1?'late day':'late days'))+
   '<div class="hero est"><div class="hero-top"><small style="margin:0">Estimated total salary</small><div style="display:flex;align-items:center;gap:6px"><button class="eye-btn np" onclick="openPs(\''+ym+'\')" aria-label="Quick Salary Slip" title="Salary Slip (PDF)">'+ic('print')+'</button><button class="eye-btn np'+(S.set.hideSal?' on':'')+'" onclick="toggleHideSal()" aria-label="Hide or show salary" title="Hide / Show salary">'+ic(S.set.hideSal?'eyeo':'eye')+'</button></div></div><b>'+pm(Math.max(0,sal+oe+m.eidPay-m.adj+aj.net-lnD))+'</b><small>Base + OT'+(m.eidPay?' + Eid '+pm(m.eidPay):'')+(aj.bonus?' + bonus '+pm(aj.bonus):'')+(aj.minus?' − adv/ded '+pm(aj.minus):'')+(m.adj?' − late '+pm(m.adj):'')+' · estimate only</small></div>'+tgl(more,'more')+(more?ex:'')+ewCard(ym,m)+expHomeCard(ym,expMonthIncome(ym))+
   (isCur?'':'<button class="s np" style="margin:0 0 10px" onclick="openRep(dashYM)">Open full report</button>')+
   '<div class="qa np">'+qb('plus','Add','att',1)+qb('cal','Calendar','cal')+qb('rep','Report','rep')+qb('set','Settings','set')+'</div>'+
   (m.list.length?'<h2>Daily summary · '+ymName(ym)+(dashAll?'':' · last 7 days')+'</h2>'+(shown.length?'<div class="card tw">'+tbl(shown,rt)+'</div>':'<div class="card note">No records in the last 7 days.</div>')+(list.length>wkList.length||dashAll?'<button class="s np" onclick="dashAll=!dashAll;render()">'+(dashAll?'See less':'See more')+'</button>':''):'<div class="card note">No attendance recorded in '+ymName(ym)+'.</div>')}

function tbl(list,rt,nt){
  return '<table><tr><th>Date</th><th>Day</th><th>Status</th><th>Start</th><th>End</th><th>Work h</th><th>OT h</th><th>OT ৳</th>'+(nt?'<th>Note</th>':'')+'</tr>'+list.map(function(r){var c=calc(r);
  return '<tr class="'+(c.ot>0?'ot':r.status==='leave'?'lv':'')+'"><td>'+r.date+'</td><td>'+DAYS[dow(r.date)]+'</td><td>'+stl(r.status)+(inc(r)?' ⚠ no check-out':'')+'</td><td>'+m12(r.start)+'</td><td>'+m12(r.end)+'</td><td>'+hrs(c.work)+'</td><td class="'+(c.ot>0?'otv':'')+'">'+hrs(c.ot)+'</td><td class="'+(c.ot>0?'otv':'')+'">'+(S.set.hideSal&&!pvOn&&!psOn?'•••':(Math.round(c.ot*rt*100)/100).toFixed(2))+'</td>'+(nt?'<td style="max-width:180px;overflow:hidden;text-overflow:ellipsis">'+esc(r.notes)+'</td>':'')+'</tr>'}).join('')+'</table>'+leg()}

function att(){
  var r=S.rec[editDate]||{date:editDate,status:holName(editDate)?'custom':'present',start:S.set.start,end:S.set.end,notes:''},ex=!!S.rec[editDate];
  var opts=[['present','Present'],['eid3','Eid Duty (+3d)'],['leave','Leave'],['weekly','Weekly Holiday'],['custom','Custom Holiday']].map(function(o){return '<option value="'+o[0]+'"'+(r.status===o[0]?' selected':'')+'>'+o[1]+'</option>'}).join('');
  var c=calc(r);
  return bn()+'<h1>'+ic('att')+' Attendance</h1>'+M()+attBar()+(attMode==='bulk'?bulkCard():attMode==='imp'?impCard():'<div class="card"><label>Date</label><input type="date" id="f_d" value="'+editDate+'" onchange="if(this.value){editDate=this.value;syncM(editDate.slice(0,7))}render()">'+
  '<div class="note">'+DAYS[dow(editDate)]+(dow(editDate)===+S.set.weekly?' · weekly holiday':'')+(holName(editDate)?' · holiday: '+esc(holName(editDate)):'')+(ex?' · editing existing record':' · new record')+'</div>'+
  (r.status==='weekly'&&!r.start?'<p class="note" style="margin:10px 0 0">Weekly holiday. Add start and end time only if you worked this day. It counts as OT by your weekly-holiday rule.</p>':'')+'<label>Status</label><select id="f_s">'+opts+'</select>'+quick()+'<div class="row"><div><label>Start time</label><input type="time" id="f_a" value="'+(r.start||'')+'"></div><div><label>End time</label><input type="time" id="f_b" value="'+(r.end||'')+'"></div></div>'+
  '<label>Notes (optional)</label><textarea id="f_n" rows="2">'+esc(r.notes)+'</textarea>'+
  (ex?'<p class="note">Saved: '+hrs(c.work)+' h worked, '+hrs(c.ot)+' h OT.</p>':'')+
  '<div class="row" style="margin-top:12px"><button onclick="saveRec()">'+(ex?'Update':'Save')+'</button>'+(ex?'<button class="d" onclick="delRec()">Delete</button>':'')+'</div></div><p class="note">One record per date. Overnight shifts are handled; no break is deducted.</p>')}
function saveRec(){
  var s=$('f_s').value,a=$('f_a').value,b=$('f_b').value;
  if(!editDate){msg=['er','Choose a date.'];return render()}
  if((s==='present')&&(!a||!b)){msg=['er','Enter both start and end time for a present day.'];return render()}
  if((a&&!b)||(!a&&b)){msg=['er','Enter both times or leave both empty.'];return render()}
  if(a&&b&&a===b){msg=['er','Start and end time are identical — check the times.'];return render()}
  var up=!!S.rec[editDate];S.rec[editDate]={date:editDate,status:s,start:(s==='absent'||s==='leave')?'':a,end:(s==='absent'||s==='leave')?'':b,notes:$('f_n').value.trim()};
  save();msg=['ok',up?'Record updated.':'Record saved.'];render()}
function delRec(){var r=S.rec[editDate];if(!r)return;lastDel=r;delete S.rec[editDate];if(r.status==='weekly'&&!r.start&&S.skip.indexOf(editDate)<0)S.skip.push(editDate);save();clearTimeout(delT);delT=setTimeout(function(){lastDel=null;$('toast').innerHTML=''},8000);msg=['ok','Record deleted.'];render()}
function $(i){return document.getElementById(i)}


var calPop='',calEditMode=false;
function calPick(ds){calPop=ds;calEditMode=false;render()}
function calClose(){calPop='';calEditMode=false;render()}
function calStChg(v){
  var a=$('cs_a'),b=$('cs_b');if(!a||!b)return;
  if(v==='leave'){a.value='';b.value=''}
  else if(v==='present'&&!a.value){a.value=S.set.start;b.value=S.set.end}}
function calEdit(){calEditMode=true;render()}
function calSaveRec(ds){
  var s=$('cs_s').value,a=$('cs_a').value,b=$('cs_b').value,n=$('cs_n').value.trim();
  if(s==='present'&&(!a||!b))return flash(['er','Enter both start and end time for a present day.']);
  if((a&&!b)||(!a&&b))return flash(['er','Enter both times or leave both empty.']);
  if(a&&b&&a===b)return flash(['er','Start and end time are identical — check the times.']);
  var up=!!S.rec[ds];
  S.rec[ds]={date:ds,status:s,start:(s==='absent'||s==='leave')?'':a,end:(s==='absent'||s==='leave')?'':b,notes:n};
  save();calPop='';calEditMode=false;flash(['ok',up?'Record updated.':'Record saved.'])}
function calDelRec(ds){
  var r=S.rec[ds];if(!r)return;
  lastDel=r;delete S.rec[ds];
  if(r.status==='weekly'&&!r.start&&S.skip.indexOf(ds)<0)S.skip.push(ds);
  save();clearTimeout(delT);delT=setTimeout(function(){lastDel=null;$('toast').innerHTML=''},8000);
  calPop='';calEditMode=false;flash(['ok','Record deleted.'])}
function calQuickLeave(ds){
  S.rec[ds]={date:ds,status:'leave',start:'',end:'',notes:(S.rec[ds]&&S.rec[ds].notes)||''};
  save();calPop='';calEditMode=false;flash(['ok',ds+' marked as Leave.'])}
function calSheet(){
  if(!calPop)return '';
  var ds=calPop,r=S.rec[ds],c=calc(r),sn=snapFor(ds.slice(0,7)),hn=holName(ds),isWk=dow(ds)===+S.set.weekly;
  if(calEditMode){
    var edR=r||{date:ds,status:hn?'custom':(isWk?'weekly':'present'),start:isWk?'':S.set.start,end:isWk?'':S.set.end,notes:''};
    var opts=[['present','Present'],['eid3','Eid Duty (+3d)'],['leave','Leave'],['weekly','Weekly Holiday'],['custom','Custom Holiday']].map(function(o){return '<option value="'+o[0]+'"'+(edR.status===o[0]?' selected':'')+'>'+o[1]+'</option>'}).join('');
    return '<div class="cs-bg np" onclick="if(event.target===this)calClose()"><div class="cs-sh">'+
      '<div class="cs-hd"><div><b>'+(+ds.slice(8))+' '+MON[+ds.slice(5,7)-1]+' '+ds.slice(0,4)+'</b><small>'+DAYF[dow(ds)]+(hn?' · '+esc(hn):'')+'</small></div><button class="cs-x" aria-label="Close" onclick="calClose()">×</button></div>'+
      '<label style="margin-top:2px">Status</label><select id="cs_s" onchange="calStChg(this.value)">'+opts+'</select>'+
      '<div class="row"><div><label>Start time</label><input type="time" id="cs_a" value="'+(edR.start||'')+'"></div><div><label>End time</label><input type="time" id="cs_b" value="'+(edR.end||'')+'"></div></div>'+
      '<label>Notes (optional)</label><textarea id="cs_n" rows="2">'+esc(edR.notes)+'</textarea>'+
      '<div class="row" style="margin-top:12px"><button class="s" onclick="if(logPop){calClose()}else{calEditMode=false;render()}">Back</button><button onclick="calSaveRec(\''+ds+'\')">'+(r?'Update':'Save')+'</button>'+(r?'<button class="d" onclick="calDelRec(\''+ds+'\')">Delete</button>':'')+'</div>'+
    '</div></div>'}
  var stTxt=r?(inc(r)?'Missing check-out':stl(r.status)):(hn?hn:(isWk?'Weekly Holiday':'No record yet'));
  var bCls=(r&&r.status==='present')?' p':((r&&r.status==='leave')?' l':'');
  var body='';
  if(r&&r.status!=='leave'&&r.status!=='absent'&&(r.start||r.end)){
    body='<div class="cs-grid">'+
      '<div class="cs-it"><small>Time</small><b>'+m12(r.start)+' → '+m12(r.end)+'</b></div>'+
      '<div class="cs-it"><small>Worked</small><b>'+hrs(c.work)+' h</b></div>'+
      '<div class="cs-it"><small>OT hours</small><b style="color:var(--ok)">'+hrs(c.ot)+' h</b></div>'+
      '<div class="cs-it"><small>OT earnings</small><b>'+pm(c.ot*sn.rate)+'</b></div>'+
    '</div>';
  }else if(!r){
    body='<p class="note" style="margin:0 0 12px">No attendance recorded for this date yet.</p>';
  }
  var nt=(r&&r.notes)?'<div class="cs-note">'+esc(r.notes)+'</div>':'';
  var lvBtn=(!r||r.status!=='leave')?'<button class="s" onclick="calQuickLeave(\''+ds+'\')">Mark Leave</button>':'';
  return '<div class="cs-bg np" onclick="if(event.target===this)calClose()"><div class="cs-sh">'+
    '<div class="cs-hd"><div><b>'+(+ds.slice(8))+' '+MON[+ds.slice(5,7)-1]+' '+ds.slice(0,4)+'</b><small>'+DAYF[dow(ds)]+(hn?' · '+esc(hn):'')+'</small></div><button class="cs-x" aria-label="Close" onclick="calClose()">×</button></div>'+
    '<span class="cs-badge'+bCls+'">'+esc(stTxt)+'</span>'+body+nt+
    '<div class="row"><button onclick="calEdit()">'+(r?'Edit record':'Add record')+'</button>'+lvBtn+'</div>'+
  '</div></div>'}

function cal(){
  var a=calYM.split('-'),first=dow(calYM+'-01'),dim=new Date(Date.UTC(+a[0],+a[1],0)).getUTCDate(),h='';
  DAYS.forEach(function(d){h+='<div class="h">'+d+'</div>'});
  for(var i=0;i<first;i++)h+='<div class="h"></div>';
  for(var d=1;d<=dim;d++){var ds=calYM+'-'+(d<10?'0':'')+d,r=S.rec[ds],c=calc(r),cl=(dow(ds)===+S.set.weekly?' sun':'')+(ds===TODAY?' t':'')+(holName(ds)?' sun':'')+(c.ot>0?' otd':'')+(r&&r.status==='leave'?' lvd':'')+(r&&r.status==='eid3'?' eid':'');
    var tag=r?(inc(r)?'<i class="A">No out</i>':r.status==='present'?'<i class="P">P</i>':r.status==='leave'?'<i class="L">Leave</i>':r.status==='eid3'?'<i style="color:var(--pri);font-weight:700">Eid +3d</i>':'<i>Hol</i>'):'';
    h+='<div class="'+cl+'" onclick="calPick(\''+ds+'\')">'+d+tag+(holName(ds)&&!r?'<i>'+esc(holName(ds))+'</i>':'')+(c.ot>0?'<i class="P">OT '+hrs(c.ot)+'</i>':'')+'</div>'}
  return bn()+'<h1>'+ic('cal')+' Calendar</h1><div class="row np"><button class="s" onclick="setYM(ymAdd(calYM,-1))">‹ Prev</button><button class="s" onclick="setYM(TODAY.slice(0,7))">Today</button><button class="s" onclick="setYM(ymAdd(calYM,1))">Next ›</button></div><h2 style="text-align:center">'+ymName(calYM)+'</h2><div class="cal">'+h+'</div>'+leg(true)+calSum()+'<p class="note">Sunday (weekly holiday) is highlighted. Tap a date to preview or edit. Dates are never auto-filled.</p>'}

function rep(){if(repMode==='y')return yr();
  var m=month(repYM),aj=adjSum(repYM),lnD=loanDed(repYM),sn=snapFor(repYM),oe=m.pot*sn.rate,sal=sn.sal!=null?sn.sal:S.set.salary,list=m.list.slice().reverse().filter(function(r){return (flt==='all'||r.status===flt)&&(!q||r.date.indexOf(q)>-1||(r.notes||'').toLowerCase().indexOf(q.toLowerCase())>-1)});
  var body=m.list.length?'':'<div class="card note">No attendance records for this month.</div>';
  csv='Date,Day,Status,Start,End,Working Hours,OT Hours,OT Earnings\n'+list.map(function(r){var c=calc(r);return [r.date,DAYS[dow(r.date)],stl(r.status),r.start,r.end,hrs(c.work),hrs(c.ot),(c.ot*sn.rate).toFixed(2)].join(',')}).join('\n');
  return bn()+'<h1>'+ic('rep')+' Monthly Report</h1>'+M()+seg()+'<div class="np"><input type="month" value="'+repYM+'" onchange="if(this.value){setYM(this.value)}"></div><h2>'+ymName(repYM)+'</h2>'+
  '<div class="grid" style="margin-bottom:12px">'+stat('ok','Attendance days',m.present,'#117a45')+stat('no','Leave days',m.leave,'#d4a017','toggleLv()',(+S.set.lvQuota>0?Math.max(0,+S.set.lvQuota-lvUsedY(repYM.slice(0,4)))+' left this year':''))+'</div>'+(lvOpen?lvModal():'')+'<div class="hero est"><div class="hero-top"><small style="margin:0">Estimated total salary</small><div style="display:flex;align-items:center;gap:6px"><button class="eye-btn np" onclick="openPs(repYM)" aria-label="Quick Salary Slip" title="Salary Slip (PDF)">'+ic('print')+'</button><button class="eye-btn np'+(S.set.hideSal?' on':'')+'" onclick="toggleHideSal()" aria-label="Hide or show salary">'+ic(S.set.hideSal?'eyeo':'eye')+'</button></div></div><b>'+pm(Math.max(0,sal+oe+m.eidPay-m.adj+aj.net-lnD))+'</b>'+(m.eidPay?'<small>Eid Duty ('+m.eid+'d × 3): +'+pm(m.eidPay)+'</small>':'')+(aj.bonus?'<small>Bonus: +'+pm(aj.bonus)+'</small>':'')+(aj.minus?'<small>Advance / Deductions: −'+pm(aj.minus)+'</small>':'')+(m.adj?'<small>Late deduction: −'+pm(m.adj)+'</small>':'')+(m.short>0?'<small>Late Arrival: '+hrs(m.short)+' h · '+(S.set.late==='offset'?'taken off OT':S.set.late==='deduct'?'deducted from salary':'not counted')+'</small>':'')+'</div>'+
  '<p class="note">Estimated salary only — not an official payroll statement.</p>'+(m.list.length?otChartM(m,sn.rate):'')+cmpCard(repYM)+adjCard(repYM)+body+
  (m.list.length?'<div class="row np"><select onchange="flt=this.value;render()">'+['all','present','eid3','leave','weekly','custom'].map(function(o){return '<option'+(flt===o?' selected':'')+' value="'+o+'">'+stl(o)+'</option>'}).join('')+'</select><input placeholder="Search date or note" value="'+esc(q)+'" onchange="q=this.value.trim();render()"></div>'+
  '<div class="card tw" style="margin-top:10px">'+(list.length?tbl(list,sn.rate,true):'<span class="note">No records match.</span>')+'</div>'+
  '<div class="row np"><button class="s" onclick="expXlsx()">Excel (.xlsx)</button><button class="s" onclick="showCsv()">Copy CSV</button></div><div class="row np" style="margin-top:8px"><button class="s" onclick="shareRep()">Share</button><button class="s" onclick="openPv()">Print / PDF</button></div><button class="np" style="margin-top:8px;display:flex;align-items:center;justify-content:center;gap:7px" onclick="openPs()">'+ic('print')+' Salary Slip (PDF)</button>'+csvBox():'')}
function showCsv(){pan=pan==='csv'?'':'csv';render();var t=$('csvt');if(t){t.select();try{navigator.clipboard.writeText(csv)}catch(e){}}}
function csvBox(){return pan==='csv'?'<textarea id="csvt" rows="7" readonly style="margin-top:10px">'+esc(csv)+'</textarea><p class="note">Copied if allowed. Otherwise select all and copy. File download comes in the Next.js version.</p>':''}

var D=null,setSavedFlash=false,setSavedT=0,setSec='sec_prof',salPeek=false;
function grab(){if(D&&$('s_sal')){D.salary=$('s_sal').value;D.start=$('s_st').value;D.end=$('s_en').value;D.std=$('s_std').value;D.rh=$('s_rh').value;D.name=$('s_name')?$('s_name').value:D.name;if($('s_lvq'))D.lvQuota=$('s_lvq').value;if($('s_otg'))D.otGoal=$('s_otg').value;if($('s_pd'))D.payday=$('s_pd').value}}
function isSetDirty(){
  if(!D)return false;
  var salA=parseFloat(D.salary||'0'),salB=parseFloat(S.set.salary||'0');
  var stdA=parseFloat(D.std),stdB=parseFloat(S.set.std);
  var rhA=parseFloat(D.rh),rhB=parseFloat(S.set.rh);
  return ((D.name||'').trim()!==(S.set.name||'').trim())||(String(isNaN(salA)?D.salary:salA)!==String(isNaN(salB)?0:salB))||(String(isNaN(stdA)?D.std:stdA)!==String(stdB))||(String(isNaN(rhA)?D.rh:rhA)!==String(rhB))||(D.start!==S.set.start)||(D.end!==S.set.end)||(+D.weekly!==+S.set.weekly)||(D.policy!==S.set.policy)||(D.late!==S.set.late)||(String(parseInt(D.lvQuota||'0',10)||0)!==String(parseInt(S.set.lvQuota||'0',10)||0))||(String(parseFloat(D.otGoal||'0')||0)!==String(parseFloat(S.set.otGoal||'0')||0))||(String(parseInt(D.payday||'0',10)||0)!==String(parseInt(S.set.payday||'0',10)||0))}
function saveBtnHtml(){
  var dirty=isSetDirty();
  if(dirty)return '<button id="set_sv" class="svb unsaved" onclick="saveSet()" aria-label="Save changes"><span class="dot"></span>Unsaved</button>';
  if(setSavedFlash)return '<button id="set_sv" class="svb just" onclick="saveSet()">✓ Save successfully</button>';
  return '<button id="set_sv" class="svb saved" onclick="saveSet()">✓ Save</button>'}
function syncSaveBtn(){
  var b=$('set_sv');if(!b)return;
  var dirty=isSetDirty();
  if(dirty){setSavedFlash=false;clearTimeout(setSavedT);b.className='svb unsaved';b.innerHTML='<span class="dot"></span>Unsaved'}
  else if(setSavedFlash){b.className='svb just';b.innerHTML='✓ Save successfully'}
  else{b.className='svb saved';b.innerHTML='✓ Save'}
  if(S.set.lang==='bn')tr(b)}
function onSetInput(calcRate){grab();if(calcRate)upd();syncSaveBtn()}
var secLock=0;
function syncSetPill(id){
  setSec=id;
  var bar=$('qjp');if(!bar)return;
  bar.querySelectorAll('button').forEach(function(b){
    var on=b.getAttribute('data-sec')===id;
    b.className=on?'on':'';
    if(on){
      var bl=b.offsetLeft,bw=b.offsetWidth,cw=bar.clientWidth;
      if(cw>0)bar.scrollTo({left:Math.max(0,bl-(cw-bw)/2),behavior:'smooth'});
    }
  });
}
function jumpSec(id){
  secLock=Date.now()+750;
  syncSetPill(id);
  var el=$(id);if(el){el.scrollIntoView({behavior:'smooth',block:'start'});el.classList.add('hl');setTimeout(function(){el.classList.remove('hl')},1100)}}
function toggleSalPeek(){grab();salPeek=!salPeek;render()}
function pick(k,v){grab();D[k]=v;setSavedFlash=false;clearTimeout(setSavedT);render()}
function toggleTheme(){grab();S.set.theme=S.set.theme==='dark'?'light':'dark';D.theme=S.set.theme;save();render()}
function upd(){var el=$('rt');if(!el)return;var a=parseFloat($('s_sal').value),h=parseFloat($('s_rh').value);
  el.innerHTML=(a>0&&h>0)?'Hourly OT rate: <b>'+(salPeek?money(a/30/h):'৳••••')+'</b> <span class="note">(salary ÷ 30 ÷ '+h+' h)</span>':'Enter your salary to see the hourly OT rate.';if(S.set.lang==='bn')tr(el)}
function sets(){
  if(!D)D=Object.assign({},S.set);
  var dk=S.set.theme==='dark';
  var pills=[['sec_prof','Profile'],['sec_sal','Salary'],['sec_hrs','Office hours'],['sec_wk','Weekly holiday'],['sec_late','Late Arrival'],['sec_lv','Leave Quota'],['sec_dua','Dua Popup'],['sec_lock','App lock'],['sec_bk','Backup'],['sec_del','Danger zone']].map(function(p){
    return '<button data-sec="'+p[0]+'" class="'+(setSec===p[0]?'on':'')+'" onclick="jumpSec(\''+p[0]+'\')">'+p[1]+'</button>'}).join('');
  var chips=DAYS.map(function(d,i){return '<button class="chip'+(+D.weekly===i?' on':'')+'" onclick="pick(\'weekly\','+i+')">'+d+'</button>'}).join('');
  var pol=[['A','All hours count as OT','Every hour worked on the weekly holiday is paid as overtime.'],['B','Normal '+(+D.std||8.5)+'-hour rule','Only hours beyond the standard day count as OT.'],['C','Track only','Hours are recorded but not added to payable OT.']].map(function(o){return '<button class="opt'+(D.policy===o[0]?' on':'')+'" onclick="pick(\'policy\',\''+o[0]+'\')"><b>'+o[1]+'</b><small>'+o[2]+'</small></button>'}).join('');
  return bn()+'<div class="set-top np"><div class="set-hd"><h1>'+ic('set')+' Settings</h1>'+saveBtnHtml()+'</div><div class="qjp" id="qjp">'+pills+'</div></div>'+M()+
  '<div class="set-pref">'+
    '<div class="pref-card"><h3>'+ic('globe')+' Language</h3><div class="seg"><button class="'+(S.set.lang==='en'?'on':'')+'" onclick="setLang(\'en\')">English</button><button class="'+(S.set.lang==='bn'?'on':'')+'" onclick="setLang(\'bn\')">বাংলা</button></div></div>'+
    '<button class="pref-card pref-dm" onclick="toggleTheme()" aria-label="Switch light or dark mode"><h3>'+ic(dk?'moon':'sun')+' '+(dk?'Dark mode':'Light mode')+'</h3><div class="pref-dm-row"><small>'+(dk?'On':'Off')+'</small><span class="sw'+(dk?' on':'')+'"><i></i></span></div></button>'+
  '</div>'+
  '<div id="sec_prof" class="card set-sec"><h3>'+ic('user')+' Profile</h3><label>Your name</label><input id="s_name" maxlength="40" placeholder="Your name" autocomplete="name" value="'+esc(D.name||'')+'" oninput="onSetInput()"><p class="note" style="margin:6px 0 0">Shown on your reports. When you sign in with Gmail later, your name will fill in automatically and you can still edit it.</p>'+(S.set.gmail?'<div class="g-acc"><span>✓ <b>'+esc(S.set.gmail)+'</b></span><button type="button" class="g-out" onclick="logoutGmail()">Logout</button></div>':'<button type="button" class="g-btn" style="min-height:38px;padding:7px 12px;font-size:13px;margin-top:10px" onclick="S.set.onb=\'\';save();drawOnb(true)"><span class="g-ic">'+G_SVG+'</span><span>Login with Gmail</span></button>')+'<div class="prof-acts"><button type="button" class="prof-btn" onclick="openQR()">QR Info Card</button><button type="button" class="prof-btn" onclick="openIDCard()">Office ID Card</button></div><div class="prof-acts" style="margin-top:8px"><button type="button" class="prof-btn" onclick="openBlood()">🩸 Blood Log ('+esc(D.idBlood||'AB+')+')</button><button type="button" class="prof-btn" onclick="openPayQR()">💳 Payment QR</button></div></div>'+
  '<div id="sec_sal" class="card set-sec"><h3>'+ic('wallet')+' Salary</h3><label>Monthly base salary (৳)</label><div class="sal-w"><input id="s_sal" type="'+((!salPeek&&parseFloat(D.salary)>0)?'password':'number')+'" min="0" step="0.01" inputmode="decimal" autocomplete="off" placeholder="e.g. 20000" value="'+esc(D.salary||'')+'" oninput="onSetInput(1)"><button type="button" class="sal-eye" onclick="toggleSalPeek()" aria-label="Show or hide salary">'+ic(salPeek?'eyeo':'eye')+'</button></div><label>Hours used for OT rate</label><input id="s_rh" type="number" min="1" max="24" step="0.25" inputmode="decimal" value="'+esc(D.rh)+'" oninput="onSetInput(1)"><p class="note" style="margin:6px 0 0">Hourly OT rate = salary ÷ 30 ÷ this number. Your duty time stays separate.</p><div class="rate" id="rt"></div><label style="margin-top:12px">Expense & Savings paycheck rule</label><div class="seg dua-seg" style="margin:6px 0 0"><button type="button" class="'+(S.set.payRule!=='same'?'on':'')+'" onclick="setPayRule(\'hold1\')">1-Mo OT Hold</button><button type="button" class="'+(S.set.payRule==='same'?'on':'')+'" onclick="setPayRule(\'same\')">Same Month</button></div><p class="note" style="margin:6px 0 0">'+(S.set.payRule!=='same'?'In Dec, cash in hand = Nov Base + Oct OT (Nov OT held for Jan).':'In Dec, cash in hand = Dec Base + Dec OT.')+'</p></div>'+
  '<div id="sec_hrs" class="card set-sec"><h3>'+ic('clock')+' Office hours</h3><div class="row"><div><label>Start</label><input id="s_st" type="time" value="'+D.start+'" oninput="onSetInput()" onchange="onSetInput()"></div><div><label>End</label><input id="s_en" type="time" value="'+D.end+'" oninput="onSetInput()" onchange="onSetInput()"></div></div><label>Standard hours per day</label><input id="s_std" type="number" min="1" max="24" step="0.25" inputmode="decimal" value="'+D.std+'" oninput="onSetInput(1)"><p class="note" style="margin:6px 0 0">Your fixed duty time. OT starts after this many hours.</p></div>'+
  '<div id="sec_wk" class="card set-sec"><h3>'+ic('cal')+' Weekly holiday</h3><div class="chips">'+chips+'</div><label>If you work on the weekly holiday</label>'+pol+'</div>'+
  lateCard()+
  '<div id="sec_lv" class="card set-sec"><h3>'+ic('cal')+' Annual Leave Quota</h3><label>Yearly leave quota (days)</label><input id="s_lvq" type="number" min="0" max="365" step="1" inputmode="numeric" placeholder="e.g. 22" value="'+esc(D.lvQuota!=null?D.lvQuota:22)+'" oninput="onSetInput()"><p class="note" style="margin:6px 0 0">Used to calculate your remaining leave balance for the year. Set 0 to hide.</p></div>'+
  '<p class="note">Currency: BDT (৳) · Timezone: Asia/Dhaka. Changes apply to future calculations; past months keep their saved snapshot.</p>'+
  '<div id="sec_dua" class="card set-sec"><h3>✦ Dua Popup</h3><p class="note" style="margin:6px 0 8px">Morning dua popup timing:</p><div class="seg dua-seg"><button class="'+(S.set.duaMode==='every'?'on':'')+'" onclick="setDuaMode(\'every\')">Every time</button><button class="'+(S.set.duaMode==='daily'?'on':'')+'" onclick="setDuaMode(\'daily\')">Once a day</button><button class="'+(S.set.duaMode==='off'?'on':'')+'" onclick="setDuaMode(\'off\')">Off</button></div><div class="prof-acts" style="margin-top:4px"><button type="button" class="prof-btn" onclick="openDua()">Morning Dua</button><button type="button" class="prof-btn" onclick="openMasnoon()">Masnoon Library</button></div></div>'+
  lockCard()+
  '<div id="sec_bk" class="card set-sec"><h3>'+ic('att')+' Backup</h3><p class="note" style="margin:6px 0 10px">Download a backup file or upload a saved file to restore your data.</p><input type="file" id="bk_f" accept=".json,application/json,text/plain,.txt" style="display:none" onchange="bkUpload(this.files[0]);this.value=\'\'"><div class="bk-acts"><button onclick="bkDown()">Download .json</button><button class="s" onclick="$(\'bk_f\').click()">Upload .json</button></div></div>'+
  '<div id="sec_del" class="card set-sec" style="border-color:var(--bad)"><h3 style="color:var(--bad)">Danger zone</h3><p class="note" style="margin:6px 0 10px">Deletes all attendance records, salary and settings from this browser. This cannot be undone. Take a backup first.</p><input id="del_t" placeholder="Type DELETE to confirm" autocomplete="off"><button class="d" style="margin-top:8px" onclick="delAll()">Delete all my data</button></div>'+
  '<div style="text-align:center;margin:22px 0 6px;font-size:12px;color:var(--mut);letter-spacing:.3px"><div style="width:36px;height:3px;border-radius:2px;background:var(--bd);margin:0 auto 10px"></div>Developed by <b style="color:var(--pri);font-weight:700">Shakil</b></div>'}
function saveSet(){
  grab();var sal=parseFloat(D.salary||'0'),std=parseFloat(D.std),rh=parseFloat(D.rh);
  if(isNaN(sal)||sal<0){msg=['er','Salary must be a number, 0 or more.'];return render()}
  if(isNaN(std)||std<=0||std>24){msg=['er','Standard hours must be between 0 and 24.'];return render()}
  if(isNaN(rh)||rh<=0||rh>24){msg=['er','Hours used for OT rate must be between 0 and 24.'];return render()}
  if(!D.start||!D.end){msg=['er','Office start and end time are required.'];return render()}
  if(+D.weekly!==+S.set.weekly){Object.keys(S.rec).forEach(function(d){var r=S.rec[d];if(r.auto&&!r.start)delete S.rec[d]});S.skip=[]}
  S.set=Object.assign(S.set,{salary:sal,start:D.start,end:D.end,std:std,rh:rh,weekly:+D.weekly,policy:D.policy,late:D.late,name:(D.name||'').trim().slice(0,40),lvQuota:Math.max(0,Math.min(365,parseInt(D.lvQuota||'0',10)||0)),otGoal:Math.max(0,Math.min(500,parseFloat(D.otGoal||'0')||0)),payday:Math.max(0,Math.min(31,parseInt(D.payday||'0',10)||0))});
  save();D=null;salPeek=false;setSavedFlash=true;clearTimeout(setSavedT);setSavedT=setTimeout(function(){setSavedFlash=false;if(view==='set')syncSaveBtn()},2600);
  msg=['ok','Save successfully'];render()}
var bk='',bulkOpen=false,lvOpen=false,MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function ed2(d){lvOpen=false;go('att',d)}
var repMode='m',repY='',shr='',pan='',pvOn=false,psOn=false,lnPvOn=false,lvPrint='',lvY='',MONF=['January','February','March','April','May','June','July','August','September','October','November','December'],DAYF=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function toggleLv(){lvOpen=!lvOpen;lvPrint='';document.body.className=pvOn?'pvon':'';if(lvOpen)lvY=(repMode==='y'&&repY)?repY:repYM.slice(0,4);render()}
function lvYear(n){lvY=String(+lvY+n);render()}
function ewCard(ym,m){var a=ym.split('-'),dim=new Date(Date.UTC(+a[0],+a[1],0)).getUTCDate(),n=0,i;
 for(i=1;i<=dim;i++){var ds=ym+'-'+(i<10?'0':'')+i,r=S.rec[ds];if(dow(ds)===+S.set.weekly||holName(ds)||(r&&(r.status==='leave'||r.status==='custom'||r.status==='weekly')))continue;n++}
 var sd=+S.set.std,ex=n*sd,wk=Math.max(m.work-m.sun-m.oth,0),df=wk-ex,raw=ex>0?(wk/ex)*100:0,pc=Math.min(raw,100),exP=df>0&&ex>0?(df/ex)*100:0;
 var exLbl=exP>0?(exP<1?exP.toFixed(1):Math.round(exP)):'';
 var badge=exP>0?(Math.round(raw)+'% (+'+exLbl+'% OT)'):(Math.round(pc)+'%');
 return '<div class="card"><div class="ew-top"><small class="note">Expected vs Worked</small><span class="ew-pct'+(df>=0?' ok':'')+'">'+badge+'</span></div><div class="row" style="margin-top:8px"><div><small class="note">Expected</small><b style="display:block;font-size:20px">'+hrs(ex)+' h</b><small class="note">'+n+' days × '+sd+' h</small></div><div><small class="note">Worked</small><b style="display:block;font-size:20px">'+hrs(wk)+' h</b></div></div><div class="ew-trk"><div class="ew-bar'+(df>=0?' ok':'')+'" style="--p:'+pc+'%"></div></div><b style="color:'+(df>=0?'#117a45':'#b42318')+'">'+(df>=0?'+':'−')+hrs(Math.abs(df))+' h '+(df>=0?'beyond expected':'to go')+'</b></div>'}
function lvTools(y,l){var c=[],i;for(i=0;i<12;i++)c.push(0);l.forEach(function(d){c[+d.slice(5,7)-1]++});
 var chips=c.map(function(n,i){return '<div class="mc'+(n?' on':'')+'"><small>'+MON[i]+'</small><b>'+n+'</b></div>'}).join('');
 var opts='<option value="y">Whole year '+y+'</option>'+MONF.map(function(m,i){return '<option value="'+i+'">'+m+' '+y+'</option>'}).join('');
 return '<div class="mcg">'+chips+'</div><div class="card" style="margin-top:12px"><h3>'+ic('print')+' Print leave report</h3><label>What to print</label><select id="lv_p">'+opts+'</select><button style="margin-top:10px" onclick="lvDoPrint()">Print / PDF</button></div>'}
function lvDoPrint(){lvPrint=$('lv_p').value;document.body.className='pvon';render();scrollTo(0,0)}
function lvClosePrint(){lvPrint='';document.body.className=pvOn?'pvon':'';render()}
function lvPv(){var y=lvY,all=lvPrint==='y',mi=all?-1:+lvPrint,l=Object.keys(S.rec).filter(function(d){return d.slice(0,4)===y&&S.rec[d].status==='leave'&&(all||+d.slice(5,7)-1===mi)}).sort();
 var title=all?'Leave Report · '+y:'Leave Report · '+MONF[mi]+' '+y,sum='';
 if(all){var c=[],i;for(i=0;i<12;i++)c.push(0);l.forEach(function(d){c[+d.slice(5,7)-1]++});
  sum='<h2>Month-wise summary</h2><table class="pvs"><tr><td><b>Month</b></td><td><b>Leave days</b></td></tr>'+c.map(function(n,i){return '<tr><td>'+MONF[i]+'</td><td>'+n+'</td></tr>'}).join('')+'<tr><td><b>Total</b></td><td><b>'+l.length+'</b></td></tr></table>'}
 var rows=l.map(function(d,i){return '<tr><td>'+(i+1)+'</td><td>'+(+d.slice(8))+' '+MON[+d.slice(5,7)-1]+' '+y+'</td><td>'+DAYS[dow(d)]+'</td><td>'+esc(S.rec[d].notes)+'</td></tr>'}).join('');
 var lvOpts='<option value="y"'+(all?' selected':'')+'>Whole year '+y+'</option>'+MONF.map(function(m,i){return '<option value="'+i+'"'+(!all&&mi===i?' selected':'')+'>'+m+' '+y+'</option>'}).join('');
 var lvPick='<div class="ps-pick np"><label>Select month</label><select style="background:#F3F4FC;color:#202354;border:1.5px solid #DCDFF2;min-height:40px;padding:6px 10px;border-radius:12px;font-weight:700" onchange="lvPrint=this.value;render()">'+lvOpts+'</select></div>';
 return '<div class="pv"><div class="pvb np"><button class="s" onclick="lvClosePrint()">‹ Back</button><button onclick="doPrint()">Print / PDF</button></div><div class="pvp">'+lvPick+'<h2 style="font-size:22px;margin:0">'+title+'</h2>'+(S.set.name?'<p style="margin:2px 0 0"><b>'+esc(S.set.name)+'</b></p>':'')+'<p style="margin:2px 0 12px">Total leave: <b>'+l.length+(l.length===1?' day':' days')+'</b></p>'+sum+'<h2>Leave dates</h2>'+(l.length?'<div class="tw"><table><tr><th>No.</th><th>Date</th><th>Day</th><th>Note</th></tr>'+rows+'</table></div>':'<p class="note">No leave recorded.</p>')+'<p class="note np">If Print does not open here, use your browser menu (Share, then Print).</p><div style="text-align:center;margin-top:28px;padding-top:12px;border-top:1px solid #ddd;font-size:12px;color:#666;letter-spacing:.3px">Developed by <b style="color:#2F3273">Shakil</b></div></div></div>'}
function lvUsedY(y){return Object.keys(S.rec).filter(function(d){return d.slice(0,4)===y&&S.rec[d].status==='leave'}).length}
function lvBalCard(y,used){
  var q=+S.set.lvQuota||0;if(q<=0)return '';
  var rem=q-used,pct=Math.min(100,Math.round((used/q)*100)),over=rem<0;
  return '<div class="lvb"><div class="lvb-r"><div><small>Annual quota</small><b>'+q+'</b></div><div><small>Used ('+y+')</small><b>'+used+'</b></div><div><small>'+(over?'Over quota':'Remaining')+'</small><b style="color:'+(over?'var(--bad)':'var(--ok)')+'">'+Math.abs(rem)+'</b></div></div><div class="lvb-trk"><div class="lvb-bar'+(over?' over':'')+'" style="width:'+pct+'%"></div></div></div>'}
function lvModal(){var y=lvY,l=Object.keys(S.rec).filter(function(d){return d.slice(0,4)===y&&S.rec[d].status==='leave'}).sort(),h='',cur=-1;
 l.forEach(function(d){var mi=+d.slice(5,7)-1,n=S.rec[d].notes;
  if(mi!==cur){cur=mi;var c=l.filter(function(x){return +x.slice(5,7)-1===mi}).length;h+='<div class="mh">'+MONF[mi]+' · '+c+(c===1?' day':' days')+'</div>'}
  h+='<div class="li" data-d="'+d+'" onclick="ed2(this.dataset.d)"><div class="db"><b>'+(+d.slice(8))+'</b><small>'+MON[mi]+'</small></div><div class="lt"><b>'+DAYF[dow(d)]+'</b><small>'+(n?esc(n):'Tap to edit')+'</small></div><span class="ch">›</span></div>'});
 return '<div class="ov np"><div class="ovh"><button onclick="toggleLv()">‹ Back</button><b>Leave</b><span style="width:72px"></span></div><div class="ovb"><div class="lvh"><div class="yr"><button class="yb" aria-label="Previous year" onclick="lvYear(-1)">‹</button><span>'+y+'</span><button class="yb" aria-label="Next year" onclick="lvYear(1)">›</button></div><b class="big">'+l.length+'</b><span>'+(l.length===1?'day of leave':'days of leave')+'</span></div>'+lvBalCard(y,l.length)+lvTools(y,l)+(l.length?h:'<div class="card note" style="text-align:center;margin-top:12px">No leave recorded in '+y+'.</div>')+'</div></div>'}
function setMode(m){repMode=m;if(m==='y')repY=repYM.slice(0,4);shr='';pan='';render()}
function seg(){return '<div class="seg np"><button class="'+(repMode==='m'?'on':'')+'" onclick="setMode(\'m\')">Monthly</button><button class="'+(repMode==='y'?'on':'')+'" onclick="setMode(\'y\')">Yearly</button></div>'}
function yr(){
 var y=repY||repYM.slice(0,4),rows='',T={p:0,l:0,ot:0,e:0,est:0,mo:0};
 for(var i=1;i<=12;i++){var ym=y+'-'+(i<10?'0':'')+i,m=month(ym);if(!m.list.some(function(r){return !r.auto}))continue;
  var rt=S.snap[ym]?S.snap[ym].rate:rate(S.set.salary),sal=S.snap[ym]?S.snap[ym].sal:S.set.salary,e=m.pot*rt;
  var aj=adjSum(ym);T.p+=m.present;T.l+=m.leave;T.ot+=m.pot;T.e+=e;T.est+=Math.max(0,sal+e+m.eidPay-m.adj+aj.net-loanDed(ym));T.mo++;
  rows+='<tr><td>'+MON[i-1]+'</td><td>'+m.present+'</td><td>'+m.leave+'</td><td>'+hrs(m.pot)+'</td><td>'+(Math.round(e*100)/100).toFixed(2)+'</td></tr>'}
 var nv='<div class="row np" style="align-items:center;margin-bottom:10px"><button class="s" style="flex:0 0 52px" onclick="repY=String(+repY-1);render()">‹</button><h2 style="text-align:center;margin:0">'+y+'</h2><button class="s" style="flex:0 0 52px" onclick="repY=String(+repY+1);render()">›</button></div>';
 return bn()+'<h1>'+ic('rep')+' Yearly summary</h1>'+seg()+nv+
  '<div class="hero est"><div class="hero-top"><small style="margin:0">Estimated total salary · '+y+'</small><button class="eye-btn np'+(S.set.hideSal?' on':'')+'" onclick="toggleHideSal()" aria-label="Hide or show salary">'+ic(S.set.hideSal?'eyeo':'eye')+'</button></div><b>'+pm(T.est)+'</b><small>Base + OT, months with records only · estimate only</small></div>'+'<div class="hero ot"><small>Total OT earnings · '+y+'</small><b>'+pm(T.e)+'</b><small>'+hrs(T.ot)+' h OT · '+T.mo+(T.mo===1?' month':' months')+' recorded</small></div>'+
  '<div class="grid" style="margin-bottom:12px">'+stat('ok','Present days',T.p,'#117a45')+stat('no','Leave days',T.l,'#d4a017','toggleLv()',(+S.set.lvQuota>0?Math.max(0,+S.set.lvQuota-T.l)+' left this year':''))+'</div>'+(lvOpen?lvModal():'')+
  (T.mo?otChartY(y)+'<div class="card tw"><table><tr><th>Month</th><th>Present</th><th>Leave</th><th>OT h</th><th>OT ৳</th></tr>'+rows+'<tr><th>Total</th><th>'+T.p+'</th><th>'+T.l+'</th><th>'+hrs(T.ot)+'</th><th>'+T.e.toFixed(2)+'</th></tr></table></div><p class="note">Estimate only, not an official payroll statement.</p>':'<div class="card note">No attendance records in '+y+'.</div>')}
function repText(){var m=month(repYM),aj=adjSum(repYM),lnD=loanDed(repYM),sn=snapFor(repYM),sal=sn.sal!=null?sn.sal:S.set.salary,oe=m.pot*sn.rate;
 return 'Office Report · '+ymName(repYM)+(S.set.name?'\nName: '+S.set.name:'')+'\nBase salary: '+money(sal)+'\nOT hours: '+hrs(m.pot)+' h\nOT earnings: '+money(oe)+(m.eidPay?'\nEid Duty (+3d): +'+money(m.eidPay):'')+(aj.bonus?'\nBonus: +'+money(aj.bonus):'')+(aj.adv?'\nAdvance: −'+money(aj.adv):'')+(aj.ded?'\nDeductions: −'+money(aj.ded):'')+(m.short?'\nLate Arrival: '+hrs(m.short)+' h':'')+(m.adj?'\nLate deduction: −'+money(m.adj):'')+'\nEstimated total salary: '+money(Math.max(0,sal+oe+m.eidPay-m.adj+aj.net-lnD))+'\nDays present: '+m.present+'\nLeave days: '+m.leave+'\n(Estimate only, not official payroll)'}
function shareRep(){
 if(pan==='share'){pan='';render();return}
 var t=repText();if(S.set.lang==='bn')t=trs(t);
 shr=t;pan='share';render();setTimeout(drawShrCanvas,30)}
function drawShrCanvas(){
 var cv=$('shr_cv');if(!cv||pan!=='share')return;
 var ctx=cv.getContext('2d'),W=900,H=1120;cv.width=W;cv.height=H;
 var m=month(repYM),aj=adjSum(repYM),lnD=loanDed(repYM),sn=snapFor(repYM),sal=sn.sal!=null?sn.sal:S.set.salary,oe=m.pot*sn.rate;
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
 ctx.fillText(ymName(repYM),64,182);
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
function dlShrCard(){
 var cv=$('shr_cv');if(!cv)return;
 var a=document.createElement('a');a.download='Office_Report_'+repYM+'.png';a.href=cv.toDataURL('image/png');a.click();
 msg=['ok','Report Card PNG downloaded.'];render();setTimeout(drawShrCanvas,30);
}
function shareShrCard(){
 var cv=$('shr_cv');if(!cv)return;
 var txt=shr||repText();
 if(navigator.share&&cv.toBlob){
   cv.toBlob(function(blob){
     try{
       var f=new File([blob],'Office_Report_'+repYM+'.png',{type:'image/png'});
       if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({title:'Office Report · '+ymName(repYM),text:txt,files:[f]});return}
     }catch(e){}
     try{navigator.share({title:'Office Report · '+ymName(repYM),text:txt});return}catch(e){}
     window.open('https://wa.me/?text='+encodeURIComponent(txt),'_blank');
   });
 }else if(navigator.share){
   try{navigator.share({title:'Office Report · '+ymName(repYM),text:txt});return}catch(e){}
   window.open('https://wa.me/?text='+encodeURIComponent(txt),'_blank');
 }else{
   window.open('https://wa.me/?text='+encodeURIComponent(txt),'_blank');
 }
}
function copyMsg(){
 var t=$('shr_t');
 if(t){t.select();try{document.execCommand('copy')}catch(e){}}
 try{if(navigator.clipboard&&shr)navigator.clipboard.writeText(shr)}catch(e){}
 setTimeout(function(){msg=['ok','Report copied — paste in Messenger to send.'];render()},150)}
function closeShr(){pan='';render()}
function shrBox(){
 if(pan!=='share'||!shr)return '';
 return '<div class="ov np"><div class="ovh"><button onclick="closeShr()">‹ Back</button><b>Share Report</b><span style="width:56px"></span></div><div class="ovb">'+M()+
  '<div class="bdg-wrap"><canvas id="shr_cv" class="bdg-cv"></canvas>'+
  '<div class="row" style="width:100%;max-width:380px"><button onclick="dlShrCard()">Download PNG</button><button class="s" onclick="shareShrCard()">Share</button></div>'+
  '</div></div></div>';
}
function openPv(){pan='';pvOn=true;document.body.className='pvon';render();scrollTo(0,0)}
function closePv(){pvOn=false;psOn=false;expPvOn=false;lnPvOn=false;calPop='';calEditMode=false;logPop='';cfAsk=null;expEditId=null;loanEditId=null;lpEditId=null;lendEditId=null;ldpEditId=null;document.body.className='';render()}
function doPrint(){try{window.print()}catch(e){}}
function pvHtml(){var m=month(repYM),aj=adjSum(repYM),lnD=loanDed(repYM),sn=snapFor(repYM),sal=sn.sal!=null?sn.sal:S.set.salary,oe=m.pot*sn.rate,r2=function(a,b){return '<tr><td>'+a+'</td><td>'+b+'</td></tr>'};
 var pick='<div class="ps-pick np"><label>Select month</label><input type="month" value="'+repYM+'" onchange="if(this.value){setYM(this.value)}"></div>';
 return '<div class="pv"><div class="pvb np"><button class="s" onclick="closePv()">‹ Back</button><button onclick="doPrint()">Print / PDF</button></div><div class="pvp">'+pick+'<h2 style="font-size:22px;margin:0">Office Report</h2><p style="margin:2px 0 12px">'+(S.set.name?'<b>'+esc(S.set.name)+'</b> · ':'')+ymName(repYM)+'</p><table class="pvs">'+r2('Base salary',money(sal))+r2('Hourly OT rate',money(sn.rate))+r2('Days present',m.present)+r2('Leave days',m.leave)+r2('Working hours',hrs(m.work)+' h')+r2('OT hours',hrs(m.pot)+' h')+r2('OT earnings',money(oe))+(m.short?r2('Late Arrival',hrs(m.short)+' h'):'')+(m.eidPay?r2('Eid Duty ('+m.eid+'d × 3)','+'+money(m.eidPay)):'')+(aj.bonus?r2('Bonus','+'+money(aj.bonus)):'')+(aj.adv?r2('Salary Advance','−'+money(aj.adv)):'')+(aj.ded?r2('Deductions','−'+money(aj.ded)):'')+(m.adj?r2('Late deduction','−'+money(m.adj)):'')+r2('<b>Estimated total salary</b>','<b>'+money(Math.max(0,sal+oe+m.eidPay-m.adj+aj.net-lnD))+'</b>')+'</table><h2>Daily records</h2><div class="tw">'+tbl(m.list.slice().reverse(),sn.rate,true)+'</div><p class="note">Estimate only, not an official payroll statement.</p><p class="note np">If Print does not open here, use your browser menu (Share, then Print), or copy the report text with Share.</p><div style="text-align:center;margin-top:28px;padding-top:12px;border-top:1px solid #ddd;font-size:12px;color:#666;letter-spacing:.3px">Developed by <b style="color:#2F3273">Shakil</b></div></div></div>'}

var psMode='earned';
function openPs(ym){if(ym)repYM=ym;pan='';pvOn=false;lnPvOn=false;psOn=true;document.body.className='pvon';render();scrollTo(0,0)}
function closePs(){psOn=false;document.body.className='';render()}
function setPsMode(m){psMode=m;render()}
function numWords(n){
  n=Math.round(Math.max(0,n));
  if(n===0)return 'Zero';
  var a=['','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen'];
  var b=['','','Twenty','Thirty','Forty','Fifty','Sixty','Seventy','Eighty','Ninety'];
  function u(x){if(x<20)return a[x];if(x<100)return b[Math.floor(x/10)]+(x%10?' '+a[x%10]:'');return a[Math.floor(x/100)]+' Hundred'+(x%100?' '+u(x%100):'')}
  var out='';
  if(n>=10000000){out+=u(Math.floor(n/10000000))+' Crore ';n%=10000000}
  if(n>=100000){out+=u(Math.floor(n/100000))+' Lakh ';n%=100000}
  if(n>=1000){out+=u(Math.floor(n/1000))+' Thousand ';n%=1000}
  if(n>0)out+=u(n);
  return out.trim()}
function psHtml(){
  var isHold=(psMode==='hold1');
  var bYM=isHold?ymAdd(repYM,-1):repYM,oYM=isHold?ymAdd(repYM,-2):repYM;
  var mB=month(bYM),aj=adjSum(bYM),snB=snapFor(bYM),sal=snB.sal!=null?snB.sal:S.set.salary;
  var mO=month(oYM),snO=snapFor(oYM),oe=mO.pot*snO.rate;
  var bMon=MON[+bYM.slice(5)-1],oMon=MON[+oYM.slice(5)-1];
  var gross=sal+oe+mB.eidPay+aj.bonus,ded=(mB.adj||0)+aj.minus,net=Math.max(0,gross-ded);
  var periodLbl=isHold?(ymName(repYM)+' ('+bMon+' Base + '+oMon+' OT)'):ymName(repYM);
  var basicLbl=isHold?('Basic Salary ('+bMon+')'):'Basic Salary';
  var otLbl=isHold?('Overtime Earnings ('+oMon+' · '+hrs(mO.pot)+' h × '+money(snO.rate)+')'):('Overtime Earnings ('+hrs(mO.pot)+' h × '+money(snO.rate)+')');
  var eidLbl=isHold?('Eid Duty Extra ('+bMon+' · '+mB.eid+'d × 3d)'):('Eid Duty Extra ('+mB.eid+' day × 3d)');
  var pick='<div class="ps-pick np"><label>Select month</label><input type="month" value="'+repYM+'" onchange="if(this.value){repYM=this.value;render()}"></div>';
  var seg='<div class="seg np" style="margin-bottom:12px"><button class="'+(psMode==='earned'?'on':'')+'" onclick="setPsMode(\'earned\')">Earned (Same Month)</button><button class="'+(psMode==='hold1'?'on':'')+'" onclick="setPsMode(\'hold1\')">Paycheck (1-Mo OT Hold)</button></div>';
  return '<div class="pv"><div class="pvb np"><button class="s" onclick="closePs()">‹ Back</button><button onclick="doPrint()">Print / Save PDF</button></div>'+
  '<div class="pvp">'+pick+seg+'<div class="ps-box">'+
    '<div class="ps-hd"><div><h2>SALARY SLIP</h2><small>'+periodLbl+'</small></div><div style="text-align:right"><small>Generated</small><b style="color:#F9DF77;font-size:13px">'+TODAY+'</b></div></div>'+
    '<div class="ps-bd">'+
      '<div class="ps-meta">'+
        '<div><span>Employee</span><b>'+esc(S.set.name||'—')+'</b></div>'+
        '<div><span>Pay Period</span><b>'+periodLbl+'</b></div>'+
        '<div><span>Days Present ('+bMon+')</span><b>'+mB.present+'</b></div>'+
        '<div><span>Leave Days ('+bMon+')</span><b>'+mB.leave+'</b></div>'+
        '<div><span>Working Hours ('+bMon+')</span><b>'+hrs(mB.work)+' h</b></div>'+
        '<div><span>Payable OT ('+oMon+')</span><b>'+hrs(mO.pot)+' h</b></div>'+
        '<div><span>Hourly OT Rate ('+oMon+')</span><b>'+money(snO.rate)+'</b></div>'+
      '</div>'+
      '<table class="ps-tbl">'+
        '<tr><th>Earnings</th><th>Amount</th></tr>'+
        '<tr><td>'+basicLbl+'</td><td>'+money(sal)+'</td></tr>'+
        '<tr><td>'+otLbl+'</td><td>'+money(oe)+'</td></tr>'+
        (mB.eidPay?'<tr><td>'+eidLbl+'</td><td>'+money(mB.eidPay)+'</td></tr>':'')+
        (aj.bonus?'<tr><td>Bonus / Allowance</td><td>'+money(aj.bonus)+'</td></tr>':'')+
        '<tr class="sub"><td>Gross Earnings</td><td>'+money(gross)+'</td></tr>'+
      '</table>'+
      '<table class="ps-tbl">'+
        '<tr><th>Deductions</th><th>Amount</th></tr>'+
        (mB.adj>0?'<tr><td>Late Arrival Deduction ('+hrs(mB.short)+' h)</td><td>−'+money(mB.adj)+'</td></tr>':'')+
        (aj.adv>0?'<tr><td>Salary Advance</td><td>−'+money(aj.adv)+'</td></tr>':'')+
        (aj.ded>0?'<tr><td>Other Deductions</td><td>−'+money(aj.ded)+'</td></tr>':'')+
        (ded===0?'<tr><td>No Deductions</td><td>৳0.00</td></tr>':'')+
        '<tr class="sub"><td>Total Deductions</td><td>'+(ded>0?'−'+money(ded):'৳0.00')+'</td></tr>'+
      '</table>'+
      '<div class="ps-net"><div><small>NET ESTIMATED PAYABLE</small><b>'+money(net)+'</b></div><div class="ps-wds">In words: Taka '+numWords(net)+' Only</div></div>'+
      '<div class="ps-sig"><div>Employee Signature</div><div>Authorized Signature</div></div>'+
      '<p class="note" style="text-align:center;margin:18px 0 4px">Estimated salary slip for personal reference — not an official payroll statement.</p>'+
      '<div style="text-align:center;margin-top:8px;font-size:11.5px;color:#636796">Developed by <b style="color:#2F3273">Shakil</b></div>'+
    '</div>'+
  '</div><p class="note np" style="margin-top:10px">If Print does not open here, use your browser menu (Share → Print).</p></div></div>'}
function copyShr(){var t=$('shr_t');if(t){t.select();try{navigator.clipboard.writeText(t.value)}catch(e){}msg=['ok','Report text copied.'];render()}}
function lateCard(){var o=[['offset','Offset against OT','Late Arrival time is taken off your total OT at month end (never below 0). Salary is not reduced.'],['deduct','Deduct from salary','Late Arrival time × hourly OT rate is subtracted from your estimated salary.'],['none','Ignore','Late Arrival is only shown. Nothing changes.']];
 return '<div id="sec_late" class="card set-sec"><h3>'+ic('clock')+' Late Arrival</h3><p class="note" style="margin:6px 0 0">On a normal day, if you work fewer than the standard hours, the missing time is counted as Late Arrival.</p>'+o.map(function(x){return '<button class="opt'+(D.late===x[0]?' on':'')+'" onclick="pick(\'late\',\''+x[0]+'\')"><b>'+x[1]+'</b><small>'+x[2]+'</small></button>'}).join('')+'</div>'}
var lastDel=null,delT=0,locked=false,pinIn='',lkMsg='',hidAt=0;
function prevRec(){var l=Object.keys(S.rec).filter(function(d){var r=S.rec[d];return d<editDate&&r.start&&r.end}).sort();return l.length?S.rec[l[l.length-1]]:null}
function presets(){return [{name:'Office',start:S.set.start,end:S.set.end}].concat(S.pre)}
function quick(){var cr=S.rec[editDate],pv=prevRec(),y=new Date(editDate+'T00:00:00Z');y.setUTCDate(y.getUTCDate()-1);
 return (cr&&cr.start&&!cr.end?'<button class="s np" style="margin-top:10px" onclick="useEnd()">Use office end time · '+m12(S.set.end)+'</button>':'')+(pv?'<button class="s np" style="margin-top:8px" onclick="copyPrev()">'+(pv.date===y.toISOString().slice(0,10)?'Same as yesterday':'Same as last day')+' · '+m12(pv.start)+'–'+m12(pv.end)+'</button>':'')}
function applyPre(i){var p=presets()[i];if(!p)return;$('f_a').value=p.start;$('f_b').value=p.end;if($('f_s').value==='leave')$('f_s').value='present'}
function copyPrev(){var pv=prevRec();if(!pv)return;$('f_a').value=pv.start;$('f_b').value=pv.end;$('f_s').value=pv.status==='leave'?'present':pv.status}
function undoDel(){if(!lastDel)return;var r=lastDel;lastDel=null;clearTimeout(delT);if(S.rec[r.date]){msg=['er','A record already exists for that date.'];return render()}S.rec[r.date]=r;S.skip=S.skip.filter(function(x){return x!==r.date});editDate=r.date;save();msg=['ok','Record restored.'];render()}
function presetCard(){return '<div class="card"><h3>'+ic('clock')+' Shift presets</h3><p class="note" style="margin:6px 0 4px">Quick time buttons on the Attendance form. Your office hours are always there.</p>'+S.pre.map(function(p,i){return '<div class="adj"><span><b>'+esc(p.name)+'</b> <span class="note">'+m12(p.start)+' – '+m12(p.end)+'</span></span><button class="x" aria-label="Delete" onclick="delPre('+i+')">×</button></div>'}).join('')+'<label>Name</label><input id="p_n" maxlength="20" placeholder="e.g. Late shift"><div class="row"><div><label>Start</label><input id="p_a" type="time" value="08:00"></div><div><label>End</label><input id="p_b" type="time" value="16:30"></div></div><button style="margin-top:10px" onclick="addPre()">Add preset</button></div>'}
function addPre(){grab();var n=$('p_n').value.trim(),a=$('p_a').value,b=$('p_b').value;if(!n||!a||!b)return flash(['er','Enter a name and both times.']);if(S.pre.length>=8)return flash(['er','You can keep up to 8 presets.']);S.pre.push({name:n,start:a,end:b});save();render()}
function delPre(i){grab();S.pre.splice(i,1);save();render()}
function hp(p){var s='otv1|'+p;if(typeof crypto!=='undefined'&&crypto.subtle&&typeof TextEncoder!=='undefined'){return crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)).then(function(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return ('0'+x.toString(16)).slice(-2)}).join('')})}var h=5381;for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return Promise.resolve('d'+h)}
function lockCard(){var f='type="password" inputmode="numeric" maxlength="4" autocomplete="off"';
 return S.lock?'<div id="sec_lock" class="card set-sec"><h3>'+ic('lock')+' App lock · On</h3><label>Enter your PIN to turn it off</label><input id="k_o" '+f+'><button class="d" style="margin-top:10px" onclick="offPin()">Turn off lock</button></div>'
 :'<div id="sec_lock" class="card set-sec"><h3>'+ic('lock')+' App lock</h3><p class="note" style="margin:6px 0 0">Ask for a 4-digit PIN when the app opens. This is a privacy lock for this device only.</p><label>New PIN</label><input id="k_n" '+f+'><label>Confirm PIN</label><input id="k_c" '+f+'><button style="margin-top:10px" onclick="setPin()">Turn on lock</button></div>'}
function setPin(){grab();var a=$('k_n').value,b=$('k_c').value;if(!/^\d{4}$/.test(a))return flash(['er','PIN must be exactly 4 digits.']);if(a!==b)return flash(['er','PINs do not match.']);hp(a).then(function(h){S.lock={h:h};save();flash(['ok','App lock is on.'])})}
function offPin(){grab();hp($('k_o').value).then(function(h){if(S.lock&&h===S.lock.h){S.lock=null;save();flash(['ok','App lock is off.'])}else flash(['er','Wrong PIN.'])})}
function lockHtml(){return '<div class="lk"><div class="lkc"><div class="bub" style="margin:0 auto 10px;background:color-mix(in srgb,var(--pri) 16%,transparent);color:var(--pri)">'+ic('lock')+'</div><h2 style="margin:0">Enter PIN</h2><p class="note" style="margin:4px 0 0">'+(lkMsg||'Office OT Tracker is locked')+'</p><div class="dots">'+[0,1,2,3].map(function(i){return '<i class="'+(i<pinIn.length?'f':'')+'"></i>'}).join('')+'</div><div class="pad">'+[1,2,3,4,5,6,7,8,9].map(function(n){return '<button onclick="pk('+n+')">'+n+'</button>'}).join('')+'<span></span><button onclick="pk(0)">0</button><button aria-label="Delete" onclick="pdel()">⌫</button></div><button class="s" style="margin-top:18px;width:auto;min-height:36px;padding:6px 14px;font-size:13px" onclick="forgotPin()">Forgot PIN?</button></div></div>'}
function drawLock(){var el=$('lock');if(!locked){el.innerHTML='';el.style.display='none';return}el.style.display='block';el.innerHTML=lockHtml();if(S.set.lang==='bn')tr(el)}
function pk(d){if(pinIn.length>=4)return;pinIn+=d;lkMsg='';drawLock();if(pinIn.length===4)hp(pinIn).then(function(h){if(S.lock&&h===S.lock.h){locked=false;pinIn='';lkMsg=''}else{pinIn='';lkMsg='Wrong PIN. Try again.'}drawLock()})}
function pdel(){pinIn=pinIn.slice(0,-1);drawLock()}
function forgotPin(){if(confirm('Forgot PIN? This deletes ALL data stored in this browser and removes the lock. Continue?')){S.rec={};S.snap={};S.adj=[];S.hol=[];S.pre=[];S.demo=false;S.set=Object.assign({},DEF);S.lock=null;save();locked=false;pinIn='';lkMsg='';D=null;drawLock();render()}}
var OB=null,G_SVG='<svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true"><path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.4 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12s4.3 9.5 9.5 9.5c5.5 0 9.1-3.9 9.1-9.3 0-.6-.1-1.1-.2-1.6H12z"/><path fill="#34A853" d="M3.6 7.5l3.2 2.3C7.7 7.6 9.7 6 12 6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.4 14.6 2.5 12 2.5c-3.7 0-6.9 2.1-8.4 5z"/><path fill="#FBBC05" d="M12 21.5c2.5 0 4.6-.8 6.2-2.3l-2.9-2.4c-.8.5-1.8.9-3.3.9-3.9 0-5.2-2.6-5.5-3.9l-3.2 2.5c1.5 3 4.7 5.2 8.7 5.2z"/><path fill="#4285F4" d="M21.1 12.2c0-.6-.1-1.1-.2-1.6H12v3.9h5.5c-.3 1.3-1 2.4-2.2 3.1l2.9 2.4c1.7-1.6 2.9-4 2.9-7.8z"/></svg>';
function needOnb(){if(S.set.onb)return false;if(S.set.name&&S.set.salary>0){S.set.onb='done';return false}return true}
function obGrab(){if(OB&&$('ob_n')){OB.name=$('ob_n').value;OB.salary=$('ob_s').value}}
function obToggleG(){obGrab();OB.gOpen=!OB.gOpen;OB.err='';drawOnb(true)}
function logoutGmail(){S.set.gmail='';S.set.onb='';save();msg=['ok','Logged out.'];render();drawOnb(true)}
function obGmailGo(){
  obGrab();
  var em=($('ob_gm')?$('ob_gm').value:'').trim().toLowerCase();
  var nm=($('ob_gn')?$('ob_gn').value:'').trim();
  if(!em||em.indexOf('@')<1||em.indexOf('.')<0){OB.err='Enter a valid Gmail address.';return drawOnb(true)}
  S.set.gmail=em;
  if(!S.set.qrEmail)S.set.qrEmail=em;
  var finalName=nm||em.split('@')[0];
  OB.name=finalName;S.set.name=finalName.slice(0,40);
  OB.gOpen=false;OB.err='';
  save();
  var sal=parseFloat(OB.salary);
  if(!isNaN(sal)&&sal>0){obSave(finalName,sal,true);return}
  drawOnb(true);
}
function drawOnb(force){var el=$('onb');
 if(!needOnb()){el.innerHTML='';el.style.display='none';OB=null;return}
 if(el.style.display==='block'&&!force)return;
 if(!OB)OB={name:S.set.name||'',salary:S.set.salary>0?String(S.set.salary):'',err:'',gOpen:false};
 el.style.display='block';
 var gCard=OB.gOpen?('<div class="g-pop"><div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">'+G_SVG+'<b>Sign in with Google</b></div><label>Gmail address</label><input id="ob_gm" type="email" autocomplete="email" placeholder="yourname@gmail.com" value="'+esc(S.set.gmail||'')+'"><label>Display name (optional)</label><input id="ob_gn" maxlength="40" placeholder="e.g. Shakil Ahmed" value="'+esc(OB.name)+'"><div class="row" style="margin-top:10px"><button class="s" onclick="obToggleG()">Cancel</button><button onclick="obGmailGo()">Continue</button></div></div>'):'<button type="button" class="g-btn" onclick="obToggleG()"><span class="g-ic">'+G_SVG+'</span><span>Login with Gmail</span></button>';
 var gLinked=S.set.gmail?('<div class="g-acc" style="margin:0 0 12px"><span>✓ Signed in: <b>'+esc(S.set.gmail)+'</b></span><button type="button" class="g-out" onclick="logoutGmail()">Logout</button></div>'):'';
 el.innerHTML='<div class="onb"><div class="onb-bbl" aria-hidden="true"><span style="left:6%;width:34px;height:34px;--d:11s;--dl:-2s"></span><span style="left:16%;width:58px;height:58px;--d:15s;--dl:-7s"></span><span style="left:28%;width:22px;height:22px;--d:9s;--dl:-4s"></span><span style="left:41%;width:46px;height:46px;--d:13s;--dl:-9s"></span><span style="left:54%;width:26px;height:26px;--d:10s;--dl:-1s"></span><span style="left:66%;width:64px;height:64px;--d:16s;--dl:-6s"></span><span style="left:77%;width:30px;height:30px;--d:12s;--dl:-10s"></span><span style="left:87%;width:48px;height:48px;--d:14s;--dl:-3s"></span><span style="left:22%;width:18px;height:18px;--d:8.5s;--dl:-5s"></span><span style="left:72%;width:20px;height:20px;--d:9.5s;--dl:-8s"></span></div><div class="onbc"><div class="onbh">'+ic('user')+'</div><h2 style="text-align:center;margin:0">Welcome</h2><p class="note" style="text-align:center;margin:6px 0 14px">Tell us a little so your reports and pay estimate are right.</p>'+(OB.err?'<div class="msg er" role="alert">'+esc(OB.err)+'</div>':'')+gLinked+(S.set.gmail?'':gCard+'<div class="or-div">or</div>')+'<div class="card"><label>Your name</label><input id="ob_n" maxlength="40" autocomplete="name" placeholder="Your name" value="'+esc(OB.name)+'"><label>Monthly base salary (৳)</label><input id="ob_s" type="number" min="0" step="0.01" inputmode="decimal" placeholder="e.g. 20000" value="'+esc(OB.salary)+'"></div><button onclick="obStart()">Start</button><button class="s" style="margin-top:10px" onclick="obSkip()">Skip for now</button><p class="note" style="text-align:center;margin-top:12px">You can change all of this later in Settings.</p><div class="onb-ft" style="text-align:center;margin:26px 0 6px;font-size:12px;color:var(--mut);letter-spacing:.3px"><div style="width:36px;height:3px;border-radius:2px;background:var(--bd);margin:0 auto 10px"></div>Developed by <b style="color:var(--pri);font-weight:700">Shakil</b></div></div></div>';
 if(S.set.lang==='bn')tr(el)}
function obSave(n,sal,full){
 if(n)S.set.name=n.slice(0,40);if(sal>0)S.set.salary=sal;
 S.set.onb=full?'done':'skipped';save();OB=null;D=null;drawOnb();syncM(TODAY.slice(0,7));go('dash');drawDua()}
function obStart(){obGrab();var n=(OB.name||'').trim(),sal=parseFloat(OB.salary);
 if(!n){OB.err='Enter your name.';return drawOnb(true)}
 if(isNaN(sal)||sal<=0){OB.err='Enter a salary greater than 0.';return drawOnb(true)}
 obSave(n,sal,true)}
function obSkip(){obGrab();var n=(OB.name||'').trim(),sal=parseFloat(OB.salary);obSave(n,isNaN(sal)?0:sal,false)}
function setLang(l){grab();S.set.lang=l;D.lang=l;save();render()}
function setPayRule(r){grab();S.set.payRule=r;D.payRule=r;save();render()}
var BN={'Home':'হোম','Attendance':'হাজিরা','Calendar':'ক্যালেন্ডার','Reports':'রিপোর্ট','Report':'রিপোর্ট','Settings':'সেটিংস','Monthly Report':'মাসিক রিপোর্ট','Monthly':'মাসিক','Yearly':'বার্ষিক','Yearly summary':'বার্ষিক সারাংশ',
'Today':'আজ','Base salary':'মূল বেতন','OT hours':'ওটি ঘণ্টা','OT earnings':'ওটি আয়','Estimated total salary':'আনুমানিক মোট বেতন','See more':'আরও দেখুন','See less':'কম দেখুন','Add':'যোগ করুন','Days present':'উপস্থিত দিন','Present days':'উপস্থিত দিন','Attendance days':'উপস্থিত দিন','Working hours':'কাজের ঘণ্টা','Hourly OT rate':'ঘণ্টা প্রতি ওটি রেট','Leave days':'ছুটির দিন','Month progress':'মাসের অগ্রগতি','day':'দিন','days':'দিন','month':'মাস','months':'মাস','recorded':'রেকর্ড','Daily summary':'দৈনিক সারাংশ','No record yet':'এখনও রেকর্ড নেই','worked':'কাজ করেছেন','OT':'ওটি','OT so far':'এ পর্যন্ত ওটি',
'Set your monthly base salary in Settings to see earnings.':'আয় দেখতে সেটিংসে মাসিক মূল বেতন দিন।','Base salary + OT earnings':'মূল বেতন + ওটি আয়','estimate only':'শুধু আনুমানিক',
'Ready to start?':'শুরু করতে প্রস্তুত?','Not checked in':'চেক ইন করা হয়নি','Check In':'চেক ইন','Check Out':'চেক আউট','Checked in at':'চেক ইন হয়েছে','Checked out at':'চেক আউট হয়েছে','Today is done':'আজকের কাজ শেষ','Marked':'চিহ্নিত','Edit':'এডিট','Fix':'ঠিক করুন','Have a good day!':'আপনার দিন ভালো কাটুক!','You are already checked in.':'আপনি আগেই চেক ইন করেছেন।','missing check-out. OT is not counted until fixed.':'চেক আউট বাকি। ঠিক না করা পর্যন্ত ওটি গণনা হবে না।','no check-out':'চেক আউট নেই',
'Date':'তারিখ','Day':'বার','Status':'অবস্থা','Start':'শুরু','End':'শেষ','Work h':'কাজ ঘণ্টা','OT h':'ওটি ঘণ্টা','OT ৳':'ওটি ৳','Month':'মাস','Present':'উপস্থিত','Leave':'ছুটি','Total':'মোট','present':'উপস্থিত','leave':'ছুটি','weekly':'সাপ্তাহিক','custom':'বিশেষ','all':'সব','Weekly Holiday':'সাপ্তাহিক ছুটি','Custom Holiday':'বিশেষ ছুটি','holiday':'ছুটি',
'Start time':'শুরুর সময়','End time':'শেষের সময়','Notes (optional)':'নোট (ঐচ্ছিক)','Save successfully':'সফলভাবে সেভ হয়েছে','Unsaved':'আনসেভড','Off':'বন্ধ','Save':'সেভ','Update':'আপডেট','Delete':'ডিলিট','editing existing record':'আগের রেকর্ড এডিট হচ্ছে','new record':'নতুন রেকর্ড','weekly holiday':'সাপ্তাহিক ছুটি','Saved:':'সেভ হয়েছে:','One record per date. Overnight shifts are handled; no break is deducted.':'প্রতি তারিখে একটি রেকর্ড। রাতের শিফট হিসাব হয়; কোনো বিরতি কাটা হয় না।',
'Auto Import':'অটো ইমপোর্ট','Upload a full-month attendance Excel/CSV file or screenshot. Month, dates, in-time and out-time are detected automatically.':'পুরো মাসের হাজিরার Excel/CSV ফাইল বা স্ক্রিনশট আপলোড করুন। মাস, তারিখ, ইন-টাইম ও আউট-টাইম অটো শনাক্ত হবে।','Tap to upload Excel or Screenshots':'Excel বা একাধিক স্ক্রিনশট আপলোড করুন','Select one or multiple images at once, or drag and drop':'একসাথে এক বা একাধিক ছবি সিলেক্ট করুন, অথবা টেনে আনুন','+ Add more screenshots':'+ আরও স্ক্রিনশট যোগ করুন','Multiple PNG / JPG':'একাধিক PNG / JPG','Or paste copied table / text':'অথবা কপি করা টেবিল / টেক্সট পেস্ট করুন','Hide paste box':'পেস্ট বক্স লুকান','Detect rows':'তারিখ শনাক্ত করুন','Detected Preview':'শনাক্ত করা তালিকা','Detected month':'শনাক্ত করা মাস','Overwrite existing dates':'আগের রেকর্ড আপডেট করুন','Update Attendance':'হাজিরা আপডেট করুন','Clear':'মুছুন','Bulk add':'একসাথে যোগ','Fill many days at once. Weekly holidays, listed holidays and dates that already have a record are skipped.':'একসাথে অনেক দিন পূরণ করুন। সাপ্তাহিক ছুটি এবং আগে থেকে রেকর্ড থাকা দিন বাদ যাবে।','From':'থেকে','To':'পর্যন্ত','Add days':'দিন যোগ করুন','Added':'যোগ হয়েছে','skipped':'বাদ',
'Enter both start and end time for a present day.':'উপস্থিত দিনের জন্য শুরু ও শেষ দুই সময়ই দিন।','Enter both times or leave both empty.':'দুই সময়ই দিন, অথবা দুটোই খালি রাখুন।','Record saved.':'রেকর্ড সেভ হয়েছে।','Record updated.':'রেকর্ড আপডেট হয়েছে।','Record deleted.':'রেকর্ড ডিলিট হয়েছে।','Settings saved.':'সেটিংস সেভ হয়েছে।','Choose a date.':'একটি তারিখ বাছাই করুন।',
'Prev':'আগে','Next':'পরে','Hol':'ছুটি','No out':'আউট নেই','Sunday (weekly holiday) is highlighted. Tap a date to add or edit. Dates are never auto-filled.':'রবিবার (সাপ্তাহিক ছুটি) হাইলাইট করা। তারিখে ট্যাপ করে যোগ বা এডিট করুন। তারিখ নিজে নিজে পূরণ হয় না।',
'Tap to see all leave':'সব ছুটি দেখতে ট্যাপ করুন','Tap to edit':'এডিট করতে ট্যাপ করুন','Back':'পিছনে','Welcome':'স্বাগতম','Tell us a little so your reports and pay estimate are right.':'রিপোর্ট ও বেতনের হিসাব ঠিক রাখতে একটু তথ্য দিন।','Office start':'অফিস শুরু','Office end':'অফিস শেষ','Skip for now':'এখন বাদ দিন','You can change all of this later in Settings.':'এসব পরে সেটিংসে বদলাতে পারবেন।','Enter your name.':'আপনার নাম লিখুন।','Enter a salary greater than 0.':'০ এর বেশি বেতন লিখুন।','One record':'একটি রেকর্ড','Fill many days at once. Weekly holidays and dates that already have a record are skipped.':'একসাথে অনেক দিন পূরণ করুন। সাপ্তাহিক ছুটি এবং আগে থেকে রেকর্ড থাকা দিন বাদ যাবে।','Base + OT, months with records only':'মূল বেতন + ওটি, শুধু রেকর্ড থাকা মাস','Good morning':'শুভ সকাল','Good afternoon':'শুভ দুপুর','Good evening':'শুভ সন্ধ্যা','Good night':'শুভ রাত্রি','last 7 days':'শেষ ৭ দিন','No records in the last 7 days.':'গত ৭ দিনে কোনো রেকর্ড নেই।','OT day':'ওটি দিন','Weekly off':'সাপ্তাহিক ছুটি','This month':'এই মাস','Back to this month':'এই মাসে ফিরুন','Open full report':'পূর্ণ রিপোর্ট খুলুন','Show all':'সব দেখুন','Show less':'কম দেখুন','Past month details':'আগের মাসের বিস্তারিত','Upcoming month':'আসন্ন মাস','No attendance recorded in':'কোনো হাজিরা রেকর্ড নেই','Daily summary':'দৈনিক সারাংশ','Expected vs Worked':'প্রত্যাশিত বনাম কাজ করা','Expected':'প্রত্যাশিত','Worked':'কাজ করা','beyond expected':'বেশি','to go':'বাকি','Hours used for OT rate':'ওটি রেটের জন্য ঘণ্টা','Hourly OT rate = salary ÷ 30 ÷ this number. Your duty time stays separate.':'ঘণ্টা প্রতি ওটি রেট = বেতন ÷ 30 ÷ এই সংখ্যা। আপনার ডিউটি সময় আলাদা থাকে।','Your fixed duty time. OT starts after this many hours.':'আপনার নির্ধারিত ডিউটি সময়। এত ঘণ্টার পর থেকে ওটি শুরু।','Hours used for OT rate must be between 0 and 24.':'ওটি রেটের ঘণ্টা ০ থেকে ২৪ এর মধ্যে হতে হবে।','Normal 8-hour rule':'সাধারণ 8 ঘণ্টার নিয়ম','Office Report':'অফিস রিপোর্ট','Profile':'প্রোফাইল','Your name':'আপনার নাম','Hello':'হ্যালো','Shown on your reports. When you sign in with Gmail later, your name will fill in automatically and you can still edit it.':'আপনার রিপোর্টে নাম দেখাবে। পরে Gmail দিয়ে লগইন করলে নাম নিজে থেকে বসে যাবে, চাইলে এডিটও করা যাবে।','Print leave report':'ছুটির রিপোর্ট প্রিন্ট','What to print':'কী প্রিন্ট করবেন','Whole year':'পুরো বছর','Leave Report':'ছুটির রিপোর্ট','Total leave':'মোট ছুটি','Month-wise summary':'মাস অনুযায়ী সারাংশ','Leave dates':'ছুটির তারিখ','No.':'নং','No leave recorded.':'কোনো ছুটি রেকর্ড নেই।','Fix manually':'নিজে ঠিক করুন','Set end to':'শেষ সময় দিন','Use office end time':'অফিসের শেষ সময় দিন','End time set on':'শেষ সময় দেওয়া হয়েছে','need a manual fix':'নিজে ঠিক করতে হবে','Weekly Off':'সাপ্তাহিক ছুটি','Weekly holiday. Add start and end time only if you worked this day. It counts as OT by your weekly-holiday rule.':'সাপ্তাহিক ছুটি। এই দিনে কাজ করলে তবেই শুরু ও শেষের সময় দিন। সাপ্তাহিক ছুটির নিয়ম অনুযায়ী ওটি হবে।','Same as yesterday':'গতকালের মতো','Same as last day':'আগের দিনের মতো','Shift presets':'শিফট প্রিসেট','Quick time buttons on the Attendance form. Your office hours are always there.':'হাজিরা ফর্মে দ্রুত সময়ের বাটন। অফিস সময় সবসময় থাকবে।','Office':'অফিস','Name':'নাম','Add preset':'প্রিসেট যোগ করুন','Undo':'আগের অবস্থায়','Record deleted':'রেকর্ড ডিলিট হয়েছে','Record restored.':'রেকর্ড ফিরে এসেছে।','App lock':'অ্যাপ লক','On':'চালু','New PIN':'নতুন পিন','Confirm PIN':'পিন নিশ্চিত করুন','Turn on lock':'লক চালু করুন','Turn off lock':'লক বন্ধ করুন','Enter PIN':'পিন দিন','Forgot PIN?':'পিন ভুলে গেছেন?','Wrong PIN. Try again.':'ভুল পিন। আবার চেষ্টা করুন।','Office OT Tracker is locked':'অফিস ওটি ট্র্যাকার লক করা','Ask for a 4-digit PIN when the app opens. This is a privacy lock for this device only.':'অ্যাপ খুললে ৪ সংখ্যার পিন চাইবে। এটি শুধু এই ডিভাইসের প্রাইভেসি লক।','Late Arrival':'দেরিতে আসা','OT Days':'ওটি দিনসমূহ','No Out':'আউট নেই','Missing Check-Out':'চেক-আউট বাকি','Add Out':'আউট দিন','OT Details':'ওটির বিস্তারিত','Late Arrival Details':'দেরিতে আসার বিস্তারিত','Offset against OT':'ওটি থেকে বাদ','Deduct from salary':'বেতন থেকে কাটা','Ignore':'উপেক্ষা','Late deduction':'দেরির জন্য কাটা','taken off OT':'ওটি থেকে বাদ','deducted from salary':'বেতন থেকে কাটা','not counted':'গণনা হয়নি','Late Arrival time is taken off your total OT at month end (never below 0). Salary is not reduced.':'মাস শেষে দেরিতে আসার সময় মোট ওটি থেকে বাদ যায় (০ এর নিচে নয়)। বেতন কমে না।','Late Arrival time × hourly OT rate is subtracted from your estimated salary.':'দেরিতে আসার সময় × ঘণ্টা প্রতি ওটি রেট আনুমানিক বেতন থেকে কাটা হয়।','Late Arrival is only shown. Nothing changes.':'দেরিতে আসা শুধু দেখানো হয়, হিসাবে কিছু বদলায় না।','On a normal day, if you work fewer than the standard hours, the missing time is counted as Late Arrival.':'সাধারণ দিনে স্ট্যান্ডার্ড ঘণ্টার কম কাজ করলে ঘাটতি সময় দেরিতে আসা (Late Arrival) ধরা হয়।','If Print does not open here, use your browser menu (Share, then Print), or copy the report text with Share.':'প্রিন্ট না খুললে ব্রাউজার মেনু (শেয়ার, তারপর প্রিন্ট) ব্যবহার করুন, অথবা শেয়ার দিয়ে রিপোর্ট টেক্সট কপি করুন।','Daily records':'দৈনিক রেকর্ড','Copied if allowed. Otherwise select all and copy. File download comes in the Next.js version.':'অনুমতি থাকলে কপি হয়েছে। না হলে সব সিলেক্ট করে কপি করুন। ফাইল ডাউনলোড Next.js ভার্সনে আসবে।','day of leave':'দিন ছুটি','days of leave':'দিন ছুটি','No leave recorded in':'কোনো ছুটি রেকর্ড নেই',
'Estimated salary only — not an official payroll statement.':'শুধু আনুমানিক বেতন — অফিসিয়াল পে-রোল নয়।','Estimate only, not an official payroll statement.':'শুধু আনুমানিক, অফিসিয়াল পে-রোল নয়।','No attendance records for this month.':'এই মাসে কোনো হাজিরা রেকর্ড নেই।','No attendance records in':'কোনো হাজিরা রেকর্ড নেই','No records match.':'কোনো রেকর্ড মেলেনি।','Copy CSV':'CSV কপি','Share Report':'রিপোর্ট শেয়ার','Show PDF':'সরাসরি PDF দেখুন','Copy Text':'টেক্সট কপি','More Apps':'অন্যান্য অ্যাপ','Report text copied.':'রিপোর্ট টেক্সট কপি হয়েছে।','Report copied — paste in Messenger to send.':'রিপোর্ট কপি হয়েছে — মেসেঞ্জারে পেস্ট করে পাঠান।','Share':'শেয়ার','Copy':'কপি','Salary Slip (PDF)':'স্যালারি স্লিপ (PDF)','Select month':'মাস বাছাই','Select year':'বছর বাছাই','Earned (Same Month)':'অর্জিত (একই মাস)','Paycheck (1-Mo OT Hold)':'হাতে পাওয়া (১ মাস ওটি হোল্ড)','Print / Save PDF':'প্রিন্ট / PDF সেভ','Print / PDF':'প্রিন্ট / PDF','Search date or note':'তারিখ বা নোট খুঁজুন','Note':'নোট','Total OT earnings':'মোট ওটি আয়','Estimated total (base + OT, months with records)':'আনুমানিক মোট (মূল বেতন + ওটি, রেকর্ড থাকা মাস)','Office OT Report':'অফিস ওটি রিপোর্ট','Estimate only, not official payroll':'শুধু আনুমানিক, অফিসিয়াল পে-রোল নয়','Select all and copy. File download comes in the Next.js version.':'সব সিলেক্ট করে কপি করুন। ফাইল ডাউনলোড Next.js ভার্সনে আসবে।',
'Light mode':'লাইট মোড','Dark mode':'ডার্ক মোড','Tap to switch':'বদলাতে ট্যাপ করুন','Language':'ভাষা','Salary':'বেতন','salary':'বেতন','Monthly base salary (৳)':'মাসিক মূল বেতন (৳)','Enter your salary to see the hourly OT rate.':'ঘণ্টা প্রতি ওটি রেট দেখতে বেতন লিখুন।','Office hours':'অফিস সময়','Standard hours per day':'দৈনিক স্ট্যান্ডার্ড ঘণ্টা','Weekly holiday':'সাপ্তাহিক ছুটি','If you work on the weekly holiday':'সাপ্তাহিক ছুটিতে কাজ করলে','All hours count as OT':'সব ঘণ্টাই ওটি','Every hour worked on the weekly holiday is paid as overtime.':'সাপ্তাহিক ছুটিতে কাজ করা প্রতি ঘণ্টা ওভারটাইম ধরা হয়।','Normal 8.5-hour rule':'সাধারণ 8.5 ঘণ্টার নিয়ম','Only hours beyond the standard day count as OT.':'স্ট্যান্ডার্ড দিনের বেশি ঘণ্টাই শুধু ওটি।','Track only':'শুধু রেকর্ড','Hours are recorded but not added to payable OT.':'ঘণ্টা রেকর্ড হয়, কিন্তু পরিশোধযোগ্য ওটিতে যোগ হয় না।','Save changes':'পরিবর্তন সেভ করুন','Currency':'মুদ্রা','Timezone':'টাইমজোন','Changes apply to future calculations; past months keep their saved snapshot.':'পরিবর্তন ভবিষ্যৎ হিসাবে প্রযোজ্য; আগের মাসের স্ন্যাপশট একই থাকে।',
'Add to home screen':'হোম স্ক্রিনে যোগ করুন','OT days':'দিন ওটি','OT day':'দিন ওটি','late days':'দিন লেট','late day':'দিন লেট','days left in':'দিন বাকি','day left in':'দিন বাকি','Last day of':'শেষ দিন','Next Namaz':'পরবর্তী নামাজ','Namaz Times':'নামাজের সময়','Monthly Badge':'মাসিক ব্যাজ','Monthly OT Target':'মাসিক ওটি টার্গেট','Monthly OT target (hours)':'মাসিক ওটি টার্গেট (ঘণ্টা)','left to reach target':'ঘণ্টা বাকি','Salary History':'বেতনের ইতিহাস','Tap for history':'হিস্ট্রি দেখতে ট্যাপ করুন','Salary Received':'বেতন পাওয়া গেছে','Today is Payday':'আজ বেতনের দিন','Payday in':'বেতন আসতে','Next Payday in':'পরবর্তী বেতন','Received':'পেয়েছি','Mark Paid':'পেয়েছি','Payday (day of month)':'বেতনের তারিখ (মাসের দিন)','Target reached':'টার্গেট পূরণ','Download PNG':'PNG ডাউনলোড','Dua Popup':'দোয়া পপআপ','Choose when the morning dua popup appears when you open the app.':'অ্যাপ খুললে সকালের দোয়া পপআপ কখন দেখাবে তা বেছে নিন।','Every time':'প্রতিবার','Once a day':'দিনে ১ বার','Open Dua now':'এখনই দোয়া খুলুন','Download a backup file or upload a saved file to restore your data.':'ব্যাকআপ ফাইল ডাউনলোড করুন, অথবা সেভ করা ফাইল আপলোড করে ডেটা রিস্টোর করুন।','Peak':'সর্বোচ্চ','Eid Duty (+3d)':'ঈদ ডিউটি (+৩ দিন)','Loan':'লোন','Total remaining loan':'মোট বাকি লোন','My Loans':'আমার লোনসমূহ','Wallet':'ওয়ালেট','Loan & Lend (Paona)':'লোন ও পাওনা','Expense':'খরচ','Lend':'পাওনা','Expense & Savings':'খরচ ও সঞ্চয়','Remaining Savings':'অবশিষ্ট সঞ্চয়','Where you spent':'কোথায় খরচ হয়েছে','Add Expense':'খরচ যোগ করুন','Expense History':'খরচের তালিকা','Category':'ধরন','Expense added.':'খরচ যোগ হয়েছে।','Expense deleted.':'খরচ ডিলিট হয়েছে।','Yearly Savings':'বার্ষিক সঞ্চয়','Yearly Expense & Savings':'বার্ষিক খরচ ও সঞ্চয়','Expense & Savings Report':'খরচ ও সঞ্চয়ের রিপোর্ট','Category breakdown':'খাত অনুযায়ী খরচ','Expense details':'খরচের বিস্তারিত','Savings':'সঞ্চয়','Spent':'খরচ','Share':'অংশ','Delete expense?':'খরচ ডিলিট করবেন?','No loans added yet.':'এখনও কোনো লোন যোগ করা হয়নি।','Loan from (Source)':'কোথা থেকে লোন নিয়েছেন','Total loan (৳)':'মোট লোন (৳)','Payment history':'পরিশোধের তালিকা','Remaining':'বাকি','Paid':'পরিশোধিত','Payment recorded.':'পরিশোধ যোগ হয়েছে।','No active loans.':'কোনো চলমান লোন নেই।','Loan name':'লোনের নাম','Already Paid (৳)':'পরিশোধিত (৳)','Add Loan':'লোন যোগ করুন','Loan added.':'লোন যোগ হয়েছে।','Delete loan?':'লোন ডিলিট করবেন?','Delete payment?':'পরিশোধ ডিলিট করবেন?','Cancel':'বাতিল','Restore backup?':'ব্যাকআপ রিস্টোর করবেন?','Loan deleted.':'লোন ডিলিট হয়েছে।','Loan updated.':'লোন আপডেট হয়েছে।','Lend (Paona)':'ধার / পাওনা','Loan Report':'লোন রিপোর্ট','Lend (Paona) Report':'ধার / পাওনা রিপোর্ট','Loan Summary':'লোনের সারাংশ','Paona Summary':'পাওনার সারাংশ','Print / PDF (Loan)':'প্রিন্ট / PDF (লোন)','Print / PDF (Lend)':'প্রিন্ট / PDF (পাওনা)','Total Paona (To Receive)':'মোট পাওনা টাকা','Paona List':'পাওনার তালিকা','No lent money recorded yet.':'এখনও কোনো পাওনা যোগ করা হয়নি।','Lent to (Person)':'কাকে ধার দিয়েছেন','Add Lend':'পাওনা যোগ করুন','Received':'আদায়','Settled':'পরিশোধিত','Lend entry added.':'পাওনা যোগ হয়েছে।','Lend entry updated.':'পাওনা আপডেট হয়েছে।','Repayment recorded.':'আদায় যোগ হয়েছে।','Repayment updated.':'আদায় আপডেট হয়েছে।','Repayment deleted.':'আদায় ডিলিট হয়েছে।','Lend entry deleted.':'পাওনা ডিলিট হয়েছে।','Payment updated.':'পরিশোধ আপডেট হয়েছে।','Expense updated.':'খরচ আপডেট হয়েছে।','Expense & Savings paycheck rule':'খরচ ও সঞ্চয়ের বেতন নিয়ম','1-Mo OT Hold':'১ মাস ওটি হোল্ড','Same Month':'একই মাস','Received':'হাতে পাওয়া','Held OT':'আটকে থাকা ওটি','Next month':'পরের মাসে','Payment deleted.':'পরিশোধ ডিলিট হয়েছে।','Paid Off':'পরিশোধিত','Edit record':'এডিট করুন','Add record':'রেকর্ড যোগ করুন','Mark Leave':'ছুটি চিহ্নিত করুন','No attendance recorded for this date yet.':'এই তারিখে এখনও কোনো হাজিরা রেকর্ড নেই।','Sunday (weekly holiday) is highlighted. Tap a date to preview or edit. Dates are never auto-filled.':'রবিবার (সাপ্তাহিক ছুটি) হাইলাইট করা। তারিখে ট্যাপ করে বিস্তারিত দেখুন বা এডিট করুন।','AI Quick Entry':'এআই কুইক এন্ট্রি','Type or speak in Banglish/English to save attendance instantly.':'বাংলিশ বা ইংরেজিতে লিখুন বা বলুন — অটো হাজিরা সেভ হবে।','AI Insights':'এআই ইনসাইটস','AI Mistake Guard':'এআই ভুল শনাক্তকারী','Annual Leave Quota':'বার্ষিক ছুটির কোটা','Leave Quota':'ছুটির কোটা','Yearly leave quota (days)':'বার্ষিক ছুটির কোটা (দিন)','Used to calculate your remaining leave balance for the year. Set 0 to hide.':'বছরের বাকি ছুটি হিসাব করতে ব্যবহৃত হয়। বন্ধ রাখতে ০ দিন।','Annual quota':'বার্ষিক কোটা','Used':'ব্যবহৃত','Remaining':'বাকি','Over quota':'অতিরিক্ত','left this year':'দিন বাকি এ বছর','Advance, Bonus & Deductions':'অগ্রিম, বোনাস ও কর্তন','Bonus (+)':'বোনাস (+)','Advance (−)':'অগ্রিম (−)','Deduction (−)':'কর্তন (−)','Bonus':'বোনাস','Advance':'অগ্রিম','Deduction':'কর্তন','Deductions':'কর্তন','Net adjustment':'নিট সমন্বয়','No entries this month.':'এই মাসে কোনো এন্ট্রি নেই।','Add entry':'যোগ করুন','Entry added.':'যোগ করা হয়েছে।','Amount (৳)':'পরিমাণ (৳)','Type':'ধরন','left in shift':'শিফট বাকি','Live OT':'লাইভ ওটি','OT & Salary Calculator':'ওটি ও বেতন ক্যালকুলেটর','Extra OT hours':'অতিরিক্ত ওটি ঘণ্টা','Test any salary or extra OT hours instantly without changing your saved data.':'আপনার সেভ করা ডেটা না বদলেই যেকোনো বেতন বা ওটি ঘণ্টার হিসাব তাৎক্ষণিক দেখুন।','Download .json':'ডাউনলোড .json','Upload .json':'আপলোড .json','Paste restore':'পেস্ট রিস্টোর','Excel (.xlsx)':'এক্সেল (.xlsx)','Weekly OT chart':'সাপ্তাহিক ওটি চার্ট','Monthly OT trend':'মাসিক ওটি ট্রেন্ড','Backup file downloaded.':'ব্যাকআপ ফাইল ডাউনলোড হয়েছে।','Excel report downloaded.':'এক্সেল রিপোর্ট ডাউনলোড হয়েছে।','Backup':'ব্যাকআপ','Copy backup':'ব্যাকআপ কপি','Restore':'রিস্টোর','Save a copy of your data, or restore it from a copy.':'ডেটার কপি সেভ করুন, অথবা কপি থেকে ফিরিয়ে আনুন।','Restore this backup':'এই ব্যাকআপ রিস্টোর করুন','Paste your backup here':'এখানে ব্যাকআপ পেস্ট করুন','Danger zone':'ডেঞ্জার জোন','Delete all my data':'আমার সব ডেটা ডিলিট করুন','Type DELETE to confirm':'নিশ্চিত করতে DELETE লিখুন','Type DELETE exactly to confirm.':'নিশ্চিত করতে ঠিক DELETE লিখুন।','Developed by':'ডেভেলপ করেছেন',
'Sunday':'রবিবার','Monday':'সোমবার','Tuesday':'মঙ্গলবার','Wednesday':'বুধবার','Thursday':'বৃহস্পতিবার','Friday':'শুক্রবার','Saturday':'শনিবার','Sun':'রবি','Mon':'সোম','Tue':'মঙ্গল','Wed':'বুধ','Thu':'বৃহ','Fri':'শুক্র','Sat':'শনি',
'January':'জানুয়ারি','February':'ফেব্রুয়ারি','March':'মার্চ','April':'এপ্রিল','May':'মে','June':'জুন','July':'জুলাই','August':'আগস্ট','September':'সেপ্টেম্বর','October':'অক্টোবর','November':'নভেম্বর','December':'ডিসেম্বর','Jan':'জানু','Feb':'ফেব্রু','Mar':'মার্চ','Apr':'এপ্রিল','Jun':'জুন','Jul':'জুলাই','Aug':'আগস্ট','Sep':'সেপ্টেম্বর','Oct':'অক্টোবর','Nov':'নভেম্বর','Dec':'ডিসেম্বর','BD':'বিডি','Europe':'ইউরোপ','USA':'ইউএসএ','Dhaka':'ঢাকা','New York':'নিউ ইয়র্ক','AM':'এএম','PM':'পিএম'};
var BNRE=null;
function trs(t){if(!BNRE){var ks=Object.keys(BN).sort(function(a,b){return b.length-a.length}).map(function(k){return k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')});BNRE=new RegExp('(^|[^A-Za-z])('+ks.join('|')+')(?![A-Za-z])','g')}
 t=t.replace(BNRE,function(m,p,k){return p+BN[k]});
 t=t.replace(/(\d)(\.\d+)? h(?![A-Za-z])/g,'$1$2 ঘণ্টা');
 return t.replace(/\d/g,function(d){return '০১২৩৪৫৬৭৮৯'.charAt(d)})}
function tr(root){if(!root)return;var w=document.createTreeWalker(root,4,null),n,L=[];
 while(n=w.nextNode()){var q=n.parentNode.nodeName;if(q!=='TEXTAREA'&&q!=='SCRIPT'&&q!=='STYLE')L.push(n)}
 L.forEach(function(n){var v=trs(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v});
 root.querySelectorAll('[placeholder]').forEach(function(e){e.setAttribute('placeholder',trs(e.getAttribute('placeholder')))})}
function holName(d){for(var i=0;i<S.hol.length;i++)if(S.hol[i].date===d)return S.hol[i].name;return ''}
function inc(r){return !!(r&&r.status!=='absent'&&r.status!=='leave'&&r.start&&!r.end&&r!==openRec())}
function incList(){return Object.keys(S.rec).filter(function(d){return inc(S.rec[d])}).sort()}
function fixInc(){var l=incList();if(l.length){attMode='one';go('att',l[0]);setTimeout(function(){var e=$('f_b');if(e){e.focus();e.scrollIntoView({behavior:'smooth',block:'center'})}},80)}}
function incWarn(){var n=incList().length;if(!n)return '';return '<div class="msg er"><div>'+n+' day'+(n>1?'s':'')+' missing check-out. OT is not counted until fixed.</div><div class="row" style="margin-top:8px"><button class="s" style="min-height:42px" onclick="fixInc()">Fix manually</button><button style="min-height:42px" onclick="fixAllEnd()">Set end to '+m12(S.set.end)+'</button></div></div>'}
function fixAllEnd(){var n=0,k=0;incList().forEach(function(d){var r=S.rec[d];if(mins(S.set.end)>mins(r.start)){r.end=S.set.end;n++}else k++});save();flash(['ok','End time set on '+n+' day'+(n===1?'':'s')+(k?'. '+k+' need a manual fix.':'.')])}
function useEnd(){$('f_b').value=S.set.end}
function flash(m){msg=m;render();scrollTo(0,0)}

function loanPaidSum(ln){
  var p=ln.initPaid||0;
  if(Array.isArray(ln.pays))ln.pays.forEach(function(x){p+=+x.amount||0});
  else if(ln.paid)p=+ln.paid||0;
  return Math.min(ln.total||0,p)}

var EXP_CATS=['Rent','Family','Food','Transport','Bills','Shopping','Medical','Other'];
var expCat='Food',expYM='',expMode='m',expY='',expPvOn=false,expEditId=null;
function expInfo(ym){
  if(S.set.payRule==='same'){
    var m=month(ym),aj=adjSum(ym),sn=snapFor(ym),sal=sn.sal!=null?sn.sal:S.set.salary,oe=m.pot*sn.rate;
    var tot=Math.max(0,sal+oe+m.eidPay-m.adj+aj.net);
    return {inc:tot,base:sal,ot:oe,held:0,heldYM:'',sub:MON[+ym.slice(5)-1]+' Base '+pm(sal)+' + OT '+pm(oe),subRaw:MON[+ym.slice(5)-1]+' Base '+money(sal)+' + OT '+money(oe)}}
  var bYM=ymAdd(ym,-1),oYM=ymAdd(ym,-2);
  var mB=month(bYM),ajB=adjSum(bYM),snB=snapFor(bYM),salB=snB.sal!=null?snB.sal:S.set.salary;
  var mO=month(oYM),snO=snapFor(oYM),oeO=mO.pot*snO.rate;
  var held=mB.pot*snB.rate;
  var tot=Math.max(0,salB+oeO+mB.eidPay-mB.adj+ajB.net);
  var bMon=MON[+bYM.slice(5)-1],oMon=MON[+oYM.slice(5)-1];
  return {inc:tot,base:salB,ot:oeO,held:held,heldYM:bYM,sub:bMon+' Base: '+pm(salB)+' + '+oMon+' OT: '+pm(oeO),subRaw:bMon+' Base: '+money(salB)+' + '+oMon+' OT: '+money(oeO)}}
function expMonthIncome(ym){return expInfo(ym).inc}
function expSum(ym){
  var list=(S.exp||[]).filter(function(x){return x.date&&x.date.slice(0,7)===ym}).map(function(x){return {id:x.id,cat:x.cat,amount:+x.amount||0,date:x.date,note:x.note||'',fromLoan:false}});
  (S.loans||[]).forEach(function(ln){
    (Array.isArray(ln.pays)?ln.pays:[]).forEach(function(p){
      if(p.date&&p.date.slice(0,7)===ym&&+p.amount>0){
        list.push({id:p.id,lid:ln.id,cat:'Loan',amount:+p.amount,date:p.date,note:(ln.name||'Loan')+(p.note?' · '+p.note:''),fromLoan:true})}})});
  list.sort(function(a,b){return a.date<b.date?1:-1});
  var spent=0,byCat={};
  list.forEach(function(x){spent+=x.amount;byCat[x.cat]=(byCat[x.cat]||0)+x.amount});
  return {list:list,spent:spent,byCat:byCat}}
function expYearSum(y){
  var list=[],spent=0,inc=0,byCat={},months=[];
  for(var i=1;i<=12;i++){
    var ym=y+'-'+(i<10?'0':'')+i,es=expSum(ym),hasRec=month(ym).list.some(function(r){return !r.auto})||month(ymAdd(ym,-1)).list.some(function(r){return !r.auto})||month(ymAdd(ym,-2)).list.some(function(r){return !r.auto});
    var mi=(hasRec||es.spent>0)?expMonthIncome(ym):0;
    inc+=mi;spent+=es.spent;
    es.list.forEach(function(x){list.push(x);byCat[x.cat]=(byCat[x.cat]||0)+x.amount});
    if(es.spent>0||hasRec)months.push({i:i-1,ym:ym,inc:mi,spent:es.spent,sav:mi-es.spent,cnt:es.list.length})}
  list.sort(function(a,b){return a.date<b.date?1:-1});
  return {list:list,inc:inc,spent:spent,sav:inc-spent,byCat:byCat,months:months}}
function expHomeCard(ym,inc){
  var es=expSum(ym),sav=inc-es.spent,pct=inc>0?Math.min(100,Math.round((es.spent/inc)*100)):0;
  return '<div class="exp-card-home" role="button" tabindex="0" onclick="openExp(\''+ym+'\')">'+
    '<div style="display:flex;align-items:center;gap:12px;min-width:0;flex:1">'+
      '<div class="bub" style="background:color-mix(in srgb,var(--indigo) 14%,transparent);color:var(--indigo)">'+ic('coin')+'</div>'+
      '<div style="min-width:0;flex:1"><small>Expense & Savings · '+MON[+ym.slice(5)-1]+'</small><b style="color:'+(sav>=0?'var(--ok)':'var(--bad)')+'">'+pm(sav)+'</b><small>Spent: '+pm(es.spent)+(inc>0?' ('+pct+'%)':'')+'</small>'+(inc>0?'<div style="height:5px;border-radius:999px;background:var(--surf);margin-top:6px;overflow:hidden"><div style="height:100%;width:'+pct+'%;border-radius:999px;background:'+(pct>=90?'var(--bad)':'linear-gradient(90deg,var(--indigo),var(--gold))')+'"></div></div>':'')+'</div>'+
    '</div>'+
    '<span class="ch">›</span>'+
  '</div>'}
function openExp(ym){expYM=ym||TODAY.slice(0,7);expY=expYM.slice(0,4);expMode='m';expPvOn=false;moneyTab='exp';go('money','keep')}
function setExpMode(m){expMode=m;if(m==='y'&&!expY)expY=(expYM||TODAY.slice(0,7)).slice(0,4);render()}
function openExpPv(){expPvOn=true;document.body.className='pvon';render();scrollTo(0,0)}
function closeExpPv(){expPvOn=false;document.body.className='';render()}
function expPvHtml(){
  var isY=(expMode==='y'),ym=expYM||TODAY.slice(0,7),y=expY||ym.slice(0,4);
  if(isY){
    var ys=expYearSum(y),savPct=ys.inc>0?Math.max(0,100-Math.min(100,Math.round((ys.spent/ys.inc)*100))):0;
    var yPick='<div class="ps-pick np"><label>Select year</label><div class="row" style="flex:1;align-items:center"><button class="s" style="flex:0 0 44px;min-height:38px;padding:4px" onclick="expY=String(+expY-1);render()">‹</button><b style="text-align:center;color:#202354">'+y+'</b><button class="s" style="flex:0 0 44px;min-height:38px;padding:4px" onclick="expY=String(+expY+1);render()">›</button></div></div>';
    var mRows=ys.months.map(function(m){return '<tr><td>'+MONF[m.i]+'</td><td>'+money(m.inc)+'</td><td>'+money(m.spent)+'</td><td><b>'+money(m.sav)+'</b></td></tr>'}).join('');
    return '<div class="pv"><div class="pvb np"><button class="s" onclick="closeExpPv()">‹ Back</button><button onclick="doPrint()">Print / PDF</button></div>'+
      '<div class="pvp">'+yPick+'<div class="ps-box ps-exp">'+
        '<div class="ps-hd"><div><h2>YEARLY EXPENSE & SAVINGS</h2><small>'+y+'</small></div><div style="text-align:right"><small>Generated</small><b style="color:#F9DF77;font-size:13px">'+TODAY+'</b></div></div>'+
        '<div class="ps-bd">'+
          '<div class="ps-meta">'+
            '<div><span>Name</span><b>'+esc(S.set.name||'—')+'</b></div>'+
            '<div><span>Year</span><b>'+y+'</b></div>'+
            '<div><span>Total Salary</span><b>'+money(ys.inc)+'</b></div>'+
            '<div><span>Total Spent</span><b>'+money(ys.spent)+'</b></div>'+
            '<div><span>Saved</span><b>'+savPct+'%</b></div>'+
            '<div><span>Entries</span><b>'+ys.list.length+'</b></div>'+
          '</div>'+
          '<table class="ps-tbl"><tr><th>Month</th><th>Salary</th><th>Spent</th><th>Savings</th></tr>'+
            (ys.months.length?mRows+'<tr class="sub"><td>Total</td><td>'+money(ys.inc)+'</td><td>'+money(ys.spent)+'</td><td>'+money(ys.sav)+'</td></tr>':'<tr><td colspan="4">No records in '+y+'.</td></tr>')+
          '</table>'+
          '<div class="ps-net"><div><small>YEARLY NET SAVINGS</small><b style="color:'+(ys.sav>=0?'#2F3273':'#b42318')+'!important">'+money(ys.sav)+'</b></div>'+(ys.sav>=0?'<div class="ps-wds">In words: Taka '+numWords(ys.sav)+' Only</div>':'')+'</div>'+
          '<div class="ps-sig"><div>Prepared By</div><div>Verified By</div></div>'+
          '<p class="note" style="text-align:center;margin:18px 0 4px">Personal yearly expense & savings statement for reference.</p>'+
          '<div style="text-align:center;margin-top:8px;font-size:11.5px;color:#636796">Developed by <b style="color:#2F3273">Shakil</b></div>'+
        '</div>'+
      '</div><p class="note np" style="margin-top:10px">If Print does not open here, use your browser menu (Share, then Print).</p></div></div>'}
  var ei=expInfo(ym),inc=ei.inc,es=expSum(ym),sav=inc-es.spent,savPct=inc>0?Math.max(0,100-Math.min(100,Math.round((es.spent/inc)*100))):0;
  var mPick='<div class="ps-pick np"><label>Select month</label><input type="month" value="'+ym+'" onchange="if(this.value){expYM=this.value;expY=this.value.slice(0,4);render()}"></div>';
  var lRows=es.list.map(function(x,i){return '<tr><td>'+(i+1)+'. '+x.date+' · <b>'+esc(x.cat)+'</b>'+(x.note?'<br><small class="note">'+esc(x.note)+'</small>':'')+'</td><td>'+money(x.amount)+'</td></tr>'}).join('');
  return '<div class="pv"><div class="pvb np"><button class="s" onclick="closeExpPv()">‹ Back</button><button onclick="doPrint()">Print / PDF</button></div>'+
    '<div class="pvp">'+mPick+'<div class="ps-box ps-exp">'+
      '<div class="ps-hd"><div><h2>EXPENSE & SAVINGS</h2><small>'+ymName(ym)+'</small></div><div style="text-align:right"><small>Generated</small><b style="color:#F9DF77;font-size:13px">'+TODAY+'</b></div></div>'+
      '<div class="ps-bd">'+
        '<div class="ps-meta">'+
          '<div><span>Name</span><b>'+esc(S.set.name||'—')+'</b></div>'+
          '<div><span>Period</span><b>'+ymName(ym)+'</b></div>'+
          '<div><span>Salary Received</span><b>'+money(inc)+'</b></div>'+
          '<div><span>Total Spent</span><b>'+money(es.spent)+'</b></div>'+
          '<div><span>Saved</span><b>'+savPct+'%</b></div>'+
          '<div><span>Entries</span><b>'+es.list.length+'</b></div>'+
        '</div>'+
        '<table class="ps-tbl"><tr><th>Summary</th><th>Amount</th></tr>'+
          '<tr><td>Salary Received<br><small class="note">'+ei.subRaw+'</small></td><td>'+money(inc)+'</td></tr>'+
          '<tr><td>Total Spent</td><td>−'+money(es.spent)+'</td></tr>'+
          '<tr class="sub"><td>Remaining Savings</td><td>'+money(sav)+'</td></tr>'+
        '</table>'+
        '<table class="ps-tbl"><tr><th>Expense Details</th><th>Amount</th></tr>'+
          (es.list.length?lRows+'<tr class="sub"><td>Total Spent ('+es.list.length+')</td><td>'+money(es.spent)+'</td></tr>':'<tr><td colspan="2">No expenses recorded in '+ymName(ym)+'.</td></tr>')+
        '</table>'+
        '<div class="ps-net"><div><small>REMAINING SAVINGS</small><b style="color:'+(sav>=0?'#2F3273':'#b42318')+'!important">'+money(sav)+'</b></div>'+(sav>=0?'<div class="ps-wds">In words: Taka '+numWords(sav)+' Only</div>':'')+'</div>'+
        '<div class="ps-sig"><div>Prepared By</div><div>Verified By</div></div>'+
        '<p class="note" style="text-align:center;margin:18px 0 4px">Personal expense & savings statement for reference.</p>'+
        '<div style="text-align:center;margin-top:8px;font-size:11.5px;color:#636796">Developed by <b style="color:#2F3273">Shakil</b></div>'+
      '</div>'+
    '</div><p class="note np" style="margin-top:10px">If Print does not open here, use your browser menu (Share, then Print).</p></div></div>'}
function expView(){
  var ym=expYM||TODAY.slice(0,7),y=expY||ym.slice(0,4);
  var hdr='<div class="row np" style="align-items:center;justify-content:space-between;margin-bottom:8px"><h1 style="margin:0">'+ic('coin')+' Expense & Savings</h1><button class="s" style="width:auto;min-height:36px;padding:6px 12px" onclick="setMoneyTab(\'menu\')">‹ Wallet</button></div>';
  var segBar='<div class="seg np"><button class="'+(expMode==='m'?'on':'')+'" onclick="setExpMode(\'m\')">Monthly</button><button class="'+(expMode==='y'?'on':'')+'" onclick="setExpMode(\'y\')">Yearly</button></div>';
  if(expMode==='y'){
    var ys=expYearSum(y),pct=ys.inc>0?Math.min(100,Math.round((ys.spent/ys.inc)*100)):0,savPct=ys.inc>0?Math.max(0,100-pct):0;
    var nv='<div class="row np" style="align-items:center;margin-bottom:10px"><button class="s" style="flex:0 0 52px" onclick="expY=String(+expY-1);render()">‹</button><h2 style="text-align:center;margin:0">'+y+'</h2><button class="s" style="flex:0 0 52px" onclick="expY=String(+expY+1);render()">›</button></div>';
    var hero='<div class="hero est"><div class="hero-top"><small style="margin:0">Yearly Savings · '+y+'</small><div style="display:flex;align-items:center;gap:6px"><button class="eye-btn np" onclick="openExpPv()" aria-label="Print Yearly Expense" title="Print / PDF">'+ic('print')+'</button><button class="eye-btn np'+(S.set.hideSal?' on':'')+'" onclick="toggleHideSal()" aria-label="Hide or show salary">'+ic(S.set.hideSal?'eyeo':'eye')+'</button></div></div>'+
      '<b style="color:'+(ys.sav>=0?'#F9DF77':'#FFB4B4')+'">'+pm(ys.sav)+'</b>'+
      '<div class="exp-sum"><div><small>Salary</small><b>'+pm(ys.inc)+'</b></div><div><small>Spent</small><b>'+pm(ys.spent)+'</b></div><div><small>Saved</small><b>'+savPct+'%</b></div></div></div>';
    var mTbl=ys.months.length?('<div class="card tw"><h3>'+ic('cal')+' Month-wise summary</h3><table style="margin-top:8px"><tr><th>Month</th><th>Salary</th><th>Spent</th><th>Savings</th></tr>'+ys.months.map(function(m){
      return '<tr style="cursor:pointer" onclick="expYM=\''+m.ym+'\';setExpMode(\'m\')"><td><b>'+MON[m.i]+'</b></td><td>'+pm(m.inc)+'</td><td class="adj-neg">'+pm(m.spent)+'</td><td class="'+(m.sav>=0?'adj-pos':'adj-neg')+'">'+pm(m.sav)+'</td></tr>'}).join('')+'</table></div>'):'<div class="card note">No expenses or records in '+y+'.</div>';
    return bn()+hdr+M()+segBar+nv+hero+mTbl+'<button class="np" style="margin-top:4px;display:flex;align-items:center;justify-content:center;gap:7px" onclick="openExpPv()">'+ic('print')+' Print / PDF ('+y+')</button>'}
  var ei=expInfo(ym),inc=ei.inc,es=expSum(ym),sav=inc-es.spent,pct=inc>0?Math.min(100,Math.round((es.spent/inc)*100)):0,savPct=inc>0?Math.max(0,100-pct):0;
  var nav='<div class="row np" style="align-items:center;margin-bottom:10px"><button class="s" style="flex:0 0 52px" onclick="expYM=ymAdd(\''+ym+'\',-1);render()">‹</button><h2 style="text-align:center;margin:0">'+ymName(ym)+'</h2><button class="s" style="flex:0 0 52px" onclick="expYM=ymAdd(\''+ym+'\',1);render()">›</button></div>';
  var hero='<div class="hero est"><div class="hero-top"><small style="margin:0">Remaining Savings · '+ymName(ym)+'</small><div style="display:flex;align-items:center;gap:6px"><button class="eye-btn np" onclick="openExpPv()" aria-label="Print Monthly Expense" title="Print / PDF">'+ic('print')+'</button><button class="eye-btn np'+(S.set.hideSal?' on':'')+'" onclick="toggleHideSal()" aria-label="Hide or show salary">'+ic(S.set.hideSal?'eyeo':'eye')+'</button></div></div>'+
    '<b style="color:'+(sav>=0?'#F9DF77':'#FFB4B4')+'">'+pm(sav)+'</b>'+
    '<div class="exp-sum"><div><small>Received</small><b>'+pm(inc)+'</b></div><div><small>Spent</small><b>'+pm(es.spent)+'</b></div><div><small>Saved</small><b>'+savPct+'%</b></div></div>'+
    '<div class="exp-brk-sub">'+ei.sub+'</div>'+
  '</div>';
  var heldPill=(ei.held>0)?('<div class="exp-held"><span>⏳ Held OT ('+MON[+ei.heldYM.slice(5)-1]+') → Next month</span><b>'+pm(ei.held)+'</b></div>'):'';
  var catBtns=EXP_CATS.map(function(c){return '<button type="button" class="exp-cat'+(expCat===c?' on':'')+'" onclick="expCat=\''+c+'\';render()">'+c+'</button>'}).join('');
  var addCard='<div class="card"><h3>'+ic('plus')+' Add Expense</h3>'+
    '<label>Category</label><div class="exp-cats">'+catBtns+'</div>'+
    '<div class="row"><div><label>Amount (৳)</label><input id="ex_a" type="number" min="1" step="1" inputmode="decimal" placeholder="e.g. 500"></div><div><label>Date</label><input id="ex_d" type="date" value="'+(ym===TODAY.slice(0,7)?TODAY:ym+'-01')+'"></div></div>'+
    '<label>Note (optional)</label><input id="ex_n" maxlength="40" placeholder="e.g. House rent / Bazar / Bill">'+
    '<button style="margin-top:10px" onclick="addExp()">Add Expense</button></div>';
  var listCard='<div class="card"><h3>'+ic('wallet')+' Expense History ('+es.list.length+')</h3>'+
    (es.list.length?es.list.map(function(x){
      if(!x.fromLoan&&expEditId===x.id){
        var cOpts=EXP_CATS.map(function(c){return '<option value="'+c+'"'+(x.cat===c?' selected':'')+'>'+c+'</option>'}).join('');
        return '<div class="ed-box np"><div class="row"><div><label>Category</label><select id="ee_c">'+cOpts+'</select></div><div><label>Amount (৳)</label><input id="ee_a" type="number" min="1" step="1" inputmode="decimal" value="'+x.amount+'"></div></div>'+
          '<div class="row"><div><label>Date</label><input id="ee_d" type="date" value="'+x.date+'"></div><div><label>Note</label><input id="ee_n" maxlength="40" value="'+esc(x.note)+'"></div></div>'+
          '<div class="row" style="margin-top:8px"><button class="s" onclick="expEditId=null;render()">Cancel</button><button onclick="saveEditExp('+x.id+')">Update</button></div></div>'}
      var delAct=x.fromLoan?('delLoanPay('+x.lid+','+x.id+')'):('delExp('+x.id+')');
      var edAct=x.fromLoan?('jumpLoanEdit('+x.lid+','+x.id+')'):('expEditId='+x.id+';render()');
      var tagCls=x.fromLoan?'d':'a';
      return '<div class="adj"><span style="min-width:0"><span class="adj-tag '+tagCls+'">'+esc(x.cat)+'</span><span class="note">'+x.date+(x.note?' · '+esc(x.note):'')+'</span></span><span style="display:inline-flex;align-items:center;gap:2px;flex:none"><span class="adj-neg">−'+pm(x.amount)+'</span><button class="ed-ic np" aria-label="Edit" title="Edit" onclick="'+edAct+'">✎</button><button class="x np" aria-label="Delete" onclick="'+delAct+'">×</button></span></div>'}).join(''):'<p class="note" style="margin:6px 0">No expenses recorded in '+ymName(ym)+'.</p>')+
  '</div>';
  return bn()+hdr+M()+segBar+nav+hero+heldPill+addCard+listCard+'<button class="np" style="margin-top:4px;display:flex;align-items:center;justify-content:center;gap:7px" onclick="openExpPv()">'+ic('print')+' Print / PDF ('+MON[+ym.slice(5)-1]+')</button>'}
function addExp(){
  var a=parseFloat($('ex_a').value),d=$('ex_d').value||TODAY,n=($('ex_n').value||'').trim();
  if(isNaN(a)||a<=0)return flash(['er','Enter expense amount greater than 0.']);
  S.exp.push({id:Date.now(),cat:expCat,amount:a,date:d,note:n});
  expYM=d.slice(0,7);expY=expYM.slice(0,4);save();flash(['ok','Expense added.'])}
function saveEditExp(id){
  var a=parseFloat($('ee_a').value),d=$('ee_d').value||TODAY,c=$('ee_c').value,n=($('ee_n').value||'').trim();
  if(isNaN(a)||a<=0)return flash(['er','Enter expense amount greater than 0.']);
  S.exp.forEach(function(x){if(x.id===id){x.cat=c;x.amount=a;x.date=d;x.note=n}});
  expEditId=null;expYM=d.slice(0,7);expY=expYM.slice(0,4);save();flash(['ok','Expense updated.'])}
function jumpLoanEdit(lid,pid){loanOpen=lid;lpEditId=pid;moneyTab='loan';loanTab='loan';go('money','keep')}
function delExp(id){
  cfAsk={title:'Delete expense?',msg:'Remove this expense entry?',fn:function(){
    S.exp=S.exp.filter(function(x){return x.id!==id});save();flash(['ok','Expense deleted.'])}};
  drawCf()}
var loanTab='loan',lendOpen=null,lendEditId=null,ldpEditId=null;
function setLoanTab(t){loanTab=t;loanEditId=null;lpEditId=null;lendEditId=null;ldpEditId=null;render()}
function togLend(id){lendOpen=(lendOpen===id)?null:id;ldpEditId=null;render()}
function lendView(){
  var ls=S.lends||[],tot=0,rec=0,act=0;
  ls.forEach(function(ld){
    var pd=loanPaidSum(ld);
    tot+=ld.total;rec+=pd;
    if(pd<ld.total)act++});
  var rem=Math.max(0,tot-rec);
  var seg='<div class="seg np"><button class="'+(loanTab==='loan'?'on':'')+'" onclick="setMoneyTab(\'loan\')">My Loans</button><button class="'+(loanTab==='lend'?'on':'')+'" onclick="setMoneyTab(\'lend\')">Lend (Paona)</button></div>';
  return bn()+'<div class="row np" style="align-items:center;justify-content:space-between;margin-bottom:8px"><h1 style="margin:0">'+ic('wallet')+' Lend (Paona)</h1><button class="s" style="width:auto;min-height:36px;padding:6px 12px" onclick="setMoneyTab(\'menu\')">‹ Wallet</button></div>'+M()+seg+
    '<div class="hero est"><div class="hero-top"><small style="margin:0">Total Paona (To Receive)</small><div style="display:flex;align-items:center;gap:6px"><button class="eye-btn np" onclick="openLnPv()" aria-label="Print Lend Report" title="Print / PDF">'+ic('print')+'</button><button class="eye-btn np'+(S.set.hideSal?' on':'')+'" onclick="toggleHideSal()" aria-label="Hide or show salary">'+ic(S.set.hideSal?'eyeo':'eye')+'</button></div></div><b>'+pm(rem)+'</b><small>'+act+' active · Received '+pm(rec)+' of '+pm(tot)+'</small></div>'+
    lendCard()+(ls.length?'<button class="np" style="margin-top:4px;display:flex;align-items:center;justify-content:center;gap:7px" onclick="openLnPv()">'+ic('print')+' Print / PDF (Lend)</button>':'')}
function lendCard(){
  var ls=S.lends||[];
  var rows=ls.map(function(ld){
    var pd=loanPaidSum(ld),rem=Math.max(0,ld.total-pd),pct=ld.total>0?Math.min(100,Math.round((pd/ld.total)*100)):100,done=rem<=0,open=(lendOpen===ld.id);
    var pays=(Array.isArray(ld.pays)?ld.pays:[]).slice().sort(function(a,b){return a.date<b.date?1:-1});
    var details='';
    if(open){
      var histHtml=pays.length?('<div class="ln-hist"><small class="note" style="font-weight:700">Received history ('+pays.length+')</small>'+pays.map(function(p){
        if(ldpEditId===p.id){
          return '<div class="ed-box np"><div class="row"><div><label>Amount (৳)</label><input id="ldpe_a" type="number" min="1" step="1" inputmode="decimal" value="'+p.amount+'"></div><div><label>Date</label><input id="ldpe_d" type="date" value="'+p.date+'"></div></div>'+
            '<label>Note</label><input id="ldpe_n" maxlength="40" value="'+esc(p.note||'')+'">'+
            '<div class="row" style="margin-top:8px"><button class="s" onclick="ldpEditId=null;render()">Cancel</button><button onclick="saveEditLendPay('+ld.id+','+p.id+')">Update</button></div></div>'}
        return '<div class="ln-hrow"><span><b>'+p.date+'</b>'+(p.note?' <span class="note">· '+esc(p.note)+'</span>':'')+'</span><span style="display:inline-flex;align-items:center;gap:2px"><b class="adj-pos">+'+pm(p.amount)+'</b><button class="ed-ic np" style="width:26px;min-height:26px;font-size:13px" aria-label="Edit" onclick="ldpEditId='+p.id+';render()">✎</button><button class="x np" style="width:26px;min-height:26px;font-size:16px" aria-label="Delete" onclick="delLendPay('+ld.id+','+p.id+')">×</button></span></div>'}).join('')+'</div>'):'<p class="note" style="margin:8px 0 0">No repayments received yet.</p>';
      var payBox=done?'':'<div class="ln-pay np"><input id="ldp_a_'+ld.id+'" type="number" min="1" step="1" inputmode="decimal" placeholder="Receive amount (৳)"><input id="ldp_d_'+ld.id+'" type="date" value="'+TODAY+'"><button onclick="addLendPay('+ld.id+')">+ Receive</button></div><input id="ldp_n_'+ld.id+'" class="np" style="margin-top:6px;min-height:36px;padding:6px 9px;font-size:12.5px" placeholder="Note (optional, e.g. bKash / Cash)">';
      details=payBox+histHtml}
    var editLdBox=(lendEditId===ld.id)?('<div class="ed-box np"><label>Person / Name</label><input id="lde_n" maxlength="30" value="'+esc(ld.name)+'"><label>Total lent (৳)</label><input id="lde_t" type="number" min="1" step="1" inputmode="decimal" value="'+ld.total+'"><div class="row" style="margin-top:8px"><button class="s" onclick="lendEditId=null;render()">Cancel</button><button onclick="saveEditLend('+ld.id+')">Update</button></div></div>'):'';
    var btnLbl=open?'Hide details ▴':(done?('View history ('+pays.length+') ▾'):('Receive / History'+(pays.length?' ('+pays.length+')':'')+' ▾'));
    return '<div class="ln-item">'+
      '<div class="ln-top"><div><b>'+esc(ld.name)+'</b><div class="note">Lent: '+pm(ld.total)+(ld.date?' · '+ld.date:'')+(done?' · ✓ Settled':'')+'</div></div><span style="display:inline-flex;align-items:center;gap:2px"><button class="ed-ic np" aria-label="Edit" title="Edit" onclick="lendEditId='+(lendEditId===ld.id?'null':ld.id)+';render()">✎</button><button class="x np" aria-label="Delete" onclick="delLend('+ld.id+')">×</button></span></div>'+editLdBox+
      '<div class="ln-meta"><span>Received: <b style="color:var(--ok)">'+pm(pd)+'</b></span><span>Remaining: <b style="color:'+(done?'var(--ok)':'var(--pri)')+'">'+pm(rem)+'</b></span></div>'+
      '<div class="ln-trk"><div class="ln-bar'+(done?' done':'')+'" style="width:'+pct+'%"></div></div>'+
      '<button class="ln-tgl np" onclick="togLend('+ld.id+')">'+btnLbl+'</button>'+
      details+
    '</div>'}).join('');
  return '<div class="card"><h3>'+ic('coin')+' Paona List</h3>'+(ls.length?rows:'<p class="note" style="margin:6px 0">No lent money recorded yet.</p>')+
    '<div class="np" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--bd)">'+
      '<label style="margin-top:2px">Lent to (Person)</label>'+
      '<div class="ln-chips"><button type="button" onclick="$(\'ld_n\').value=\'Friend\'">Friend</button><button type="button" onclick="$(\'ld_n\').value=\'Colleague\'">Colleague</button><button type="button" onclick="$(\'ld_n\').value=\'Family\'">Family</button><button type="button" onclick="$(\'ld_n\').value=\'Relative\'">Relative</button></div>'+
      '<input id="ld_n" maxlength="30" placeholder="e.g. Shakil / Friend">'+
      '<div class="row"><div><label>Amount (৳)</label><input id="ld_t" type="number" min="1" step="1" inputmode="decimal" placeholder="5000"></div><div><label>Date</label><input id="ld_d" type="date" value="'+TODAY+'"></div></div>'+
      '<button style="margin-top:10px" onclick="addLend()">Add Lend</button>'+
    '</div></div>'}
function addLend(){
  var n=($('ld_n').value||'').trim()||'Person',t=parseFloat($('ld_t').value),d=$('ld_d').value||TODAY;
  if(isNaN(t)||t<=0)return flash(['er','Enter amount greater than 0.']);
  S.lends.push({id:Date.now(),name:n,total:t,date:d,pays:[]});
  save();flash(['ok','Lend entry added.'])}
function saveEditLend(id){
  var n=($('lde_n').value||'').trim()||'Person',t=parseFloat($('lde_t').value);
  if(isNaN(t)||t<=0)return flash(['er','Enter amount greater than 0.']);
  S.lends.forEach(function(ld){if(ld.id===id){ld.name=n;ld.total=t}});
  lendEditId=null;save();flash(['ok','Lend entry updated.'])}
function addLendPay(id){
  var aEl=$('ldp_a_'+id),dEl=$('ldp_d_'+id),nEl=$('ldp_n_'+id);
  var amt=parseFloat(aEl&&aEl.value),dt=(dEl&&dEl.value)||TODAY,nt=(nEl&&nEl.value.trim())||'';
  if(isNaN(amt)||amt<=0)return flash(['er','Enter amount greater than 0.']);
  S.lends.forEach(function(ld){
    if(ld.id===id){
      if(!Array.isArray(ld.pays))ld.pays=[];
      var pd=loanPaidSum(ld),add=Math.min(amt,Math.max(0,ld.total-pd));
      if(add>0)ld.pays.push({id:Date.now(),date:dt,amount:add,note:nt})}});
  lendOpen=id;save();flash(['ok','Repayment recorded.'])}
function saveEditLendPay(lid,pid){
  var amt=parseFloat($('ldpe_a').value),dt=$('ldpe_d').value||TODAY,nt=($('ldpe_n').value||'').trim();
  if(isNaN(amt)||amt<=0)return flash(['er','Enter amount greater than 0.']);
  S.lends.forEach(function(ld){
    if(ld.id===lid&&Array.isArray(ld.pays)){
      ld.pays.forEach(function(p){if(p.id===pid){p.amount=amt;p.date=dt;p.note=nt}})}});
  ldpEditId=null;save();flash(['ok','Repayment updated.'])}
function delLendPay(lid,pid){
  cfAsk={title:'Delete repayment?',msg:'Remove this repayment record from history?',fn:function(){
    S.lends.forEach(function(ld){if(ld.id===lid&&Array.isArray(ld.pays))ld.pays=ld.pays.filter(function(p){return p.id!==pid})});
    save();flash(['ok','Repayment deleted.'])}};
  drawCf()}
function delLend(id){
  var ld=(S.lends||[]).filter(function(x){return x.id===id})[0];if(!ld)return;
  cfAsk={title:'Delete lend entry?',msg:'Delete "'+(ld.name||'Person')+'" and all its repayment history?',fn:function(){
    if(lendOpen===id)lendOpen=null;
    S.lends=S.lends.filter(function(x){return x.id!==id});save();flash(['ok','Lend entry deleted.'])}};
  drawCf()}

var lnPvYM='';
function openLnPv(){lnPvYM='';pan='';pvOn=false;psOn=false;lnPvOn=true;document.body.className='pvon';render();scrollTo(0,0)}
function closeLnPv(){lnPvOn=false;document.body.className='';render()}
function lnPvHtml(){
  var isLend=(loanTab==='lend'),ls=isLend?(S.lends||[]):(S.loans||[]),ym=lnPvYM;
  var tot=0,paid=0,moPaid=0,act=0,doneC=0;
  ls.forEach(function(x){
    var pd=loanPaidSum(x);
    tot+=x.total;paid+=pd;
    if(pd>=x.total)doneC++;else act++;
    if(ym)(Array.isArray(x.pays)?x.pays:[]).forEach(function(p){if(p.date&&p.date.slice(0,7)===ym)moPaid+=+p.amount||0})});
  var rem=Math.max(0,tot-paid);
  var pick='<div class="ps-pick np"><label>Select month</label><input type="month" value="'+(ym||TODAY.slice(0,7))+'" onchange="if(this.value){lnPvYM=this.value;render()}"><button class="s" style="width:auto;min-height:40px;padding:6px 12px;flex:none;background:'+(ym?'#F3F4FC':'#2F3273')+';color:'+(ym?'#2F3273':'#FFFFFF')+';border-color:#DCDFF2" onclick="lnPvYM=\'\';render()">All</button></div>';
  var seg='<div class="seg np" style="margin-bottom:12px"><button class="'+(loanTab==='loan'?'on':'')+'" onclick="setMoneyTab(\'loan\')">My Loans</button><button class="'+(loanTab==='lend'?'on':'')+'" onclick="setMoneyTab(\'lend\')">Lend (Paona)</button></div>';
  var sumRows=ls.map(function(x,i){
    var pd=loanPaidSum(x),rm=Math.max(0,x.total-pd);
    return '<tr><td>'+(i+1)+'. '+esc(x.name)+(x.date?' <small class="note">('+x.date+')</small>':'')+'</td><td>'+money(x.total)+'</td><td>'+money(pd)+'</td><td><b>'+money(rm)+'</b></td></tr>'}).join('');
  var histSec=ls.map(function(x){
    var pays=(Array.isArray(x.pays)?x.pays:[]).filter(function(p){return !ym||(p.date&&p.date.slice(0,7)===ym)}).sort(function(a,b){return a.date<b.date?1:-1});
    if(!pays.length)return '';
    var subT=0;pays.forEach(function(p){subT+=+p.amount||0});
    var pRows=pays.map(function(p,i){return '<tr><td>'+(i+1)+'. '+p.date+(p.note?' · '+esc(p.note):'')+'</td><td>'+money(p.amount)+'</td></tr>'}).join('');
    return '<table class="ps-tbl" style="margin-top:6px"><tr><th>'+esc(x.name)+' · '+(isLend?'Received':'Paid')+' History'+(ym?' ('+MON[+ym.slice(5)-1]+')':'')+'</th><th>Amount</th></tr>'+pRows+'<tr class="sub"><td>Subtotal</td><td>'+money(subT)+'</td></tr></table>'}).join('');
  return '<div class="pv"><div class="pvb np"><button class="s" onclick="closeLnPv()">‹ Back</button><button onclick="doPrint()">Print / PDF</button></div>'+
    '<div class="pvp">'+pick+seg+'<div class="ps-box '+(isLend?'ps-lend':'ps-loan')+'">'+
      '<div class="ps-hd"><div><h2>'+(isLend?'LEND (PAONA) REPORT':'LOAN REPORT')+'</h2><small>'+(ym?ymName(ym):'All Time Summary')+'</small></div><div style="text-align:right"><small>Generated</small><b style="color:#F9DF77;font-size:13px">'+TODAY+'</b></div></div>'+
      '<div class="ps-bd">'+
        '<div class="ps-meta">'+
          '<div><span>Name</span><b>'+esc(S.set.name||'—')+'</b></div>'+
          '<div><span>Period</span><b>'+(ym?ymName(ym):'All Time')+'</b></div>'+
          '<div><span>Active</span><b>'+act+'</b></div>'+
          '<div><span>'+(isLend?'Settled':'Paid Off')+'</span><b>'+doneC+'</b></div>'+
          '<div><span>'+(isLend?'Total Lent':'Total Loan')+'</span><b>'+money(tot)+'</b></div>'+
          '<div><span>'+(isLend?'Total Received':'Total Paid')+'</span><b>'+money(paid)+'</b></div>'+
          (ym?'<div><span>'+(isLend?'Received':'Paid')+' ('+MON[+ym.slice(5)-1]+')</span><b>'+money(moPaid)+'</b></div>':'')+
        '</div>'+
        '<table class="ps-tbl"><tr><th>'+(isLend?'Person':'Source')+'</th><th>Total</th><th>'+(isLend?'Received':'Paid')+'</th><th>Remaining</th></tr>'+
          (ls.length?sumRows+'<tr class="sub"><td>Total</td><td>'+money(tot)+'</td><td>'+money(paid)+'</td><td>'+money(rem)+'</td></tr>':'<tr><td colspan="4">No records.</td></tr>')+
        '</table>'+
        (histSec||(ym?'<p class="note" style="margin:6px 0 12px">No '+(isLend?'repayments':'payments')+' in '+ymName(ym)+'.</p>':''))+
        '<div class="ps-net"><div><small>'+(isLend?'TOTAL PAONA REMAINING':'TOTAL REMAINING LOAN')+'</small><b>'+money(rem)+'</b></div><div class="ps-wds">In words: Taka '+numWords(rem)+' Only</div></div>'+
        '<div class="ps-sig"><div>Prepared By</div><div>Verified By</div></div>'+
        '<p class="note" style="text-align:center;margin:18px 0 4px">Personal '+(isLend?'lend':'loan')+' statement for reference.</p>'+
        '<div style="text-align:center;margin-top:8px;font-size:11.5px;color:#636796">Developed by <b style="color:#2F3273">Shakil</b></div>'+
      '</div>'+
    '</div><p class="note np" style="margin-top:10px">If Print does not open here, use your browser menu (Share → Print).</p></div></div>'}
var moneyTab='menu';
function setMoneyTab(t){
  moneyTab=t;
  if(t==='loan')loanTab='loan';
  else if(t==='lend')loanTab='lend';
  expEditId=null;loanEditId=null;lpEditId=null;lendEditId=null;ldpEditId=null;
  render();scrollTo(0,0)}
function moneyMenu(){
  var ym=TODAY.slice(0,7),inc=expMonthIncome(ym),es=expSum(ym),sav=inc-es.spent;
  var lTot=0,lPaid=0; (S.loans||[]).forEach(function(x){lTot+=x.total;lPaid+=loanPaidSum(x)});
  var lRem=Math.max(0,lTot-lPaid);
  var pTot=0,pRec=0; (S.lends||[]).forEach(function(x){pTot+=x.total;pRec+=loanPaidSum(x)});
  var pRem=Math.max(0,pTot-pRec);
  return bn()+'<div class="row np" style="align-items:center;justify-content:space-between;margin-bottom:10px"><h1 style="margin:0">'+ic('wallet')+' Wallet</h1><button class="eye-btn np'+(S.set.hideSal?' on':'')+'" style="background:var(--card);color:var(--tx);border-color:var(--bd)" onclick="toggleHideSal()" aria-label="Hide or show salary">'+ic(S.set.hideSal?'eyeo':'eye')+'</button></div>'+M()+
    '<button class="wlt-btn" onclick="setMoneyTab(\'exp\')">'+
      '<div style="display:flex;align-items:center;gap:14px;min-width:0">'+
        '<div class="bub" style="background:color-mix(in srgb,var(--indigo) 15%,transparent);color:var(--indigo)">'+ic('coin')+'</div>'+
        '<div style="min-width:0"><b>Expense & Savings</b><small>'+MON[+ym.slice(5)-1]+' Savings: '+pm(sav)+' · Spent: '+pm(es.spent)+'</small></div>'+
      '</div><span class="ch">›</span>'+
    '</button>'+
    '<button class="wlt-btn" onclick="setMoneyTab(\'loan\')">'+
      '<div style="display:flex;align-items:center;gap:14px;min-width:0">'+
        '<div class="bub" style="background:color-mix(in srgb,#d4a017 18%,transparent);color:#d4a017">'+ic('wallet')+'</div>'+
        '<div style="min-width:0"><b>Loan & Lend (Paona)</b><small>Loan: '+pm(lRem)+' · Paona: '+pm(pRem)+'</small></div>'+
      '</div><span class="ch">›</span>'+
    '</button>'+
    '<button class="wlt-btn" onclick="openPayQR()">'+
      '<div style="display:flex;align-items:center;gap:14px;min-width:0">'+
        '<div class="bub" style="background:color-mix(in srgb,var(--ok) 15%,transparent);color:var(--ok)">'+ic('coin')+'</div>'+
        '<div style="min-width:0"><b>Payment QR Card</b><small>'+esc(S.set.payMethod||'bKash')+(activePayNo()?' · '+esc(S.set.payMethod==='Bank'?maskAcct(activePayNo()):activePayNo()):' · Tap to set number')+'</small></div>'+
      '</div><span class="ch">›</span>'+
    '</button>'}
function moneyView(){
  if(moneyTab==='menu')return moneyMenu();
  if(moneyTab==='exp')return expView();
  if(moneyTab==='lend'){loanTab='lend';return lendView()}
  loanTab='loan';return loanView()}
function loanView(){
  if(loanTab==='lend')return lendView();
  var ls=S.loans||[],tot=0,paid=0,act=0;
  ls.forEach(function(ln){
    var pd=loanPaidSum(ln);
    tot+=ln.total;paid+=pd;
    if(pd<ln.total)act++});
  var rem=Math.max(0,tot-paid);
  var seg='<div class="seg np"><button class="'+(loanTab==='loan'?'on':'')+'" onclick="setMoneyTab(\'loan\')">My Loans</button><button class="'+(loanTab==='lend'?'on':'')+'" onclick="setMoneyTab(\'lend\')">Lend (Paona)</button></div>';
  return bn()+'<div class="row np" style="align-items:center;justify-content:space-between;margin-bottom:8px"><h1 style="margin:0">'+ic('wallet')+' Loan</h1><button class="s" style="width:auto;min-height:36px;padding:6px 12px" onclick="setMoneyTab(\'menu\')">‹ Wallet</button></div>'+M()+seg+
    '<div class="hero est"><div class="hero-top"><small style="margin:0">Total remaining loan</small><div style="display:flex;align-items:center;gap:6px"><button class="eye-btn np" onclick="openLnPv()" aria-label="Print Loan Report" title="Print / PDF">'+ic('print')+'</button><button class="eye-btn np'+(S.set.hideSal?' on':'')+'" onclick="toggleHideSal()" aria-label="Hide or show salary">'+ic(S.set.hideSal?'eyeo':'eye')+'</button></div></div><b>'+pm(rem)+'</b><small>'+act+' active · Paid '+pm(paid)+' of '+pm(tot)+'</small></div>'+
    loanCard()+(ls.length?'<button class="np" style="margin-top:4px;display:flex;align-items:center;justify-content:center;gap:7px" onclick="openLnPv()">'+ic('print')+' Print / PDF (Loan)</button>':'')}
function loanDed(){return 0}
var loanOpen=null,loanEditId=null,lpEditId=null;
function togLoan(id){loanOpen=(loanOpen===id)?null:id;lpEditId=null;render()}
function loanCard(){
  var ls=S.loans||[];
  var rows=ls.map(function(ln){
    var pd=loanPaidSum(ln),rem=Math.max(0,ln.total-pd),pct=ln.total>0?Math.min(100,Math.round((pd/ln.total)*100)):100,done=rem<=0,open=(loanOpen===ln.id);
    var pays=(Array.isArray(ln.pays)?ln.pays:[]).slice().sort(function(a,b){return a.date<b.date?1:-1});
    var details='';
    if(open){
      var histHtml=pays.length?('<div class="ln-hist"><small class="note" style="font-weight:700">Payment history ('+pays.length+')</small>'+pays.map(function(p){
        if(lpEditId===p.id){
          return '<div class="ed-box np"><div class="row"><div><label>Amount (৳)</label><input id="lpe_a" type="number" min="1" step="1" inputmode="decimal" value="'+p.amount+'"></div><div><label>Date</label><input id="lpe_d" type="date" value="'+p.date+'"></div></div>'+
            '<label>Note</label><input id="lpe_n" maxlength="40" value="'+esc(p.note||'')+'">'+
            '<div class="row" style="margin-top:8px"><button class="s" onclick="lpEditId=null;render()">Cancel</button><button onclick="saveEditPay('+ln.id+','+p.id+')">Update</button></div></div>'}
        return '<div class="ln-hrow"><span><b>'+p.date+'</b>'+(p.note?' <span class="note">· '+esc(p.note)+'</span>':'')+'</span><span style="display:inline-flex;align-items:center;gap:2px"><b class="adj-pos">−'+pm(p.amount)+'</b><button class="ed-ic np" style="width:26px;min-height:26px;font-size:13px" aria-label="Edit" onclick="lpEditId='+p.id+';render()">✎</button><button class="x np" style="width:26px;min-height:26px;font-size:16px" aria-label="Delete" onclick="delLoanPay('+ln.id+','+p.id+')">×</button></span></div>'}).join('')+'</div>'):'<p class="note" style="margin:8px 0 0">No payments recorded yet.</p>';
      var payBox=done?'':'<div class="ln-pay np"><input id="lp_a_'+ln.id+'" type="number" min="1" step="1" inputmode="decimal" placeholder="Pay amount (৳)"><input id="lp_d_'+ln.id+'" type="date" value="'+TODAY+'"><button onclick="addLoanPay('+ln.id+')">+ Pay</button></div><input id="lp_n_'+ln.id+'" class="np" style="margin-top:6px;min-height:36px;padding:6px 9px;font-size:12.5px" placeholder="Payment note (optional, e.g. bKash / Cash)">';
      details=payBox+histHtml}
    var editLnBox=(loanEditId===ln.id)?('<div class="ed-box np"><label>Loan name</label><input id="lne_n" maxlength="30" value="'+esc(ln.name)+'"><label>Total loan (৳)</label><input id="lne_t" type="number" min="1" step="1" inputmode="decimal" value="'+ln.total+'"><div class="row" style="margin-top:8px"><button class="s" onclick="loanEditId=null;render()">Cancel</button><button onclick="saveEditLoan('+ln.id+')">Update</button></div></div>'):'';
    var btnLbl=open?'Hide details ▴':(done?('View history ('+pays.length+') ▾'):('Pay / History'+(pays.length?' ('+pays.length+')':'')+' ▾'));
    return '<div class="ln-item">'+
      '<div class="ln-top"><div><b>'+esc(ln.name)+'</b><div class="note">Total: '+pm(ln.total)+(done?' · ✓ Paid Off':'')+'</div></div><span style="display:inline-flex;align-items:center;gap:2px"><button class="ed-ic np" aria-label="Edit" title="Edit loan" onclick="loanEditId='+(loanEditId===ln.id?'null':ln.id)+';render()">✎</button><button class="x np" aria-label="Delete" onclick="delLoan('+ln.id+')">×</button></span></div>'+editLnBox+
      '<div class="ln-meta"><span>Paid: <b style="color:var(--ok)">'+pm(pd)+'</b></span><span>Remaining: <b style="color:'+(done?'var(--ok)':'var(--bad)')+'">'+pm(rem)+'</b></span></div>'+
      '<div class="ln-trk"><div class="ln-bar'+(done?' done':'')+'" style="width:'+pct+'%"></div></div>'+
      '<button class="ln-tgl np" onclick="togLoan('+ln.id+')">'+btnLbl+'</button>'+
      details+
    '</div>'}).join('');
  return '<div class="card"><h3>'+ic('wallet')+' My Loans</h3>'+(ls.length?rows:'<p class="note" style="margin:6px 0">No loans added yet.</p>')+
    '<div class="np" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--bd)">'+
      '<label style="margin-top:2px">Loan from (Source)</label>'+
      '<div class="ln-chips"><button type="button" onclick="$(\'ln_n\').value=\'Bank Loan\'">Bank</button><button type="button" onclick="$(\'ln_n\').value=\'bKash Loan\'">bKash</button><button type="button" onclick="$(\'ln_n\').value=\'Office Loan\'">Office</button><button type="button" onclick="$(\'ln_n\').value=\'Personal Loan\'">Personal</button></div>'+
      '<input id="ln_n" maxlength="30" placeholder="e.g. Bank Loan / bKash Loan">'+
      '<label>Total loan (৳)</label><input id="ln_t" type="number" min="1" step="1" inputmode="decimal" placeholder="20000">'+
      '<button style="margin-top:10px" onclick="addLoan()">Add Loan</button>'+
    '</div></div>'}
function addLoan(){
  var n=($('ln_n').value||'').trim()||'Loan',t=parseFloat($('ln_t').value);
  if(isNaN(t)||t<=0)return flash(['er','Enter total loan amount greater than 0.']);
  S.loans.push({id:Date.now(),name:n,total:t,pays:[]});
  save();flash(['ok','Loan added.'])}
function saveEditLoan(id){
  var n=($('lne_n').value||'').trim()||'Loan',t=parseFloat($('lne_t').value);
  if(isNaN(t)||t<=0)return flash(['er','Enter total loan amount greater than 0.']);
  S.loans.forEach(function(ln){if(ln.id===id){ln.name=n;ln.total=t}});
  loanEditId=null;save();flash(['ok','Loan updated.'])}
function saveEditPay(lid,pid){
  var amt=parseFloat($('lpe_a').value),dt=$('lpe_d').value||TODAY,nt=($('lpe_n').value||'').trim();
  if(isNaN(amt)||amt<=0)return flash(['er','Enter payment amount greater than 0.']);
  S.loans.forEach(function(ln){
    if(ln.id===lid&&Array.isArray(ln.pays)){
      ln.pays.forEach(function(p){if(p.id===pid){p.amount=amt;p.date=dt;p.note=nt}})}});
  lpEditId=null;save();flash(['ok','Payment updated.'])}
function addLoanPay(id){
  var aEl=$('lp_a_'+id),dEl=$('lp_d_'+id),nEl=$('lp_n_'+id);
  var amt=parseFloat(aEl&&aEl.value),dt=(dEl&&dEl.value)||TODAY,nt=(nEl&&nEl.value.trim())||'';
  if(isNaN(amt)||amt<=0)return flash(['er','Enter payment amount greater than 0.']);
  S.loans.forEach(function(ln){
    if(ln.id===id){
      if(!Array.isArray(ln.pays)){ln.pays=[];if(ln.paid>0){ln.initPaid=ln.paid;delete ln.paid}}
      var pd=loanPaidSum(ln),add=Math.min(amt,Math.max(0,ln.total-pd));
      if(add>0)ln.pays.push({id:Date.now(),date:dt,amount:add,note:nt})}});
  loanOpen=id;save();flash(['ok','Payment recorded.'])}
var cfAsk=null;expEditId=null;loanEditId=null;lpEditId=null;lendEditId=null;ldpEditId=null;
function drawCf(){
  var el=$('cfbox');if(!el)return;
  if(!cfAsk){el.innerHTML='';return}
  el.innerHTML='<div class="cf-bg" onclick="if(event.target===this)cfNo()"><div class="cf-box">'+
    '<h3>'+esc(cfAsk.title)+'</h3><p>'+esc(cfAsk.msg)+'</p>'+
    '<div class="row"><button class="s" onclick="cfNo()">Cancel</button><button class="'+(cfAsk.cls||'d')+'" onclick="cfYes()">'+esc(cfAsk.ok||'Delete')+'</button></div>'+
  '</div></div>';
  if(S.set.lang==='bn')tr(el)}
function cfNo(){cfAsk=null;expEditId=null;loanEditId=null;lpEditId=null;lendEditId=null;ldpEditId=null;drawCf()}
function cfYes(){var fn=cfAsk&&cfAsk.fn;cfAsk=null;expEditId=null;loanEditId=null;lpEditId=null;lendEditId=null;ldpEditId=null;drawCf();if(fn)fn()}
function delLoanPay(lid,pid){
  cfAsk={title:'Delete payment?',msg:'Remove this payment record from history?',fn:function(){
    S.loans.forEach(function(ln){if(ln.id===lid&&Array.isArray(ln.pays))ln.pays=ln.pays.filter(function(p){return p.id!==pid})});
    save();flash(['ok','Payment deleted.'])}};
  drawCf()}
function delLoan(id){
  var ln=(S.loans||[]).filter(function(x){return x.id===id})[0];if(!ln)return;
  cfAsk={title:'Delete loan?',msg:'Delete "'+(ln.name||'Loan')+'" and all its payment history?',fn:function(){
    if(loanOpen===id)loanOpen=null;
    S.loans=S.loans.filter(function(x){return x.id!==id});save();flash(['ok','Loan deleted.'])}};
  drawCf()}
function adjSum(ym){
 var l=S.adj.filter(function(a){return a.date.slice(0,7)===ym}).sort(function(a,b){return a.date<b.date?-1:1});
 var bonus=0,adv=0,ded=0;
 l.forEach(function(a){if(a.type==='bonus')bonus+=a.amount;else if(a.type==='advance')adv+=a.amount;else ded+=a.amount});
 return {list:l,bonus:bonus,adv:adv,ded:ded,minus:adv+ded,net:bonus-adv-ded}}
function adjCard(ym){
 var aj=adjSum(ym),l=aj.list;
 var rows=l.map(function(a){
  var isB=a.type==='bonus',cls=isB?'b':(a.type==='advance'?'a':'d'),lbl=isB?'Bonus':(a.type==='advance'?'Advance':'Deduction');
  return '<div class="adj"><span style="min-width:0"><span class="adj-tag '+cls+'">'+lbl+'</span><span class="note">'+a.date+(a.note?' · '+esc(a.note):'')+'</span></span><span style="display:inline-flex;align-items:center;gap:4px;flex:none"><span class="'+(isB?'adj-pos':'adj-neg')+'">'+(isB?'+':'−')+money(a.amount)+'</span><button class="x np" aria-label="Delete" onclick="delAdj('+a.id+')">×</button></span></div>'}).join('');
 var sumRow=l.length?'<div class="adj"><b>Net adjustment</b><b class="'+(aj.net>=0?'adj-pos':'adj-neg')+'">'+(aj.net>=0?'+':'−')+money(Math.abs(aj.net))+'</b></div>':'';
 return '<div class="card"><h3>'+ic('wallet')+' Advance, Bonus & Deductions</h3>'+(l.length?rows+sumRow:'<p class="note" style="margin:6px 0">No entries this month.</p>')+
  '<div class="np"><div class="row"><div><label>Date</label><input id="a_d" type="date" value="'+(ym===TODAY.slice(0,7)?TODAY:ym+'-01')+'"></div><div><label>Type</label><select id="a_t"><option value="bonus">Bonus (+)</option><option value="advance">Advance (−)</option><option value="deduction">Deduction (−)</option></select></div></div>'+
  '<div class="row"><div><label>Amount (৳)</label><input id="a_m" type="number" min="0" step="0.01" inputmode="decimal" placeholder="e.g. 2000"></div><div><label>Note</label><input id="a_n" placeholder="e.g. Eid bonus"></div></div>'+
  '<button style="margin-top:10px" onclick="addAdj()">Add entry</button></div></div>'}
function addAdj(){var d=$('a_d').value,a=parseFloat($('a_m').value);
 if(!d||d.slice(0,7)!==repYM)return flash(['er','Pick a date inside '+ymName(repYM)+'.']);
 if(isNaN(a)||a<=0)return flash(['er','Enter an amount greater than 0.']);
 S.adj.push({id:Date.now(),date:d,type:$('a_t').value,amount:a,note:$('a_n').value.trim()});save();flash(['ok','Entry added.'])}
function delAdj(id){S.adj=S.adj.filter(function(a){return a.id!==id});save();render()}
function holSort(){S.hol.sort(function(a,b){return a.date<b.date?-1:1})}
function holCard(){
 return '<div class="card"><h3>'+ic('cal')+' Holidays</h3><p class="note" style="margin:6px 0 8px">Listed holidays show on the calendar, and new records on those dates start as Custom Holiday.</p>'+S.hol.map(function(h,i){return '<div class="adj"><span><b>'+esc(h.name)+'</b> <span class="note">'+h.date+'</span></span><button class="x" aria-label="Delete" onclick="delHol('+i+')">×</button></div>'}).join('')+'<div class="row"><div><label>Date</label><input id="h_d" type="date"></div><div><label>Name</label><input id="h_n" placeholder="e.g. Eid-ul-Fitr"></div></div><button style="margin-top:10px" onclick="addHol()">Add holiday</button><button class="s" style="margin-top:8px" onclick="addNat()">Add fixed national days ('+TODAY.slice(0,4)+')</button><p class="note">Fixed-date days only. Check with your official list and add Eid and other moon-based days yourself.</p></div>'}
function addHol(){grab();var d=$('h_d').value,n=$('h_n').value.trim();
 if(!d||!n)return flash(['er','Enter a date and a name.']);
 if(holName(d))return flash(['er','That date already has a holiday.']);
 S.hol.push({date:d,name:n});holSort();save();render()}
function delHol(i){grab();S.hol.splice(i,1);save();render()}
function addNat(){grab();var y=TODAY.slice(0,4);[['02-21','Shaheed Day'],['03-26','Independence Day'],['04-14','Pohela Boishakh'],['05-01','May Day'],['12-16','Victory Day']].forEach(function(x){var d=y+'-'+x[0];if(!holName(d))S.hol.push({date:d,name:x[1]})});holSort();save();render()}
function instCard(){return '<div class="card"><h3>'+ic('home')+' Add to home screen</h3><p class="note" style="margin:6px 0 0"><b>iPhone:</b> open in Safari, tap Share, then Add to Home Screen.<br><b>Android:</b> Chrome menu ⋮, then Add to Home screen or Install app.<br>Offline use and a proper app icon come with the Vercel version.</p></div>'}
function bulkCard(){var a=calYM.split('-'),dim=new Date(Date.UTC(+a[0],+a[1],0)).getUTCDate(),last=calYM===TODAY.slice(0,7)?TODAY:calYM+'-'+(dim<10?'0':'')+dim;
 return '<div class="card"><h3>'+ic('att')+' Bulk add</h3><p class="note" style="margin:6px 0 4px">Fill many days at once. Weekly holidays and dates that already have a record are skipped.</p><div class="row"><div><label>From</label><input id="b_f" type="date" value="'+calYM+'-01"></div><div><label>To</label><input id="b_t" type="date" value="'+last+'"></div></div><label>Status</label><select id="b_s"><option value="present">Present</option><option value="leave">Leave</option></select><div class="row"><div><label>Start</label><input id="b_a" type="time" value="'+S.set.start+'"></div><div><label>End</label><input id="b_b" type="time" value="'+S.set.end+'"></div></div><button style="margin-top:12px" onclick="bulkAdd()">Add days</button></div>'}
function setAtt(m){attMode=m;render()}
function attBar(){return '<div class="seg np"><button class="'+(attMode==='one'?'on':'')+'" onclick="setAtt(\'one\')">One record</button><button class="'+(attMode==='bulk'?'on':'')+'" onclick="setAtt(\'bulk\')">Bulk add</button><button class="'+(attMode==='imp'?'on':'')+'" onclick="setAtt(\'imp\')">Auto Import</button></div>'+
 '<div class="row np" style="align-items:center;margin-bottom:10px"><button class="s" style="flex:0 0 52px" aria-label="Previous month" onclick="attMonth(-1)">‹</button><h2 style="text-align:center;margin:0">'+ymName(calYM)+'</h2><button class="s" style="flex:0 0 52px" aria-label="Next month" onclick="attMonth(1)">›</button></div>'}
function attMonth(n){var ym=ymAdd(calYM,n),a=ym.split('-'),dim=new Date(Date.UTC(+a[0],+a[1],0)).getUTCDate(),dd=Math.min(+editDate.slice(8),dim);
 syncM(ym);editDate=ym===TODAY.slice(0,7)?TODAY:ym+'-'+(dd<10?'0':'')+dd;render()}

var IMP={busy:false,pct:0,stat:'',err:'',ym:'',rows:[],over:true,paste:false,raw:'',src:''};
var MON_MAP={jan:1,january:1,feb:2,february:2,mar:3,march:3,apr:4,april:4,may:5,jun:6,june:6,jul:7,july:7,aug:8,august:8,sep:9,sept:9,september:9,oct:10,october:10,nov:11,november:11,dec:12,december:12};
function impLoadScript(urls,check,cb){
  if(check())return cb();
  var i=0;
  function next(){
    if(i>=urls.length)return cb(new Error('Could not load library. Check your internet connection.'));
    var s=document.createElement('script');s.src=urls[i++];s.async=true;
    s.onload=function(){if(check())cb();else next()};
    s.onerror=function(){next()};
    document.head.appendChild(s)}
  next()}
function impPad(n){return n<10?'0'+n:String(n)}
function impNormYear(y){var n=+y;if(n<100)n+=2000;return (n>=2000&&n<=2099)?n:0}
function impDetectYM(text){
  var m=text.match(/\b(20\d{2})[\-\/\.](0?[1-9]|1[0-2])(?:[\-\/\.](0?[1-9]|[12]\d|3[01]))?\b/);
  if(m)return m[1]+'-'+impPad(+m[2]);
  m=text.match(/\b(0?[1-9]|[12]\d|3[01])[\-\/\.](0?[1-9]|1[0-2])[\-\/\.](20\d{2}|\d{2})\b/);
  if(m){var y=impNormYear(m[3]);if(y)return y+'-'+impPad(+m[2])}
  m=text.match(/\b(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t|tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)[\s,\-\.\/]+(20\d{2}|\d{2})\b/i);
  if(m){var y2=impNormYear(m[2]),mo=MON_MAP[m[1].toLowerCase()];if(y2&&mo)return y2+'-'+impPad(mo)}
  m=text.match(/\b(0?[1-9]|[12]\d|3[01])[\s\-\/\.]+(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t|tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)[\s,\-\.\/]+(20\d{2}|\d{2})\b/i);
  if(m){var y3=impNormYear(m[3]),mo2=MON_MAP[m[2].toLowerCase()];if(y3&&mo2)return y3+'-'+impPad(mo2)}
  return ''}
function impNormTime(val){
  if(val==null||val==='')return '';
  if(val instanceof Date&&!isNaN(val.getTime()))return impPad(val.getHours())+':'+impPad(val.getMinutes());
  if(typeof val==='number'&&val>0&&val<1){var tm=Math.round(val*1440)%1440;return impPad(Math.floor(tm/60))+':'+impPad(tm%60)}
  var s=String(val).trim();
  if(!s)return '';
  var m=s.match(/^(\d{1,2})[:\.;](\d{2})(?::\d{2})?\s*(am|pm)?$/i);
  if(!m)return '';
  var h=+m[1],mi=+m[2],ap=m[3]?m[3].toLowerCase():'';
  if(mi>59)return '';
  if(ap){if(h<1||h>12)return '';if(ap==='pm'&&h<12)h+=12;if(ap==='am'&&h===12)h=0}
  else if(h>23)return '';
  return impPad(h)+':'+impPad(mi)}
function impExtractTimes(str){
  var out=[],s=String(str||'').replace(/(\d{1,2})\s*[:;\.]\s*(\d{2})\s*(a|p)\s*[\.\,]?\s*m\b/gi,'$1:$2 $3m');
  var re=/\b(\d{1,2})\s*[:;]\s*(\d{2})(?::\d{2})?\s*(am|pm)?\b/gi,m;
  while((m=re.exec(s))!==null){
    var t=impNormTime(m[1]+':'+m[2]+(m[3]?' '+m[3]:''));
    if(t)out.push(t)}
  if(!out.length){
    var re2=/\b(\d{1,2})\.(\d{2})\s*(am|pm)\b/gi;
    while((m=re2.exec(s))!==null){var t2=impNormTime(m[1]+':'+m[2]+' '+m[3]);if(t2)out.push(t2)}}
  return out}
function impExcelDate(v){
  if(v instanceof Date&&!isNaN(v.getTime())){
    var y=v.getFullYear();if(y>=2000&&y<=2099)return y+'-'+impPad(v.getMonth()+1)+'-'+impPad(v.getDate())}
  if(typeof v==='number'&&v>36526&&v<73050){
    var d=new Date(Math.round((v-25569)*86400*1000));
    return d.getUTCFullYear()+'-'+impPad(d.getUTCMonth()+1)+'-'+impPad(d.getUTCDate())}
  return ''}
function impIsSummary(s){
  return /\b(total|grand\s*total|summary|working\s*days|present\s*days|leave\s*days|total\s*ot|total\s*hours|net\s*salary)\b/i.test(String(s||''))}
function impParseDate(val,fallbackYM,allowDayOnly){
  var ex=impExcelDate(val);if(ex)return ex;
  var s=String(val==null?'':val).trim();if(!s)return '';
  var m=s.match(/\b(20\d{2})[\-\/\.](0?[1-9]|1[0-2])[\-\/\.](0?[1-9]|[12]\d|3[01])\b/);
  if(m)return m[1]+'-'+impPad(+m[2])+'-'+impPad(+m[3]);
  m=s.match(/\b(0?[1-9]|[12]\d|3[01])[\-\/\.](0?[1-9]|1[0-2])[\-\/\.](20\d{2}|\d{2})\b/);
  if(m){var y=impNormYear(m[3]);if(y)return y+'-'+impPad(+m[2])+'-'+impPad(+m[1])}
  var sMon=s.replace(/(?:^|[\s\|])([lI!])(\s*(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec))/gi,' 1$2');
  m=sMon.match(/\b(0?[1-9]|[12]\d|3[01])[\s\-\/\.]*(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t|tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)(?:[\s,\-\.\/]*(20\d{2}|\d{2}))?\b/i);
  if(m){var mo=MON_MAP[m[2].toLowerCase()],y2=m[3]?impNormYear(m[3]):+(fallbackYM||calYM).slice(0,4);if(mo&&y2)return y2+'-'+impPad(mo)+'-'+impPad(+m[1])}
  m=sMon.match(/\b(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t|tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)[\s\-\/\.]*(0?[1-9]|[12]\d|3[01])(?:[\s,\-\.\/]*(20\d{2}|\d{2}))?\b/i);
  if(m){var mo2=MON_MAP[m[1].toLowerCase()],y3=m[3]?impNormYear(m[3]):+(fallbackYM||calYM).slice(0,4);if(mo2&&y3)return y3+'-'+impPad(mo2)+'-'+impPad(+m[2])}
  if(allowDayOnly&&fallbackYM&&!/^\d{1,2}\s*[:;\.%\/\-]/.test(s)){
    m=s.match(/^0?([1-9]|[12]\d|3[01])(?:\s+(?:sun|mon|tue|wed|thu|fri|sat)[a-z]*)?(?:\s|$)/i);
    if(m&&!/^\d{1,2}\s*(?:am|pm|h|hr|hrs|min|days?|%)\b/i.test(s)){
      var dd=+m[1],dim=new Date(Date.UTC(+fallbackYM.slice(0,4),+fallbackYM.slice(5),0)).getUTCDate();
      if(dd>=1&&dd<=dim)return fallbackYM+'-'+impPad(dd)}}
  return ''}
function impIsRedHex(hex){
  if(!hex)return false;
  var h=String(hex).replace(/^#/,'');
  if(h.length===8)h=h.slice(2);
  if(h.length!==6)return false;
  var r=parseInt(h.slice(0,2),16),g=parseInt(h.slice(2,4),16),b=parseInt(h.slice(4,6),16);
  if(isNaN(r)||isNaN(g)||isNaN(b))return false;
  return (r>=150&&r-g>=45&&r-b>=45)||(r>=190&&g<=155&&b<=155&&r-g>=35)}
function impSheetRedRows(sh){
  var red={};
  if(!sh||!sh['!ref']||typeof XLSX==='undefined'||!XLSX.utils)return red;
  try{
    var rg=XLSX.utils.decode_range(sh['!ref']);
    for(var R=rg.s.r;R<=rg.e.r;R++){
      for(var C=rg.s.c;C<=rg.e.c;C++){
        var cell=sh[XLSX.utils.encode_cell({r:R,c:C})];
        if(!cell||!cell.s)continue;
        var st=cell.s,fc=st.font&&st.font.color&&st.font.color.rgb,bg=st.fill&&((st.fill.fgColor&&st.fill.fgColor.rgb)||(st.fill.bgColor&&st.fill.bgColor.rgb));
        if(impIsRedHex(fc)||impIsRedHex(bg)){red[R]=true;break}}}}catch(e){}
  return red}
function impLineHasRed(colorCanvas,bbox){
  if(!colorCanvas||!bbox)return false;
  try{
    var ctx=colorCanvas.getContext('2d');
    var x=Math.max(0,Math.floor(bbox.x0)),y=Math.max(0,Math.floor(bbox.y0));
    var w=Math.max(1,Math.min(colorCanvas.width-x,Math.ceil(bbox.x1-bbox.x0)));
    var h=Math.max(1,Math.min(colorCanvas.height-y,Math.ceil(bbox.y1-bbox.y0)));
    var d=ctx.getImageData(x,y,w,h).data,redPx=0,tot=0;
    for(var i=0;i<d.length;i+=12){
      var r=d[i],g=d[i+1],b=d[i+2];tot++;
      if((r>=145&&r-g>=45&&r-b>=45)||(r>=195&&g<=160&&b<=160&&r-g>=35))redPx++}
    return tot>0&&(redPx>=14||(redPx/tot)>=0.025)}catch(e){return false}}
function impDetectStatus(text,ds,hasTime,isRed){
  var l=String(text||'').toLowerCase();
  var isWk=!!(ds&&dow(ds)===+S.set.weekly);
  if(hasTime){
    if(isWk)return 'weekly';
    if(ds&&holName(ds))return 'custom';
    return 'present'}
  if(/\b(no\s*login|leave|absent|abs|ab|lv|cl|sl|el|al|ml|pl|ul|sick|casual)\b/.test(l)||/ছুটি|অনুপস্থিত/.test(l))return 'leave';
  if(/\b(off\s*day|weekly|w\/o|wo|weekend|off)\b/.test(l))return isWk?'weekly':'leave';
  if(/\b(holiday|govt|public\s*hol)\b/.test(l))return 'custom';
  if(/(?:^|[\s,\|\-\/])(a|l)(?:$|[\s,\|\-\/])/.test(l))return 'leave';
  if(isRed&&!isWk)return 'leave';
  if(isWk)return 'weekly';
  if(ds&&holName(ds))return 'custom';
  return ''}
function impFinalize(map,detectedYM){
  var dates=Object.keys(map).sort(),ymCount={},bestYM=detectedYM||'';
  dates.forEach(function(d){var y=d.slice(0,7);ymCount[y]=(ymCount[y]||0)+1});
  var maxC=0;Object.keys(ymCount).forEach(function(y){if(ymCount[y]>maxC){maxC=ymCount[y];bestYM=y}});
  IMP.ym=bestYM||calYM;
  IMP.rows=dates.map(function(d){return map[d]});
  if(!IMP.rows.length)IMP.err='No attendance dates or times detected. Try clearer screenshots, an Excel/CSV file, or paste the rows below.';
  else IMP.err=''}
function impParseRowsInto(grid,redRows,map,hintYM){
  redRows=redRows||{};
  var allText=grid.slice(0,12).map(function(r){return r.join(' ')}).join('\n');
  var ym=impDetectYM(allText)||hintYM||calYM;
  var cDate=-1,cIn=-1,cOut=-1,cSt=-1,hdrRow=-1;
  for(var i=0;i<Math.min(grid.length,12);i++){
    var row=grid[i];if(!Array.isArray(row))continue;
    var fd=-1,fi=-1,fo=-1,fs=-1;
    row.forEach(function(cell,idx){
      var s=String(cell==null?'':cell).toLowerCase().trim();
      if(!s)return;
      if(fd<0&&/\b(date|day|tarikh)\b/.test(s))fd=idx;
      else if(fi<0&&(/\b(in|in\s*time|first\s*login|check[\s\-]*in|punch[\s\-]*in|clock[\s\-]*in|start|entry|login)\b/.test(s)))fi=idx;
      else if(fo<0&&(/\b(out|out\s*time|last\s*logout|check[\s\-]*out|punch[\s\-]*out|clock[\s\-]*out|end|exit|logout)\b/.test(s)))fo=idx;
      else if(fs<0&&/\b(status|state|remark|note|type)\b/.test(s))fs=idx});
    if(fd>=0&&(fi>=0||fo>=0)){cDate=fd;cIn=fi;cOut=fo;cSt=fs;hdrRow=i;break}}
  for(var r=hdrRow+1;r<grid.length;r++){
    var row=grid[r];if(!Array.isArray(row)||!row.length)continue;
    var line=row.map(function(x){return x instanceof Date?x.toISOString():String(x==null?'':x)}).join(' ');
    if(impIsSummary(line))continue;
    var ds='',dayOnly=false;
    if(cDate>=0&&row[cDate]!=null){
      ds=impParseDate(row[cDate],ym,false);
      if(!ds){ds=impParseDate(row[cDate],ym,true);if(ds)dayOnly=true}
    }else{
      for(var c=0;c<row.length;c++){ds=impParseDate(row[c],ym,false);if(ds)break}
      if(!ds&&row[0]!=null){ds=impParseDate(row[0],ym,true);if(ds)dayOnly=true}
    }
    if(!ds)continue;
    ym=ds.slice(0,7);
    var tIn='',tOut='';
    if(cIn>=0)tIn=impNormTime(row[cIn])||(impExtractTimes(String(row[cIn]||''))[0]||'');
    if(cOut>=0)tOut=impNormTime(row[cOut])||(impExtractTimes(String(row[cOut]||''))[0]||'');
    if(!tIn&&!tOut){
      var ts=[];
      row.forEach(function(cell,idx){
        if(idx===cDate)return;
        var t=impNormTime(cell);
        if(t)ts.push(t);
        else impExtractTimes(String(cell||'')).forEach(function(x){ts.push(x)})});
      if(ts.length>=1)tIn=ts[0];
      if(ts.length>=2)tOut=ts[ts.length-1]}
    var stText=(cSt>=0&&row[cSt]!=null)?String(row[cSt]):line;
    var isRed=!!redRows[r];
    var hasKw=isRed||/\b(present|in\s*office|no\s*login|off\s*day|leave|absent|abs|ab|lv|cl|sl|el|al|ml|pl|ul|sick|casual|weekly|w\/o|wo|weekend|holiday|off)\b/i.test(stText)||/ছুটি|অনুপস্থিত/.test(stText)||(!(tIn||tOut)&&/(?:^|[\s,\|\-\/])(a|l)(?:$|[\s,\|\-\/])/i.test(stText));
    if(dayOnly&&!(tIn&&tOut)&&!hasKw)continue;
    var st=impDetectStatus(stText,ds,!!(tIn||tOut),isRed);
    if(!st&&!tIn&&!tOut)continue;
    if(!st)st='present';
    if(st==='leave'){tIn='';tOut=''}
    if(!map[ds]||(tIn&&tOut&&!(map[ds].start&&map[ds].end))){
      map[ds]={on:true,date:ds,status:st,start:tIn,end:tOut}}}
  return ym}
function impParseRows(grid,redRows){var map={},ym=impParseRowsInto(grid,redRows,map,'');impFinalize(map,ym)}
function impParseTextInto(text,lineObjs,map,hintYM){
  var items=Array.isArray(lineObjs)&&lineObjs.length?lineObjs:String(text||'').split(/\r?\n/).map(function(l){return {text:l.trim(),red:false}}).filter(function(x){return !!x.text});
  var ym=impDetectYM(items.slice(0,15).map(function(x){return x.text}).join('\n'))||hintYM||calYM;
  items.forEach(function(it){
    var line=it.text,isRed=!!it.red;
    if(impIsSummary(line))return;
    var ds=impParseDate(line,ym,false),dayOnly=false;
    if(!ds){ds=impParseDate(line,ym,true);if(ds)dayOnly=true}
    if(!ds)return;
    ym=ds.slice(0,7);
    var cleaned=line.replace(/\b20\d{2}[\-\/\.]\d{1,2}[\-\/\.]\d{1,2}\b/g,'').replace(/\b\d{1,2}[\-\/\.]\d{1,2}[\-\/\.]\d{2,4}\b/g,'');
    var ts=impExtractTimes(cleaned);
    var tIn=ts.length>=1?ts[0]:'',tOut=ts.length>=2?ts[ts.length-1]:'';
    var hasKw=isRed||/\b(present|in\s*office|no\s*login|off\s*day|leave|absent|abs|ab|lv|cl|sl|el|al|ml|pl|ul|sick|casual|weekly|w\/o|wo|weekend|holiday|off)\b/i.test(cleaned)||/ছুটি|অনুপস্থিত/.test(cleaned)||(!(tIn||tOut)&&/(?:^|[\s,\|\-\/])(a|l)(?:$|[\s,\|\-\/])/i.test(cleaned));
    if(dayOnly&&!(tIn&&tOut)&&!hasKw)return;
    var st=impDetectStatus(cleaned,ds,!!(tIn||tOut),isRed);
    if(!st&&!tIn&&!tOut)return;
    if(!st)st='present';
    if(st==='leave'){tIn='';tOut=''}
    if(!map[ds]||(tIn&&tOut&&!(map[ds].start&&map[ds].end))){
      map[ds]={on:true,date:ds,status:st,start:tIn,end:tOut}}});
  return ym}
function impParseText(text,lineObjs){var map={},ym=impParseTextInto(text,lineObjs,map,'');impFinalize(map,ym)}
function impCsvGrid(txt){
  var sep=txt.indexOf('\t')>-1?'\t':',';
  return txt.split(/\r?\n/).filter(function(l){return l.trim()}).map(function(l){
    if(sep==='\t')return l.split('\t');
    var out=[],cur='',inq=false;
    for(var i=0;i<l.length;i++){var ch=l[i];
      if(ch==='"')inq=!inq;
      else if(ch===','&&!inq){out.push(cur.trim());cur=''}
      else cur+=ch}
    out.push(cur.trim());return out})}
function impParseCSV(txt){impParseRows(impCsvGrid(txt))}
function impGroupWords(words,colCv){
  if(!Array.isArray(words)||!words.length)return null;
  var ws=words.filter(function(w){return w&&w.bbox&&String(w.text||'').trim()}).map(function(w){
    var b=w.bbox;return {text:String(w.text).trim(),x0:b.x0,x1:b.x1,y0:b.y0,y1:b.y1,yc:(b.y0+b.y1)/2,h:Math.max(8,b.y1-b.y0)}});
  if(!ws.length)return null;
  ws.sort(function(a,b){return a.yc-b.yc});
  var rows=[];
  ws.forEach(function(w){
    var best=null,bestD=1e9;
    for(var i=rows.length-1;i>=Math.max(0,rows.length-6);i--){
      var r=rows[i],tol=Math.max(10,Math.min(r.h,w.h)*0.72),d=Math.abs(w.yc-r.yc);
      if(d<=tol&&d<bestD){best=r;bestD=d}}
    if(best){
      best.words.push(w);
      best.yc=(best.yc*(best.words.length-1)+w.yc)/best.words.length;
      best.h=(best.h*(best.words.length-1)+w.h)/best.words.length;
      best.x0=Math.min(best.x0,w.x0);best.x1=Math.max(best.x1,w.x1);
      best.y0=Math.min(best.y0,w.y0);best.y1=Math.max(best.y1,w.y1);
    }else{rows.push({words:[w],yc:w.yc,h:w.h,x0:w.x0,x1:w.x1,y0:w.y0,y1:w.y1})}});
  rows.sort(function(a,b){return a.yc-b.yc});
  return rows.map(function(r){
    r.words.sort(function(a,b){return a.x0-b.x0});
    return {text:r.words.map(function(w){return w.text}).join(' '),red:impLineHasRed(colCv,r)}})}
function impPreprocessImg(file,cb){
  var url=URL.createObjectURL(file),img=new Image();
  img.onload=function(){
    URL.revokeObjectURL(url);
    var scale=img.width<1400?Math.min(2,1600/img.width):(img.width>2200?1800/img.width:1);
    var w=Math.round(img.width*scale),h=Math.round(img.height*scale);
    var col=document.createElement('canvas');col.width=w;col.height=h;
    var cctx=col.getContext('2d');cctx.fillStyle='#fff';cctx.fillRect(0,0,w,h);cctx.drawImage(img,0,0,w,h);
    var cv=document.createElement('canvas');cv.width=w;cv.height=h;
    var ctx=cv.getContext('2d');
    ctx.filter='grayscale(100%) contrast(135%) brightness(105%)';
    ctx.drawImage(col,0,0);
    ctx.filter='none';
    cb(cv,col)};
  img.onerror=function(){URL.revokeObjectURL(url);cb(file,null)};
  img.src=url}
function impProg(pct,stat){
  IMP.pct=pct;IMP.stat=stat;
  var bar=$('imp_bar'),st=$('imp_st');
  if(bar)bar.style.width=pct+'%';
  if(st)st.textContent=S.set.lang==='bn'?trs(stat):stat}
function impOneFile(file,idx,total,map,hintYM,done){
  var name=file.name.toLowerCase(),basePct=Math.round((idx/total)*100),span=Math.max(1,Math.round(100/total));
  var tag=total>1?' ('+(idx+1)+'/'+total+')':'';
  if(/\.(csv|tsv|txt)$/.test(name)||file.type==='text/csv'||file.type==='text/plain'){
    impProg(basePct+Math.round(span*0.4),'Reading file'+tag+'…');
    var fr=new FileReader();
    fr.onload=function(){var ym=impParseRowsInto(impCsvGrid(String(fr.result||'')),null,map,hintYM);done(null,ym)};
    fr.onerror=function(){done('Could not read '+file.name,hintYM)};
    fr.readAsText(file);return}
  if(/\.(xlsx|xls|ods)$/.test(name)){
    impProg(basePct+Math.round(span*0.25),'Loading Excel reader'+tag+'…');
    impLoadScript([
      'https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js',
      'https://unpkg.com/xlsx@0.18.5/dist/xlsx.full.min.js'
    ],function(){return typeof XLSX!=='undefined'},function(err){
      if(err)return done('Excel reader needs internet once, or save your file as CSV.',hintYM);
      impProg(basePct+Math.round(span*0.6),'Reading Excel'+tag+'…');
      var fr=new FileReader();
      fr.onload=function(){
        try{
          var wb=XLSX.read(new Uint8Array(fr.result),{type:'array',cellDates:true,cellStyles:true});
          var sh=wb.Sheets[wb.SheetNames[0]];
          var grid=XLSX.utils.sheet_to_json(sh,{header:1,raw:true,defval:''});
          var ym=impParseRowsInto(grid,impSheetRedRows(sh),map,hintYM);
          done(null,ym);
        }catch(e){done('Could not parse '+file.name,hintYM)}};
      fr.onerror=function(){done('Could not read '+file.name,hintYM)};
      fr.readAsArrayBuffer(file)});return}
  if(file.type.indexOf('image/')===0||/\.(png|jpe?g|webp|bmp)$/.test(name)){
    impProg(basePct+Math.round(span*0.15),'Loading OCR engine'+tag+'…');
    impLoadScript([
      'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js',
      'https://unpkg.com/tesseract.js@5/dist/tesseract.min.js'
    ],function(){return typeof Tesseract!=='undefined'},function(err){
      if(err)return done('Screenshot OCR needs internet connection.',hintYM);
      impProg(basePct+Math.round(span*0.25),'Scanning screenshot'+tag+'…');
      impPreprocessImg(file,function(src,colCv){
        Tesseract.recognize(src,'eng',{logger:function(m){
          if(m.status==='recognizing text'&&typeof m.progress==='number'){
            var p=Math.min(99,basePct+Math.round(span*(0.25+m.progress*0.75)));
            impProg(p,'Reading screenshot'+tag+'… '+p+'%')}}})
        .then(function(res){
          var txt=(res&&res.data&&res.data.text)||'';
          IMP.raw+=(IMP.raw?'\n---\n':'')+txt;
          var lObjs=null;
          if(res&&res.data&&Array.isArray(res.data.words)&&res.data.words.length){
            lObjs=impGroupWords(res.data.words,colCv)}
          if((!lObjs||!lObjs.length)&&res&&res.data&&Array.isArray(res.data.lines)&&res.data.lines.length){
            lObjs=res.data.lines.map(function(ln){return {text:String(ln.text||'').trim(),red:impLineHasRed(colCv,ln.bbox)}}).filter(function(x){return !!x.text})}
          var ym=impParseTextInto(txt,lObjs,map,hintYM);
          done(null,ym)})
        .catch(function(){done('Could not read text from '+file.name,hintYM)})})});return}
  done('Unsupported file: '+file.name,hintYM)}
function impFiles(fileList,append){
  var files=Array.prototype.slice.call(fileList||[]);
  if(!files.length)return;
  var map={};
  if(append&&IMP.rows.length){IMP.rows.forEach(function(r){map[r.date]=r})}
  var hintYM=append&&IMP.ym?IMP.ym:'';
  var names=files.map(function(f){return f.name});
  IMP.busy=true;IMP.pct=5;IMP.err='';
  if(!append){IMP.rows=[];IMP.raw='';IMP.src=files.length>1?(files.length+' files'):names[0]}
  else{IMP.src=(IMP.src?IMP.src+' + ':'')+(files.length>1?(files.length+' files'):names[0])}
  IMP.stat=files.length>1?('Preparing '+files.length+' files…'):'Reading file…';
  render();
  var errs=[],i=0;
  function next(){
    if(i>=files.length){
      IMP.busy=false;IMP.pct=100;
      impFinalize(map,hintYM);
      if(!IMP.rows.length&&errs.length)IMP.err=errs[0];
      else if(errs.length&&IMP.rows.length)IMP.err='Some files skipped: '+errs[0];
      render();return}
    var cur=files[i];
    impOneFile(cur,i,files.length,map,hintYM,function(err,ym){
      if(err)errs.push(err);
      if(ym)hintYM=ym;
      i++;next()})}
  next()}
function impFile(file){if(file)impFiles([file],false)}
function impSetYM(ym){
  if(!ym)return;IMP.ym=ym;
  var dim=new Date(Date.UTC(+ym.slice(0,4),+ym.slice(5),0)).getUTCDate();
  IMP.rows.forEach(function(r){var dd=Math.min(+r.date.slice(8),dim);r.date=ym+'-'+impPad(dd)});
  render()}
function impEdit(i,k,v){
  if(!IMP.rows[i])return;
  IMP.rows[i][k]=v;
  if(k==='status'&&v==='leave'){IMP.rows[i].start='';IMP.rows[i].end='';render()}}
function impDetectPaste(){
  var t=$('imp_pt');if(!t||!t.value.trim())return flash(['er','Paste attendance rows first.']);
  IMP.raw=t.value;IMP.src='Pasted text';
  if(t.value.indexOf('\t')>-1||t.value.indexOf(',')>-1)impParseCSV(t.value);
  else impParseText(t.value);
  render()}
function impClear(){IMP={busy:false,pct:0,stat:'',err:'',ym:'',rows:[],over:true,paste:false,raw:'',src:''};render()}
function impApply(){
  var sel=IMP.rows.filter(function(r){return r.on});
  if(!sel.length)return flash(['er','Select at least one row to update.']);
  var added=0,updated=0,skipped=0;
  sel.forEach(function(r){
    var ex=S.rec[r.date];
    if(ex&&!ex.auto&&!IMP.over){skipped++;return}
    var rec={date:r.date,status:r.status,start:r.status==='leave'?'':r.start,end:r.status==='leave'?'':r.end,notes:(ex&&ex.notes)||''};
    if(ex&&!ex.auto)updated++;else added++;
    S.rec[r.date]=rec});
  var ym=IMP.ym||(sel[0]&&sel[0].date.slice(0,7))||calYM;
  syncM(ym);save();
  IMP={busy:false,pct:0,stat:'',err:'',ym:'',rows:[],over:true,paste:false,raw:'',src:''};
  flash(['ok','Attendance updated for '+ymName(ym)+': '+added+' added, '+updated+' updated'+(skipped?', '+skipped+' skipped':'')+'.'])}
function impCard(){
  var drop='<div class="card"><h3>'+ic('upf')+' Auto Import</h3>'+
    '<p class="note" style="margin:6px 0 12px">Upload a full-month attendance Excel/CSV file or screenshot. Month, dates, in-time and out-time are detected automatically.</p>'+
    '<input type="file" id="imp_f" accept=".xlsx,.xls,.csv,.tsv,.txt,image/*" multiple style="display:none" onchange="impFiles(this.files,false);this.value=\'\'">'+
    '<input type="file" id="imp_f2" accept=".xlsx,.xls,.csv,.tsv,.txt,image/*" multiple style="display:none" onchange="impFiles(this.files,true);this.value=\'\'">'+
    '<div class="imp-drop" onclick="$(\'imp_f\').click()" ondragover="event.preventDefault();this.classList.add(\'drag\')" ondragleave="this.classList.remove(\'drag\')" ondrop="event.preventDefault();this.classList.remove(\'drag\');if(event.dataTransfer.files.length)impFiles(event.dataTransfer.files,false)">'+
      '<div class="imp-ic">'+ic('upf')+'</div>'+
      '<b style="display:block;font-size:15px">Tap to upload Excel or Screenshots</b>'+
      '<span class="note">Select one or multiple images at once, or drag and drop</span>'+
      '<div class="imp-tags"><span>.XLSX / .XLS</span><span>.CSV</span><span>Multiple PNG / JPG</span></div>'+
    '</div>'+
    (IMP.busy?'<div class="imp-prog"><div id="imp_st" class="note" style="font-weight:600">'+esc(IMP.stat)+'</div><div class="imp-bar"><i id="imp_bar" style="width:'+IMP.pct+'%"></i></div></div>':'')+
    (IMP.err?'<div class="msg er">'+esc(IMP.err)+'</div>':'')+
    '<button class="s" style="margin-top:10px" onclick="IMP.paste=!IMP.paste;render()">'+(IMP.paste?'Hide paste box':'Or paste copied table / text')+'</button>'+
    (IMP.paste?'<div style="margin-top:8px"><textarea id="imp_pt" rows="5" placeholder="Paste rows from Excel, Sheets, or WhatsApp (e.g. 2026-11-01  07:00  17:30)">'+esc(IMP.raw)+'</textarea><button style="margin-top:8px" onclick="impDetectPaste()">Detect rows</button></div>':'')+
  '</div>';
  if(!IMP.rows.length)return drop;
  var cnt=IMP.rows.filter(function(r){return r.on}).length;
  var rows=IMP.rows.map(function(r,i){
    var opts=[['present','Present'],['leave','Leave'],['weekly','Weekly'],['custom','Holiday']].map(function(o){return '<option value="'+o[0]+'"'+(r.status===o[0]?' selected':'')+'>'+o[1]+'</option>'}).join('');
    return '<tr>'+
      '<td><input type="checkbox"'+(r.on?' checked':'')+' onchange="impEdit('+i+',\'on\',this.checked);render()"></td>'+
      '<td><b>'+r.date.slice(8)+'</b> <span class="note">'+DAYS[dow(r.date)]+'</span></td>'+
      '<td><select onchange="impEdit('+i+',\'status\',this.value)">'+opts+'</select></td>'+
      '<td><input type="time" value="'+esc(r.start)+'" onchange="impEdit('+i+',\'start\',this.value)"></td>'+
      '<td><input type="time" value="'+esc(r.end)+'" onchange="impEdit('+i+',\'end\',this.value)"></td>'+
    '</tr>'}).join('');
  return drop+'<div class="card">'+
    '<div class="imp-sum"><h3>'+ic('ok')+' Detected Preview</h3><span class="imp-badge">'+cnt+' / '+IMP.rows.length+' days</span></div>'+
    (IMP.src?'<p class="note" style="margin:0 0 8px">Source: '+esc(IMP.src)+'</p>':'')+
    '<label>Detected month</label><input type="month" value="'+esc(IMP.ym)+'" onchange="impSetYM(this.value)">'+
    '<label class="imp-chk"><input type="checkbox"'+(IMP.over?' checked':'')+' onchange="IMP.over=this.checked">Overwrite existing dates</label>'+
    '<div class="tw"><table class="imp-tbl"><tr><th></th><th>Date</th><th>Status</th><th>In</th><th>Out</th></tr>'+rows+'</table></div>'+
    '<button class="s" style="margin-top:10px" onclick="$(\'imp_f2\').click()">+ Add more screenshots</button>'+
    '<div class="row" style="margin-top:8px"><button class="s" onclick="impClear()">Clear</button><button onclick="impApply()">Update Attendance ('+cnt+')</button></div>'+
  '</div>'}

function bulkAdd(){var f=$('b_f').value,t=$('b_t').value,s=$('b_s').value,a=$('b_a').value,b=$('b_b').value;
 if(!f||!t||f>t)return flash(['er','Choose a valid From and To date.']);
 var d=new Date(f+'T00:00:00Z'),e=new Date(t+'T00:00:00Z');
 if((e-d)/864e5>62)return flash(['er','Choose a range of 62 days or less.']);
 if(s==='present'&&(!a||!b||a===b))return flash(['er','Enter different start and end times.']);
 var n=0,k=0;
 while(d<=e){var ds=d.toISOString().slice(0,10);
  if(S.rec[ds]||dow(ds)===+S.set.weekly||holName(ds))k++;
  else{S.rec[ds]={date:ds,status:s,start:s==='present'?a:'',end:s==='present'?b:'',notes:''};n++}
  d.setUTCDate(d.getUTCDate()+1)}
 syncM(f.slice(0,7));save();flash(['ok','Added '+n+' day'+(n===1?'':'s')+', skipped '+k+'.'])}

function dlBlob(blob,name){
  var u=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=u;a.download=name;document.body.appendChild(a);a.click();
  setTimeout(function(){document.body.removeChild(a);URL.revokeObjectURL(u)},250)}
function bkDown(){
  var data=JSON.stringify({v:1,set:S.set,rec:S.rec,snap:S.snap,adj:S.adj,hol:S.hol,pre:S.pre,skip:S.skip,loans:S.loans,lends:S.lends,exp:S.exp,salRx:S.salRx,blood:S.blood},null,2);
  dlBlob(new Blob([data],{type:'application/json'}),'office-ot-backup-'+TODAY+'.json');
  flash(['ok','Backup file downloaded.'])}
function bkApplyJson(t){
  var p;
  t=String(t||'').replace(/^\uFEFF/,'').trim();
  try{p=JSON.parse(t)}catch(e){return flash(['er','This is not a valid backup file.'])}
  if(!p||typeof p.rec!=='object'||!p.rec||typeof p.set!=='object'||!p.set)return flash(['er','The backup is missing data.']);
  var ok={},n=0,T=/^([01]\d|2[0-3]):[0-5]\d$/,ST=['present','absent','leave','eid3','weekly','custom'];
  Object.keys(p.rec).forEach(function(k){var r=p.rec[k];if(r&&/^\d{4}-\d\d-\d\d$/.test(k)&&ST.indexOf(r.status)>-1&&(!r.start||T.test(r.start))&&(!r.end||T.test(r.end))){ok[k]={date:k,status:r.status==='absent'?'leave':r.status,start:r.start||'',end:r.end||'',notes:String(r.notes||''),auto:!!r.auto};n++}});
  cfAsk={title:'Restore backup?',msg:'Replace all current data with this backup ('+n+' records)?',ok:'Restore',cls:'p',fn:function(){
    S.set=Object.assign({},DEF,p.set);S.set.salary=Math.max(0,+S.set.salary||0);if(!(S.set.std>0&&S.set.std<=24))S.set.std=8.5;if(!(S.set.rh>0&&S.set.rh<=24))S.set.rh=8;
    S.rec=ok;S.snap=(p.snap&&typeof p.snap==='object')?p.snap:{};S.adj=(Array.isArray(p.adj)?p.adj:[]).filter(function(a){return a&&/^\d{4}-\d\d-\d\d$/.test(a.date)&&(a.type==='bonus'||a.type==='advance'||a.type==='deduction')&&+a.amount>0}).map(function(a){return {id:+a.id||Date.now()+Math.floor(Math.random()*1e6),date:a.date,type:a.type,amount:+a.amount,note:String(a.note||'')}});S.hol=(Array.isArray(p.hol)?p.hol:[]).filter(function(h){return h&&/^\d{4}-\d\d-\d\d$/.test(h.date)}).map(function(h){return {date:h.date,name:String(h.name||'Holiday')}});holSort();S.skip=(Array.isArray(p.skip)?p.skip:[]).filter(function(x){return /^\d{4}-\d\d-\d\d$/.test(x)});S.pre=(Array.isArray(p.pre)?p.pre:[]).filter(function(x){return x&&x.name&&T.test(x.start)&&T.test(x.end)}).slice(0,8).map(function(x){return {name:String(x.name),start:x.start,end:x.end}});S.loans=Array.isArray(p.loans)?p.loans:[];S.lends=Array.isArray(p.lends)?p.lends:[];S.exp=Array.isArray(p.exp)?p.exp:[];S.demo=false;D=null;bk='';save();flash(['ok','Backup restored: '+n+' records.'])}};
  drawCf()}
function bkUpload(file){
  if(!file)return;
  var fr=new FileReader();
  fr.onload=function(){bkApplyJson(String(fr.result||'').trim())};
  fr.onerror=function(){flash(['er','Could not read backup file.'])};
  fr.readAsText(file)}
function expXlsx(){
  var m=month(repYM),aj=adjSum(repYM),lnD=loanDed(repYM),sn=snapFor(repYM),oe=m.pot*sn.rate,sal=sn.sal!=null?sn.sal:S.set.salary;
  var list=m.list.slice().reverse();
  impLoadScript([
    'https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js',
    'https://unpkg.com/xlsx@0.18.5/dist/xlsx.full.min.js'
  ],function(){return typeof XLSX!=='undefined'},function(err){
    if(err){
      dlBlob(new Blob([csv],{type:'text/csv;charset=utf-8'}),'OT-Report-'+repYM+'.csv');
      return flash(['ok','CSV report downloaded (connect internet for .xlsx).'])}
    var rows=[
      ['Office OT Report',ymName(repYM)],
      ['Name',S.set.name||''],
      ['Base Salary (BDT)',sal],
      ['Hourly OT Rate (BDT)',Math.round(sn.rate*100)/100],
      ['Days Present',m.present],
      ['Leave Days',m.leave],
      ['Total OT Hours',Math.round(m.pot*100)/100],
      ['OT Earnings (BDT)',Math.round(oe*100)/100],
      ['Bonus (BDT)',Math.round(aj.bonus*100)/100],['Eid Duty Extra (BDT)',Math.round(m.eidPay*100)/100],['Advance & Deductions (BDT)',Math.round(aj.minus*100)/100],['Estimated Total Salary (BDT)',Math.round(Math.max(0,sal+oe+m.eidPay-m.adj+aj.net-lnD)*100)/100],
      [],
      ['Date','Day','Status','Start','End','Work Hours','OT Hours','OT Earnings (BDT)','Note']
    ];
    list.forEach(function(r){var c=calc(r);
      rows.push([r.date,DAYS[dow(r.date)],stl(r.status),m12(r.start),m12(r.end),Math.round(c.work*100)/100,Math.round(c.ot*100)/100,Math.round(c.ot*sn.rate*100)/100,r.notes||''])});
    var wb=XLSX.utils.book_new(),ws=XLSX.utils.aoa_to_sheet(rows);
    ws['!cols']=[{wch:14},{wch:8},{wch:12},{wch:11},{wch:11},{wch:11},{wch:10},{wch:16},{wch:22}];
    XLSX.utils.book_append_sheet(wb,ws,repYM);
    XLSX.writeFile(wb,'OT-Report-'+repYM+'.xlsx');
    flash(['ok','Excel report downloaded.'])})}


function cmpCard(ym){
  var py=ymAdd(ym,-1),m1=month(ym),m2=month(py);
  if(!m1.list.length&&!m2.list.length)return '';
  var s1=snapFor(ym),s2=snapFor(py),e1=m1.pot*s1.rate,e2=m2.pot*s2.rate;
  function dl(cur,prev,inv){
    if(prev<=0&&cur<=0)return '<span class="cmp-d eq">0%</span>';
    if(prev<=0)return '<span class="cmp-d '+(inv?'dn':'up')+'">↑ New</span>';
    var p=Math.round(((cur-prev)/prev)*100);
    if(p===0)return '<span class="cmp-d eq">0%</span>';
    var good=inv?(p<0):(p>0);
    return '<span class="cmp-d '+(good?'up':'dn')+'">'+(p>0?'↑ +':'↓ ')+p+'%</span>'}
  var pName=MON[+py.slice(5)-1];
  return '<div class="card"><h3>'+ic('rep')+' vs '+ymName(py)+'</h3><div class="cmp-g">'+
    '<div class="cmp-c"><small>OT hours</small><b>'+hrs(m1.pot)+' h</b><small>'+pName+': '+hrs(m2.pot)+' h</small>'+dl(m1.pot,m2.pot,false)+'</div>'+
    '<div class="cmp-c"><small>OT earnings</small><b>'+pm(e1)+'</b><small>'+pName+': '+pm(e2)+'</small>'+dl(e1,e2,false)+'</div>'+
    '<div class="cmp-c"><small>Days present</small><b>'+m1.present+'</b><small>'+pName+': '+m2.present+'</small>'+dl(m1.present,m2.present,false)+'</div>'+
    '<div class="cmp-c"><small>Leave days</small><b>'+m1.leave+'</b><small>'+pName+': '+m2.leave+'</small>'+dl(m1.leave,m2.leave,true)+'</div>'+
  '</div></div>'}
var calcOpen=false;
function openCalc(){calcOpen=true;drawCalc()}
function closeCalc(){calcOpen=false;var el=$('calc');if(el){el.innerHTML='';el.style.display='none'}}
function calcSetH(h){var el=$('c_ot');if(el){el.value=h;calcUpd()}}
function calcUpd(){
  var sal=parseFloat(($('c_sal')&&$('c_sal').value)||'0')||0;
  var rh=parseFloat(($('c_rh')&&$('c_rh').value)||'8')||8;
  var ot=parseFloat(($('c_ot')&&$('c_ot').value)||'0')||0;
  var rt=(sal>0&&rh>0)?(sal/30/rh):0,oe=rt*ot,tot=sal+oe;
  var el=$('c_res');if(!el)return;
  el.innerHTML='<div class="calc-res-r"><span>Hourly OT rate</span><b>'+money(rt)+' / h</b></div>'+
    '<div class="calc-res-r"><span>OT earnings ('+hrs(ot)+' h)</span><b>'+money(oe)+'</b></div>'+
    '<div class="calc-res-r"><span>Estimated total salary</span><b style="font-size:20px">'+money(tot)+'</b></div>';
  if(S.set.lang==='bn')tr(el)}
function drawCalc(){
  var el=$('calc');if(!el)return;
  if(!calcOpen){el.innerHTML='';el.style.display='none';return}
  el.style.display='block';
  var sal=S.set.salary>0?S.set.salary:20000,rh=S.set.rh||8;
  var chips=[1,2,3,5,10,20,30].map(function(h){return '<button onclick="calcSetH('+h+')">+'+h+'h</button>'}).join('');
  el.innerHTML='<div class="ov"><div class="ovh"><button onclick="closeCalc()">‹ Back</button><b>OT & Salary Calculator</b><span style="width:56px"></span></div><div class="ovb">'+
    '<div class="card"><p class="note" style="margin:0 0 8px">Test any salary or extra OT hours instantly without changing your saved data.</p>'+
      '<label>Monthly base salary (৳)</label><input id="c_sal" type="number" min="0" step="100" inputmode="decimal" value="'+sal+'" oninput="calcUpd()">'+
      '<label>Hours used for OT rate</label><input id="c_rh" type="number" min="1" max="24" step="0.5" inputmode="decimal" value="'+rh+'" oninput="calcUpd()">'+
      '<label>Extra OT hours</label><input id="c_ot" type="number" min="0" step="0.5" inputmode="decimal" placeholder="e.g. 2" value="" oninput="calcUpd()">'+
      '<div class="calc-chips">'+chips+'</div>'+
      '<div id="c_res" class="calc-res"></div>'+
    '</div></div></div>';
  if(S.set.lang==='bn')tr(el);
  calcUpd()}

function otChartM(m,rt){
  var wks=[0,0,0,0,0];
  m.list.forEach(function(r){var c=calc(r),dd=+r.date.slice(8),wi=Math.min(4,Math.floor((dd-1)/7));wks[wi]+=c.ot});
  var mx=Math.max.apply(null,wks.concat([0.01])),tot=wks.reduce(function(a,b){return a+b},0);
  if(tot<=0)return '';
  var pkI=wks.indexOf(mx);
  var cols=wks.map(function(v,i){
    var h=v>0?Math.max(12,Math.round((v/mx)*100)):0,pk=(v===mx&&v>0);
    return '<div class="ch-col'+(pk?' pk':'')+'"><span class="ch-val">'+(v>0?hrs(v)+'h':'0h')+'</span><div class="ch-trk"><div class="ch-bar'+(pk?' pk':'')+'" style="height:'+h+'%"></div></div><span class="ch-lbl">W'+(i+1)+'</span><span class="ch-sub">'+(v>0?(S.set.hideSal?'৳•••':'৳'+Math.round(v*rt).toLocaleString('en-US')):'—')+'</span></div>'}).join('');
  var byDow=[0,0,0,0,0,0,0];
  m.list.forEach(function(r){var c=calc(r);if(c.ot>0)byDow[dow(r.date)]+=c.ot});
  var bW=-1,bV=0;for(var k=0;k<7;k++){if(byDow[k]>bV){bV=byDow[k];bW=k}}
  var hi=bW>=0?'<p class="note" style="margin:9px 2px 0;font-weight:600">Highest OT day: <b style="color:var(--tx)">'+DAYF[bW]+'</b> ('+hrs(bV)+' h total)</p>':'';
  return '<div class="card"><div class="ch-hd"><h3>'+ic('rep')+' Weekly OT chart</h3><span class="ch-pill">Peak: W'+(pkI+1)+' · '+hrs(mx)+'h</span></div><div class="ch-box"><div class="ch-grid"><i></i><i></i><i></i></div><div class="ch-wrap" style="grid-template-columns:repeat(5,1fr)">'+cols+'</div></div>'+hi+'</div>'}
function otChartY(y){
  var vals=[];
  for(var i=1;i<=12;i++){var ym=y+'-'+(i<10?'0':'')+i,m=month(ym);vals.push(m.pot)}
  var mx=Math.max.apply(null,vals.concat([0.01])),tot=vals.reduce(function(a,b){return a+b},0);
  if(tot<=0)return '';
  var pkI=vals.indexOf(mx);
  var cols=vals.map(function(v,i){
    var h=v>0?Math.max(12,Math.round((v/mx)*100)):0,pk=(v===mx&&v>0);
    return '<div class="ch-col'+(pk?' pk':'')+'"><span class="ch-val" style="font-size:9px">'+(v>0?hrs(v):'')+'</span><div class="ch-trk" style="max-width:20px"><div class="ch-bar'+(pk?' pk':'')+'" style="height:'+h+'%"></div></div><span class="ch-lbl" style="font-size:9.5px">'+MON[i].slice(0,1)+'</span></div>'}).join('');
  return '<div class="card"><div class="ch-hd"><h3>'+ic('rep')+' Monthly OT trend</h3><span class="ch-pill">Peak: '+MON[pkI]+' · '+hrs(mx)+'h</span></div><div class="ch-box"><div class="ch-grid"><i></i><i></i><i></i></div><div class="ch-wrap" style="grid-template-columns:repeat(12,1fr);gap:4px">'+cols+'</div></div></div>'}

function bkE(){grab();bk='export';render();var t=$('bk_t');if(t){t.select();try{navigator.clipboard.writeText(t.value)}catch(e){}}}
function bkI(){grab();bk='import';render()}
function bkBox(){
  if(bk==='export')return '<textarea id="bk_t" rows="5" readonly style="margin-top:10px">'+esc(JSON.stringify({v:1,set:S.set,rec:S.rec,snap:S.snap,adj:S.adj,hol:S.hol,pre:S.pre,skip:S.skip,loans:S.loans,lends:S.lends,exp:S.exp,salRx:S.salRx,blood:S.blood}))+'</textarea><p class="note">Select all and copy this text. Keep it in Notes or send it to yourself.</p>';
  if(bk==='import')return '<textarea id="bk_t" rows="5" placeholder="Paste your backup here" style="margin-top:10px"></textarea><button style="margin-top:8px" onclick="restoreBk()">Restore this backup</button>';
  return ''}
function restoreBk(){var t=$('bk_t').value.trim(),p;
  try{p=JSON.parse(t)}catch(e){msg=['er','This is not a valid backup. Paste the full text you copied.'];return render()}
  if(!p||typeof p.rec!=='object'||!p.rec||typeof p.set!=='object'||!p.set){msg=['er','The backup is missing data.'];return render()}
  var ok={},n=0,T=/^([01]\d|2[0-3]):[0-5]\d$/,ST=['present','absent','leave','half','weekly','custom'];
  Object.keys(p.rec).forEach(function(k){var r=p.rec[k];if(r&&/^\d{4}-\d\d-\d\d$/.test(k)&&ST.indexOf(r.status)>-1&&(!r.start||T.test(r.start))&&(!r.end||T.test(r.end))){ok[k]={date:k,status:r.status==='absent'?'leave':r.status,start:r.start||'',end:r.end||'',notes:String(r.notes||''),auto:!!r.auto};n++}});
  if(!confirm('Replace all current data with this backup ('+n+' records)?'))return;
  S.set=Object.assign({},DEF,p.set);S.set.salary=Math.max(0,+S.set.salary||0);if(!(S.set.std>0&&S.set.std<=24))S.set.std=8.5;if(!(S.set.rh>0&&S.set.rh<=24))S.set.rh=8;
  S.rec=ok;S.snap=(p.snap&&typeof p.snap==='object')?p.snap:{};S.adj=(Array.isArray(p.adj)?p.adj:[]).filter(function(a){return a&&/^\d{4}-\d\d-\d\d$/.test(a.date)&&(a.type==='bonus'||a.type==='advance'||a.type==='deduction')&&+a.amount>0}).map(function(a){return {id:+a.id||Date.now()+Math.floor(Math.random()*1e6),date:a.date,type:a.type,amount:+a.amount,note:String(a.note||'')}});S.hol=(Array.isArray(p.hol)?p.hol:[]).filter(function(h){return h&&/^\d{4}-\d\d-\d\d$/.test(h.date)}).map(function(h){return {date:h.date,name:String(h.name||'Holiday')}});holSort();S.skip=(Array.isArray(p.skip)?p.skip:[]).filter(function(x){return /^\d{4}-\d\d-\d\d$/.test(x)});S.pre=(Array.isArray(p.pre)?p.pre:[]).filter(function(x){return x&&x.name&&T.test(x.start)&&T.test(x.end)}).slice(0,8).map(function(x){return {name:String(x.name),start:x.start,end:x.end}});S.loans=Array.isArray(p.loans)?p.loans:[];S.lends=Array.isArray(p.lends)?p.lends:[];S.exp=Array.isArray(p.exp)?p.exp:[];S.demo=false;D=null;bk='';save();msg=['ok','Backup restored: '+n+' records.'];render();scrollTo(0,0)}
function delAll(){var t=$('del_t');if(!t||t.value.trim()!=='DELETE'){grab();msg=['er','Type DELETE exactly to confirm.'];return render()}
  S.rec={};S.snap={};S.demo=false;S.set=Object.assign({},DEF);D=null;bk='';S.adj=[];S.hol=[];S.pre=[];S.skip=[];S.loans=[];S.lends=[];S.exp=[];S.salRx={};S.blood=[];save();msg=['ok','All data deleted.'];render();scrollTo(0,0)}
function demo(){
  if(!confirm('Add demo records for this month? They are not real data.'))return;
  var ym=TODAY.slice(0,7),n=+TODAY.slice(8),ends=['15:30','16:30','17:30','15:30'];
  for(var d=1;d<=n;d++){var ds=ym+'-'+(d<10?'0':'')+d;if(S.rec[ds])continue;if(dow(ds)===+S.set.weekly)continue;
    S.rec[ds]={date:ds,status:'present',start:'07:00',end:ends[d%4],notes:'demo'}}
  if(!S.set.salary)S.set.salary=20000;S.demo=true;D=null;save();msg=['ok','Demo data added.'];render()}
function clearAll(){if(confirm('Delete ALL records and settings in this preview?')){D=null;S.rec={};S.snap={};S.demo=false;S.set=Object.assign({},DEF);save();msg=['ok','Everything cleared.'];render()}}


var BD_CITIES={
  rangpur:{name:'Rangpur',lat:25.7439,lon:89.2752},
  dhaka:{name:'Dhaka',lat:23.8103,lon:90.4125},
  chattogram:{name:'Chattogram',lat:22.3569,lon:91.7832},
  rajshahi:{name:'Rajshahi',lat:24.3745,lon:88.6042},
  sylhet:{name:'Sylhet',lat:24.8949,lon:91.8687},
  khulna:{name:'Khulna',lat:22.8456,lon:89.5403},
  barishal:{name:'Barishal',lat:22.7010,lon:90.3535},
  mymensingh:{name:'Mymensingh',lat:24.7471,lon:90.4203}
};
var nmzOpen=false;
function d2r(d){return d*Math.PI/180}
function r2d(r){return r*180/Math.PI}
function fixA(a,m){a=a-m*Math.floor(a/m);return a<0?a+m:a}
function calcNamaz(ds){
  var ct=BD_CITIES[S.set.namazCity]||BD_CITIES.dhaka,lat=ct.lat,lon=ct.lon,tz=6;
  var p=ds.split('-'),y=+p[0],m=+p[1],d=+p[2];
  if(m<=2){y-=1;m+=12}
  var A=Math.floor(y/100),B=2-A+Math.floor(A/4);
  var jd=Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524.5;
  var D=jd-2451545.0;
  var g=fixA(357.529+0.98560028*D,360);
  var q=fixA(280.459+0.98564736*D,360);
  var L=fixA(q+1.915*Math.sin(d2r(g))+0.020*Math.sin(d2r(2*g)),360);
  var e=23.439-0.00000036*D;
  var RA=r2d(Math.atan2(Math.cos(d2r(e))*Math.sin(d2r(L)),Math.cos(d2r(L))))/15;
  RA=fixA(RA,24);
  var decl=r2d(Math.asin(Math.sin(d2r(e))*Math.sin(d2r(L))));
  var eqt=q/15-RA;
  var dhuhr=12+tz-lon/15-eqt;
  function ha(ang){
    var num=-Math.sin(d2r(ang))-Math.sin(d2r(lat))*Math.sin(d2r(decl));
    var den=Math.cos(d2r(lat))*Math.cos(d2r(decl));
    var v=Math.max(-1,Math.min(1,num/den));
    return r2d(Math.acos(v))/15;
  }
  var asrF=2;
  var asrAng=-r2d(Math.atan(1/(asrF+Math.tan(d2r(Math.abs(lat-decl))))));
  var adj=(+S.set.namazAdj||0)/60;
  var raw=[
    {k:'fajr',n:'Fajr',t:dhuhr-ha(18)+adj},
    {k:'sunrise',n:'Sunrise',t:dhuhr-ha(0.833)+adj,info:true},
    {k:'dhuhr',n:'Dhuhr',t:dhuhr+2/60+adj},
    {k:'asr',n:'Asr',t:dhuhr+ha(asrAng)+adj},
    {k:'maghrib',n:'Maghrib',t:dhuhr+ha(0.833)+adj},
    {k:'isha',n:'Isha',t:dhuhr+ha(18)+adj}
  ];
  var out=raw.map(function(x){
    var tm=Math.round(fixA(x.t,24)*60),hh=Math.floor(tm/60)%24,mm=tm%60;
    var s24=(hh<10?'0':'')+hh+':'+(mm<10?'0':'')+mm;
    return {k:x.k,n:x.n,min:tm,str:m12(s24),info:!!x.info,end:'',endMin:0};
  });
  var em={fajr:1,dhuhr:3,asr:4,maghrib:5,isha:0};
  out.forEach(function(x){if(em[x.k]!==undefined){x.end=out[em[x.k]].str;x.endMin=out[em[x.k]].min}});
  return out;
}
function nextNamaz(){
  var list=calcNamaz(TODAY),nowM=mins(nowT()),pr=list.filter(function(x){return !x.info});
  var cur=null;
  if(nowM>=list[0].min&&nowM<list[1].min)cur=list[0];
  else if(nowM>=list[2].min&&nowM<list[3].min)cur=list[2];
  else if(nowM>=list[3].min&&nowM<list[4].min)cur=list[3];
  else if(nowM>=list[4].min&&nowM<list[5].min)cur=list[4];
  else if(nowM>=list[5].min||nowM<list[0].min)cur=list[5];
  for(var i=0;i<pr.length;i++){if(pr[i].min>nowM)return {item:pr[i],left:pr[i].min-nowM,list:list,cur:cur}}
  return {item:pr[0],left:(1440-nowM)+pr[0].min,list:list,tmr:true,cur:cur};
}
function namazBar(){
  var nx=nextNamaz(),ct=BD_CITIES[S.set.namazCity]||BD_CITIES.dhaka;
  var h=Math.floor(nx.left/60),m=nx.left%60,cd=(h>0?h+'h ':'')+m+'m';
  var sub=nx.cur?('Now: '+nx.cur.n+' till '+nx.cur.end+' · '+ct.name):('Next Namaz · '+ct.name);
  return '<div class="nmz-bar" onclick="openNmz()" role="button" tabindex="0"><div class="nmz-l"><div class="nmz-ic">🕌</div><div><small>'+sub+'</small><b>'+nx.item.n+' · '+nx.item.str+'</b></div></div><div class="nmz-r"><span class="nmz-cd">in '+cd+'</span></div></div>';
}
function openNmz(){nmzOpen=true;render()}
function closeNmz(){nmzOpen=false;render()}
function setNmzCity(c){S.set.namazCity=c;save();render()}
function adjNmz(d){S.set.namazAdj=Math.max(-15,Math.min(15,(+S.set.namazAdj||0)+d));save();render()}
function nmzHtml(){
  if(!nmzOpen)return '';
  var nx=nextNamaz(),ct=BD_CITIES[S.set.namazCity]||BD_CITIES.dhaka;
  var opts=Object.keys(BD_CITIES).map(function(k){return '<option value="'+k+'"'+(k===S.set.namazCity?' selected':'')+'>'+BD_CITIES[k].name+'</option>'}).join('');
  var rows=nx.list.map(function(x){
    var isCur=nx.cur&&x.k===nx.cur.k,on=!x.info&&x.k===nx.item.k&&!nx.tmr;
    return '<div class="nmz-row'+(isCur||on?' on':'')+'"><b>'+x.n+(isCur?' · Now':(on?' · Next':''))+'</b><span>'+x.str+(x.end?'<span class="nmz-end">– '+x.end+'</span>':'')+'</span></div>';
  }).join('');
  var adjV=+S.set.namazAdj||0;
  return '<div class="ov np"><div class="ovh"><button onclick="closeNmz()">‹ Back</button><b>Namaz Times · '+ct.name+'</b><span style="width:56px"></span></div><div class="ovb">'+
    '<p class="note" style="margin:0 0 10px">Daily solar calculation for '+TODAY+'. Times shift automatically every day.</p>'+
    rows+
    '<button type="button" class="s" style="margin:8px 0 4px" onclick="closeNmz();openMasnoon()">📖 Masnoon Dua Library</button><div class="card" style="margin-top:10px"><label>District / City</label><select onchange="setNmzCity(this.value)">'+opts+'</select>'+
    '<label>Local Mosque Adjustment</label><div class="row" style="align-items:center;margin-top:6px"><button class="s" onclick="adjNmz(-1)">−1 min</button><div style="text-align:center;font-weight:700;font-size:15px">'+(adjV>0?'+'+adjV:adjV)+' min</div><button class="s" onclick="adjNmz(1)">+1 min</button></div></div></div></div>';
}

var badgeYM='';
function openBadge(ym){badgeYM=ym||dashYM||TODAY.slice(0,7);render();setTimeout(drawBadgeCanvas,30)}
function closeBadge(){badgeYM='';render()}
function badgeStats(ym){
  var m=month(ym),onTime=0,normDays=0,bestD='',bestOt=0;
  m.list.forEach(function(r){
    var c=calc(r);
    if(c.ot>bestOt){bestOt=c.ot;bestD=r.date}
    if(r.status==='present'&&r.start&&r.end){normDays++;if(c.short<=0)onTime++}
  });
  var pct=normDays>0?Math.round((onTime/normDays)*100):100;
  return {m:m,onTime:onTime,normDays:normDays,pct:pct,bestD:bestD,bestOt:bestOt};
}
function drawBadgeCanvas(){
  var cv=$('bdg_cv');if(!cv||!badgeYM)return;
  var ctx=cv.getContext('2d'),W=900,H=1120;cv.width=W;cv.height=H;
  var st=badgeStats(badgeYM),m=st.m;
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
  ctx.fillText(ymName(badgeYM),64,184);
  if(S.set.name){
    ctx.fillStyle='rgba(255,255,255,0.86)';ctx.font='600 32px system-ui,-apple-system,sans-serif';
    ctx.fillText(S.set.name,64,234);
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
function dlBadge(){
  var cv=$('bdg_cv');if(!cv)return;
  var a=document.createElement('a');a.download='Office_Badge_'+badgeYM+'.png';a.href=cv.toDataURL('image/png');a.click();
  msg=['ok','Badge PNG downloaded.'];render();setTimeout(drawBadgeCanvas,30);
}
function shareBadge(){
  var cv=$('bdg_cv');if(!cv)return;
  var st=badgeStats(badgeYM),txt='Office Badge · '+ymName(badgeYM)+(S.set.name?' ('+S.set.name+')':'')+'\nPresent: '+st.m.present+'d · Worked: '+hrs(st.m.work)+' h · OT: '+hrs(st.m.pot)+' h ('+st.m.otDays+' days) · Punctuality: '+st.pct+'%';
  if(navigator.share&&cv.toBlob){
    cv.toBlob(function(blob){
      try{
        var f=new File([blob],'Office_Badge_'+badgeYM+'.png',{type:'image/png'});
        if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({title:'Monthly Badge',text:txt,files:[f]});return}
      }catch(e){}
      window.open('https://wa.me/?text='+encodeURIComponent(txt),'_blank');
    });
  }else{window.open('https://wa.me/?text='+encodeURIComponent(txt),'_blank')}
}
function bdgHtml(){
  if(!badgeYM)return '';
  return '<div class="ov np"><div class="ovh"><button onclick="closeBadge()">‹ Back</button><b>Monthly Badge</b><span style="width:56px"></span></div><div class="ovb"><div class="bdg-wrap"><canvas id="bdg_cv" class="bdg-cv"></canvas><div class="row" style="width:100%;max-width:380px"><button onclick="dlBadge()">Download PNG</button><button class="s" onclick="shareBadge()">Share</button></div><p class="note" style="text-align:center;margin:0">Privacy-safe card — no salary or money amounts shown.</p></div></div></div>';
}

var _tDash=setInterval(function(){if(!document.hidden&&openRec()&&view==='dash'&&!masOpen&&!bldOpen&&!idOpen&&!qrOpen&&!badgeYM&&!nmzOpen&&!logPop&&!calPop)render()},15000);
function go(v,d){shr='';lvPrint='';pan='';pvOn=false;document.body.className='';if(v!=='set'){D=null;bk='';salPeek=false}view=v;if(d&&d!=='keep'){if(v==='att')attMode='one';editDate=d;syncM(d.slice(0,7))}render();scrollTo(0,0)}
function ensureWeekly(){
 var t=today(),ks=Object.keys(S.rec).filter(function(d){return !S.rec[d].auto}).sort(),from=ks.length?ks[0]:t.slice(0,7)+'-01',d=new Date(from+'T00:00:00Z'),e=new Date(t+'T00:00:00Z'),ch=false;
 if((e-d)/864e5>400)d=new Date(e.getTime()-400*864e5);
 while(d<=e){var ds=d.toISOString().slice(0,10);
  if(dow(ds)===+S.set.weekly&&!S.rec[ds]&&S.skip.indexOf(ds)<0){S.rec[ds]={date:ds,status:'weekly',start:'',end:'',notes:'',auto:true};ch=true}
  d.setUTCDate(d.getUTCDate()+1)}
 if(ch)save()}
function render0(){ensureWeekly();
  document.documentElement.setAttribute('data-theme',S.set.theme);
  $('app').innerHTML=({dash:dash,att:att,cal:cal,rep:rep,money:moneyView,loan:moneyView,exp:expView,set:sets})[view]();
  if(view==='set')upd();$('nav').innerHTML=[['dash','Home','home'],['att','Attendance','att'],['cal','Calendar','cal'],['rep','Reports','rep'],['money','Wallet','wallet'],['set','Settings','set']].map(function(n){return '<button class="'+(view===n[0]?'on':'')+'" onclick="go(\''+n[0]+'\')">'+ic(n[2])+n[1]+'</button>'}).join('')}

var TZS=[
  {id:'bd',lbl:'BD',sub:'Dhaka',tz:'Asia/Dhaka',loc:true},
  {id:'eu',lbl:'Europe',sub:'CET',tz:'Europe/Berlin',loc:false},
  {id:'us',lbl:'USA',sub:'New York',tz:'America/New_York',loc:false}
];
function fmtTZ(tz){
  try{return new Date().toLocaleTimeString('en-US',{timeZone:tz,hour:'numeric',minute:'2-digit',hour12:true})}
  catch(e){return '--:--'}}
function updTZ(){
  var el=$('tzbar');if(!el)return;
  el.innerHTML='<div class="tz-shell"><div class="tz-bar">'+TZS.map(function(z){
    return '<div class="tz-it'+(z.loc?' loc':'')+'"><span class="tz-lbl">'+(z.loc?'<i></i>':'')+z.lbl+'</span><b class="tz-tm">'+fmtTZ(z.tz)+'</b></div>'}).join('')+'</div></div>'+namazBar();
  if(S.set.lang==='bn')tr(el)}
var _tTZ=setInterval(function(){if(!document.hidden)updTZ()},15000);
var _onScroll=function(){
  var el=$('tzbar');if(el)el.style.setProperty('--tzp',Math.min(40,(window.scrollY||0)*0.18)+'px');
  if(view!=='set'||Date.now()<secLock)return;
  var ids=['sec_prof','sec_sal','sec_hrs','sec_wk','sec_late','sec_lv','sec_dua','sec_lock','sec_bk','sec_del'];
  var topEl=document.querySelector('.set-top'),off=(topEl?topEl.getBoundingClientRect().bottom:120)+28,hit=ids[0];
  if((window.innerHeight+(window.scrollY||0))>=(document.documentElement.scrollHeight||0)-20){hit=ids[ids.length-1]}
  else{
    for(var i=0;i<ids.length;i++){
      var sec=$(ids[i]);
      if(sec&&sec.getBoundingClientRect().top<=off)hit=ids[i];
    }
  }
  if(hit&&hit!==setSec)syncSetPill(hit);
};
window.addEventListener('scroll',_onScroll,{passive:true});

function render(){render0();$('toast').innerHTML=lastDel?'<div class="toast np"><span>Record deleted</span><button onclick="undoDel()">Undo</button></div>':'';$('calsheet').innerHTML=((view==='cal'||logPop)?calSheet():'');$('logbox').innerHTML=(logPop?logPopHtml():'');if(S.set.lang==='bn')tr($('logbox'));
$('nmzbox').innerHTML=(nmzOpen?nmzHtml():'');if(S.set.lang==='bn')tr($('nmzbox'));
$('bdgbox').innerHTML=(badgeYM?bdgHtml():'');if(S.set.lang==='bn')tr($('bdgbox'));if(badgeYM)setTimeout(drawBadgeCanvas,20);$('shrbox').innerHTML=(view==='rep'&&pan==='share'?shrBox():'');if(S.set.lang==='bn')tr($('shrbox'));if(view==='rep'&&pan==='share')setTimeout(drawShrCanvas,20);
$('qrbox').innerHTML=(qrOpen?qrHtml():'');if(S.set.lang==='bn')tr($('qrbox'));if(qrOpen)setTimeout(drawQRCard,20);
$('idbox').innerHTML=(idOpen?idHtml():'');if(S.set.lang==='bn')tr($('idbox'));if(idOpen)setTimeout(drawIDCard,20);
var _mov=document.querySelector('#masnoonbox .ovb'),_mst=_mov?_mov.scrollTop:0;if(!masOpen||!_mov||arguments[0]){$('masnoonbox').innerHTML=(masOpen?masnoonHtml():'');if(masOpen&&_mst){var _mov2=document.querySelector('#masnoonbox .ovb');if(_mov2)_mov2.scrollTop=_mst}}
$('bldbox').innerHTML=(bldOpen?bloodHtml():'');if(S.set.lang==='bn')tr($('bldbox'));
$('payqrbox').innerHTML=(payQrOpen?payQrHtml():'');if(S.set.lang==='bn')tr($('payqrbox'));if(payQrOpen)setTimeout(drawPayQRCard,20);$('psbox').innerHTML=(psOn?psHtml():(lnPvOn?lnPvHtml():(pvOn?pvHtml():(expPvOn?expPvHtml():(lvPrint!==''?lvPv():'')))));if(S.set.lang==='bn')tr($('psbox'));if(S.set.lang==='bn'){tr($('app'));tr($('nav'));tr($('toast'));tr($('calsheet'))}updTZ();drawOnb()}

var duaDone=false,duaStep=1,duaManual=false;
var DUA_BBL='<div class="onb-bbl" aria-hidden="true"><span style="left:6%;width:34px;height:34px;--d:11s;--dl:-2s"></span><span style="left:18%;width:54px;height:54px;--d:15s;--dl:-7s"></span><span style="left:32%;width:24px;height:24px;--d:9.5s;--dl:-4s"></span><span style="left:48%;width:44px;height:44px;--d:13s;--dl:-9s"></span><span style="left:64%;width:60px;height:60px;--d:16s;--dl:-6s"></span><span style="left:78%;width:30px;height:30px;--d:12s;--dl:-10s"></span><span style="left:88%;width:46px;height:46px;--d:14s;--dl:-3s"></span></div>';
function drawDua(){
  var el=$('dua');if(!el)return;
  if(duaDone||(!duaManual&&(needOnb()||S.set.duaMode==='off'||(S.set.duaMode==='daily'&&S.set.duaDay===TODAY)))){el.innerHTML='';el.style.display='none';return}
  el.style.display='block';
  var body='';
  if(duaStep===1){
    body='<div class="dua-bis" dir="rtl" lang="ar">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>'+
    '<div class="dua-card">'+
      '<h3 class="dua-ttl">১. ঘুম থেকে ওঠার দোয়া</h3>'+
      '<p class="dua-bn" style="margin:4px 0 4px"><b>আরবি</b></p>'+
      '<div class="dua-ar" dir="rtl" lang="ar">الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ</div>'+
      '<p class="dua-bn"><b>উচ্চারণ:</b> আলহামদু লিল্লাহিল্লাযী আহইয়ানা বা&#39;দা মা আমাতানা ওয়া ইলাইহিন নুশুর।</p>'+
      '<div class="dua-mn" role="button" tabindex="0" onclick="this.classList.toggle(\'open\')"><div class="mn-t"><b>অর্থ:</b> সমস্ত প্রশংসা আল্লাহর, যিনি আমাদের মৃত্যুর (ঘুমের) পর জীবিত করেছেন এবং তাঁর কাছেই আমাদের ফিরে যেতে হবে।</div><span class="mn-h"></span></div>'+
    '</div>'+
    '<div class="dua-card">'+
      '<h3 class="dua-ttl">২. সায়্যিদুল ইস্তেগফার</h3>'+
      '<p class="dua-bn" style="margin:4px 0 4px"><b>আরবি</b></p>'+
      '<div class="dua-ar" dir="rtl" lang="ar">اَللَّهُمَّ أَنْتَ رَبِّىْ لآ إِلهَ إلاَّ أَنْتَ خَلَقْتَنِىْ وَأَنَا عَبْدُكَ وَأَنَا عَلى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوْذُبِكَ مِنْ شَرِّمَا صَنَعْتُ، أبُوْءُ لَكَ بِنِعْمَتِكَ عَلَىَّ وَأَبُوْءُ بِذَنْبِىْ فَاغْفِرْلِىْ، فَإِنَّهُ لاَيَغْفِرُ الذُّنُوْبَ إِلاَّ أَنْتَ</div>'+
      '<p class="dua-bn"><b>উচ্চারণ:</b> আল্লা-হুম্মা আনতা রব্বী লা ইলা-হা ইল্লা আনতা খালাক্বতানী, ওয়া আনা ‘আবদুকা ওয়া আনা ‘আলা ‘আহদিকা ওয়া ওয়া‘দিকা মাসতাত্বা‘তু, আ‘ঊযুবিকা মিন শার্রি মা ছানা‘তু। আবূউ লাকা বিনি‘মাতিকা ‘আলাইয়া ওয়া আবূউ বিযাম্বী ফাগফিরলী ফাইন্নাহূ লা ইয়াগফিরুয্ যুনূবা ইল্লা আনতা।</p>'+
      '<div class="dua-mn" role="button" tabindex="0" onclick="this.classList.toggle(\'open\')"><div class="mn-t"><b>অর্থ:</b> ‘হে আল্লাহ! তুমি আমার পালনকর্তা। তুমি ব্যতীত কোন উপাস্য নেই। তুমি আমাকে সৃষ্টি করেছ। আমি তোমার দাস। আমি আমার সাধ্যমত তোমার নিকটে দেওয়া অঙ্গীকারে ও প্রতিশ্রুতিতে দৃঢ় আছি। আমি আমার কৃতকর্মের অনিষ্ট হ’তে তোমার নিকটে আশ্রয় প্রার্থনা করছি। আমি আমার উপরে তোমার দেওয়া অনুগ্রহকে স্বীকার করছি এবং আমি আমার গোনাহের স্বীকৃতি দিচ্ছি। অতএব তুমি আমাকে ক্ষমা কর। কেননা তুমি ব্যতীত পাপসমূহ ক্ষমা করার কেউ নেই’।</div><span class="mn-h"></span></div>'+
    '</div>'+
    '<div class="dua-act"><button class="dua-pri" onclick="duaNext()">Next →</button></div>';
  }else if(duaStep===2){
    body='<div class="dua-card">'+
      '<h3 class="dua-ttl">৩. দরুদ শরীফ</h3>'+
      '<p class="dua-bn" style="margin:4px 0 4px"><b>আরবি</b></p>'+
      '<div class="dua-ar" dir="rtl" lang="ar">اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ ۩ اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ</div>'+
      '<p class="dua-bn"><b>উচ্চারণ:</b> আল্লাহুম্মা সাল্লি আলা মুহাম্মাদিঁউ ওয়া আলা আলি মুহাম্মাদিন কামা সাল্লাইতা আলা ইবরাহিমা ওয়া আলা আলি ইবরাহিমা ইন্নাকা হামিদুম মাজিদ। আল্লাহুম্মা বারিক আলা মুহাম্মাদিঁউ ওয়া আলা আলি মুহাম্মাদিন কামা বারাকতা আলা ইবরাহিমা ওয়া আলা আলি ইবরাহিমা ইন্নাকা হামিদুম মাজিদ।</p>'+
      '<div class="dua-mn" role="button" tabindex="0" onclick="this.classList.toggle(\'open\')"><div class="mn-t"><b>অর্থ:</b> হে আল্লাহ! আপনি মুহাম্মদ (সা.) এবং তাঁর বংশধরদের ওপর রহমত বর্ষণ করুন, যেভাবে আপনি ইবরাহিম (আ.) এবং তাঁর বংশধরদের ওপর রহমত বর্ষণ করেছিলেন। নিশ্চয়ই আপনি প্রশংসিত ও সম্মানিত। হে আল্লাহ! আপনি মুহাম্মদ (সা.) এবং তাঁর বংশধরদের ওপর বরকত দান করুন, যেভাবে আপনি ইবরাহিম (আ.) এবং তাঁর বংশধরদের ওপর বরকত দান করেছিলেন। নিশ্চয়ই আপনি প্রশংসিত ও সম্মানিত।</div><span class="mn-h"></span></div>'+
    '</div>'+
    '<div class="dua-act"><button class="dua-sec" onclick="duaBack()">← Back</button><button class="dua-pri" onclick="duaNext()">Next →</button></div>';
  }else{
    body='<div class="dua-card">'+
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px"><h3 class="dua-ttl" style="margin:0">৪. আয়াতুল কুরসি</h3><button type="button" class="aud-btn" data-lbl="🔊 তিলাওয়াত" onclick="playMorningAudio(4,\'الله لا إله إلا هو الحي القيوم\',this)">🔊 তিলাওয়াত</button></div>'+
      '<p class="dua-bn" style="margin:4px 0 4px"><b>আরবি</b></p>'+
      '<div class="dua-ar" dir="rtl" lang="ar">اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ</div>'+
      '<p class="dua-bn"><b>উচ্চারণ:</b> আল্লাহু লা ইলাহা ইল্লা হুওয়াল হাইয়্যুল কাইয়ুম। লা তাখুযুহু সিনাতুওঁ ওয়ালা নাউম। লাহু মা ফিস সামাওয়াতি ওয়ামা ফিল আরদ। মান যাল্লাযী ইয়াশফা&#39;উ ইনদাহু ইল্লা বিইযনিহি। ইয়া&#39;লামু মা বাইনা আইদীহিম ওয়ামা খালফাহুম। ওয়ালা ইউহীতূনা বিশাইইম মিন ইলমিহী ইল্লা বিমা শাআ। ওয়াসি&#39;আ কুরসিয়্যুহুছ সামাওয়াতি ওয়াল আরদা। ওয়ালা ইয়াঊদুহু হিফজুহুমা। ওয়া হুওয়াল আলিয়্যুল আজীম।</p>'+
      '<div class="dua-mn" role="button" tabindex="0" onclick="this.classList.toggle(\'open\')"><div class="mn-t"><b>অর্থ:</b> আল্লাহ ছাড়া অন্য কোনো উপাস্য নেই, তিনি জীবিত, সবকিছুর ধারক। তাঁকে তন্দ্রাও স্পর্শ করতে পারে না এবং নিদ্রাও নয়। আসমান ও জমিনে যা কিছু রয়েছে, সবই তাঁর। কে আছে এমন যে সুপারিশ করবে তাঁর কাছে তাঁর অনুমতি ছাড়া? দৃষ্টির সামনে কিংবা পেছনে যা কিছু রয়েছে, সে সবই তিনি জানেন। তাঁর জ্ঞানসীমা থেকে তারা কোনো কিছুকেই পরিবেষ্টিত করতে পারে না, কিন্তু যতটুকু তিনি ইচ্ছা করেন। তাঁর কুরসি (সিংহাসন) সমস্ত আসমান ও জমিনকে পরিবেষ্টিত করে আছে। আর সেগুলোকে ধারণ করা তাঁর পক্ষে কঠিন নয়। তিনিই সর্বোচ্চ এবং সর্বাপেক্ষা মহান।</div><span class="mn-h"></span></div>'+
    '</div>'+
    '<div class="dua-act"><button class="dua-sec" onclick="duaBack()">← Back</button><button class="dua-pri" onclick="duaFinish()">Finish ✓</button></div>';
  }
  el.innerHTML='<div class="dua-ov" id="dua_ov">'+DUA_BBL+'<div class="dua-c"><div class="dua-top"><span class="dua-step">ধাপ '+(duaStep===1?'১ / ৩':duaStep===2?'২ / ৩':'৩ / ৩')+'</span><div class="dua-dots"><i class="'+(duaStep===1?'on':'')+'"></i><i class="'+(duaStep===2?'on':'')+'"></i><i class="'+(duaStep===3?'on':'')+'"></i></div><div style="display:flex;align-items:center;gap:6px"><button class="dua-skip dua-lib" onclick="duaToMasnoon()">সব দোয়া</button><button class="dua-skip" onclick="duaFinish()">Skip</button></div></div>'+body+'</div></div>';
  var ov=$('dua_ov');if(ov)ov.scrollTop=0}
function duaNext(){if(duaStep<3){duaStep++;drawDua()}}
function duaBack(){if(duaStep>1){duaStep--;drawDua()}}
function duaFinish(){stopDuaAudio();duaDone=true;duaManual=false;if(S.set.duaMode==='daily'){S.set.duaDay=TODAY;save()}drawDua();go('dash')}
function openDua(){duaStep=1;duaDone=false;duaManual=true;drawDua()}
function duaToMasnoon(){duaDone=true;duaManual=false;drawDua();openMasnoon()}
function setDuaMode(m){grab();S.set.duaMode=m;if(m!=='daily')S.set.duaDay='';save();render()}

S.set.hideSal=true;locked=!!S.lock;render();drawLock();drawDua();
var _onVis=function(){if(document.hidden){hidAt=Date.now()}else if(S.lock&&hidAt&&Date.now()-hidAt>30000){locked=true;pinIn='';lkMsg='';drawLock()}};
document.addEventListener('visibilitychange',_onVis);

  (window as unknown as Record<string, unknown>).$ = $;
  (window as unknown as Record<string, unknown>).K = K;
  (window as unknown as Record<string, unknown>).M = M;
  (window as unknown as Record<string, unknown>).activePayNo = activePayNo;
  (window as unknown as Record<string, unknown>).addAdj = addAdj;
  (window as unknown as Record<string, unknown>).addBlood = addBlood;
  (window as unknown as Record<string, unknown>).addExp = addExp;
  (window as unknown as Record<string, unknown>).addHol = addHol;
  (window as unknown as Record<string, unknown>).addLend = addLend;
  (window as unknown as Record<string, unknown>).addLendPay = addLendPay;
  (window as unknown as Record<string, unknown>).addLoan = addLoan;
  (window as unknown as Record<string, unknown>).addLoanPay = addLoanPay;
  (window as unknown as Record<string, unknown>).addNat = addNat;
  (window as unknown as Record<string, unknown>).addPre = addPre;
  (window as unknown as Record<string, unknown>).adjCard = adjCard;
  (window as unknown as Record<string, unknown>).adjNmz = adjNmz;
  (window as unknown as Record<string, unknown>).adjSum = adjSum;
  (window as unknown as Record<string, unknown>).applyPre = applyPre;
  (window as unknown as Record<string, unknown>).att = att;
  (window as unknown as Record<string, unknown>).attBar = attBar;
  (window as unknown as Record<string, unknown>).attMonth = attMonth;
  (window as unknown as Record<string, unknown>).badgeStats = badgeStats;
  (window as unknown as Record<string, unknown>).bdgHtml = bdgHtml;
  (window as unknown as Record<string, unknown>).bkApplyJson = bkApplyJson;
  (window as unknown as Record<string, unknown>).bkBox = bkBox;
  (window as unknown as Record<string, unknown>).bkDown = bkDown;
  (window as unknown as Record<string, unknown>).bkE = bkE;
  (window as unknown as Record<string, unknown>).bkI = bkI;
  (window as unknown as Record<string, unknown>).bkUpload = bkUpload;
  (window as unknown as Record<string, unknown>).bloodHtml = bloodHtml;
  (window as unknown as Record<string, unknown>).bn = bn;
  (window as unknown as Record<string, unknown>).bulkAdd = bulkAdd;
  (window as unknown as Record<string, unknown>).bulkCard = bulkCard;
  (window as unknown as Record<string, unknown>).cal = cal;
  (window as unknown as Record<string, unknown>).calClose = calClose;
  (window as unknown as Record<string, unknown>).calDelRec = calDelRec;
  (window as unknown as Record<string, unknown>).calEdit = calEdit;
  (window as unknown as Record<string, unknown>).calPick = calPick;
  (window as unknown as Record<string, unknown>).calQuickLeave = calQuickLeave;
  (window as unknown as Record<string, unknown>).calSaveRec = calSaveRec;
  (window as unknown as Record<string, unknown>).calSheet = calSheet;
  (window as unknown as Record<string, unknown>).calStChg = calStChg;
  (window as unknown as Record<string, unknown>).calSum = calSum;
  (window as unknown as Record<string, unknown>).calc = calc;
  (window as unknown as Record<string, unknown>).calcNamaz = calcNamaz;
  (window as unknown as Record<string, unknown>).calcSetH = calcSetH;
  (window as unknown as Record<string, unknown>).calcUpd = calcUpd;
  (window as unknown as Record<string, unknown>).cfNo = cfNo;
  (window as unknown as Record<string, unknown>).cfYes = cfYes;
  (window as unknown as Record<string, unknown>).ci = ci;
  (window as unknown as Record<string, unknown>).ciAt = ciAt;
  (window as unknown as Record<string, unknown>).clearAll = clearAll;
  (window as unknown as Record<string, unknown>).closeBadge = closeBadge;
  (window as unknown as Record<string, unknown>).closeBlood = closeBlood;
  (window as unknown as Record<string, unknown>).closeCalc = closeCalc;
  (window as unknown as Record<string, unknown>).closeExpPv = closeExpPv;
  (window as unknown as Record<string, unknown>).closeIDCard = closeIDCard;
  (window as unknown as Record<string, unknown>).closeLnPv = closeLnPv;
  (window as unknown as Record<string, unknown>).closeLogPop = closeLogPop;
  (window as unknown as Record<string, unknown>).closeMasnoon = closeMasnoon;
  (window as unknown as Record<string, unknown>).closeNmz = closeNmz;
  (window as unknown as Record<string, unknown>).closePayQR = closePayQR;
  (window as unknown as Record<string, unknown>).closePs = closePs;
  (window as unknown as Record<string, unknown>).closePv = closePv;
  (window as unknown as Record<string, unknown>).closeQR = closeQR;
  (window as unknown as Record<string, unknown>).closeShr = closeShr;
  (window as unknown as Record<string, unknown>).cmpCard = cmpCard;
  (window as unknown as Record<string, unknown>).co = co;
  (window as unknown as Record<string, unknown>).copyMsg = copyMsg;
  (window as unknown as Record<string, unknown>).copyPayNum = copyPayNum;
  (window as unknown as Record<string, unknown>).copyPrev = copyPrev;
  (window as unknown as Record<string, unknown>).copyShr = copyShr;
  (window as unknown as Record<string, unknown>).csvBox = csvBox;
  (window as unknown as Record<string, unknown>).d2r = d2r;
  (window as unknown as Record<string, unknown>).dash = dash;
  (window as unknown as Record<string, unknown>).dashNow = dashNow;
  (window as unknown as Record<string, unknown>).dashTo = dashTo;
  (window as unknown as Record<string, unknown>).delAdj = delAdj;
  (window as unknown as Record<string, unknown>).delAll = delAll;
  (window as unknown as Record<string, unknown>).delBlood = delBlood;
  (window as unknown as Record<string, unknown>).delExp = delExp;
  (window as unknown as Record<string, unknown>).delHol = delHol;
  (window as unknown as Record<string, unknown>).delLend = delLend;
  (window as unknown as Record<string, unknown>).delLendPay = delLendPay;
  (window as unknown as Record<string, unknown>).delLoan = delLoan;
  (window as unknown as Record<string, unknown>).delLoanPay = delLoanPay;
  (window as unknown as Record<string, unknown>).delPre = delPre;
  (window as unknown as Record<string, unknown>).delRec = delRec;
  (window as unknown as Record<string, unknown>).demo = demo;
  (window as unknown as Record<string, unknown>).dlBadge = dlBadge;
  (window as unknown as Record<string, unknown>).dlBlob = dlBlob;
  (window as unknown as Record<string, unknown>).dlIDCard = dlIDCard;
  (window as unknown as Record<string, unknown>).dlPayQR = dlPayQR;
  (window as unknown as Record<string, unknown>).dlQR = dlQR;
  (window as unknown as Record<string, unknown>).dlShrCard = dlShrCard;
  (window as unknown as Record<string, unknown>).doPrint = doPrint;
  (window as unknown as Record<string, unknown>).dow = dow;
  (window as unknown as Record<string, unknown>).drawBadgeCanvas = drawBadgeCanvas;
  (window as unknown as Record<string, unknown>).drawCalc = drawCalc;
  (window as unknown as Record<string, unknown>).drawCf = drawCf;
  (window as unknown as Record<string, unknown>).drawDua = drawDua;
  (window as unknown as Record<string, unknown>).drawIDBarcode = drawIDBarcode;
  (window as unknown as Record<string, unknown>).drawIDCard = drawIDCard;
  (window as unknown as Record<string, unknown>).drawLock = drawLock;
  (window as unknown as Record<string, unknown>).drawOnb = drawOnb;
  (window as unknown as Record<string, unknown>).drawPayQRCard = drawPayQRCard;
  (window as unknown as Record<string, unknown>).drawQRCard = drawQRCard;
  (window as unknown as Record<string, unknown>).drawShrCanvas = drawShrCanvas;
  (window as unknown as Record<string, unknown>).duaBack = duaBack;
  (window as unknown as Record<string, unknown>).duaFinish = duaFinish;
  (window as unknown as Record<string, unknown>).duaNext = duaNext;
  (window as unknown as Record<string, unknown>).duaToMasnoon = duaToMasnoon;
  (window as unknown as Record<string, unknown>).ed = ed;
  (window as unknown as Record<string, unknown>).ed2 = ed2;
  (window as unknown as Record<string, unknown>).ensureWeekly = ensureWeekly;
  (window as unknown as Record<string, unknown>).esc = esc;
  (window as unknown as Record<string, unknown>).ewCard = ewCard;
  (window as unknown as Record<string, unknown>).expHomeCard = expHomeCard;
  (window as unknown as Record<string, unknown>).expInfo = expInfo;
  (window as unknown as Record<string, unknown>).expMonthIncome = expMonthIncome;
  (window as unknown as Record<string, unknown>).expPvHtml = expPvHtml;
  (window as unknown as Record<string, unknown>).expSum = expSum;
  (window as unknown as Record<string, unknown>).expView = expView;
  (window as unknown as Record<string, unknown>).expXlsx = expXlsx;
  (window as unknown as Record<string, unknown>).expYearSum = expYearSum;
  (window as unknown as Record<string, unknown>).fixA = fixA;
  (window as unknown as Record<string, unknown>).fixAllEnd = fixAllEnd;
  (window as unknown as Record<string, unknown>).fixInc = fixInc;
  (window as unknown as Record<string, unknown>).flash = flash;
  (window as unknown as Record<string, unknown>).flipIDSide = flipIDSide;
  (window as unknown as Record<string, unknown>).fmtTZ = fmtTZ;
  (window as unknown as Record<string, unknown>).forgotPin = forgotPin;
  (window as unknown as Record<string, unknown>).go = go;
  (window as unknown as Record<string, unknown>).grab = grab;
  (window as unknown as Record<string, unknown>).greet = greet;
  (window as unknown as Record<string, unknown>).holCard = holCard;
  (window as unknown as Record<string, unknown>).holName = holName;
  (window as unknown as Record<string, unknown>).holSort = holSort;
  (window as unknown as Record<string, unknown>).hp = hp;
  (window as unknown as Record<string, unknown>).hrs = hrs;
  (window as unknown as Record<string, unknown>).ic = ic;
  (window as unknown as Record<string, unknown>).idHtml = idHtml;
  (window as unknown as Record<string, unknown>).impApply = impApply;
  (window as unknown as Record<string, unknown>).impCard = impCard;
  (window as unknown as Record<string, unknown>).impClear = impClear;
  (window as unknown as Record<string, unknown>).impCsvGrid = impCsvGrid;
  (window as unknown as Record<string, unknown>).impDetectPaste = impDetectPaste;
  (window as unknown as Record<string, unknown>).impDetectStatus = impDetectStatus;
  (window as unknown as Record<string, unknown>).impDetectYM = impDetectYM;
  (window as unknown as Record<string, unknown>).impEdit = impEdit;
  (window as unknown as Record<string, unknown>).impExcelDate = impExcelDate;
  (window as unknown as Record<string, unknown>).impExtractTimes = impExtractTimes;
  (window as unknown as Record<string, unknown>).impFile = impFile;
  (window as unknown as Record<string, unknown>).impFiles = impFiles;
  (window as unknown as Record<string, unknown>).impFinalize = impFinalize;
  (window as unknown as Record<string, unknown>).impGroupWords = impGroupWords;
  (window as unknown as Record<string, unknown>).impIsRedHex = impIsRedHex;
  (window as unknown as Record<string, unknown>).impIsSummary = impIsSummary;
  (window as unknown as Record<string, unknown>).impLineHasRed = impLineHasRed;
  (window as unknown as Record<string, unknown>).impLoadScript = impLoadScript;
  (window as unknown as Record<string, unknown>).impNormTime = impNormTime;
  (window as unknown as Record<string, unknown>).impNormYear = impNormYear;
  (window as unknown as Record<string, unknown>).impOneFile = impOneFile;
  (window as unknown as Record<string, unknown>).impPad = impPad;
  (window as unknown as Record<string, unknown>).impParseCSV = impParseCSV;
  (window as unknown as Record<string, unknown>).impParseDate = impParseDate;
  (window as unknown as Record<string, unknown>).impParseRows = impParseRows;
  (window as unknown as Record<string, unknown>).impParseRowsInto = impParseRowsInto;
  (window as unknown as Record<string, unknown>).impParseText = impParseText;
  (window as unknown as Record<string, unknown>).impParseTextInto = impParseTextInto;
  (window as unknown as Record<string, unknown>).impPreprocessImg = impPreprocessImg;
  (window as unknown as Record<string, unknown>).impProg = impProg;
  (window as unknown as Record<string, unknown>).impSetYM = impSetYM;
  (window as unknown as Record<string, unknown>).impSheetRedRows = impSheetRedRows;
  (window as unknown as Record<string, unknown>).inc = inc;
  (window as unknown as Record<string, unknown>).incList = incList;
  (window as unknown as Record<string, unknown>).incWarn = incWarn;
  (window as unknown as Record<string, unknown>).instCard = instCard;
  (window as unknown as Record<string, unknown>).isSetDirty = isSetDirty;
  (window as unknown as Record<string, unknown>).jumpLoanEdit = jumpLoanEdit;
  (window as unknown as Record<string, unknown>).jumpSec = jumpSec;
  (window as unknown as Record<string, unknown>).key = key;
  (window as unknown as Record<string, unknown>).lateCard = lateCard;
  (window as unknown as Record<string, unknown>).leg = leg;
  (window as unknown as Record<string, unknown>).lendCard = lendCard;
  (window as unknown as Record<string, unknown>).lendView = lendView;
  (window as unknown as Record<string, unknown>).liveOT = liveOT;
  (window as unknown as Record<string, unknown>).lnPvHtml = lnPvHtml;
  (window as unknown as Record<string, unknown>).loanCard = loanCard;
  (window as unknown as Record<string, unknown>).loanDed = loanDed;
  (window as unknown as Record<string, unknown>).loanPaidSum = loanPaidSum;
  (window as unknown as Record<string, unknown>).loanView = loanView;
  (window as unknown as Record<string, unknown>).lockCard = lockCard;
  (window as unknown as Record<string, unknown>).lockHtml = lockHtml;
  (window as unknown as Record<string, unknown>).logPopEdit = logPopEdit;
  (window as unknown as Record<string, unknown>).logPopHtml = logPopHtml;
  (window as unknown as Record<string, unknown>).logoutGmail = logoutGmail;
  (window as unknown as Record<string, unknown>).lvBalCard = lvBalCard;
  (window as unknown as Record<string, unknown>).lvClosePrint = lvClosePrint;
  (window as unknown as Record<string, unknown>).lvDoPrint = lvDoPrint;
  (window as unknown as Record<string, unknown>).lvModal = lvModal;
  (window as unknown as Record<string, unknown>).lvPv = lvPv;
  (window as unknown as Record<string, unknown>).lvTools = lvTools;
  (window as unknown as Record<string, unknown>).lvUsedY = lvUsedY;
  (window as unknown as Record<string, unknown>).lvYear = lvYear;
  (window as unknown as Record<string, unknown>).m12 = m12;
  (window as unknown as Record<string, unknown>).maskAcct = maskAcct;
  (window as unknown as Record<string, unknown>).masnoonHtml = masnoonHtml;
  (window as unknown as Record<string, unknown>).mins = mins;
  (window as unknown as Record<string, unknown>).money = money;
  (window as unknown as Record<string, unknown>).moneyMenu = moneyMenu;
  (window as unknown as Record<string, unknown>).moneyView = moneyView;
  (window as unknown as Record<string, unknown>).month = month;
  (window as unknown as Record<string, unknown>).namazBar = namazBar;
  (window as unknown as Record<string, unknown>).needOnb = needOnb;
  (window as unknown as Record<string, unknown>).nextNamaz = nextNamaz;
  (window as unknown as Record<string, unknown>).nmzHtml = nmzHtml;
  (window as unknown as Record<string, unknown>).nowT = nowT;
  (window as unknown as Record<string, unknown>).numWords = numWords;
  (window as unknown as Record<string, unknown>).obGmailGo = obGmailGo;
  (window as unknown as Record<string, unknown>).obGrab = obGrab;
  (window as unknown as Record<string, unknown>).obSave = obSave;
  (window as unknown as Record<string, unknown>).obSkip = obSkip;
  (window as unknown as Record<string, unknown>).obStart = obStart;
  (window as unknown as Record<string, unknown>).obToggleG = obToggleG;
  (window as unknown as Record<string, unknown>).offPin = offPin;
  (window as unknown as Record<string, unknown>).onIDPhoto = onIDPhoto;
  (window as unknown as Record<string, unknown>).onSetInput = onSetInput;
  (window as unknown as Record<string, unknown>).openBadge = openBadge;
  (window as unknown as Record<string, unknown>).openBlood = openBlood;
  (window as unknown as Record<string, unknown>).openCalc = openCalc;
  (window as unknown as Record<string, unknown>).openDua = openDua;
  (window as unknown as Record<string, unknown>).openExp = openExp;
  (window as unknown as Record<string, unknown>).openExpPv = openExpPv;
  (window as unknown as Record<string, unknown>).openIDCard = openIDCard;
  (window as unknown as Record<string, unknown>).openLnPv = openLnPv;
  (window as unknown as Record<string, unknown>).openLogPop = openLogPop;
  (window as unknown as Record<string, unknown>).openMasnoon = openMasnoon;
  (window as unknown as Record<string, unknown>).openNmz = openNmz;
  (window as unknown as Record<string, unknown>).openPayQR = openPayQR;
  (window as unknown as Record<string, unknown>).openPs = openPs;
  (window as unknown as Record<string, unknown>).openPv = openPv;
  (window as unknown as Record<string, unknown>).openQR = openQR;
  (window as unknown as Record<string, unknown>).openRec = openRec;
  (window as unknown as Record<string, unknown>).openRep = openRep;
  (window as unknown as Record<string, unknown>).otChartM = otChartM;
  (window as unknown as Record<string, unknown>).otChartY = otChartY;
  (window as unknown as Record<string, unknown>).otGoalCard = otGoalCard;
  (window as unknown as Record<string, unknown>).paintIDBack = paintIDBack;
  (window as unknown as Record<string, unknown>).paintIDCard = paintIDCard;
  (window as unknown as Record<string, unknown>).paintIDClassicBack = paintIDClassicBack;
  (window as unknown as Record<string, unknown>).paintIDClassicFront = paintIDClassicFront;
  (window as unknown as Record<string, unknown>).paintIDProBack = paintIDProBack;
  (window as unknown as Record<string, unknown>).paintIDProFront = paintIDProFront;
  (window as unknown as Record<string, unknown>).payQRText = payQRText;
  (window as unknown as Record<string, unknown>).payQrHtml = payQrHtml;
  (window as unknown as Record<string, unknown>).pdel = pdel;
  (window as unknown as Record<string, unknown>).pick = pick;
  (window as unknown as Record<string, unknown>).pk = pk;
  (window as unknown as Record<string, unknown>).playDuaAudio = playDuaAudio;
  (window as unknown as Record<string, unknown>).playMorningAudio = playMorningAudio;
  (window as unknown as Record<string, unknown>).playQariUrl = playQariUrl;
  (window as unknown as Record<string, unknown>).pm = pm;
  (window as unknown as Record<string, unknown>).presetCard = presetCard;
  (window as unknown as Record<string, unknown>).presets = presets;
  (window as unknown as Record<string, unknown>).prevRec = prevRec;
  (window as unknown as Record<string, unknown>).psHtml = psHtml;
  (window as unknown as Record<string, unknown>).pvHtml = pvHtml;
  (window as unknown as Record<string, unknown>).qc = qc;
  (window as unknown as Record<string, unknown>).qrHtml = qrHtml;
  (window as unknown as Record<string, unknown>).qrMatrix = qrMatrix;
  (window as unknown as Record<string, unknown>).qrVCard = qrVCard;
  (window as unknown as Record<string, unknown>).quick = quick;
  (window as unknown as Record<string, unknown>).r2d = r2d;
  (window as unknown as Record<string, unknown>).rate = rate;
  (window as unknown as Record<string, unknown>).render = render;
  (window as unknown as Record<string, unknown>).render0 = render0;
  (window as unknown as Record<string, unknown>).rep = rep;
  (window as unknown as Record<string, unknown>).repText = repText;
  (window as unknown as Record<string, unknown>).restoreBk = restoreBk;
  (window as unknown as Record<string, unknown>).rmIDPhoto = rmIDPhoto;
  (window as unknown as Record<string, unknown>).save = save;
  (window as unknown as Record<string, unknown>).saveBtnHtml = saveBtnHtml;
  (window as unknown as Record<string, unknown>).saveEditExp = saveEditExp;
  (window as unknown as Record<string, unknown>).saveEditLend = saveEditLend;
  (window as unknown as Record<string, unknown>).saveEditLendPay = saveEditLendPay;
  (window as unknown as Record<string, unknown>).saveEditLoan = saveEditLoan;
  (window as unknown as Record<string, unknown>).saveEditPay = saveEditPay;
  (window as unknown as Record<string, unknown>).saveIDFields = saveIDFields;
  (window as unknown as Record<string, unknown>).saveLiveIn = saveLiveIn;
  (window as unknown as Record<string, unknown>).saveOtgInline = saveOtgInline;
  (window as unknown as Record<string, unknown>).savePayQRFields = savePayQRFields;
  (window as unknown as Record<string, unknown>).saveQRFields = saveQRFields;
  (window as unknown as Record<string, unknown>).saveRec = saveRec;
  (window as unknown as Record<string, unknown>).saveSet = saveSet;
  (window as unknown as Record<string, unknown>).seg = seg;
  (window as unknown as Record<string, unknown>).setAtt = setAtt;
  (window as unknown as Record<string, unknown>).setDuaMode = setDuaMode;
  (window as unknown as Record<string, unknown>).setExpMode = setExpMode;
  (window as unknown as Record<string, unknown>).setIDSide = setIDSide;
  (window as unknown as Record<string, unknown>).setIDTpl = setIDTpl;
  (window as unknown as Record<string, unknown>).setLang = setLang;
  (window as unknown as Record<string, unknown>).setLoanTab = setLoanTab;
  (window as unknown as Record<string, unknown>).setMasCat = setMasCat;
  (window as unknown as Record<string, unknown>).setMasPage = setMasPage;
  (window as unknown as Record<string, unknown>).setMode = setMode;
  (window as unknown as Record<string, unknown>).setMoneyTab = setMoneyTab;
  (window as unknown as Record<string, unknown>).setNmzCity = setNmzCity;
  (window as unknown as Record<string, unknown>).setPayQRMt = setPayQRMt;
  (window as unknown as Record<string, unknown>).setPayRule = setPayRule;
  (window as unknown as Record<string, unknown>).setPin = setPin;
  (window as unknown as Record<string, unknown>).setPsMode = setPsMode;
  (window as unknown as Record<string, unknown>).setYM = setYM;
  (window as unknown as Record<string, unknown>).sets = sets;
  (window as unknown as Record<string, unknown>).shareBadge = shareBadge;
  (window as unknown as Record<string, unknown>).sharePayCard = sharePayCard;
  (window as unknown as Record<string, unknown>).shareRep = shareRep;
  (window as unknown as Record<string, unknown>).shareShrCard = shareShrCard;
  (window as unknown as Record<string, unknown>).showCsv = showCsv;
  (window as unknown as Record<string, unknown>).shrBox = shrBox;
  (window as unknown as Record<string, unknown>).snapFor = snapFor;
  (window as unknown as Record<string, unknown>).stat = stat;
  (window as unknown as Record<string, unknown>).stl = stl;
  (window as unknown as Record<string, unknown>).stopDuaAudio = stopDuaAudio;
  (window as unknown as Record<string, unknown>).syncM = syncM;
  (window as unknown as Record<string, unknown>).syncSaveBtn = syncSaveBtn;
  (window as unknown as Record<string, unknown>).syncSetPill = syncSetPill;
  (window as unknown as Record<string, unknown>).tbl = tbl;
  (window as unknown as Record<string, unknown>).tgl = tgl;
  (window as unknown as Record<string, unknown>).today = today;
  (window as unknown as Record<string, unknown>).togLend = togLend;
  (window as unknown as Record<string, unknown>).togLoan = togLoan;
  (window as unknown as Record<string, unknown>).togMasOr = togMasOr;
  (window as unknown as Record<string, unknown>).toggleHideSal = toggleHideSal;
  (window as unknown as Record<string, unknown>).toggleLv = toggleLv;
  (window as unknown as Record<string, unknown>).toggleOtgEdit = toggleOtgEdit;
  (window as unknown as Record<string, unknown>).togglePayMask = togglePayMask;
  (window as unknown as Record<string, unknown>).toggleSalPeek = toggleSalPeek;
  (window as unknown as Record<string, unknown>).toggleTheme = toggleTheme;
  (window as unknown as Record<string, unknown>).tr = tr;
  (window as unknown as Record<string, unknown>).trs = trs;
  (window as unknown as Record<string, unknown>).undoDel = undoDel;
  (window as unknown as Record<string, unknown>).upd = upd;
  (window as unknown as Record<string, unknown>).updTZ = updTZ;
  (window as unknown as Record<string, unknown>).useEnd = useEnd;
  (window as unknown as Record<string, unknown>).ymAdd = ymAdd;
  (window as unknown as Record<string, unknown>).ymName = ymName;
  (window as unknown as Record<string, unknown>).yr = yr;

  Object.defineProperties(window, {
    KEY: { get() { return KEY; }, set(val) { KEY = val; }, configurable: true },
    DAYS: { get() { return DAYS; }, set(val) { DAYS = val; }, configurable: true },
    DEF: { get() { return DEF; }, set(val) { DEF = val; }, configurable: true },
    S: { get() { return S; }, set(val) { S = val; }, configurable: true },
    view: { get() { return view; }, set(val) { view = val; }, configurable: true },
    editDate: { get() { return editDate; }, set(val) { editDate = val; }, configurable: true },
    calYM: { get() { return calYM; }, set(val) { calYM = val; }, configurable: true },
    repYM: { get() { return repYM; }, set(val) { repYM = val; }, configurable: true },
    msg: { get() { return msg; }, set(val) { msg = val; }, configurable: true },
    flt: { get() { return flt; }, set(val) { flt = val; }, configurable: true },
    q: { get() { return q; }, set(val) { q = val; }, configurable: true },
    csv: { get() { return csv; }, set(val) { csv = val; }, configurable: true },
    TODAY: { get() { return TODAY; }, set(val) { TODAY = val; }, configurable: true },
    more: { get() { return more; }, set(val) { more = val; }, configurable: true },
    rmore: { get() { return rmore; }, set(val) { rmore = val; }, configurable: true },
    IC: { get() { return IC; }, set(val) { IC = val; }, configurable: true },
    ciPick: { get() { return ciPick; }, set(val) { ciPick = val; }, configurable: true },
    editInOpen: { get() { return editInOpen; }, set(val) { editInOpen = val; }, configurable: true },
    dashYM: { get() { return dashYM; }, set(val) { dashYM = val; }, configurable: true },
    dashAll: { get() { return dashAll; }, set(val) { dashAll = val; }, configurable: true },
    attMode: { get() { return attMode; }, set(val) { attMode = val; }, configurable: true },
    logPop: { get() { return logPop; }, set(val) { logPop = val; }, configurable: true },
    logPopYM: { get() { return logPopYM; }, set(val) { logPopYM = val; }, configurable: true },
    masOpen: { get() { return masOpen; }, set(val) { masOpen = val; }, configurable: true },
    masCat: { get() { return masCat; }, set(val) { masCat = val; }, configurable: true },
    masPage: { get() { return masPage; }, set(val) { masPage = val; }, configurable: true },
    masExp: { get() { return masExp; }, set(val) { masExp = val; }, configurable: true },
    MAS_DUAS: { get() { return MAS_DUAS; }, set(val) { MAS_DUAS = val; }, configurable: true },
    QARI_AUD: { get() { return QARI_AUD; }, set(val) { QARI_AUD = val; }, configurable: true },
    audPlayId: { get() { return audPlayId; }, set(val) { audPlayId = val; }, configurable: true },
    audEl: { get() { return audEl; }, set(val) { audEl = val; }, configurable: true },
    bldOpen: { get() { return bldOpen; }, set(val) { bldOpen = val; }, configurable: true },
    idOpen: { get() { return idOpen; }, set(val) { idOpen = val; }, configurable: true },
    idImgCache: { get() { return idImgCache; }, set(val) { idImgCache = val; }, configurable: true },
    idSide: { get() { return idSide; }, set(val) { idSide = val; }, configurable: true },
    idFlipping: { get() { return idFlipping; }, set(val) { idFlipping = val; }, configurable: true },
    payQrOpen: { get() { return payQrOpen; }, set(val) { payQrOpen = val; }, configurable: true },
    qrOpen: { get() { return qrOpen; }, set(val) { qrOpen = val; }, configurable: true },
    otgEdit: { get() { return otgEdit; }, set(val) { otgEdit = val; }, configurable: true },
    calPop: { get() { return calPop; }, set(val) { calPop = val; }, configurable: true },
    calEditMode: { get() { return calEditMode; }, set(val) { calEditMode = val; }, configurable: true },
    D: { get() { return D; }, set(val) { D = val; }, configurable: true },
    setSavedFlash: { get() { return setSavedFlash; }, set(val) { setSavedFlash = val; }, configurable: true },
    setSavedT: { get() { return setSavedT; }, set(val) { setSavedT = val; }, configurable: true },
    setSec: { get() { return setSec; }, set(val) { setSec = val; }, configurable: true },
    salPeek: { get() { return salPeek; }, set(val) { salPeek = val; }, configurable: true },
    secLock: { get() { return secLock; }, set(val) { secLock = val; }, configurable: true },
    bk: { get() { return bk; }, set(val) { bk = val; }, configurable: true },
    bulkOpen: { get() { return bulkOpen; }, set(val) { bulkOpen = val; }, configurable: true },
    lvOpen: { get() { return lvOpen; }, set(val) { lvOpen = val; }, configurable: true },
    MON: { get() { return MON; }, set(val) { MON = val; }, configurable: true },
    repMode: { get() { return repMode; }, set(val) { repMode = val; }, configurable: true },
    repY: { get() { return repY; }, set(val) { repY = val; }, configurable: true },
    shr: { get() { return shr; }, set(val) { shr = val; }, configurable: true },
    pan: { get() { return pan; }, set(val) { pan = val; }, configurable: true },
    pvOn: { get() { return pvOn; }, set(val) { pvOn = val; }, configurable: true },
    psOn: { get() { return psOn; }, set(val) { psOn = val; }, configurable: true },
    lnPvOn: { get() { return lnPvOn; }, set(val) { lnPvOn = val; }, configurable: true },
    lvPrint: { get() { return lvPrint; }, set(val) { lvPrint = val; }, configurable: true },
    lvY: { get() { return lvY; }, set(val) { lvY = val; }, configurable: true },
    MONF: { get() { return MONF; }, set(val) { MONF = val; }, configurable: true },
    DAYF: { get() { return DAYF; }, set(val) { DAYF = val; }, configurable: true },
    psMode: { get() { return psMode; }, set(val) { psMode = val; }, configurable: true },
    lastDel: { get() { return lastDel; }, set(val) { lastDel = val; }, configurable: true },
    delT: { get() { return delT; }, set(val) { delT = val; }, configurable: true },
    locked: { get() { return locked; }, set(val) { locked = val; }, configurable: true },
    pinIn: { get() { return pinIn; }, set(val) { pinIn = val; }, configurable: true },
    lkMsg: { get() { return lkMsg; }, set(val) { lkMsg = val; }, configurable: true },
    hidAt: { get() { return hidAt; }, set(val) { hidAt = val; }, configurable: true },
    OB: { get() { return OB; }, set(val) { OB = val; }, configurable: true },
    G_SVG: { get() { return G_SVG; }, set(val) { G_SVG = val; }, configurable: true },
    BN: { get() { return BN; }, set(val) { BN = val; }, configurable: true },
    BNRE: { get() { return BNRE; }, set(val) { BNRE = val; }, configurable: true },
    EXP_CATS: { get() { return EXP_CATS; }, set(val) { EXP_CATS = val; }, configurable: true },
    expCat: { get() { return expCat; }, set(val) { expCat = val; }, configurable: true },
    expYM: { get() { return expYM; }, set(val) { expYM = val; }, configurable: true },
    expMode: { get() { return expMode; }, set(val) { expMode = val; }, configurable: true },
    expY: { get() { return expY; }, set(val) { expY = val; }, configurable: true },
    expPvOn: { get() { return expPvOn; }, set(val) { expPvOn = val; }, configurable: true },
    expEditId: { get() { return expEditId; }, set(val) { expEditId = val; }, configurable: true },
    loanTab: { get() { return loanTab; }, set(val) { loanTab = val; }, configurable: true },
    lendOpen: { get() { return lendOpen; }, set(val) { lendOpen = val; }, configurable: true },
    lendEditId: { get() { return lendEditId; }, set(val) { lendEditId = val; }, configurable: true },
    ldpEditId: { get() { return ldpEditId; }, set(val) { ldpEditId = val; }, configurable: true },
    lnPvYM: { get() { return lnPvYM; }, set(val) { lnPvYM = val; }, configurable: true },
    moneyTab: { get() { return moneyTab; }, set(val) { moneyTab = val; }, configurable: true },
    loanOpen: { get() { return loanOpen; }, set(val) { loanOpen = val; }, configurable: true },
    loanEditId: { get() { return loanEditId; }, set(val) { loanEditId = val; }, configurable: true },
    lpEditId: { get() { return lpEditId; }, set(val) { lpEditId = val; }, configurable: true },
    cfAsk: { get() { return cfAsk; }, set(val) { cfAsk = val; }, configurable: true },
    IMP: { get() { return IMP; }, set(val) { IMP = val; }, configurable: true },
    MON_MAP: { get() { return MON_MAP; }, set(val) { MON_MAP = val; }, configurable: true },
    calcOpen: { get() { return calcOpen; }, set(val) { calcOpen = val; }, configurable: true },
    BD_CITIES: { get() { return BD_CITIES; }, set(val) { BD_CITIES = val; }, configurable: true },
    nmzOpen: { get() { return nmzOpen; }, set(val) { nmzOpen = val; }, configurable: true },
    badgeYM: { get() { return badgeYM; }, set(val) { badgeYM = val; }, configurable: true },
    TZS: { get() { return TZS; }, set(val) { TZS = val; }, configurable: true },
    _mov: { get() { return _mov; }, set(val) { _mov = val; }, configurable: true },
    _mst: { get() { return _mst; }, set(val) { _mst = val; }, configurable: true },
    duaDone: { get() { return duaDone; }, set(val) { duaDone = val; }, configurable: true },
    duaStep: { get() { return duaStep; }, set(val) { duaStep = val; }, configurable: true },
    duaManual: { get() { return duaManual; }, set(val) { duaManual = val; }, configurable: true },
    DUA_BBL: { get() { return DUA_BBL; }, set(val) { DUA_BBL = val; }, configurable: true }
  });

  return function cleanup(): void {
    clearInterval(_tDash);
    clearInterval(_tTZ);
    document.removeEventListener('visibilitychange', _onVis);
    window.removeEventListener('scroll', _onScroll);
  };
}
