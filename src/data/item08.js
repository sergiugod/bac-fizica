/* ITEMUL 8 · Termodinamica gazului ideal monoatomic (9 p) */
var ITEM={n:8,type:'calc',printN:8,points:9,
title:{ro:'Termodinamica gazului ideal',ru:'Термодинамика идеального газа',en:'Ideal-gas thermodynamics'},
part:{ro:'Partea a II-a',ru:'Часть II',en:'Part II'},domains:['term']};
function UQ(){return [[L3('J','Дж'),1],[L3('kJ','кДж'),1e3],[L3('MJ','МДж'),1e6]]}
function UT(){return [[L3('K','К'),1]]}
function A8(pb){return {f:function(){return ansText(pb)+(pb.ans.abs?' <span style="font-size:13px;color:var(--muted)">('+{ro:'semnul „−” arată căldura cedată',ru:'знак «−» означает отданную теплоту',en:'a “−” sign means heat given off'}[lang]+')</span>':'')},p:2,d:L3('valoarea numerică 1 p, unitatea 1 p','числовое значение 1 б, единица 1 б','value 1 pt, unit 1 pt')}}
var FIN=L3('formula finală','итоговая формула','final formula');
var S8={I:{f:'<i>Q</i> = Δ<i>U</i> + <i>L</i>',p:1,d:L3('principiul I al termodinamicii','первый закон термодинамики','first law of thermodynamics')},
  dU:{f:'Δ<i>U</i> = '+fr('3','2')+'<i>νR</i>Δ<i>T</i>',p:1,d:L3('variația energiei interne (gaz monoatomic)','изменение внутренней энергии (одноатомный газ)','change in internal energy (monatomic gas)')},
  st:{f:'<i>pV</i> = <i>νRT</i>',p:1,d:L3('ecuația de stare','уравнение состояния','equation of state')}};
var PROC={v:L3('izocor (V = const)','изохорный (V = const)','isochoric (V = const)'),p:L3('izobar (p = const)','изобарный (p = const)','isobaric (p = const)')};
/* graficul procesului: tip 'VT0' (dreaptă prin origine în V–T), 'pT0', 'VTh' (orizontală în V–T), 'pTh' */
function procFig(kind,up){
  var s='',id='g'+Math.random().toString(36).slice(2,6),W=230,H=170,O=[40,145];
  s+=arrowDefs(id)+'<line x1="'+O[0]+'" y1="'+O[1]+'" x2="'+(W-8)+'" y2="'+O[1]+'" stroke="currentColor" stroke-width="1.4" marker-end="url(#'+id+')"/><line x1="'+O[0]+'" y1="'+O[1]+'" x2="'+O[0]+'" y2="8" stroke="currentColor" stroke-width="1.4" marker-end="url(#'+id+')"/>';
  var ay=kind.charAt(0)==='V'?'V':'p';
  s+='<text x="'+(O[0]-14)+'" y="18" font-size="14" font-style="italic">'+ay+'</text><text x="'+(W-12)+'" y="'+(O[1]+18)+'" font-size="14" font-style="italic">T</text><text x="'+(O[0]-12)+'" y="'+(O[1]+15)+'" font-size="12">0</text>';
  var a,b;if(kind.indexOf('0')>-1){a=[85,110];b=[175,45];s+='<line x1="'+O[0]+'" y1="'+O[1]+'" x2="'+a[0]+'" y2="'+a[1]+'" stroke="currentColor" stroke-dasharray="4 4" opacity=".6"/>'}else{a=[85,70];b=[185,70]}
  if(!up){var t=a;a=b;b=t}
  s+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="var(--acc)" stroke-width="2.6" marker-end="url(#'+id+')"/>';
  s+='<circle cx="'+a[0]+'" cy="'+a[1]+'" r="3.5" fill="currentColor"/><text x="'+(a[0]-4)+'" y="'+(a[1]-9)+'" font-size="13">1</text><text x="'+(b[0]+4)+'" y="'+(b[1]-9)+'" font-size="13">2</text>';
  [a,b].forEach(function(p){s+='<path d="M'+O[0]+' '+p[1]+' H'+p[0]+' V'+O[1]+'" fill="none" stroke="currentColor" stroke-dasharray="3 3" opacity=".45"/>'});
  return svgWrap(W,H,s,'process',1.15);
}
var GENS={
/* proces izocor (V const în graficul V–T): Q = 3/2·V·Δp */
isoV:function(p){
  p=p||{V:rpick([2,2.5,3,4,5,6,8]),dp:rpick([20,25,40,50,60,80,100]),up:Math.random()<.5};
  var Q=1.5*p.V*1e-3*p.dp*1e3*(p.up?1:-1);
  var pb={pts:9,ans:{v:Q,u:UQ(),k:Math.abs(Q)>=1000?1:0,sig:3,abs:true},fig:function(){return procFig('VTh',p.up)},
    text:{ro:'O cantitate de gaz ideal monoatomic care ocupă volumul inițial '+v_('V')+' = '+fmt(p.V,2)+' L este '+(p.up?'încălzită':'răcită')+', astfel încât presiunea a '+(p.up?'crescut':'scăzut')+' cu Δ'+v_('p')+' = '+fmt(p.dp,3)+' kPa. Analizați graficul dependenței volumului gazului de temperatură și identificați procesul termodinamic. Determinați cantitatea de căldură '+(p.up?'primită':'cedată')+' de gaz în acest proces.',
          ru:'Идеальный одноатомный газ, занимающий объём '+v_('V')+' = '+fmt(p.V,2)+' л, '+(p.up?'нагревают':'охлаждают')+' так, что давление '+(p.up?'увеличилось':'уменьшилось')+' на Δ'+v_('p')+' = '+fmt(p.dp,3)+' кПа. Проанализируйте график зависимости объёма газа от температуры и определите процесс. Найдите количество теплоты, '+(p.up?'полученное':'отданное')+' газом.',
          en:'A monatomic ideal gas occupying '+v_('V')+' = '+fmt(p.V,2)+' L is '+(p.up?'heated':'cooled')+' so that its pressure '+(p.up?'rises':'falls')+' by Δ'+v_('p')+' = '+fmt(p.dp,3)+' kPa. Use the volume–temperature graph to identify the process, and find the heat '+(p.up?'absorbed':'given off')+' by the gas.'}};
  pb.steps=[{f:'<i>V</i> = const',p:1,d:L3('procesul este '+PROC.v.ro,'процесс '+PROC.v.ru,'the process is '+PROC.v.en)},S8.I,S8.dU,{f:'<i>L</i> = 0',p:1,d:L3('lucrul mecanic','работа газа','work done')},S8.st,
    {f:'<i>V</i>Δ<i>p</i> = <i>νR</i>Δ<i>T</i>',p:1,d:L3('variația presiunii prin variația temperaturii','изменение давления через изменение температуры','pressure change via temperature change')},
    {f:'<i>Q</i> = '+fr('3','2')+'<i>V</i>Δ<i>p</i>',p:1,d:FIN},A8(pb)];return pb},
/* izobar: se dă V1, p și cum se schimbă volumul sau temperatura */
isoP:function(p){
  p=p||{V:rpick([2,3,4,5,6,8,10]),pr:rpick([100,150,200,250]),k:rpick([2,3]),what:rpick(['Vdown','Tup','Vup'])};
  var V2=p.what==='Vdown'?p.V/p.k:p.V*p.k,Q=2.5*p.pr*1e3*(V2-p.V)*1e-3,up=V2>p.V;
  var w={ro:p.k===2?'două':'trei',ru:p.k===2?'два':'три',en:p.k===2?'two':'three'};
  var how={Vdown:L3('volumul s-a micșorat de '+w.ro+' ori','объём уменьшился в '+w.ru+' раза','its volume decreased '+w.en+' times'),
           Vup:L3('volumul s-a mărit de '+w.ro+' ori','объём увеличился в '+w.ru+' раза','its volume increased '+w.en+' times'),
           Tup:L3('temperatura s-a mărit de '+w.ro+' ori','температура увеличилась в '+w.ru+' раза','its temperature increased '+w.en+' times')}[p.what];
  var pb={pts:9,ans:{v:Q,u:UQ(),k:Math.abs(Q)>=1000?1:0,sig:3,abs:true},
    text:{ro:'O cantitate de gaz ideal monoatomic care ocupă volumul de '+v_('V')+' = '+fmt(p.V,2)+' L este transformată izobar, astfel încât '+how.ro+'. Ce cantitate de căldură a '+(up?'primit':'cedat')+' gazul în această transformare, dacă presiunea este '+v_('p')+' = '+fmt(p.pr,3)+' kPa?',
          ru:'Идеальный одноатомный газ объёмом '+v_('V')+' = '+fmt(p.V,2)+' л изобарно переводят в состояние, в котором '+how.ru+'. Какое количество теплоты '+(up?'получил':'отдал')+' газ, если давление '+v_('p')+' = '+fmt(p.pr,3)+' кПа?',
          en:'A monatomic ideal gas of volume '+v_('V')+' = '+fmt(p.V,2)+' L undergoes an isobaric process in which '+how.en+'. How much heat did the gas '+(up?'absorb':'give off')+' if the pressure is '+v_('p')+' = '+fmt(p.pr,3)+' kPa?'}};
  pb.steps=[S8.I,S8.dU,{f:'<i>L</i> = <i>p</i>Δ<i>V</i>',p:1,d:L3('lucrul mecanic','работа газа','work done')},
    {f:'<i>p</i>Δ<i>V</i> = <i>νR</i>Δ<i>T</i>',p:1,d:L3('variația volumului prin variația temperaturii','изменение объёма через изменение температуры','volume change via temperature change')},
    {f:'Δ<i>V</i> = <i>V</i><sub>2</sub> − <i>V</i><sub>1</sub>',p:1,d:L3('variația volumului','изменение объёма','change in volume')},
    {f:'<i>V</i><sub>2</sub> = '+(p.what==='Vdown'?fr('<i>V</i><sub>1</sub>',p.k):p.k+'<i>V</i><sub>1</sub>')+(p.what==='Tup'?' ('+{ro:'V/T = const',ru:'V/T = const',en:'V/T = const'}[lang]+')':''),p:1,d:L3('relația dintre volumul inițial și final','связь начального и конечного объёма','initial vs final volume')},
    {f:'<i>Q</i> = '+fr('5','2')+'<i>p</i>(<i>V</i><sub>2</sub> − <i>V</i><sub>1</sub>)',p:1,d:FIN},A8(pb)];return pb},
/* izobar: ν moli primesc Q; se cere temperatura finală */
isoPT:function(p){
  p=p||(function(){var nu=rpick([1,2]),dT=rpick([20,40,50,60,80,100]);return{nu:nu,Q:+(2.5*nu*C.R*dT).toFixed(1),T0:rpick([250,273,280,300,320])}})();
  var T=p.T0+p.Q/(2.5*p.nu*C.R);
  var pb={pts:9,ans:{v:T,u:UT(),k:0,sig:3},
    text:{ro:'La încălzirea izobară a '+(p.nu===1?'unui mol':p.nu+' moli')+' de gaz ideal monoatomic se consumă o cantitate de căldură egală cu '+fmt(p.Q,4)+' J. Determinați temperatura finală a gazului, dacă cea inițială a fost egală cu '+fmt(p.T0,3)+' K.',
          ru:'При изобарном нагревании '+(p.nu===1?'одного моля':p.nu+' молей')+' идеального одноатомного газа затрачено '+fmt(p.Q,4)+' Дж теплоты. Определите конечную температуру газа, если начальная равна '+fmt(p.T0,3)+' К.',
          en:'Isobaric heating of '+(p.nu===1?'one mole':p.nu+' moles')+' of a monatomic ideal gas uses '+fmt(p.Q,4)+' J of heat. Find the final temperature if the initial one was '+fmt(p.T0,3)+' K.'}};
  pb.steps=[{f:'<i>p</i> = const',p:1,d:L3('procesul este '+PROC.p.ro,'процесс '+PROC.p.ru,'the process is '+PROC.p.en)},S8.I,S8.dU,{f:'<i>L</i> = <i>p</i>Δ<i>V</i>',p:1,d:L3('lucrul mecanic','работа газа','work done')},
    {f:'<i>p</i>Δ<i>V</i> = <i>νR</i>Δ<i>T</i>',p:1,d:L3('ecuația de stare pentru p = const','уравнение состояния при p = const','equation of state at constant p')},
    {f:'<i>Q</i> = '+fr('5','2')+'<i>νR</i>(<i>T</i><sub>2</sub> − <i>T</i><sub>1</sub>)',p:1,d:L3('căldura în procesul izobar','теплота в изобарном процессе','heat in an isobaric process')},
    {f:'<i>T</i><sub>2</sub> = <i>T</i><sub>1</sub> + '+fr('2<i>Q</i>','5<i>νR</i>'),p:1,d:FIN},A8(pb)];return pb},
/* graficul arată procesul (dreaptă prin origine): 1 mol, se cere Q sau ΔT */
graph:function(p){
  p=p||{kind:rpick(['VT0','pT0']),dT:rpick([100,150,200,250,300,400]),up:Math.random()<.5,ask:rpick(['Q','dT'])};
  var isoP=p.kind==='VT0',cf=isoP?2.5:1.5,Qabs=cf*C.R*p.dT,Q=Qabs*(p.up?1:-1);
  if(p.ask==='dT'&&p.Q)Qabs=p.Q;
  var res=p.ask==='Q'?Q:(p.Q?p.Q/(cf*C.R):p.dT);
  var Qshow=p.Q||+Qabs.toFixed(1);
  var pb={pts:9,fig:function(){return procFig(p.kind,p.up)},
    ans:p.ask==='Q'?{v:Q,u:UQ(),k:Math.abs(Q)>=1000?1:0,sig:3,abs:true}:{v:res,u:UT(),k:0,sig:3},
    text:p.ask==='Q'?{ro:'Un mol de gaz ideal monoatomic este '+(p.up?'încălzit':'răcit')+', astfel încât temperatura acestuia '+(p.up?'crește':'scade')+' cu '+fmt(p.dT,3)+' K, conform diagramei. Indicați tipul procesului și determinați căldura '+(p.up?'transmisă gazului':'cedată de gaz')+'.',
        ru:'Один моль идеального одноатомного газа '+(p.up?'нагревают':'охлаждают')+' так, что его температура '+(p.up?'повышается':'понижается')+' на '+fmt(p.dT,3)+' К согласно диаграмме. Укажите вид процесса и определите количество теплоты, '+(p.up?'переданное газу':'отданное газом')+'.',
        en:'One mole of a monatomic ideal gas is '+(p.up?'heated':'cooled')+' so that its temperature '+(p.up?'rises':'falls')+' by '+fmt(p.dT,3)+' K, as shown in the diagram. Name the process and find the heat '+(p.up?'given to':'given off by')+' the gas.'}
      :{ro:'Un mol de gaz ideal monoatomic este încălzit, astfel încât temperatura crește conform diagramei. Indicați tipul procesului și determinați variația temperaturii gazului, dacă acesta a primit o cantitate de căldură egală cu '+fmt(Qshow,4)+' J.',
        ru:'Один моль идеального одноатомного газа нагревают, и его температура растёт согласно диаграмме. Укажите вид процесса и определите изменение температуры газа, если он получил '+fmt(Qshow,4)+' Дж теплоты.',
        en:'One mole of a monatomic ideal gas is heated and its temperature rises as shown in the diagram. Name the process and find the change in temperature if the gas received '+fmt(Qshow,4)+' J of heat.'}};
  if(p.ask==='dT'){p.up=true}
  pb.steps=[{f:isoP?'<i>V</i>/<i>T</i> = const ⇒ <i>p</i> = const':'<i>p</i>/<i>T</i> = const ⇒ <i>V</i> = const',p:1,d:L3('dreapta trece prin origine: procesul este '+(isoP?PROC.p.ro:PROC.v.ro),'прямая через начало координат: процесс '+(isoP?PROC.p.ru:PROC.v.ru),'a line through the origin: '+(isoP?PROC.p.en:PROC.v.en))},
    S8.I,S8.dU,{f:isoP?'<i>L</i> = <i>p</i>Δ<i>V</i>':'<i>L</i> = 0',p:1,d:L3('lucrul mecanic','работа газа','work done')},
    isoP?{f:'<i>p</i>Δ<i>V</i> = <i>νR</i>Δ<i>T</i>',p:1,d:L3('ecuația de stare','уравнение состояния','equation of state')}:{f:'Δ<i>U</i> = <i>Q</i>',p:1,d:L3('toată căldura schimbă energia internă','вся теплота идёт на изменение внутренней энергии','all the heat changes the internal energy')},
    {f:'<i>Q</i> = '+fr(isoP?'5':'3','2')+'<i>νR</i>Δ<i>T</i>',p:1,d:L3('căldura în acest proces','теплота в этом процессе','heat in this process')},
    {f:p.ask==='Q'?'<i>Q</i> = '+fr(isoP?'5':'3','2')+'<i>νR</i>Δ<i>T</i>':'Δ<i>T</i> = '+fr('2<i>Q</i>',(isoP?'5':'3')+'<i>νR</i>'),p:1,d:FIN},A8(pb)];
  return pb},
/* izobar cu ΔV dat (volumul scade conform diagramei) */
dV:function(p){
  p=p||{dV:rpick([-0.1,-0.2,-0.4,-0.5,0.2,0.3,0.4,0.5]),pr:rpick([1.0,1.5,2.0])};
  var Q=2.5*p.pr*1e5*p.dV*1e-3,up=p.dV>0;
  var pb={pts:9,ans:{v:Q,u:UQ(),k:0,sig:3,abs:true},fig:function(){return procFig('VT0',up)},
    text:{ro:'Un gaz ideal monoatomic este '+(up?'încălzit':'răcit')+', astfel încât volumul '+(up?'crește':'scade')+' conform diagramei. Indicați tipul procesului și determinați cantitatea de căldură '+(up?'primită':'cedată')+' de gaz, dacă variația volumului gazului este egală cu '+fmt(p.dV,2)+' L, iar presiunea inițială a lui este '+fmt(p.pr*1e5,2)+' Pa.',
          ru:'Идеальный одноатомный газ '+(up?'нагревают':'охлаждают')+', и его объём '+(up?'увеличивается':'уменьшается')+' согласно диаграмме. Укажите вид процесса и найдите количество теплоты, '+(up?'полученное':'отданное')+' газом, если изменение объёма равно '+fmt(p.dV,2)+' л, а начальное давление '+fmt(p.pr*1e5,2)+' Па.',
          en:'A monatomic ideal gas is '+(up?'heated':'cooled')+' and its volume '+(up?'increases':'decreases')+' as shown. Name the process and find the heat '+(up?'absorbed':'given off')+' if the change in volume is '+fmt(p.dV,2)+' L and the initial pressure is '+fmt(p.pr*1e5,2)+' Pa.'}};
  pb.steps=[{f:'<i>p</i> = const',p:2,d:L3('identificarea procesului: '+PROC.p.ro,'определение процесса: '+PROC.p.ru,'the process: '+PROC.p.en)},S8.I,S8.dU,{f:'<i>L</i> = <i>p</i>Δ<i>V</i>',p:1,d:L3('lucrul mecanic','работа газа','work done')},
    {f:'<i>p</i>Δ<i>V</i> = <i>νR</i>Δ<i>T</i>',p:1,d:L3('variația volumului prin variația temperaturii','изменение объёма через изменение температуры','volume change via temperature change')},
    {f:'<i>Q</i> = '+fr('5','2')+'<i>p</i>Δ<i>V</i>',p:1,d:FIN},A8(pb)];return pb}
};
var OFFICIAL=[
{s:'sb26',g:'isoV',p:{V:4,dp:50,up:true}},
{s:'ss26',g:'isoV',p:{V:4,dp:50,up:false}},
{s:'pr26',g:'isoP',p:{V:8,pr:100,k:2,what:'Vdown'}},
{s:'es26-1',g:'isoP',p:{V:2,pr:100,k:2,what:'Tup'}},
{s:'es26-2',g:'isoPT',p:{nu:1,Q:831,T0:300}},
{s:'sb25',g:'graph',p:{kind:'VT0',up:true,ask:'dT',Q:8310,dT:400}},
{s:'ss25',g:'dV',p:{dV:-0.2,pr:1.0}}
];
var THEORY={
ro:'<h2>Cum se rezolvă itemul 8</h2><ul><li>9 p: identificarea procesului (1 p), principiul I (1 p), Δ<i>U</i> (1 p), lucrul <i>L</i> (1 p), ecuația de stare (1 p), legătura cu datele (1 p), formula finală (1 p), răspunsul: valoarea (1 p) + unitatea (1 p).</li><li><b>Din grafic:</b> în coordonatele <i>V</i>–<i>T</i> o dreaptă prin origine = izobar, o orizontală = izocor; în <i>p</i>–<i>T</i> o dreaptă prin origine = izocor.</li><li>Gaz monoatomic: Δ<i>U</i> = (3/2)<i>νR</i>Δ<i>T</i>. Izocor: <i>Q</i> = Δ<i>U</i> = (3/2)<i>V</i>Δ<i>p</i>. Izobar: <i>Q</i> = (5/2)<i>νR</i>Δ<i>T</i> = (5/2)<i>p</i>Δ<i>V</i>.</li><li><b>Unități SI:</b> 1 L = 10<sup>−3</sup> m³, 1 kPa = 10³ Pa. Căldura cedată iese cu semnul „−”.</li></ul>',
ru:'<h2>Как решать задание 8</h2><ul><li>9 б: определение процесса (1 б), первый закон (1 б), Δ<i>U</i> (1 б), работа (1 б), уравнение состояния (1 б), связь с данными (1 б), итоговая формула (1 б), ответ: число (1 б) + единица (1 б).</li><li><b>По графику:</b> в осях <i>V</i>–<i>T</i> прямая через начало координат — изобара, горизонталь — изохора; в осях <i>p</i>–<i>T</i> прямая через начало — изохора.</li><li>Одноатомный газ: Δ<i>U</i> = (3/2)<i>νR</i>Δ<i>T</i>. Изохора: <i>Q</i> = Δ<i>U</i> = (3/2)<i>V</i>Δ<i>p</i>. Изобара: <i>Q</i> = (5/2)<i>νR</i>Δ<i>T</i> = (5/2)<i>p</i>Δ<i>V</i>.</li><li><b>Единицы СИ:</b> 1 л = 10<sup>−3</sup> м³, 1 кПа = 10³ Па. Отданная теплота получается со знаком «−».</li></ul>',
en:'<h2>How to solve item 8</h2><ul><li>9 pts: naming the process (1 pt), first law (1 pt), Δ<i>U</i> (1 pt), work (1 pt), equation of state (1 pt), link to the data (1 pt), final formula (1 pt), answer: value (1 pt) + unit (1 pt).</li><li><b>From the graph:</b> on <i>V</i>–<i>T</i> axes a line through the origin is isobaric and a horizontal line is isochoric; on <i>p</i>–<i>T</i> axes a line through the origin is isochoric.</li><li>Monatomic gas: Δ<i>U</i> = (3/2)<i>νR</i>Δ<i>T</i>. Isochoric: <i>Q</i> = Δ<i>U</i> = (3/2)<i>V</i>Δ<i>p</i>. Isobaric: <i>Q</i> = (5/2)<i>νR</i>Δ<i>T</i> = (5/2)<i>p</i>Δ<i>V</i>.</li><li><b>SI units:</b> 1 L = 10<sup>−3</sup> m³, 1 kPa = 10³ Pa. Heat given off comes out negative.</li></ul>'
};
