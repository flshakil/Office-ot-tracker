/* eslint-disable no-useless-escape, no-redeclare -- regular expressions and `var` declarations are kept exactly as in the original app */
// Attendance import parsing (dates, in/out times, status words, red rows, OCR word grouping).
// Ported from the original app's functions; the globals it used (settings, current month, holidays,
// the IMP state object) are now passed in via `cfg` and returned as a result object.
const MON_MAP = { jan: 1, january: 1, feb: 2, february: 2, mar: 3, march: 3, apr: 4, april: 4, may: 5, jun: 6, june: 6, jul: 7, july: 7, aug: 8, august: 8, sep: 9, sept: 9, september: 9, oct: 10, october: 10, nov: 11, november: 11, dec: 12, december: 12 };
// FIX vs original: the day must not be followed by another digit, otherwise a title such as 'November 2026'
// was read as 20 November 2026 and produced a bogus attendance row.
const dow = (d) => new Date(d + 'T00:00:00Z').getUTCDay();

/** cfg = { weekly: number, calYM: 'YYYY-MM', holName: (date) => string } */
export function createImporter(cfg) {
  const res = { ym: '', rows: [], err: '' };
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
    if(m){var mo=MON_MAP[m[2].toLowerCase()],y2=m[3]?impNormYear(m[3]):+(fallbackYM||cfg.calYM).slice(0,4);if(mo&&y2)return y2+'-'+impPad(mo)+'-'+impPad(+m[1])}
    m=sMon.match(/\b(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t|tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)[\s\-\/\.]*(0?[1-9]|[12]\d|3[01])(?!\d)(?:[\s,\-\.\/]*(20\d{2}|\d{2}))?\b/i);
    if(m){var mo2=MON_MAP[m[1].toLowerCase()],y3=m[3]?impNormYear(m[3]):+(fallbackYM||cfg.calYM).slice(0,4);if(mo2&&y3)return y3+'-'+impPad(mo2)+'-'+impPad(+m[2])}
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
    var isWk=!!(ds&&dow(ds)===+cfg.weekly);
    if(hasTime){
      if(isWk)return 'weekly';
      if(ds&&cfg.holName(ds))return 'custom';
      return 'present'}
    if(/\b(no\s*login|leave|absent|abs|ab|lv|cl|sl|el|al|ml|pl|ul|sick|casual)\b/.test(l)||/ছুটি|অনুপস্থিত/.test(l))return 'leave';
    if(/\b(off\s*day|weekly|w\/o|wo|weekend|off)\b/.test(l))return isWk?'weekly':'leave';
    if(/\b(holiday|govt|public\s*hol)\b/.test(l))return 'custom';
    if(/(?:^|[\s,\|\-\/])(a|l)(?:$|[\s,\|\-\/])/.test(l))return 'leave';
    if(isRed&&!isWk)return 'leave';
    if(isWk)return 'weekly';
    if(ds&&cfg.holName(ds))return 'custom';
    return ''}
  function impFinalize(map,detectedYM){
    var dates=Object.keys(map).sort(),ymCount={},bestYM=detectedYM||'';
    dates.forEach(function(d){var y=d.slice(0,7);ymCount[y]=(ymCount[y]||0)+1});
    var maxC=0;Object.keys(ymCount).forEach(function(y){if(ymCount[y]>maxC){maxC=ymCount[y];bestYM=y}});
    res.ym=bestYM||cfg.calYM;
    res.rows=dates.map(function(d){return map[d]});
    if(!res.rows.length)res.err='No attendance dates or times detected. Try clearer screenshots, an Excel/CSV file, or paste the rows below.';
    else res.err=''}
  function impParseRowsInto(grid,redRows,map,hintYM){
    redRows=redRows||{};
    var allText=grid.slice(0,12).map(function(r){return r.join(' ')}).join('\n');
    var ym=impDetectYM(allText)||hintYM||cfg.calYM;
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
    var ym=impDetectYM(items.slice(0,15).map(function(x){return x.text}).join('\n'))||hintYM||cfg.calYM;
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
  const snapshot = () => ({ ym: res.ym, rows: res.rows.slice(), err: res.err });
  return {
    padNum: impPad, normTime: impNormTime, extractTimes: impExtractTimes, detectYM: impDetectYM, parseDate: impParseDate, isRedHex: impIsRedHex,
    csvGrid: impCsvGrid, groupWords: impGroupWords, lineHasRed: impLineHasRed,
    parseRowsInto: impParseRowsInto, parseTextInto: impParseTextInto,
    finalize: (map, ym) => { impFinalize(map, ym); return snapshot(); },
    parseRows: (grid, red) => { impParseRows(grid, red); return snapshot(); },
    parseText: (text, lines) => { impParseText(text, lines); return snapshot(); },
    parseCSV: (txt) => { impParseCSV(txt); return snapshot(); },
  };
}
