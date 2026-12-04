/* ITEMUL 7 · Electrostatică și lucru/impuls (7 p) */
var ITEM={n:7,type:'calc',printN:7,points:7,
title:{ro:'Electrostatică și lucru mecanic',ru:'Электростатика и работа',en:'Electrostatics & work'},
part:{ro:'Partea a II-a',ru:'Часть II',en:'Part II'},domains:['el','mec']};
function A7(pb){return {f:function(){return ansText(pb)},p:2,d:L3('valoarea numerică 1 p, unitatea 1 p','числовое значение 1 б, единица 1 б','value 1 pt, unit 1 pt')}}
var FIN=L3('formula finală','итоговая формула','final formula');
var GENS={
/* punctul în care câmpul rezultant este nul */
field:function(p){
  p=p||(function(){var n=rpick([2,3,4,5]),same=Math.random()<.65,d=same?(n+1)*rpick([2,3,4,5]):(n-1)*rpick([3,4,5,6,8]);
    return {same:same,n:n,d:d,sg:rpick(['+','−']),from:rpick([1,2])}})();
  /* |q1|/|q2| = n² ; „same”: punctul e între sarcini, aproape de q2; altfel e în afara lor, de partea sarcinii mai mici (q2) */
  var small=p.rev?1:2,x2=p.same?p.d/(p.n+1):p.d/(p.n-1), x=p.from===small?x2:(p.same?p.d-x2:p.d+x2);
  var RQ=p.rev?'|'+v_('q','2')+'|/|'+v_('q','1')+'|':'|'+v_('q','1')+'|/|'+v_('q','2')+'|';
  var s1=p.sg,s2=p.same?p.sg:(p.sg==='+'?'−':'+'),r=p.n*p.n;
  var sig=function(s){return s==='+'?'&gt; 0':'&lt; 0'};
  var pb={pts:7,ans:{v:x/100,u:[[L3('mm','мм'),1e-3],[L3('cm','см'),1e-2],[L3('m','м'),1]],k:1,sig:3},
    text:{ro:'Două corpuri punctiforme electrizate, cu sarcinile '+v_('q','1')+' '+sig(s1)+' și '+v_('q','2')+' '+sig(s2)+', sunt situate în vid la distanța '+v_('d')+' = '+fmt(p.d,3)+' cm unul de altul. Determinați la ce distanță '+v_('x')+' de la '+(p.from===2?'al doilea':'primul')+' corp, pe dreapta care unește corpurile, câmpul electric rezultant are intensitate nulă, dacă raportul sarcinilor electrice este '+RQ+' = '+r+'.',
          ru:'Два точечных заряженных тела с зарядами '+v_('q','1')+' '+sig(s1)+' и '+v_('q','2')+' '+sig(s2)+' находятся в вакууме на расстоянии '+v_('d')+' = '+fmt(p.d,3)+' см друг от друга. На каком расстоянии '+v_('x')+' от '+(p.from===2?'второго':'первого')+' тела на прямой, соединяющей тела, напряжённость результирующего поля равна нулю, если '+RQ+' = '+r+'?',
          en:'Two point charges '+v_('q','1')+' '+sig(s1)+' and '+v_('q','2')+' '+sig(s2)+' are '+v_('d')+' = '+fmt(p.d,3)+' cm apart in a vacuum. At what distance '+v_('x')+' from the '+(p.from===2?'second':'first')+' charge, on the line joining them, is the resultant electric field zero, if '+RQ+' = '+r+'?'}};
  pb.fig=function(){var s='',id='q'+Math.random().toString(36).slice(2,6);s+=arrowDefs(id);
    var y=60,xA=60,xB=p.same?240:170;
    s+='<line x1="20" y1="'+y+'" x2="300" y2="'+y+'" stroke="currentColor" stroke-dasharray="4 4" opacity=".5"/>';
    s+='<circle cx="'+xA+'" cy="'+y+'" r="11" fill="var(--paper)" stroke="currentColor" stroke-width="1.8"/><text x="'+xA+'" y="'+(y+5)+'" font-size="14" text-anchor="middle">'+s1.replace('−','–')+'</text><text x="'+xA+'" y="'+(y+32)+'" font-size="13" text-anchor="middle" font-style="italic">q<tspan font-size="10" dy="3">1</tspan></text>';
    s+='<circle cx="'+xB+'" cy="'+y+'" r="11" fill="var(--paper)" stroke="currentColor" stroke-width="1.8"/><text x="'+xB+'" y="'+(y+5)+'" font-size="14" text-anchor="middle">'+s2.replace('−','–')+'</text><text x="'+xB+'" y="'+(y+32)+'" font-size="13" text-anchor="middle" font-style="italic">q<tspan font-size="10" dy="3">2</tspan></text>';
    s+='<line x1="'+xA+'" y1="'+(y-26)+'" x2="'+xB+'" y2="'+(y-26)+'" stroke="currentColor" marker-end="url(#'+id+')" marker-start="url(#'+id+')"/><text x="'+((xA+xB)/2)+'" y="'+(y-31)+'" font-size="13" text-anchor="middle" font-style="italic">d</text>';
    return svgWrap(320,105,s,'charges',1.2)};
  var E1=p.same?fr('|<i>q</i><sub>1</sub>|','(<i>d</i> − <i>x</i><sub>2</sub>)<sup>2</sup>'):fr('|<i>q</i><sub>1</sub>|','(<i>d</i> + <i>x</i><sub>2</sub>)<sup>2</sup>');
  pb.steps=[{f:'<i>E⃗</i> = <i>E⃗</i><sub>1</sub> + <i>E⃗</i><sub>2</sub> = 0',p:1,d:L3('intensitatea câmpului rezultant; punctul e '+(p.same?'între sarcini':'în afara lor, lângă sarcina mai mică'),'результирующая напряжённость; точка '+(p.same?'между зарядами':'снаружи, у меньшего заряда'),'resultant field; the point is '+(p.same?'between the charges':'outside them, next to the smaller charge'))},
    {f:'<i>E</i><sub>1</sub> = <i>E</i><sub>2</sub>',p:1,d:L3('egalarea intensităților','равенство напряжённостей','equal magnitudes')},
    {f:'<i>E</i><sub>1</sub> = <i>k</i><sub>e</sub>'+E1+', <i>E</i><sub>2</sub> = <i>k</i><sub>e</sub>'+fr('|<i>q</i><sub>2</sub>|','<i>x</i><sub>2</sub><sup>2</sup>'),p:2,d:L3('expresiile intensităților (câte 1 p)','выражения напряжённостей (по 1 б)','field expressions (1 pt each)')},
    {f:'<i>x</i><sub>2</sub> = '+fr('<i>d</i>',(p.same?'√(|<i>q</i><sub>1</sub>|/|<i>q</i><sub>2</sub>|) + 1':'√(|<i>q</i><sub>1</sub>|/|<i>q</i><sub>2</sub>|) − 1'))+(p.from===1?', <i>x</i> = <i>d</i> '+(p.same?'−':'+')+' <i>x</i><sub>2</sub>':''),p:1,d:FIN},A7(pb)];
  return pb},
/* condensator deconectat: se schimbă distanța dintre plăci */
cap:function(p){
  p=p||{U:rpick([100,120,150,200,240,300]),k:rpick([2,3,4]),inc:Math.random()<.5};
  var U2=p.inc?p.U*p.k:p.U/p.k,word={ro:p.k===2?'două':p.k===3?'trei':'patru',ru:p.k===2?'два':p.k===3?'три':'четыре',en:p.k===2?'two':p.k===3?'three':'four'};
  var pb={pts:7,ans:{v:U2,u:[[L3('V','В'),1],[L3('kV','кВ'),1e3]],k:0,sig:3},
    text:{ro:'Un condensator plan cu aer este încărcat de la o sursă de curent continuu până la tensiunea de '+fmt(p.U,3)+' V, apoi este deconectat de la aceasta. Care va fi tensiunea la bornele condensatorului la '+(p.inc?'mărirea':'micșorarea')+' distanței dintre plăci de '+word.ro+' ori, dacă el rămâne deconectat de la sursă?',
          ru:'Плоский воздушный конденсатор заряжен от источника постоянного тока до напряжения '+fmt(p.U,3)+' В и отключён от него. Каким станет напряжение на конденсаторе при '+(p.inc?'увеличении':'уменьшении')+' расстояния между пластинами в '+word.ru+' раза, если он остаётся отключённым?',
          en:'An air-filled parallel-plate capacitor is charged by a DC source to '+fmt(p.U,3)+' V and then disconnected. What will the voltage be if the distance between the plates is '+(p.inc?'increased':'reduced')+' '+word.en+' times while it stays disconnected?'}};
  pb.steps=[{f:'<i>q</i> = const',p:1,d:L3('sarcina se conservă (condensator deconectat)','заряд сохраняется (конденсатор отключён)','charge is conserved (disconnected)')},
    {f:'<i>C</i> = '+fr('<i>ε</i><sub>0</sub><i>S</i>','<i>d</i>'),p:1,d:L3('capacitatea condensatorului plan','ёмкость плоского конденсатора','parallel-plate capacitance')},
    {f:'<i>C</i>′ = '+(p.inc?fr('<i>C</i>',p.k):p.k+'<i>C</i>'),p:1,d:L3('capacitatea după modificare','ёмкость после изменения','new capacitance')},
    {f:'<i>U</i> = '+fr('<i>q</i>','<i>C</i>'),p:1,d:L3('definiția capacității','определение ёмкости','definition of capacitance')},
    {f:'<i>U</i>′ = <i>U</i>'+fr('<i>C</i>','<i>C</i>′')+' = <i>U</i>'+fr('<i>d</i>′','<i>d</i>'),p:1,d:FIN},A7(pb)];
  return pb},
/* graficul F(t): impulsul total e nul ⇒ ariile sunt egale */
imp:function(p){
  p=p||(function(){var F1,F2,t,t1;do{F1=rpick([4,5,6,8,10]);F2=rpick([3,4,5,6,8,10,12]);t=rpick([2,3,4,5,6,8,10,12]);t1=t*(F1+F2)/F2}while(Math.abs(t1-Math.round(t1))>1e-9);
    return {F1:F1,F2:F2,first:rpick(['+','−']),t:t,t1:t1,ask:rpick(['t','t1'])}})();
  /* primul triunghi: 0..t, vârf F1 (semnul „first”); al doilea: t..t1, vârf F2 cu semn opus */
  var res=p.ask==='t'?p.t:p.t1;
  var pb={pts:7,ans:{v:res,u:[[L3('s','с'),1],[L3('ms','мс'),1e-3],[L3('min','мин'),60]],k:0,sig:3}};
  var lab1=p.first==='+'?p.F1:-p.F1,lab2=p.first==='+'?-p.F2:p.F2;
  pb.text=p.ask==='t'?{ro:'Asupra unui corp aflat inițial în repaus acționează o forță de-a lungul axei <i>Ox</i>, a cărei proiecție variază în timp conform figurii. Care este momentul de timp <i>t</i> când forța își schimbă sensul, dacă se știe că la momentul '+v_('t','1')+' = '+fmt(p.t1,3)+' s corpul are viteză nulă? Scara ar putea să nu se respecte.',
      ru:'На покоившееся тело действует сила вдоль оси <i>Ox</i>, проекция которой меняется со временем согласно рисунку. В какой момент <i>t</i> сила меняет направление, если в момент '+v_('t','1')+' = '+fmt(p.t1,3)+' с скорость тела равна нулю? Масштаб может не соблюдаться.',
      en:'A force along the <i>Ox</i> axis acts on a body initially at rest; its component varies with time as shown. At what time <i>t</i> does the force change direction, if at '+v_('t','1')+' = '+fmt(p.t1,3)+' s the body is at rest? The figure may not be to scale.'}
   :{ro:'Asupra unui corp aflat inițial în repaus acționează o forță de-a lungul axei <i>Ox</i>, a cărei proiecție variază în timp conform figurii. Care este momentul de timp '+v_('t','1')+' când corpul se oprește, dacă se știe că la momentul <i>t</i> = '+fmt(p.t,3)+' s forța își schimbă sensul? Scara ar putea să nu se respecte.',
      ru:'На покоившееся тело действует сила вдоль оси <i>Ox</i>, проекция которой меняется согласно рисунку. В какой момент '+v_('t','1')+' тело остановится, если в момент <i>t</i> = '+fmt(p.t,3)+' с сила меняет направление? Масштаб может не соблюдаться.',
      en:'A force along the <i>Ox</i> axis acts on a body initially at rest, varying as shown. At what time '+v_('t','1')+' does the body stop, if the force changes direction at <i>t</i> = '+fmt(p.t,3)+' s? The figure may not be to scale.'};
  pb.fig=function(){var T=p.t1,tm=p.t*0.5,t2=p.t+(T-p.t)*0.5,ymax=Math.max(lab1,lab2),ymin=Math.min(lab1,lab2);
    return plot({xmax:T*1.2,ymin:ymin*1.25,ymax:ymax*1.25,xl:'t, s',yl:'F<tspan font-size="9" dy="3">x</tspan><tspan dy="-3">, N</tspan>',
      pts:[[0,0],[tm,lab1],[p.t,0],[t2,lab2],[T,0]],xt:[],yt:[lab1,lab2],dash:[[tm,lab1],[t2,lab2]],
      labels:[[p.t,p.ask==='t'?'t':dsep(p.t),lab1>0?16:-6],[T,p.ask==='t'?dsep(p.t1):'t₁',lab1>0?-6:16]]})};
  pb.steps=[{f:'Δ<i>p</i> = <i>F</i>Δ<i>t</i>',p:1,d:L3('teorema variației impulsului','теорема об изменении импульса','impulse–momentum theorem')},
    {f:'Δ<i>p</i> = <i>m</i>Δ<i>v</i>',p:1,d:L3('variația impulsului','изменение импульса','change in momentum')},
    {f:'Δ<i>v</i> = 0',p:1,d:L3('viteza inițială și finală sunt nule','начальная и конечная скорости равны нулю','initial and final speeds are zero')},
    {f:'<i>F</i>Δ<i>t</i> = Aria(<i>F</i><sub>x</sub>, <i>Ot</i>) = 0 ⇒ '+fr(p.F1+'·<i>t</i>','2')+' = '+fr(p.F2+'·(<i>t</i><sub>1</sub> − <i>t</i>)','2'),p:1,d:L3('impulsul forței = aria de sub grafic','импульс силы = площадь под графиком','impulse = area under the graph')},
    {f:p.ask==='t'?'<i>t</i> = <i>t</i><sub>1</sub>'+fr('|<i>F</i><sub>2</sub>|','|<i>F</i><sub>1</sub>| + |<i>F</i><sub>2</sub>|'):'<i>t</i><sub>1</sub> = <i>t</i>'+fr('|<i>F</i><sub>1</sub>| + |<i>F</i><sub>2</sub>|','|<i>F</i><sub>2</sub>|'),p:1,d:FIN},A7(pb)];
  return pb}
};
GENS.field.w=2;
var OFFICIAL=[
{s:'sb26',g:'field',p:{same:true,n:4,d:20,sg:'−',from:2}},
{s:'ss26',g:'field',p:{same:true,n:2,d:9,sg:'+',from:2}},
{s:'pr26',g:'field',p:{same:false,n:3,d:16,sg:'+',from:1,rev:true}},
{s:'es26-1',g:'field',p:{same:true,n:2,d:9,sg:'+',from:2}},
{s:'es26-2',g:'cap',p:{U:200,k:2,inc:false}},
{s:'sb25',g:'imp',p:{F1:5,F2:8,first:'−',t:16,t1:26,ask:'t'}},
{s:'ss25',g:'imp',p:{F1:8,F2:6,first:'+',t:3,t1:7,ask:'t1'}}
];
var THEORY={
ro:'<h2>Cum se rezolvă itemul 7</h2><ul><li>7 p, de obicei: principiul (1 p), egalarea/condiția (1 p), expresiile (2 p), formula finală (1 p), răspunsul: valoarea (1 p) + unitatea (1 p).</li><li><b>Câmp nul:</b> pentru sarcini de <b>același semn</b> punctul e <b>între</b> ele, mai aproape de sarcina mai mică; pentru sarcini de <b>semne opuse</b> e <b>în afara</b> lor, tot lângă sarcina mai mică. Din <i>E</i><sub>1</sub> = <i>E</i><sub>2</sub>: <i>x</i> = <i>d</i>/(√(|<i>q</i><sub>1</sub>|/|<i>q</i><sub>2</sub>|) ± 1).</li><li><b>Condensator deconectat:</b> <i>q</i> = const; <i>C</i> = <i>ε</i><sub>0</sub><i>S</i>/<i>d</i>; <i>U</i> = <i>q</i>/<i>C</i> ⇒ <i>U</i> ~ <i>d</i>. (Dacă rămâne conectat: <i>U</i> = const.)</li><li><b>Grafic F(t):</b> impulsul forței = aria dintre grafic și axa timpului. Corpul pornit din repaus se oprește când ariile de deasupra și de dedesubtul axei sunt egale.</li></ul>',
ru:'<h2>Как решать задание 7</h2><ul><li>7 б: принцип (1 б), условие (1 б), выражения (2 б), итоговая формула (1 б), ответ: число (1 б) + единица (1 б).</li><li><b>Нулевое поле:</b> для зарядов <b>одного знака</b> точка лежит <b>между</b> ними, ближе к меньшему заряду; для зарядов <b>разных знаков</b> — <b>снаружи</b>, у меньшего заряда. Из <i>E</i><sub>1</sub> = <i>E</i><sub>2</sub>: <i>x</i> = <i>d</i>/(√(|<i>q</i><sub>1</sub>|/|<i>q</i><sub>2</sub>|) ± 1).</li><li><b>Отключённый конденсатор:</b> <i>q</i> = const; <i>C</i> = <i>ε</i><sub>0</sub><i>S</i>/<i>d</i>; <i>U</i> = <i>q</i>/<i>C</i> ⇒ <i>U</i> ~ <i>d</i>.</li><li><b>График F(t):</b> импульс силы — площадь между графиком и осью времени. Тело, начавшее движение из покоя, останавливается, когда площади над и под осью равны.</li></ul>',
en:'<h2>How to solve item 7</h2><ul><li>7 pts, typically: principle (1 pt), condition (1 pt), expressions (2 pts), final formula (1 pt), answer: value (1 pt) + unit (1 pt).</li><li><b>Zero field:</b> for charges of the <b>same sign</b> the point lies <b>between</b> them, nearer the smaller charge; for <b>opposite signs</b> it lies <b>outside</b>, next to the smaller charge. From <i>E</i><sub>1</sub> = <i>E</i><sub>2</sub>: <i>x</i> = <i>d</i>/(√(|<i>q</i><sub>1</sub>|/|<i>q</i><sub>2</sub>|) ± 1).</li><li><b>Disconnected capacitor:</b> <i>q</i> = const; <i>C</i> = <i>ε</i><sub>0</sub><i>S</i>/<i>d</i>; <i>U</i> = <i>q</i>/<i>C</i> ⇒ <i>U</i> ~ <i>d</i>.</li><li><b>F(t) graph:</b> impulse = area between the graph and the time axis. A body starting from rest stops when the areas above and below the axis are equal.</li></ul>'
};
