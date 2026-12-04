/* ITEMUL 6 · Cinematică (5 p) */
var ITEM={n:6,type:'calc',printN:7,points:5,
title:{ro:'Cinematică și impuls',ru:'Кинематика и импульс',en:'Kinematics & momentum'},
part:{ro:'Partea a II-a',ru:'Часть II',en:'Part II'},domains:['mec']};
function UmL(){return [[L3('cm','см'),0.01],[L3('m','м'),1],[L3('km','км'),1000]]}
function UaL(){return [[L3('m/s²','м/с²'),1],[L3('cm/s²','см/с²'),0.01]]}
var A6={f:function(pb){return {f:function(){return ansText(pb)},p:2,d:L3('valoarea numerică 1 p, unitatea 1 p','числовое значение 1 б, единица 1 б','value 1 pt, unit 1 pt')}}};
function vplot(v0,v1,T,mark){
  var ymax=Math.max(v0,v1,0),ymin=Math.min(v0,v1,0),pad=(ymax-ymin)*0.15;
  return plot({xmax:T*1.25,ymin:ymin-(ymin<0?pad:0),ymax:ymax+pad,xl:'t, s',yl:'v<tspan font-size="9" dy="3">x</tspan><tspan dy="-3">, m/s</tspan>',
    pts:[[0,v0],[T,v1]],xt:[T].concat(mark?[mark]:[]),yt:[v0,v1].filter(function(v,i,a){return v!==0&&a.indexOf(v)===i}),dash:[[T,v1],[0,0]].filter(function(p){return p[1]!==0})});
}
var GENS={
/* distanța din graficul v(t) în primele t1 secunde */
graph:function(p){
  if(!p){var dec=Math.random()<.5,a=rpick([1,2,2.5,3,4,5]);
    if(dec){var T=rpick([4,5,6,8,10,12]),v0=a*T;p={v0:v0,v1:0,T:T,t1:rint(2,T-1)}}
    else{var T2=rpick([4,5,8,10]),v0b=rpick([0,2,4,5,6,8,10]);p={v0:v0b,v1:v0b+a*T2,T:T2,t1:rint(2,T2-1)}}}
  var a=(p.v1-p.v0)/p.T,x=p.v0*p.t1+a*p.t1*p.t1/2,dec=p.v1<p.v0;
  var pb={pts:5,
    text:{ro:'În figură este reprezentat graficul dependenței de timp a proiecției vitezei unui corp care se mișcă rectiliniu uniform '+(dec?'încetinit':'accelerat')+'. Determinați distanța parcursă de corp de-a lungul axei <i>Ox</i> în primele '+v_('t','1')+' = '+fmt(p.t1,2)+' s ale mișcării.',
          ru:'На рисунке представлен график зависимости проекции скорости тела от времени при прямолинейном равно'+(dec?'замедленном':'ускоренном')+' движении. Определите путь, пройденный телом вдоль оси <i>Ox</i> за первые '+v_('t','1')+' = '+fmt(p.t1,2)+' с движения.',
          en:'The figure shows the velocity–time graph of a body in uniformly '+(dec?'decelerated':'accelerated')+' straight-line motion. Find the distance travelled along the <i>Ox</i> axis in the first '+v_('t','1')+' = '+fmt(p.t1,2)+' s.'},
    ans:{v:x,u:UmL(),k:1,sig:3},fig:function(){return vplot(p.v0,p.v1,p.T)}};
  pb.steps=[{f:'Δ<i>x</i> = <i>v</i><sub>0x</sub><i>t</i><sub>1</sub> + '+fr('<i>a</i><sub>x</sub><i>t</i><sub>1</sub><sup>2</sup>','2'),p:1,d:L3('distanța parcursă','пройденный путь','distance travelled')},
    {f:'<i>a</i><sub>x</sub> = '+fr('<i>v</i><sub>x</sub> − <i>v</i><sub>0x</sub>','Δ<i>t</i>')+' = '+fmt(a,3)+' m/s²',p:1,d:L3('accelerația, din grafic','ускорение по графику','acceleration from the graph')},
    {f:'Δ<i>x</i> = <i>v</i><sub>0x</sub><i>t</i><sub>1</sub> + '+fr('<i>v</i><sub>x</sub> − <i>v</i><sub>0x</sub>','2Δ<i>t</i>')+'<i>t</i><sub>1</sub><sup>2</sup>',p:1,d:L3('formula finală','итоговая формула','final formula')},A6.f(pb)];
  return pb},
/* proiecția accelerației din viteze și timp (+ graficul) */
at:function(p){
  if(!p){var stop=Math.random()<.4,v0=rpick([-20,-15,-10,-8,-6,5,6,8,10,12,15,20]),t=rpick([4,5,8,10,20]);
    p=stop?{v0:v0,t:t,stop:1}:{v0:v0,t:t,vf:Math.abs(v0)+rpick([2,4,5,6,10])}}
  var vf=p.stop?0:(p.v0<0?-p.vf:p.vf),a=(vf-p.v0)/p.t;
  var pb={pts:5,ans:{v:a,u:UaL(),k:0,sig:2}};
  pb.text=p.stop?{ro:'Un corp, cu proiecția vitezei inițiale egală cu '+fmt(p.v0,3)+' m/s, se mișcă uniform încetinit, timp de '+fmt(p.t,2)+' s, până la oprirea definitivă. Trasați graficul proiecției vitezei în funcție de timp și determinați proiecția accelerației corpului.',
      ru:'Тело с начальной проекцией скорости '+fmt(p.v0,3)+' м/с движется равнозамедленно в течение '+fmt(p.t,2)+' с до полной остановки. Постройте график проекции скорости от времени и определите проекцию ускорения тела.',
      en:'A body with initial velocity component '+fmt(p.v0,3)+' m/s decelerates uniformly for '+fmt(p.t,2)+' s until it stops. Sketch the velocity–time graph and find the acceleration component of the body.'}
   :{ro:'Un corp, cu proiecția vitezei inițiale egală cu '+fmt(p.v0,3)+' m/s, se mișcă rectiliniu uniform accelerat timp de '+fmt(p.t,2)+' s. Trasați graficul proiecției vitezei în funcție de timp și determinați proiecția accelerației corpului, dacă viteza finală a corpului are modulul egal cu '+fmt(p.vf,3)+' m/s.',
      ru:'Тело с начальной проекцией скорости '+fmt(p.v0,3)+' м/с движется прямолинейно равноускоренно в течение '+fmt(p.t,2)+' с. Постройте график проекции скорости от времени и определите проекцию ускорения, если модуль конечной скорости равен '+fmt(p.vf,3)+' м/с.',
      en:'A body with initial velocity component '+fmt(p.v0,3)+' m/s moves with uniform acceleration for '+fmt(p.t,2)+' s. Sketch the velocity–time graph and find the acceleration component if the final speed is '+fmt(p.vf,3)+' m/s.'};
  pb.steps=[{f:'<span style="display:inline-block;width:220px">'+vplot(p.v0,vf,p.t).replace('width="300"','width="220"')+'</span>',p:1,d:L3('graficul (viteza '+(p.stop?'scade la zero':'crește în modul, același semn')+')','график','graph')},
    {f:'<i>v</i><sub>x</sub> = <i>v</i><sub>0x</sub> + <i>a</i><sub>x</sub><i>t</i>',p:1,d:L3('legea vitezei','закон скорости','velocity law')},
    {f:'<i>a</i><sub>x</sub> = '+fr('<i>v</i><sub>x</sub> − <i>v</i><sub>0x</sub>','<i>t</i>')+' = '+fr(fmt(vf,3)+' − ('+fmt(p.v0,3)+')',fmt(p.t,2)),p:1,d:L3('formula finală (atenție la semne)','итоговая формула (следите за знаками)','final formula (mind the signs)')},A6.f(pb)];
  return pb},
/* accelerația din viteza inițială și distanța până la oprire */
as:function(p){
  p=p||(function(){var a=rpick([0.5,1,1.25,2,2.5,4,5]),v0=rpick([10,12,15,20,25,30]);return{v0:v0,s:v0*v0/(2*a)}})();
  var a=-p.v0*p.v0/(2*p.s);
  var pb={pts:5,ans:{v:a,u:UaL(),k:0,sig:2},
    text:{ro:'Un corp, cu viteza inițială '+fmt(p.v0,3)+' m/s, se mișcă uniform încetinit în sensul axei <i>Ox</i>, parcurgând până la oprire distanța de '+fmt(p.s,3)+' m. Trasați calitativ graficul proiecției vitezei și determinați proiecția accelerației corpului.',
          ru:'Тело с начальной скоростью '+fmt(p.v0,3)+' м/с движется равнозамедленно вдоль оси <i>Ox</i> и до остановки проходит '+fmt(p.s,3)+' м. Качественно постройте график проекции скорости и определите проекцию ускорения тела.',
          en:'A body with initial speed '+fmt(p.v0,3)+' m/s decelerates uniformly along the <i>Ox</i> axis and travels '+fmt(p.s,3)+' m before stopping. Sketch the velocity graph and find the acceleration component.'}};
  pb.steps=[{f:'<span style="display:inline-block;width:200px">'+vplot(p.v0,0,p.v0/(-a)).replace('width="300"','width="200"')+'</span>',p:1,d:L3('graficul calitativ','качественный график','qualitative graph')},
    {f:'<i>v</i><sub>x</sub><sup>2</sup> − <i>v</i><sub>0x</sub><sup>2</sup> = 2<i>a</i><sub>x</sub><i>s</i><sub>x</sub>, <i>v</i><sub>x</sub> = 0',p:1,d:L3('relația viteză–deplasare','связь скорости и перемещения','velocity–displacement relation')},
    {f:'<i>a</i><sub>x</sub> = −'+fr('<i>v</i><sub>0x</sub><sup>2</sup>','2<i>s</i><sub>x</sub>'),p:1,d:L3('formula finală','итоговая формула','final formula')},A6.f(pb)];
  return pb}
};
GENS.graph.w=2;
var OFFICIAL=[
{s:'sb26',g:'graph',p:{v0:20,v1:0,T:10,t1:4}},
{s:'ss26',g:'graph',p:{v0:10,v1:20,T:10,t1:4}},
{s:'sb25',g:'at',p:{v0:-10,t:20,vf:20}},
{s:'ss25',g:'at',p:{v0:5,t:5,vf:10}},
{s:'pr25',g:'at',p:{v0:-10,t:5,stop:1}},
{s:'es25-1',g:'as',p:{v0:20,s:200}}
];
var THEORY={
ro:'<h2>Cum se rezolvă itemul 6</h2><ul><li>5 p: legea mișcării (1 p), accelerația sau graficul (1 p), formula finală (1 p), răspunsul: valoarea (1 p) + unitatea (1 p).</li><li>Din graficul <i>v</i><sub>x</sub>(<i>t</i>): <i>a</i><sub>x</sub> = (<i>v</i><sub>x</sub> − <i>v</i><sub>0x</sub>)/Δ<i>t</i> — panta dreptei. Distanța = aria de sub grafic: Δ<i>x</i> = <i>v</i><sub>0x</sub><i>t</i> + <i>a</i><sub>x</sub><i>t</i><sup>2</sup>/2.</li><li><b>Semnele contează:</b> proiecția accelerației e negativă dacă viteza scade când corpul merge în sensul axei, și pozitivă dacă viteza negativă scade în modul.</li><li>„Uniform accelerat” = modulul vitezei crește, viteza păstrează semnul. „Uniform încetinit” = modulul scade.</li><li>Fără timp: <i>v</i><sup>2</sup> − <i>v</i><sub>0</sub><sup>2</sup> = 2<i>as</i>.</li></ul>',
ru:'<h2>Как решать задание 6</h2><ul><li>5 б: закон движения (1 б), ускорение или график (1 б), итоговая формула (1 б), ответ: число (1 б) + единица (1 б).</li><li>По графику <i>v</i><sub>x</sub>(<i>t</i>): <i>a</i><sub>x</sub> = (<i>v</i><sub>x</sub> − <i>v</i><sub>0x</sub>)/Δ<i>t</i> — наклон прямой. Путь — площадь под графиком: Δ<i>x</i> = <i>v</i><sub>0x</sub><i>t</i> + <i>a</i><sub>x</sub><i>t</i><sup>2</sup>/2.</li><li><b>Знаки важны:</b> проекция ускорения отрицательна, если скорость тела, движущегося вдоль оси, уменьшается.</li><li>«Равноускоренное» — модуль скорости растёт; «равнозамедленное» — уменьшается.</li><li>Без времени: <i>v</i><sup>2</sup> − <i>v</i><sub>0</sub><sup>2</sup> = 2<i>as</i>.</li></ul>',
en:'<h2>How to solve item 6</h2><ul><li>5 pts: law of motion (1 pt), acceleration or graph (1 pt), final formula (1 pt), answer: value (1 pt) + unit (1 pt).</li><li>From the <i>v</i><sub>x</sub>(<i>t</i>) graph: <i>a</i><sub>x</sub> = (<i>v</i><sub>x</sub> − <i>v</i><sub>0x</sub>)/Δ<i>t</i> — the slope. Distance = area under the graph: Δ<i>x</i> = <i>v</i><sub>0x</sub><i>t</i> + <i>a</i><sub>x</sub><i>t</i><sup>2</sup>/2.</li><li><b>Signs matter:</b> the acceleration component is negative when a body moving along the axis slows down.</li><li>“Uniformly accelerated” = speed grows; “uniformly decelerated” = speed falls.</li><li>Without time: <i>v</i><sup>2</sup> − <i>v</i><sub>0</sub><sup>2</sup> = 2<i>as</i>.</li></ul>'
};
