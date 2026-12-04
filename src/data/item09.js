/* ITEMUL 9 · Circuite electrice (9 p) */
var ITEM={n:9,type:'calc',printN:6,points:9,
title:{ro:'Circuite electrice',ru:'Электрические цепи',en:'Electric circuits'},
part:{ro:'Partea a II-a',ru:'Часть II',en:'Part II'},domains:['el']};
function A9(pb){return {f:function(){return ansText(pb)},p:2,d:L3('valoarea numerică 1 p, unitatea 1 p','числовое значение 1 б, единица 1 б','value 1 pt, unit 1 pt')}}
var FIN=L3('formula finală','итоговая формула','final formula');
var UU=function(){return [[L3('mV','мВ'),1e-3],[L3('V','В'),1],[L3('kV','кВ'),1e3]]},
    UI=function(){return [[L3('mA','мА'),1e-3],[L3('A','А'),1]]},
    UR=function(){return [[L3('mΩ','мОм'),1e-3],[L3('Ω','Ом'),1],[L3('kΩ','кОм'),1e3]]};
var OHM={f:'<i>I</i> = '+fr('<i>ε</i>','<i>R</i> + <i>r</i>'),p:1,d:L3('legea lui Ohm pentru circuitul întreg','закон Ома для полной цепи','Ohm’s law for a complete circuit')};
function Rv(x){return fmt(x,3)+' Ω'}
function RvR(x){return fmt(x,3)+' Ом'}
/* T1: (R1 + R2) ∥ R3, voltmetrul pe R1 */
function figT1(){var s='',L=40,R=300;
  s+=wire('M'+L+' 80 V170 H155 M185 170 H'+R+' V80 M'+L+' 80 H86 M134 80 H206 M254 80 H'+R+' M'+L+' 125 H86 M134 125 H'+R);
  s+=res(110,80,'R<tspan font-size="10" dy="3">1</tspan>',34)+res(230,80,'R<tspan font-size="10" dy="3">2</tspan>',34)+res(110,125,'R<tspan font-size="10" dy="3">3</tspan>',34);
  s+=wire('M'+L+' 80 V30 H92 M118 30 H170 V80')+meter(105,30,'V')+cell(170,170,'ε, r');
  s+=dot(L,80)+dot(L,125)+dot(R,80)+dot(R,125)+dot(170,80);
  return svgWrap(340,210,s,'circuit',1.3)}
/* T3: (R1 ∥ R2) + R3, ampermetrul în ramura R1 */
function figT3(){var s='',A=50,B=210;
  s+=wire('M'+A+' 40 V90 M'+B+' 40 V90 M'+A+' 40 H77 M103 40 H136 M184 40 H'+B+' M'+A+' 90 H106 M154 90 H'+B+' M'+B+' 65 H231 M279 65 H310 V165 H190 M160 165 H'+A+' V90');
  s+=meter(90,40,'A')+res(160,40,'R<tspan font-size="10" dy="3">1</tspan>',34)+res(130,90,'R<tspan font-size="10" dy="3">2</tspan>',34)+res(255,65,'R<tspan font-size="10" dy="3">3</tspan>',34)+cell(175,165,'ε, r');
  s+=dot(A,40)+dot(A,90)+dot(B,40)+dot(B,90)+dot(B,65);
  return svgWrap(340,205,s,'circuit',1.3)}
/* T2: R1, R2, R3 în serie; întrerupătorul K scurtcircuitează rezistorii din „sh”; voltmetrul pe „vm” */
function figT2(sh,vm){var s='',xs=[100,190,280],x0=40,x1=330,y=70;
  s+=wire('M'+x0+' '+y+' H'+(xs[0]-31)+' M'+(xs[0]+31)+' '+y+' H'+(xs[1]-31)+' M'+(xs[1]+31)+' '+y+' H'+(xs[2]-31)+' M'+(xs[2]+31)+' '+y+' H'+x1+' V160 H200 M170 160 H'+x0+' V'+y);
  xs.forEach(function(x,i){s+=res(x,y,'R<tspan font-size="10" dy="3">'+(i+1)+'</tspan>',34)});
  var a=xs[sh[0]-1]-45,b=xs[sh[sh.length-1]-1]+45;
  s+=wire('M'+a+' '+y+' V25 H'+((a+b)/2-14)+' M'+((a+b)/2+14)+' 25 H'+b+' V'+y);
  s+='<line x1="'+((a+b)/2-14)+'" y1="25" x2="'+((a+b)/2+10)+'" y2="11" stroke="currentColor" stroke-width="1.6"/><circle cx="'+((a+b)/2-14)+'" cy="25" r="2.5" fill="currentColor"/><circle cx="'+((a+b)/2+14)+'" cy="25" r="2.5" fill="none" stroke="currentColor"/><text x="'+((a+b)/2)+'" y="44" font-size="13" text-anchor="middle" font-style="italic">K</text>';
  s+=dot(a,y)+dot(b,y);
  var c=xs[vm-1]-45,d=xs[vm-1]+45;s+=wire('M'+c+' '+y+' V112 H'+(xs[vm-1]-13)+' M'+(xs[vm-1]+13)+' 112 H'+d+' V'+y)+meter(xs[vm-1],112,'V')+dot(c,y)+dot(d,y);
  s+=cell(185,160,'ε, r');
  return svgWrap(370,200,s,'circuit',1.3)}
function rlist(p,keys,l){return keys.map(function(k){return v_('R',k.slice(1))+' = '+(l==='ru'?RvR(p[k]):Rv(p[k]))}).join(', ')}
var GENS={
/* T1: se cere tensiunea indicată de voltmetru */
t1U:function(p){
  p=p||{R1:rpick([2,4,5,6,10,12,15,20]),R2:rpick([4,5,6,8,10,20,30]),R3:rpick([6,10,12,15,20,30,40]),E:rpick([6,9,12,18,24]),r:rpick([0.5,1,2,3,4,5])};
  var R12=p.R1+p.R2,R=R12*p.R3/(R12+p.R3),I=p.E/(R+p.r),U1=I*R/R12*p.R1;
  var pb={pts:9,ans:{v:U1,u:UU(),k:1,sig:3},fig:figT1,
    text:{ro:'În circuitul din figura alăturată rezistențele electrice ale rezistoarelor sunt '+rlist(p,['R1','R2','R3'],'ro')+'. Sursa de curent are tensiunea electromotoare '+v_('ε')+' = '+fmt(p.E,3)+' V și rezistența internă '+v_('r')+' = '+Rv(p.r)+'. Ce tensiune '+v_('U','1')+' va indica voltmetrul ideal?',
          ru:'В цепи на рисунке сопротивления резисторов '+rlist(p,['R1','R2','R3'],'ru')+'. ЭДС источника '+v_('ε')+' = '+fmt(p.E,3)+' В, внутреннее сопротивление '+v_('r')+' = '+RvR(p.r)+'. Какое напряжение '+v_('U','1')+' покажет идеальный вольтметр?',
          en:'In the circuit shown, the resistances are '+rlist(p,['R1','R2','R3'],'en')+'. The source has emf '+v_('ε')+' = '+fmt(p.E,3)+' V and internal resistance '+v_('r')+' = '+Rv(p.r)+'. What voltage '+v_('U','1')+' does the ideal voltmeter read?'}};
  pb.steps=[{f:'<i>R</i><sub>12</sub> = <i>R</i><sub>1</sub> + <i>R</i><sub>2</sub>',p:1,d:L3('rezistența în serie','последовательное соединение','series resistance')},
    {f:fr('1','<i>R</i>')+' = '+fr('1','<i>R</i><sub>12</sub>')+' + '+fr('1','<i>R</i><sub>3</sub>'),p:1,d:L3('rezistența externă','внешнее сопротивление','external resistance')},OHM,
    {f:'<i>U</i><sub>12</sub> = <i>IR</i>',p:1,d:L3('tensiunea pe circuitul extern','напряжение на внешней цепи','voltage across the external circuit')},
    {f:'<i>I</i><sub>12</sub> = '+fr('<i>U</i><sub>12</sub>','<i>R</i><sub>12</sub>'),p:1,d:L3('curentul prin ramura R₁₂','ток в ветви R₁₂','current in branch R₁₂')},
    {f:'<i>U</i><sub>1</sub> = <i>I</i><sub>12</sub><i>R</i><sub>1</sub>',p:1,d:L3('legea lui Ohm pentru R₁','закон Ома для R₁','Ohm’s law for R₁')},
    {f:'<i>U</i><sub>1</sub> = '+fr('<i>εR</i><sub>1</sub><i>R</i><sub>3</sub>','<i>r</i>(<i>R</i><sub>1</sub> + <i>R</i><sub>2</sub> + <i>R</i><sub>3</sub>) + (<i>R</i><sub>1</sub> + <i>R</i><sub>2</sub>)<i>R</i><sub>3</sub>'),p:1,d:FIN},A9(pb)];
  return pb},
/* T1 invers: se cunoaște indicația voltmetrului, se cere t.e.m. */
t1E:function(p){
  if(!p){var q=GENS.t1U.gen();p={R1:q.R1,R2:q.R2,R3:q.R3,r:q.r,U1:+q.U1.toPrecision(3)}}
  var R12=p.R1+p.R2,I12=p.U1/p.R1,U12=I12*R12,I=U12/p.R3+I12,E=U12+I*p.r;
  var pb={pts:9,ans:{v:E,u:UU(),k:1,sig:3},fig:figT1,
    text:{ro:'În circuitul din figura alăturată rezistențele electrice ale rezistoarelor sunt '+rlist(p,['R1','R2','R3'],'ro')+'. Voltmetrul ideal indică tensiunea '+v_('U','1')+' = '+fmt(p.U1,3)+' V. Ce tensiune electromotoare '+v_('ε')+' are sursa, dacă rezistența internă a acesteia este '+v_('r')+' = '+Rv(p.r)+'?',
          ru:'В цепи на рисунке сопротивления резисторов '+rlist(p,['R1','R2','R3'],'ru')+'. Идеальный вольтметр показывает '+v_('U','1')+' = '+fmt(p.U1,3)+' В. Какова ЭДС '+v_('ε')+' источника, если его внутреннее сопротивление '+v_('r')+' = '+RvR(p.r)+'?',
          en:'In the circuit shown, the resistances are '+rlist(p,['R1','R2','R3'],'en')+'. The ideal voltmeter reads '+v_('U','1')+' = '+fmt(p.U1,3)+' V. What is the emf '+v_('ε')+' of the source if its internal resistance is '+v_('r')+' = '+Rv(p.r)+'?'}};
  pb.steps=[{f:'<i>R</i><sub>12</sub> = <i>R</i><sub>1</sub> + <i>R</i><sub>2</sub>',p:1,d:L3('rezistența în serie','последовательное соединение','series resistance')},
    {f:fr('1','<i>R</i>')+' = '+fr('1','<i>R</i><sub>12</sub>')+' + '+fr('1','<i>R</i><sub>3</sub>'),p:1,d:L3('rezistența externă','внешнее сопротивление','external resistance')},OHM,
    {f:'<i>U</i><sub>12</sub> = <i>IR</i>',p:1,d:L3('tensiunea pe circuitul extern','напряжение на внешней цепи','voltage across the external circuit')},
    {f:'<i>I</i><sub>12</sub> = '+fr('<i>U</i><sub>12</sub>','<i>R</i><sub>12</sub>'),p:1,d:L3('curentul prin ramura R₁₂','ток в ветви R₁₂','current in branch R₁₂')},
    {f:'<i>I</i><sub>12</sub> = '+fr('<i>U</i><sub>1</sub>','<i>R</i><sub>1</sub>'),p:1,d:L3('legea lui Ohm pentru R₁','закон Ома для R₁','Ohm’s law for R₁')},
    {f:'<i>ε</i> = '+fr('<i>U</i><sub>1</sub>[<i>r</i>(<i>R</i><sub>1</sub> + <i>R</i><sub>2</sub> + <i>R</i><sub>3</sub>) + (<i>R</i><sub>1</sub> + <i>R</i><sub>2</sub>)<i>R</i><sub>3</sub>]','<i>R</i><sub>1</sub><i>R</i><sub>3</sub>'),p:1,d:FIN},A9(pb)];
  return pb},
/* T3: (R1 ∥ R2) + R3, se cere indicația ampermetrului */
t3I:function(p){
  p=p||{R1:rpick([4,5,6,10,12,20]),R2:rpick([4,5,6,10,12,20,30]),R3:rpick([2,4,5,10,15,20]),E:rpick([4.5,6,9,12]),r:rpick([0.5,1,2,5])};
  var R12=p.R1*p.R2/(p.R1+p.R2),R=R12+p.R3,I=p.E/(R+p.r),I1=I*R12/p.R1;
  var pb={pts:9,ans:{v:I1,u:UI(),k:I1<0.1?0:1,sig:3},fig:figT3,
    text:{ro:'În circuitul din figura alăturată rezistențele electrice ale rezistoarelor sunt '+rlist(p,['R1','R2','R3'],'ro')+'. Sursa de curent are tensiunea electromotoare '+v_('ε')+' = '+fmt(p.E,3)+' V și rezistența internă '+v_('r')+' = '+Rv(p.r)+'. Ce intensitate '+v_('I','1')+' va indica ampermetrul ideal?',
          ru:'В цепи на рисунке сопротивления резисторов '+rlist(p,['R1','R2','R3'],'ru')+'. ЭДС источника '+v_('ε')+' = '+fmt(p.E,3)+' В, внутреннее сопротивление '+v_('r')+' = '+RvR(p.r)+'. Какую силу тока '+v_('I','1')+' покажет идеальный амперметр?',
          en:'In the circuit shown, the resistances are '+rlist(p,['R1','R2','R3'],'en')+'. The source has emf '+v_('ε')+' = '+fmt(p.E,3)+' V and internal resistance '+v_('r')+' = '+Rv(p.r)+'. What current '+v_('I','1')+' does the ideal ammeter read?'}};
  pb.steps=[{f:fr('1','<i>R</i><sub>12</sub>')+' = '+fr('1','<i>R</i><sub>1</sub>')+' + '+fr('1','<i>R</i><sub>2</sub>'),p:1,d:L3('rezistența în paralel','параллельное соединение','parallel resistance')},
    {f:'<i>R</i> = <i>R</i><sub>12</sub> + <i>R</i><sub>3</sub>',p:1,d:L3('rezistența externă','внешнее сопротивление','external resistance')},OHM,
    {f:'<i>U</i><sub>12</sub> = <i>IR</i><sub>12</sub>',p:1,d:L3('legea lui Ohm pentru porțiunea R₁₂','закон Ома для участка R₁₂','Ohm’s law for section R₁₂')},
    {f:'<i>U</i><sub>1</sub> = <i>U</i><sub>12</sub>',p:1,d:L3('tensiunea la legarea în paralel','напряжение при параллельном соединении','voltage in parallel')},
    {f:'<i>I</i><sub>1</sub> = '+fr('<i>U</i><sub>1</sub>','<i>R</i><sub>1</sub>'),p:1,d:L3('legea lui Ohm pentru R₁','закон Ома для R₁','Ohm’s law for R₁')},
    {f:'<i>I</i><sub>1</sub> = '+fr('<i>εR</i><sub>2</sub>','<i>r</i>(<i>R</i><sub>1</sub> + <i>R</i><sub>2</sub>) + <i>R</i><sub>1</sub><i>R</i><sub>2</sub> + <i>R</i><sub>1</sub><i>R</i><sub>3</sub> + <i>R</i><sub>2</sub><i>R</i><sub>3</sub>'),p:1,d:FIN},A9(pb)];
  return pb},
/* T2: întrerupătorul K; raportul indicațiilor voltmetrului n; se cere r sau rezistorul scurtcircuitat */
t2:function(p){
  if(!p){var sh=rpick([[2],[2,3]]),vm=sh.length===2?1:rpick([1,3]),n=rpick([1.5,2,3]),r=rpick([1,2,3,4,5]),R={};
    var free=[1,2,3].filter(function(i){return sh.indexOf(i)<0});free.forEach(function(i){R['R'+i]=rpick([4,5,6,8,10,12,15,20])});
    var U=free.reduce(function(a,i){return a+R['R'+i]},0),Rs=(n-1)*(U+r);
    if(sh.length===1)R['R'+sh[0]]=Rs;else{var a=Math.round(Rs*rpick([0.3,0.4,0.5,0.6])*10)/10;R.R2=a;R.R3=+(Rs-a).toFixed(1);if(R.R3<=0)return GENS.t2(null)}
    p={R1:R.R1,R2:R.R2,R3:R.R3,r:r,n:n,sh:sh,vm:vm,ask:sh.length===1&&Math.random()<.5?'R':'r'}}
  var keys=['R1','R2','R3'],Rt=p.R1+p.R2+p.R3,Rs=p.sh.reduce(function(a,i){return a+p['R'+i]},0);
  var res=p.ask==='r'?(Rt-p.n*(Rt-Rs))/(p.n-1):(p.n-1)*(Rt-Rs+p.r);
  var given=p.ask==='r'?keys:keys.filter(function(k){return k!=='R'+p.sh[0]});
  var ru=p.ask==='r'?'внутреннее сопротивление источника':'сопротивление резистора '+v_('R',String(p.sh[0]));
  var nTxt=p.n===2?{ro:'de două ori',ru:'в два раза',en:'twice'}:{ro:'de '+fmt(p.n,2)+' ori',ru:'в '+fmt(p.n,2)+' раза',en:fmt(p.n,2)+' times'};
  var pb={pts:9,ans:{v:res,u:UR(),k:1,sig:3},fig:function(){return figT2(p.sh,p.vm)},
    text:{ro:'În circuitul din figura alăturată rezistențele electrice sunt '+rlist(p,given,'ro')+(p.ask==='R'?' și '+v_('r')+' = '+Rv(p.r):'')+'. Dacă închidem întrerupătorul K, tensiunea indicată de voltmetrul ideal devine '+nTxt.ro+' mai mare față de tensiunea indicată cu întrerupătorul deschis. Determinați '+(p.ask==='r'?'rezistența internă a sursei.':'rezistența rezistorului '+v_('R',String(p.sh[0]))+'.'),
          ru:'В цепи на рисунке сопротивления '+rlist(p,given,'ru')+(p.ask==='R'?' и '+v_('r')+' = '+RvR(p.r):'')+'. Если замкнуть ключ K, показание идеального вольтметра станет '+nTxt.ru+' больше, чем при разомкнутом ключе. Определите '+ru+'.',
          en:'In the circuit shown, the resistances are '+rlist(p,given,'en')+(p.ask==='R'?' and '+v_('r')+' = '+Rv(p.r):'')+'. When switch K is closed, the ideal voltmeter reading becomes '+nTxt.en+' as large as with K open. Find '+(p.ask==='r'?'the internal resistance of the source.':'the resistance '+v_('R',String(p.sh[0]))+'.')}};
  var Rv_='<i>R</i><sub>'+p.vm+'</sub>',open='<i>R</i><sub>1</sub> + <i>R</i><sub>2</sub> + <i>R</i><sub>3</sub> + <i>r</i>',
      closed=[1,2,3].filter(function(i){return p.sh.indexOf(i)<0}).map(function(i){return '<i>R</i><sub>'+i+'</sub>'}).join(' + ')+' + <i>r</i>';
  pb.steps=[OHM,{f:'<i>I</i><sub>a</sub> = '+fr('<i>ε</i>',open)+', <i>I</i><sub>b</sub> = '+fr('<i>ε</i>',closed),p:2,d:L3('legea lui Ohm cu K deschis / închis (câte 1 p)','закон Ома при разомкнутом / замкнутом ключе (по 1 б)','Ohm’s law with K open / closed (1 pt each)')},
    {f:'<i>U</i><sub>a</sub> = <i>I</i><sub>a</sub>'+Rv_+', <i>U</i><sub>b</sub> = <i>I</i><sub>b</sub>'+Rv_,p:2,d:L3('tensiunea pe rezistor, K deschis / închis (câte 1 p)','напряжение на резисторе (по 1 б)','voltage across the resistor (1 pt each)')},
    {f:'<i>n</i> = '+fr('<i>U</i><sub>b</sub>','<i>U</i><sub>a</sub>')+' = '+fr(open,closed),p:1,d:L3('raportul tensiunilor','отношение напряжений','ratio of the readings')},
    {f:p.ask==='r'?'<i>r</i> = '+fr('<i>R</i><sub>1</sub> + <i>R</i><sub>2</sub> + <i>R</i><sub>3</sub> − <i>n</i>('+closed.replace(' + <i>r</i>','')+')','<i>n</i> − 1'):'<i>R</i><sub>'+p.sh[0]+'</sub> = (<i>n</i> − 1)('+closed+')',p:1,d:FIN},A9(pb)];
  return pb}
};
GENS.t1U.gen=function(){var R1=rpick([2,4,5,6,10,12]),R2=rpick([4,5,6,8,10]),R3=rpick([6,10,12,15,20]),E=rpick([6,9,12]),r=rpick([0.5,1,2]);var R12=R1+R2,R=R12*R3/(R12+R3);return{R1:R1,R2:R2,R3:R3,r:r,U1:E/(R+r)*R/R12*R1}};
GENS.t2.w=1.6;
var OFFICIAL=[
{s:'sb26',g:'t1U',p:{R1:10,R2:20,R3:30,E:12,r:5}},
{s:'ss26',g:'t1E',p:{R1:1,R2:2,R3:3,U1:1,r:0.5}},
{s:'pr26',g:'t3I',p:{R1:10,R2:10,R3:20,E:6,r:5}},
{s:'sb25',g:'t2',p:{R1:12,R2:7,R3:6,n:2,sh:[2,3],vm:1,ask:'r'}},
{s:'ss25',g:'t2',p:{R1:15,R2:12,R3:8,r:1,n:1.5,sh:[2],vm:3,ask:'R'}}
];
var THEORY={
ro:'<h2>Cum se rezolvă itemul 9</h2><ul><li>9 p: fiecare relație corectă primește 1 p (gruparea rezistorilor, rezistența externă, legea lui Ohm pentru circuitul întreg, tensiunea, curentul pe ramură), formula finală (1 p), răspunsul: valoarea (1 p) + unitatea (1 p).</li><li><b>Serie:</b> <i>R</i> = <i>R</i><sub>1</sub> + <i>R</i><sub>2</sub>, același curent. <b>Paralel:</b> 1/<i>R</i> = 1/<i>R</i><sub>1</sub> + 1/<i>R</i><sub>2</sub>, aceeași tensiune.</li><li><b>Circuit întreg:</b> <i>I</i> = <i>ε</i>/(<i>R</i> + <i>r</i>); tensiunea pe circuitul extern <i>U</i> = <i>IR</i>.</li><li>Voltmetrul ideal nu lasă curent să treacă prin el; ampermetrul ideal are rezistența nulă. Un întrerupător închis scurtcircuitează rezistorii pe care îi ocolește.</li><li>Cu întrerupător: scrie legea lui Ohm pentru ambele situații și împarte tensiunile: necunoscuta iese din raportul <i>n</i>.</li></ul>',
ru:'<h2>Как решать задание 9</h2><ul><li>9 б: каждая верная формула — 1 б (соединение резисторов, внешнее сопротивление, закон Ома для полной цепи, напряжение, ток в ветви), итоговая формула (1 б), ответ: число (1 б) + единица (1 б).</li><li><b>Последовательно:</b> <i>R</i> = <i>R</i><sub>1</sub> + <i>R</i><sub>2</sub>, ток одинаков. <b>Параллельно:</b> 1/<i>R</i> = 1/<i>R</i><sub>1</sub> + 1/<i>R</i><sub>2</sub>, напряжение одинаково.</li><li><b>Полная цепь:</b> <i>I</i> = <i>ε</i>/(<i>R</i> + <i>r</i>); напряжение на внешней цепи <i>U</i> = <i>IR</i>.</li><li>Идеальный вольтметр не пропускает ток, идеальный амперметр имеет нулевое сопротивление. Замкнутый ключ закорачивает резисторы, которые он обходит.</li><li>С ключом: запишите закон Ома для обоих случаев и разделите напряжения — неизвестная находится из отношения <i>n</i>.</li></ul>',
en:'<h2>How to solve item 9</h2><ul><li>9 pts: each correct relation earns 1 pt (how resistors combine, external resistance, Ohm’s law for the complete circuit, voltage, branch current), final formula (1 pt), answer: value (1 pt) + unit (1 pt).</li><li><b>Series:</b> <i>R</i> = <i>R</i><sub>1</sub> + <i>R</i><sub>2</sub>, same current. <b>Parallel:</b> 1/<i>R</i> = 1/<i>R</i><sub>1</sub> + 1/<i>R</i><sub>2</sub>, same voltage.</li><li><b>Complete circuit:</b> <i>I</i> = <i>ε</i>/(<i>R</i> + <i>r</i>); external voltage <i>U</i> = <i>IR</i>.</li><li>An ideal voltmeter draws no current; an ideal ammeter has zero resistance. A closed switch shorts out the resistors it bypasses.</li><li>With a switch: write Ohm’s law for both cases and divide the voltages — the unknown comes from the ratio <i>n</i>.</li></ul>'
};
