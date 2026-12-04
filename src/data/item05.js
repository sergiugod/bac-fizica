/* ITEMUL 5 · Fotoefect și modelul Bohr (6 p) */
var ITEM={n:5,type:'calc',printN:8,points:6,
title:{ro:'Fotoefect și modelul Bohr',ru:'Фотоэффект и модель Бора',en:'Photoelectric effect & Bohr model'},
part:{ro:'Partea a II-a',ru:'Часть II',en:'Part II'},domains:['cua']};

var UJ=[['J',1],['eV',1.6e-19],['keV',1.6e-16]], UV=[['mV',1e-3],['V',1],['kV',1e3]], UHz=[['Hz',1],['kHz',1e3],['MHz',1e6],['GHz',1e9]];
function UHzL(){return [[L3('Hz','Гц'),1],[L3('kHz','кГц'),1e3],[L3('MHz','МГц'),1e6],[L3('GHz','ГГц'),1e9]]}
function UJL(){return [[L3('J','Дж'),1],[L3('eV','эВ'),1.6e-19],[L3('keV','кэВ'),1.6e-16]]}
function UVL(){return [[L3('mV','мВ'),1e-3],[L3('V','В'),1],[L3('kV','кВ'),1e3]]}
var st5={law:{f:'<i>hν</i> = <i>L</i><sub>e</sub> + <i>E</i><sub>c max</sub>',p:1,d:L3('legea efectului fotoelectric','уравнение Эйнштейна для фотоэффекта','Einstein’s photoelectric equation')},
  nu:{f:'<i>ν</i> = '+fr('<i>c</i>','<i>λ</i>'),p:1,d:L3('frecvența fotonului','частота фотона','photon frequency')},
  ec:{f:'<i>E</i><sub>c max</sub> = <i>eU</i>',p:1,d:L3('energia cinetică prin tensiunea de stopare','энергия через задерживающее напряжение','kinetic energy via stopping voltage')},
  ans:function(pb){return {f:function(){return ansText(pb)},p:2,d:L3('valoarea numerică 1 p, unitatea 1 p','числовое значение 1 б, единица 1 б','value 1 pt, unit 1 pt')}}};

var GENS={
/* tensiunea de stopare din L (J) și λ */
U:function(p){
  p=p||(function(){var E=rstep(5,10,0.5)*1e-19,lam=+(C.h*C.c/E*1e9).toFixed(1),L=rstep(3,Math.min(E*1e19-1,7),0.2)*1e-19;return{L:L,lam:lam}})();
  var U=(C.h*C.c/(p.lam*1e-9)-p.L)/C.e;
  var pb={pts:6,
    text:{ro:'Determinați tensiunea de stopare a fotoelectronilor dacă lucrul de extracție al catodului este '+v_('L','e')+' = '+fmt(p.L,2)+' J, iar lungimea de undă a fotonilor incidenți pe catod este '+v_('λ')+' = '+fmt(p.lam,4)+' nm.',
          ru:'Определите задерживающее напряжение фотоэлектронов, если работа выхода катода '+v_('A','вых')+' = '+fmt(p.L,2)+' Дж, а длина волны падающих на катод фотонов '+v_('λ')+' = '+fmt(p.lam,4)+' нм.',
          en:'Find the stopping voltage of the photoelectrons if the work function of the cathode is '+v_('W')+' = '+fmt(p.L,2)+' J and the wavelength of the incident photons is '+v_('λ')+' = '+fmt(p.lam,4)+' nm.'},
    ans:{v:U,u:UVL(),k:1,sig:2}};
  pb.steps=[st5.law,st5.nu,st5.ec,{f:'<i>U</i> = '+fr(fr('<i>hc</i>','<i>λ</i>')+' − <i>L</i><sub>e</sub>','<i>e</i>'),p:1,d:L3('formula finală','итоговая формула','final formula')},st5.ans(pb)];return pb},
/* lucrul de extracție din λ și U */
L:function(p){
  p=p||(function(){var E=rstep(5,10,0.5)*1e-19,lam=+(C.h*C.c/E*1e9).toFixed(1),U=rstep(0.5,Math.min(3,E/C.e-1.5),0.5);return{lam:lam,U:U}})();
  var L=C.h*C.c/(p.lam*1e-9)-C.e*p.U;
  var pb={pts:6,
    text:{ro:'Determinați lucrul de extracție al fotoelectronilor din catod, dacă radiația incidentă pe catod are lungimea de undă '+v_('λ')+' = '+fmt(p.lam,4)+' nm, iar tensiunea de stopare a fotoelectronilor este '+v_('U')+' = '+fmt(p.U,2)+' V.',
          ru:'Определите работу выхода фотоэлектронов из катода, если длина волны падающего излучения '+v_('λ')+' = '+fmt(p.lam,4)+' нм, а задерживающее напряжение '+v_('U')+' = '+fmt(p.U,2)+' В.',
          en:'Find the work function of the cathode if the incident radiation has wavelength '+v_('λ')+' = '+fmt(p.lam,4)+' nm and the stopping voltage is '+v_('U')+' = '+fmt(p.U,2)+' V.'},
    ans:{v:L,u:UJL(),k:0,sig:2}};
  pb.steps=[st5.law,st5.nu,st5.ec,{f:'<i>L</i><sub>e</sub> = '+fr('<i>hc</i>','<i>λ</i>')+' − <i>eU</i>',p:1,d:L3('formula finală','итоговая формула','final formula')},st5.ans(pb)];return pb},
/* frecvența fotonului din L (eV) și U */
nu:function(p){
  p=p||{L:rstep(1.8,4.5,0.05),U:rstep(0.8,4.5,0.05)};
  var nu=(p.L+p.U)*C.e/C.h;
  var pb={pts:6,
    text:{ro:'Fotoelectronul extras din catodul cu lucrul de extracție '+v_('L','e')+' = '+fmt(p.L,3)+' eV este stopat la o tensiune de frânare egală cu '+v_('U')+' = '+fmt(p.U,3)+' V. Determinați frecvența fotonului incident pe catod.',
          ru:'Фотоэлектрон, выбитый из катода с работой выхода '+v_('A','вых')+' = '+fmt(p.L,3)+' эВ, задерживается напряжением '+v_('U')+' = '+fmt(p.U,3)+' В. Определите частоту фотона, падающего на катод.',
          en:'A photoelectron emitted from a cathode with work function '+v_('W')+' = '+fmt(p.L,3)+' eV is stopped by a retarding voltage '+v_('U')+' = '+fmt(p.U,3)+' V. Find the frequency of the incident photon.'},
    ans:{v:nu,u:UHzL(),k:0,sig:3}};
  pb.steps=[st5.law,{f:'<i>L</i> = <i>eU</i>',p:1,d:L3('lucrul câmpului electric','работа электрического поля','work of the electric field')},
    {f:'<i>L</i> = <i>E</i><sub>c max</sub>',p:1,d:L3('energia cinetică prin lucrul câmpului','энергия через работу поля','kinetic energy via work of the field')},
    {f:'<i>ν</i> = '+fr('<i>L</i><sub>e</sub> + <i>eU</i>','<i>h</i>'),p:1,d:L3('formula finală (L în J: 1 eV = 1,6·10⁻¹⁹ J)','итоговая формула (A в Дж)','final formula (W in J)')},st5.ans(pb)];return pb},
/* energia fotonului (eV) din U și L */
Ef:function(p){
  p=p||{U:rstep(0.5,3.5,0.1),L:rstep(1.8,4.6,0.1)};
  var E=(p.U+p.L)*C.e;
  var pb={pts:6,
    text:{ro:'Tensiunea de frânare a fotocurentului este egală cu '+fmt(p.U,2)+' V. Determinați energia unui foton incident pe catodul fotocelulei, dacă lucrul de extracție al catodului este egal cu '+fmt(p.L,2)+' eV.',
          ru:'Задерживающее напряжение фототока равно '+fmt(p.U,2)+' В. Определите энергию фотона, падающего на катод фотоэлемента, если работа выхода катода равна '+fmt(p.L,2)+' эВ.',
          en:'The stopping voltage of a photocurrent is '+fmt(p.U,2)+' V. Find the energy of a photon incident on the cathode if the work function is '+fmt(p.L,2)+' eV.'},
    ans:{v:E,u:UJL(),k:1,sig:2}};
  pb.steps=[st5.law,{f:'<i>L</i> = <i>eU</i>',p:1,d:L3('lucrul câmpului electric','работа электрического поля','work of the electric field')},
    {f:'<i>E</i><sub>c max</sub> = <i>eU</i>',p:1,d:L3('teorema energiei cinetice','теорема о кинетической энергии','work–energy theorem')},
    {f:'<i>E</i><sub>f</sub> = <i>L</i><sub>e</sub> + <i>eU</i>',p:1,d:L3('formula finală','итоговая формула','final formula')},st5.ans(pb)];return pb},
/* lucrul de extracție din λ și viteza maximă */
Lv:function(p){
  p=p||(function(){var lam=rstep(250,450,10);return{lam:lam,v:rstep(300,900,50),m:9.1e-31}})();
  var L=C.h*C.c/(p.lam*1e-9)-p.m*Math.pow(p.v*1e3,2)/2;
  if(L<=0.5e-19)return GENS.Lv(null);
  var pb={pts:6,
    text:{ro:'Un fotoelectron este expulzat la absorbția unui foton cu lungimea de undă '+v_('λ')+' = '+fmt(p.lam,3)+' nm. Care este lucrul de extracție dacă viteza maximă a fotoelectronului este '+v_('v','max')+' = '+fmt(p.v,3)+' km/s? Masa electronului este '+v_('m','e')+' = '+fmt(p.m,2)+' kg.',
          ru:'Фотоэлектрон вылетает при поглощении фотона с длиной волны '+v_('λ')+' = '+fmt(p.lam,3)+' нм. Какова работа выхода, если максимальная скорость фотоэлектрона '+v_('v','max')+' = '+fmt(p.v,3)+' км/с? Масса электрона '+v_('m','e')+' = '+fmt(p.m,2)+' кг.',
          en:'A photoelectron is emitted when a photon of wavelength '+v_('λ')+' = '+fmt(p.lam,3)+' nm is absorbed. What is the work function if the maximum speed of the photoelectron is '+v_('v','max')+' = '+fmt(p.v,3)+' km/s? The electron mass is '+v_('m','e')+' = '+fmt(p.m,2)+' kg.'},
    ans:{v:L,u:UJL(),k:0,sig:2}};
  pb.steps=[st5.law,st5.nu,{f:'<i>E</i><sub>c max</sub> = '+fr('<i>m</i><i>v</i><sup>2</sup>','2'),p:1,d:L3('energia cinetică','кинетическая энергия','kinetic energy')},
    {f:'<i>L</i><sub>e</sub> = '+fr('<i>hc</i>','<i>λ</i>')+' − '+fr('<i>m</i><i>v</i><sup>2</sup>','2'),p:1,d:L3('formula finală','итоговая формула','final formula')},st5.ans(pb)];return pb},
/* modelul Bohr: trei niveluri, două tranziții date, a treia cerută */
bohr:function(p){
  if(!p){var lv=[1,2,3,4,5].sort(function(){return Math.random()-.5}).slice(0,3).sort(),nuA=rstep(1.6,3.4,0.02)*1e15,nuB=rstep(1.6,9.8,0.1)*1e14;
    var all=[['lm',nuA],['mh',nuB],['lh',nuA+nuB]].sort(function(){return Math.random()-.5});
    p={lo:lv[0],mid:lv[1],hi:lv[2],given:[[all[0][0],rpick([0,1]),all[0][1]],[all[1][0],rpick([0,1]),all[1][1]]],ask:[all[2][0],rpick([0,1])]};}
  var nm={lm:[p.lo,p.mid],mh:[p.mid,p.hi],lh:[p.lo,p.hi]},
      fq={};p.given.forEach(function(g){fq[g[0]]=g[2]});
  var ask=p.ask[0],res=ask==='lh'?fq.lm+fq.mh:ask==='lm'?fq.lh-fq.mh:fq.lh-fq.lm;
  function tr(key,up,nu,l){var a=nm[key],from=up?a[0]:a[1],to=up?a[1]:a[0];
    if(l==='ro')return (up?'absorbind':'emițând')+' un foton'+(nu?' cu frecvența '+fmt(nu,3)+' Hz':'')+', electronul trece de pe nivelul '+from+' pe nivelul '+to;
    if(l==='ru')return 'при '+(up?'поглощении':'испускании')+' фотона'+(nu?' частотой '+fmt(nu,3)+' Гц':'')+' электрон переходит с уровня '+from+' на уровень '+to;
    return 'when a photon'+(nu?' of frequency '+fmt(nu,3)+' Hz':'')+' is '+(up?'absorbed':'emitted')+', the electron moves from level '+from+' to level '+to}
  function ask_(l){var a=nm[ask],up=p.ask[1],from=up?a[0]:a[1],to=up?a[1]:a[0];
    if(l==='ro')return 'Care este frecvența fotonului '+(up?'absorbit':'emis')+' la tranziția electronului de pe nivelul '+from+' pe '+to+'?';
    if(l==='ru')return 'Какова частота фотона, '+(up?'поглощаемого':'испускаемого')+' при переходе электрона с уровня '+from+' на уровень '+to+'?';
    return 'What is the frequency of the photon '+(up?'absorbed':'emitted')+' when the electron moves from level '+from+' to level '+to+'?'}
  var g=p.given,cap=function(s){return s.charAt(0).toUpperCase()+s.slice(1)};
  var pb={pts:6,text:{},ans:{v:res,u:UHzL(),k:0,sig:3}};
  ['ro','ru','en'].forEach(function(l){pb.text[l]=cap(tr(g[0][0],g[0][1],g[0][2],l))+'. '+cap(tr(g[1][0],g[1][1],g[1][2],l))+(l==='ro'?' în același atom. ':l==='ru'?' в том же атоме. ':' in the same atom. ')+ask_(l)});
  function E(k){return '<i>hν</i><sub>'+nm[k][0]+nm[k][1]+'</sub> = <i>E</i><sub>'+nm[k][1]+'</sub> − <i>E</i><sub>'+nm[k][0]+'</sub>'}
  var fin=ask==='lh'?'ν<sub>'+p.lo+p.hi+'</sub> = ν<sub>'+p.lo+p.mid+'</sub> + ν<sub>'+p.mid+p.hi+'</sub>':ask==='lm'?'ν<sub>'+p.lo+p.mid+'</sub> = ν<sub>'+p.lo+p.hi+'</sub> − ν<sub>'+p.mid+p.hi+'</sub>':'ν<sub>'+p.mid+p.hi+'</sub> = ν<sub>'+p.lo+p.hi+'</sub> − ν<sub>'+p.lo+p.mid+'</sub>';
  var pd=L3('postulatul II al lui Bohr','второй постулат Бора','Bohr’s second postulate');
  pb.steps=[{f:E('lm'),p:1,d:pd},{f:E('mh'),p:1,d:pd},{f:E('lh'),p:1,d:pd},{f:'<i>'+fin+'</i>',p:1,d:L3('formula finală','итоговая формула','final formula')},st5.ans(pb)];
  pb.fig=function(){var y={};[p.lo,p.mid,p.hi].forEach(function(n,i){y[n]=150-i*55});
    var s='';[p.lo,p.mid,p.hi].forEach(function(n){s+='<line x1="30" y1="'+y[n]+'" x2="250" y2="'+y[n]+'" stroke="currentColor" stroke-width="2"/><text x="258" y="'+(y[n]+4)+'" font-size="13" font-style="italic">E<tspan font-size="10" dy="3">'+n+'</tspan></text>'});
    var id='bh'+Math.random().toString(36).slice(2,6);s+=arrowDefs(id);
    var xs={lm:70,mh:140,lh:205};
    function arr(k,up,c,dash){var a=nm[k],y1=up?y[a[0]]:y[a[1]],y2=up?y[a[1]]:y[a[0]];return '<line x1="'+xs[k]+'" y1="'+y1+'" x2="'+xs[k]+'" y2="'+(y2+(up?6:-6))+'" stroke="'+c+'" stroke-width="2.2" '+(dash?'stroke-dasharray="5 4"':'')+' marker-end="url(#'+id+')"/>'}
    g.forEach(function(x){s+=arr(x[0],x[1],'var(--acc)')});s+=arr(ask,p.ask[1],'var(--warn)',true);
    s+='<text x="'+xs[ask]+'" y="'+(y[nm[ask][1]]-8)+'" font-size="13" text-anchor="middle" fill="var(--warn)">?</text>';
    return svgWrap(290,170,s,'Bohr',1.15)};
  return pb}
};
GENS.bohr.w=3;GENS.U.w=1.2;
var OFFICIAL=[
{s:'sb26',g:'U',p:{L:6.0e-19,lam:198.9}},
{s:'ss26',g:'L',p:{lam:198.9,U:2.0}},
{s:'pr26',g:'nu',p:{L:2.70,U:3.93}},
{s:'es26-1',g:'Lv',p:{lam:400,v:600,m:9.1e-31}},
{s:'es26-2',g:'Ef',p:{U:1.0,L:2.3}},
{s:'sb25',g:'bohr',p:{lo:1,mid:2,hi:4,given:[['lh',1,3.08e15],['mh',0,6.2e14]],ask:['lm',0]}},
{s:'ss25',g:'bohr',p:{lo:1,mid:2,hi:5,given:[['lm',0,2.46e15],['mh',0,6.91e14]],ask:['lh',1]}},
{s:'pr25',g:'bohr',p:{lo:1,mid:3,hi:4,given:[['lm',0,2.92e15],['mh',1,1.6e14]],ask:['lh',0]}},
{s:'es25-1',g:'bohr',p:{lo:1,mid:3,hi:5,given:[['lh',1,3.16e15],['lm',0,2.93e15]],ask:['mh',1]}}
];
var THEORY={
ro:'<h2>Cum se rezolvă itemul 5</h2><ul><li>6 p: legea/postulatul (1 p fiecare), formula finală (1 p), răspunsul: valoarea (1 p) + unitatea (1 p).</li><li><b>Efect fotoelectric:</b> <i>hν</i> = <i>L</i><sub>e</sub> + <i>E</i><sub>c max</sub>, cu <i>ν</i> = <i>c</i>/<i>λ</i> și <i>E</i><sub>c max</sub> = <i>eU</i><sub>stopare</sub> = <i>mv</i><sup>2</sup>/2.</li><li><b>Modelul Bohr:</b> la fiecare tranziție <i>hν</i> = <i>E</i><sub>sus</sub> − <i>E</i><sub>jos</sub>. Pentru trei niveluri, frecvența tranziției „mari” este suma celorlalte două.</li><li>Transformă unitățile: 1 eV = 1,6·10<sup>−19</sup> J, 1 nm = 10<sup>−9</sup> m. Răspunsul fără unitate pierde 1 p.</li><li>Constante (din anexa testului): <i>h</i> = 6,63·10<sup>−34</sup> J·s, <i>c</i> = 3,00·10<sup>8</sup> m/s, <i>e</i> = 1,60·10<sup>−19</sup> C.</li></ul>',
ru:'<h2>Как решать задание 5</h2><ul><li>6 б: закон/постулат (по 1 б), итоговая формула (1 б), ответ: число (1 б) + единица (1 б).</li><li><b>Фотоэффект:</b> <i>hν</i> = <i>A</i><sub>вых</sub> + <i>E</i><sub>к max</sub>, где <i>ν</i> = <i>c</i>/<i>λ</i> и <i>E</i><sub>к max</sub> = <i>eU</i><sub>з</sub> = <i>mv</i><sup>2</sup>/2.</li><li><b>Модель Бора:</b> для каждого перехода <i>hν</i> = <i>E</i><sub>верх</sub> − <i>E</i><sub>ниж</sub>. Для трёх уровней частота «большого» перехода равна сумме двух других.</li><li>Переводите единицы: 1 эВ = 1,6·10<sup>−19</sup> Дж, 1 нм = 10<sup>−9</sup> м. Ответ без единицы теряет 1 б.</li><li>Константы: <i>h</i> = 6,63·10<sup>−34</sup> Дж·с, <i>c</i> = 3,00·10<sup>8</sup> м/с, <i>e</i> = 1,60·10<sup>−19</sup> Кл.</li></ul>',
en:'<h2>How to solve item 5</h2><ul><li>6 pts: each law/postulate (1 pt), final formula (1 pt), answer: value (1 pt) + unit (1 pt).</li><li><b>Photoelectric effect:</b> <i>hν</i> = <i>W</i> + <i>E</i><sub>k max</sub>, with <i>ν</i> = <i>c</i>/<i>λ</i> and <i>E</i><sub>k max</sub> = <i>eU</i><sub>stop</sub> = <i>mv</i><sup>2</sup>/2.</li><li><b>Bohr model:</b> for every transition <i>hν</i> = <i>E</i><sub>upper</sub> − <i>E</i><sub>lower</sub>. With three levels, the frequency of the “long” transition is the sum of the other two.</li><li>Convert units: 1 eV = 1.6·10<sup>−19</sup> J, 1 nm = 10<sup>−9</sup> m. An answer without a unit loses 1 pt.</li><li>Constants: <i>h</i> = 6.63·10<sup>−34</sup> J·s, <i>c</i> = 3.00·10<sup>8</sup> m/s, <i>e</i> = 1.60·10<sup>−19</sup> C.</li></ul>'
};
