/* ITEMUL 10 · Problemă: legi de conservare / plan înclinat / piston (11 p) */
var ITEM={n:10,type:'calc',printN:6,points:11,
title:{ro:'Problemă: legi de conservare',ru:'Задача: законы сохранения',en:'Problem: conservation laws'},
part:{ro:'Partea a III-a',ru:'Часть III',en:'Part III'},domains:['mec','term']};
function A10(pb){return {f:function(){return ansText(pb)},p:2,d:L3('valoarea numerică 1 p, unitatea 1 p','числовое значение 1 б, единица 1 б','value 1 pt, unit 1 pt')}}
var FIN=L3('formula finală','итоговая формула','final formula');
function Um(){return [[L3('cm','см'),0.01],[L3('m','м'),1]]}
function Us(){return [[L3('s','с'),1],[L3('ms','мс'),1e-3]]}
function UN(){return [[L3('mN','мН'),1e-3],[L3('N','Н'),1]]}
/* desen: plan înclinat cu forțele (soluția părții a) */
function inclineFig(up,lab){
  var s='',id='f'+Math.random().toString(36).slice(2,6);s+=arrowDefs(id);
  var ang=Math.atan2(130,260),ca=Math.cos(ang),sa=Math.sin(ang);
  s+='<path d="M20 170 L280 170 L280 40 Z" fill="color-mix(in srgb,var(--acc) 8%,transparent)" stroke="currentColor" stroke-width="1.6"/>';
  s+='<path d="M70 170 A50 50 0 0 0 '+(20+50*ca)+' '+(170-50*sa)+'" fill="none" stroke="currentColor"/><text x="78" y="162" font-size="13" font-style="italic">α</text>';
  var bx=150,by=105;
  s+='<g transform="rotate('+(-ang*180/Math.PI)+' '+bx+' '+by+')"><rect x="'+(bx-20)+'" y="'+(by-26)+'" width="40" height="26" fill="var(--paper)" stroke="currentColor" stroke-width="1.6"/></g>';
  var cx=bx-13*sa,cy=by-13*ca;
  function arr(dx,dy,l,col,tx,ty){return '<g style="color:'+col+'"><line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+dx)+'" y2="'+(cy+dy)+'" stroke="currentColor" stroke-width="2.2" marker-end="url(#'+id+')"/><text x="'+(cx+dx+(tx||0))+'" y="'+(cy+dy+(ty||0))+'" font-size="14" font-style="italic" fill="currentColor">'+l+'</text></g>'}
  var down=[-ca,sa],upd=[ca,-sa],fr=up?down:upd,vv=up?upd:down;
  s+=arr(0,64,'mg⃗','var(--d-mec)',6,4);
  s+=arr(-50*sa,-50*ca,'N⃗','var(--d-el)',-20,-2);
  s+=arr(58*fr[0],58*fr[1],'F⃗<tspan font-size="10" dy="3">fr</tspan>','var(--d-term)',fr[0]<0?-34:6,fr[0]<0?14:-6);
  var vx=cx+80*ca+28*sa-(vv[0]<0?0:34*vv[0]),vy=cy-80*sa+28*ca-(vv[0]<0?0:34*vv[1]);
  s+='<g style="color:var(--acc)"><line x1="'+vx+'" y1="'+vy+'" x2="'+(vx+34*vv[0])+'" y2="'+(vy+34*vv[1])+'" stroke="currentColor" stroke-width="1.8" marker-end="url(#'+id+')"/><text x="'+(vx+34*vv[0]+4)+'" y="'+(vy+34*vv[1]+14)+'" font-size="13" font-style="italic" fill="currentColor">v⃗</text></g>';
  return svgWrap(300,185,s,lab||'incline');
}
var ANG={30:[0.50,0.87],37:[0.60,0.80],45:[0.71,0.71],53:[0.80,0.60]};
var PA=L3('a) Reprezentați pe desen forțele care acționează asupra corpului (se apreciază după barem, prin bifare).','a) Изобразите силы, действующие на тело (оценивается по критериям, отметкой).','a) Draw the forces acting on the body (scored by ticking against the marking scheme).');
var GENS={
/* bila lansată, ciocnire cu suprafața rigidă, se încălzește */
ball:function(p){
  if(!p){var c=rpick([150,200,250,400]),dT=rpick([0.5,1,1.5,2]),K=c*dT,v1=rpick([10,20,30]),diff=(K-v1*v1/2)/10,h2=rint(2,20),h1=h2+diff;
    if(h1<=1||h1>80)return GENS.ball(null);p={dir:rpick(['up','down']),v1:v1,h1:h1,h2:h2,T1:rint(15,25),T2:0,c:c,ask:rpick(['h1','T2','h2'])};p.T2=p.T1+dT}
  var res=p.ask==='h1'?p.h2+(2*p.c*(p.T2-p.T1)-p.v1*p.v1)/(2*C.g):p.ask==='h2'?p.h1+(p.v1*p.v1-2*p.c*(p.T2-p.T1))/(2*C.g):p.T1+(p.v1*p.v1/2+C.g*(p.h1-p.h2))/p.c;
  var up=p.dir==='up',ask=p.ask;
  var giv={h1:ask!=='h1',h2:ask!=='h2'};
  var tx={ro:'O bilă metalică este lansată vertical '+(up?'în sus':'în jos')+' cu viteza inițială '+v_('v','1')+' = '+fmt(p.v1,3)+' m/s de la înălțimea '+(giv.h1?v_('h','1')+' = '+fmt(p.h1,3)+' m':v_('h','1'))+' față de sol. Ulterior, bila se ciocnește de o suprafață rigidă, orizontală, plasată pe sol. Temperatura bilei înainte de ciocnire este '+v_('T','1')+' = '+fmt(p.T1,3)+' °C'+(ask!=='T2'?', iar după ciocnire '+v_('T','2')+' = '+fmt(p.T2,3)+' °C':'')+'. '+(giv.h2?'După ciocnire, bila urcă până la înălțimea maximă '+v_('h','2')+' = '+fmt(p.h2,3)+' m. ':'')+
        (ask==='h1'?'Determinați de la ce înălțime '+v_('h','1')+' a fost lansată bila.':ask==='h2'?'Determinați înălțimea maximă '+v_('h','2')+' până la care se va ridica bila după ciocnire.':'Determinați temperatura finală '+v_('T','2')+' a bilei.')+' Energia transmisă suprafeței rigide se neglijează. Căldura specifică a metalului bilei este '+v_('c')+' = '+fmt(p.c,3)+' J/(kg·K), '+v_('g')+' = 10 m/s².',
    ru:'Металлический шарик бросают вертикально '+(up?'вверх':'вниз')+' с начальной скоростью '+v_('v','1')+' = '+fmt(p.v1,3)+' м/с с высоты '+(giv.h1?v_('h','1')+' = '+fmt(p.h1,3)+' м':v_('h','1'))+' над землёй. Затем шарик ударяется о жёсткую горизонтальную поверхность на земле. Температура шарика до удара '+v_('T','1')+' = '+fmt(p.T1,3)+' °C'+(ask!=='T2'?', после удара '+v_('T','2')+' = '+fmt(p.T2,3)+' °C':'')+'. '+(giv.h2?'После удара шарик поднимается на максимальную высоту '+v_('h','2')+' = '+fmt(p.h2,3)+' м. ':'')+
        (ask==='h1'?'Определите высоту '+v_('h','1')+', с которой бросили шарик.':ask==='h2'?'Определите максимальную высоту '+v_('h','2')+', на которую поднимется шарик после удара.':'Определите конечную температуру шарика '+v_('T','2')+'.')+' Энергией, переданной поверхности, пренебречь. Удельная теплоёмкость металла '+v_('c')+' = '+fmt(p.c,3)+' Дж/(кг·К), '+v_('g')+' = 10 м/с².',
    en:'A metal ball is thrown vertically '+(up?'upwards':'downwards')+' with initial speed '+v_('v','1')+' = '+fmt(p.v1,3)+' m/s from a height '+(giv.h1?v_('h','1')+' = '+fmt(p.h1,3)+' m':v_('h','1'))+' above the ground. It then hits a rigid horizontal surface on the ground. Its temperature before the impact is '+v_('T','1')+' = '+fmt(p.T1,3)+' °C'+(ask!=='T2'?' and after it '+v_('T','2')+' = '+fmt(p.T2,3)+' °C':'')+'. '+(giv.h2?'After the impact the ball rises to a maximum height '+v_('h','2')+' = '+fmt(p.h2,3)+' m. ':'')+
        (ask==='h1'?'Find the height '+v_('h','1')+' from which the ball was thrown.':ask==='h2'?'Find the maximum height '+v_('h','2')+' the ball reaches after the impact.':'Find the final temperature '+v_('T','2')+' of the ball.')+' Neglect the energy given to the surface. The specific heat of the metal is '+v_('c')+' = '+fmt(p.c,3)+' J/(kg·K), '+v_('g')+' = 10 m/s².'};
  var pb={pts:11,text:tx,ans:ask==='T2'?{v:res,u:[[L3('°C','°C'),1]],k:0,sig:3}:{v:res,u:Um(),k:1,sig:3}};
  var fin=ask==='h1'?'<i>h</i><sub>1</sub> = <i>h</i><sub>2</sub> + '+fr('2<i>c</i>(<i>T</i><sub>2</sub> − <i>T</i><sub>1</sub>) − <i>v</i><sub>1</sub><sup>2</sup>','2<i>g</i>')
        :ask==='h2'?'<i>h</i><sub>2</sub> = <i>h</i><sub>1</sub> + '+fr('<i>v</i><sub>1</sub><sup>2</sup> − 2<i>c</i>(<i>T</i><sub>2</sub> − <i>T</i><sub>1</sub>)','2<i>g</i>')
        :'<i>T</i><sub>2</sub> = <i>T</i><sub>1</sub> + '+fr('2<i>g</i>(<i>h</i><sub>1</sub> − <i>h</i><sub>2</sub>) + <i>v</i><sub>1</sub><sup>2</sup>','2<i>c</i>');
  pb.steps=[{f:'<i>E</i><sub>1</sub> = <i>E</i><sub>c1</sub> + <i>E</i><sub>p1</sub>; <i>E</i><sub>2</sub> = <i>E</i><sub>p2</sub>',p:2,d:L3('energia totală pentru fiecare caz (câte 1 p)','полная энергия для каждого случая (по 1 б)','total energy in each case (1 pt each)')},
    {f:'<i>E</i><sub>c1</sub> = '+fr('<i>mv</i><sub>1</sub><sup>2</sup>','2'),p:1,d:L3('energia cinetică','кинетическая энергия','kinetic energy')},
    {f:'<i>E</i><sub>p1</sub> = <i>mgh</i><sub>1</sub>',p:1,d:L3('energia potențială inițială','начальная потенциальная энергия','initial potential energy')},
    {f:'<i>E</i><sub>p2</sub> = <i>mgh</i><sub>2</sub>',p:1,d:L3('energia potențială finală','конечная потенциальная энергия','final potential energy')},
    {f:'<i>Q</i> = <i>E</i><sub>1</sub> − <i>E</i><sub>2</sub>',p:1,d:L3('căldura prin diferența de energii','теплота через разность энергий','heat as the energy difference')},
    {f:'<i>Q</i> = <i>cm</i>Δ<i>T</i>',p:1,d:L3('cantitatea de căldură','количество теплоты','quantity of heat')},
    {f:'Δ<i>T</i> = <i>T</i><sub>2</sub> − <i>T</i><sub>1</sub>',p:1,d:L3('variația temperaturii (masa se reduce)','изменение температуры (масса сокращается)','temperature change (the mass cancels)')},
    {f:fin,p:1,d:FIN},A10(pb)];
  return pb},
/* plan înclinat cu frecare: timpul până la oprire (în sus) sau până la o viteză dată (în jos) */
incline:function(p){
  if(!p){var a=rpick([30,37,45]),mu=rpick([0.1,0.2,0.25,0.3]),up=Math.random()<.5,sc=ANG[a],acc=C.g*(sc[0]+(up?1:-1)*mu*sc[1]);
    if(acc<=0.3)return GENS.incline(null);var t=rpick([1,1.5,2,2.5,3,4,5]);p={up:up,ang:a,mu:mu,v:+(acc*t).toFixed(2)}}
  var sc=ANG[p.ang],acc=C.g*(sc[0]+(p.up?1:-1)*p.mu*sc[1]),t=p.v/acc;
  var tx=p.up?{ro:'Un corp este lansat cu viteza inițială de '+fmt(p.v,3)+' m/s de la bază spre vârful unui plan înclinat. Unghiul la baza planului este '+p.ang+'°, iar coeficientul de frecare la alunecare dintre corp și plan este '+fmt(p.mu,2)+'. Considerați '+v_('g')+' = 10 m/s², sin '+p.ang+'° = '+fmt(sc[0],2)+', cos '+p.ang+'° = '+fmt(sc[1],2)+'.<br>a) Reprezentați pe desen forțele care acționează asupra corpului la mișcarea în sus pe plan.<br>b) Determinați peste cât timp de la lansare corpul va avea viteza nulă.',
      ru:'Тело запускают с начальной скоростью '+fmt(p.v,3)+' м/с от основания к вершине наклонной плоскости. Угол при основании '+p.ang+'°, коэффициент трения скольжения '+fmt(p.mu,2)+'. Считать '+v_('g')+' = 10 м/с², sin '+p.ang+'° = '+fmt(sc[0],2)+', cos '+p.ang+'° = '+fmt(sc[1],2)+'.<br>a) Изобразите силы, действующие на тело при движении вверх.<br>b) Через какое время после запуска скорость тела станет равной нулю?',
      en:'A body is launched at '+fmt(p.v,3)+' m/s from the bottom towards the top of an inclined plane. The angle at the base is '+p.ang+'° and the coefficient of sliding friction is '+fmt(p.mu,2)+'. Take '+v_('g')+' = 10 m/s², sin '+p.ang+'° = '+fmt(sc[0],2)+', cos '+p.ang+'° = '+fmt(sc[1],2)+'.<br>a) Draw the forces acting on the body as it moves up the plane.<br>b) How long after launch does the body stop?'}
   :{ro:'Un corp fără viteză inițială este eliberat din vârful unui plan înclinat. Unghiul format de plan cu orizontala este '+p.ang+'°, iar coeficientul de frecare la alunecare este '+fmt(p.mu,2)+'. Considerați '+v_('g')+' = 10 m/s², sin '+p.ang+'° = '+fmt(sc[0],2)+', cos '+p.ang+'° = '+fmt(sc[1],2)+'.<br>a) Reprezentați pe desen forțele care acționează asupra corpului la mișcarea în jos pe plan.<br>b) Determinați peste cât timp de la eliberare corpul va avea viteza egală cu '+fmt(p.v,3)+' m/s.',
      ru:'Тело без начальной скорости отпускают с вершины наклонной плоскости. Угол с горизонтом '+p.ang+'°, коэффициент трения скольжения '+fmt(p.mu,2)+'. Считать '+v_('g')+' = 10 м/с², sin '+p.ang+'° = '+fmt(sc[0],2)+', cos '+p.ang+'° = '+fmt(sc[1],2)+'.<br>a) Изобразите силы, действующие на тело при движении вниз.<br>b) Через какое время скорость тела станет равной '+fmt(p.v,3)+' м/с?',
      en:'A body is released from rest at the top of an inclined plane. The angle with the horizontal is '+p.ang+'° and the coefficient of sliding friction is '+fmt(p.mu,2)+'. Take '+v_('g')+' = 10 m/s², sin '+p.ang+'° = '+fmt(sc[0],2)+', cos '+p.ang+'° = '+fmt(sc[1],2)+'.<br>a) Draw the forces acting on the body as it slides down.<br>b) How long after release does its speed reach '+fmt(p.v,3)+' m/s?'};
  var pb={pts:11,text:tx,ans:{v:t,u:Us(),k:0,sig:2,lab:L3('b) Răspuns:','b) Ответ:','b) Answer:')}};
  pb.steps=[{f:'<span style="display:inline-block;width:300px">'+inclineFig(p.up).replace(/width="\d+"/,'width="300"')+'</span>',p:3,man:true,d:L3('a) forțele: greutatea, reacțiunea normală, forța de frecare (câte 1 p)','a) силы: тяжести, нормальной реакции, трения (по 1 б)','a) forces: weight, normal reaction, friction (1 pt each)')},
    {f:'<i>m</i><i>g⃗</i> + <i>N⃗</i> + <i>F⃗</i><sub>fr</sub> = <i>m</i><i>a⃗</i>',p:1,d:L3('legea a II-a a lui Newton','второй закон Ньютона','Newton’s second law')},
    {f:'<i>mg</i> sin <i>α</i> '+(p.up?'+':'−')+' <i>F</i><sub>fr</sub> = <i>ma</i>; <i>N</i> − <i>mg</i> cos <i>α</i> = 0',p:2,d:L3('proiecțiile pe axe (câte 1 p)','проекции на оси (по 1 б)','projections on the axes (1 pt each)')},
    {f:'<i>F</i><sub>fr</sub> = <i>μN</i>',p:1,d:L3('forța de frecare','сила трения','friction force')},
    {f:'<i>a</i> = '+fr('Δ<i>v</i>','Δ<i>t</i>'),p:1,d:L3('accelerația','ускорение','acceleration')},
    {f:'Δ<i>t</i> = '+fr('<i>v</i>','<i>g</i>(sin <i>α</i> '+(p.up?'+':'−')+' <i>μ</i> cos <i>α</i>)'),p:1,d:FIN},A10(pb)];
  return pb},
/* graficul v(t) pe plan înclinat: forța de frecare din energie */
graphF:function(p){
  if(!p){var up=Math.random()<.5,m=rpick([0.1,0.2,0.5,1]),t=rpick([1,2,4]),v=rpick([2,3,4,5,6]),s=v*t/2,hmax=up?Math.min(s,v*v/(2*C.g)):s,hmin=up?0:v*v/(2*C.g);
    var h=+(hmin+(hmax-hmin)*rpick([0.3,0.5,0.7])).toFixed(2);if(h<=hmin||h>=hmax)return GENS.graphF(null);p={up:up,m:m,t:t,v:v,h:h}}
  var s=p.v*p.t/2,Ek=p.m*p.v*p.v/2,Ff=p.up?(Ek-p.m*C.g*p.h)/s:(p.m*C.g*p.h-Ek)/s;
  var tx=p.up?{ro:'Graficul dependenței vitezei de timp a unui corp cu masa de '+fmt(p.m*1000>=1000?p.m:p.m*1000,3)+(p.m>=1?' kg':' g')+', lansat de la bază spre vârful unui plan înclinat, este prezentat în figură. Înălțimea până la care urcă corpul față de poziția inițială în '+fmt(p.t,2)+' s este '+fmt(p.h,3)+' m. Considerați '+v_('g')+' = 10 m/s².<br>a) Indicați forțele ce acționează asupra corpului la mișcarea în sus pe plan.<br>b) Determinați forța de frecare dintre corp și plan.',
      ru:'На рисунке — график зависимости скорости от времени для тела массой '+fmt(p.m*1000>=1000?p.m:p.m*1000,3)+(p.m>=1?' кг':' г')+', запущенного от основания к вершине наклонной плоскости. За '+fmt(p.t,2)+' с тело поднимается на высоту '+fmt(p.h,3)+' м относительно начального положения. '+v_('g')+' = 10 м/с².<br>a) Укажите силы, действующие на тело при движении вверх.<br>b) Определите силу трения между телом и плоскостью.',
      en:'The figure shows the velocity–time graph of a '+fmt(p.m*1000>=1000?p.m:p.m*1000,3)+(p.m>=1?' kg':' g')+' body launched from the bottom towards the top of an inclined plane. In '+fmt(p.t,2)+' s it rises '+fmt(p.h,3)+' m above its starting point. Take '+v_('g')+' = 10 m/s².<br>a) Show the forces acting on the body as it moves up.<br>b) Find the friction force between the body and the plane.'}
   :{ro:'Graficul dependenței vitezei de timp a unui corp cu masa de '+fmt(p.m*1000>=1000?p.m:p.m*1000,3)+(p.m>=1?' kg':' g')+', eliberat din vârful unui plan înclinat, este prezentat în figură. Înălțimea corpului scade cu '+fmt(p.h,3)+' m în '+fmt(p.t,2)+' s. Considerați '+v_('g')+' = 10 m/s².<br>a) Prezentați forțele ce acționează asupra corpului la mișcarea în jos pe plan.<br>b) Determinați forța de frecare dintre corp și plan.',
      ru:'На рисунке — график зависимости скорости от времени для тела массой '+fmt(p.m*1000>=1000?p.m:p.m*1000,3)+(p.m>=1?' кг':' г')+', отпущенного с вершины наклонной плоскости. За '+fmt(p.t,2)+' с высота тела уменьшается на '+fmt(p.h,3)+' м. '+v_('g')+' = 10 м/с².<br>a) Изобразите силы, действующие на тело при движении вниз.<br>b) Определите силу трения между телом и плоскостью.',
      en:'The figure shows the velocity–time graph of a '+fmt(p.m*1000>=1000?p.m:p.m*1000,3)+(p.m>=1?' kg':' g')+' body released from the top of an inclined plane. Its height decreases by '+fmt(p.h,3)+' m in '+fmt(p.t,2)+' s. Take '+v_('g')+' = 10 m/s².<br>a) Show the forces acting on the body as it slides down.<br>b) Find the friction force between the body and the plane.'};
  var pb={pts:11,text:tx,ans:{v:Ff,u:UN(),k:Ff<0.1?0:1,sig:2,lab:L3('b) Răspuns:','b) Ответ:','b) Answer:')},
    fig:function(){return plot({xmax:p.t*1.3,ymin:0,ymax:p.v*1.25,xl:'t, s',yl:'v, m/s',pts:p.up?[[0,p.v],[p.t,0]]:[[0,0],[p.t,p.v]],xt:[p.t],yt:[p.v],dash:[[p.t,p.up?0:p.v]].filter(function(q){return q[1]})})}};
  pb.steps=[{f:'<span style="display:inline-block;width:300px">'+inclineFig(p.up).replace(/width="\d+"/,'width="300"')+'</span>',p:3,man:true,d:L3('a) forțele (câte 1 p)','a) силы (по 1 б)','a) forces (1 pt each)')},
    {f:'Δ<i>E</i><sub>c</sub> = <i>L</i><sub>G</sub> + <i>L</i><sub>fr</sub>',p:1,d:L3('teorema variației energiei cinetice','теорема о кинетической энергии','work–energy theorem')},
    {f:'<i>E</i><sub>c</sub> = '+fr('<i>mv</i><sup>2</sup>','2'),p:1,d:L3('energia cinetică (v din grafic)','кинетическая энергия (v по графику)','kinetic energy (v from the graph)')},
    {f:'<i>s</i> = '+fr('<i>vt</i>','2'),p:1,d:L3('distanța = aria de sub grafic','путь = площадь под графиком','distance = area under the graph')},
    {f:'<i>L</i><sub>G</sub> = '+(p.up?'−':'')+'<i>mgh</i>; <i>L</i><sub>fr</sub> = −<i>F</i><sub>fr</sub><i>s</i>',p:2,d:L3('lucrul greutății și al frecării (câte 1 p)','работа силы тяжести и трения (по 1 б)','work of gravity and friction (1 pt each)')},
    {f:'<i>F</i><sub>fr</sub> = '+(p.up?fr('<i>mv</i><sup>2</sup>/2 − <i>mgh</i>','<i>s</i>'):fr('<i>mgh</i> − <i>mv</i><sup>2</sup>/2','<i>s</i>')),p:1,d:FIN},A10(pb)];
  return pb},
/* cilindru cu piston în vid, rezistor alimentat de condensator: lucrul gazului și C sau q */
piston:function(p){
  if(!p){var m=rpick([10,20,40,50,100]),dh=rpick([5,10,20,25,40]),ask=rpick(['C','q']);p={m:m,dh:dh,ask:ask};if(ask==='C')p.U=rpick([50,100,150,200]);else p.C=rpick([0.25,0.5,1,2,4])}
  var Lg=p.m*1e-3*C.g*p.dh*1e-3,Q=2.5*Lg,res=p.ask==='C'?2*Q/(p.U*p.U):Math.sqrt(2*p.C*1e-6*Q);
  var mid=p.ask==='C'?L3('inițial la bornele lui era tensiunea de '+fmt(p.U,3)+' V. Determinați lucrul efectuat de gaz asupra pistonului și capacitatea condensatorului.','начальное напряжение на нём было '+fmt(p.U,3)+' В. Определите работу газа над поршнем и ёмкость конденсатора.','its initial voltage was '+fmt(p.U,3)+' V. Find the work done by the gas on the piston and the capacitance.')
        :L3('capacitatea lui este '+fmt(p.C,3)+' μF. Determinați lucrul efectuat de gaz asupra pistonului și sarcina electrică inițială a condensatorului.','его ёмкость '+fmt(p.C,3)+' мкФ. Определите работу газа над поршнем и начальный заряд конденсатора.','its capacitance is '+fmt(p.C,3)+' μF. Find the work done by the gas on the piston and the initial charge of the capacitor.');
  var pb={pts:11,
    text:{ro:'Într-un cilindru vertical aflat în vid, închis la capătul de jos și dotat cu un piston cu masa '+fmt(p.m,3)+' g la capătul de sus, se află un gaz ideal monoatomic. În cilindru se află un rezistor conectat la un condensator încărcat. Căldura degajată pe rezistor a cauzat deplasarea pistonului cu '+fmt(p.dh,3)+' mm. Neglijând frecarea, pierderile de energie și capacitățile calorice ale vasului și rezistorului, considerând că toată energia condensatorului s-a disipat pe rezistor și că '+mid.ro+' '+v_('g')+' = 10 m/s².',
          ru:'В вертикальном цилиндре, находящемся в вакууме, закрытом снизу и снабжённом сверху поршнем массой '+fmt(p.m,3)+' г, находится идеальный одноатомный газ. В цилиндре есть резистор, подключённый к заряженному конденсатору. Теплота, выделившаяся на резисторе, сдвинула поршень на '+fmt(p.dh,3)+' мм. Пренебрегая трением, потерями и теплоёмкостью сосуда и резистора, считая, что вся энергия конденсатора выделилась на резисторе и что '+mid.ru+' '+v_('g')+' = 10 м/с².',
          en:'A vertical cylinder in a vacuum, closed at the bottom and fitted with a '+fmt(p.m,3)+' g piston at the top, contains a monatomic ideal gas. A resistor inside is connected to a charged capacitor. The heat released in the resistor moves the piston by '+fmt(p.dh,3)+' mm. Neglecting friction, losses and the heat capacities of the vessel and resistor, assuming all the capacitor’s energy is dissipated in the resistor and that '+mid.en+' '+v_('g')+' = 10 m/s².'},
    ans2:{v:Lg,u:[[L3('mJ','мДж'),1e-3],[L3('J','Дж'),1]],k:0,sig:3,lab:L3('Lucrul gazului:','Работа газа:','Work done by the gas:')},
    ans:p.ask==='C'?{v:res,u:[[L3('nF','нФ'),1e-9],[L3('μF','мкФ'),1e-6],[L3('mF','мФ'),1e-3]],k:1,sig:3,lab:L3('Capacitatea:','Ёмкость:','Capacitance:')}
                   :{v:res,u:[[L3('μC','мкКл'),1e-6],[L3('mC','мКл'),1e-3],[L3('C','Кл'),1]],k:0,sig:3,lab:L3('Sarcina:','Заряд:','Charge:')}};
  pb.steps=[{f:'<i>L</i> = <i>mg</i>Δ<i>h</i>',p:1,d:L3('lucrul gazului (deasupra pistonului e vid)','работа газа (над поршнем вакуум)','work of the gas (vacuum above the piston)')},
    {f:function(){return '<i>L</i> = '+ansText2(pb)},p:2,k:'a2',d:L3('răspunsul pentru lucru (valoare 1 p, unitate 1 p)','ответ для работы (число 1 б, единица 1 б)','answer for the work (value 1 pt, unit 1 pt)')},
    {f:'<i>p</i> = '+fr('<i>mg</i>','<i>S</i>')+' = const',p:1,d:L3('presiunea gazului este constantă (proces izobar)','давление газа постоянно (изобарный процесс)','the pressure is constant (isobaric)')},
    {f:'<i>Q</i> = Δ<i>U</i> + <i>L</i>, Δ<i>U</i> = '+fr('3','2')+'<i>p</i>Δ<i>V</i> = '+fr('3','2')+'<i>L</i>',p:2,d:L3('principiul I și energia internă (câte 1 p)','первый закон и внутренняя энергия (по 1 б)','first law and internal energy (1 pt each)')},
    {f:'<i>W</i> = '+(p.ask==='C'?fr('<i>CU</i><sup>2</sup>','2'):fr('<i>q</i><sup>2</sup>','2<i>C</i>'))+' = <i>Q</i> = '+fr('5','2')+'<i>L</i>',p:2,d:L3('energia condensatorului se transformă în căldură (câte 1 p)','энергия конденсатора переходит в теплоту (по 1 б)','capacitor energy becomes heat (1 pt each)')},
    {f:p.ask==='C'?'<i>C</i> = '+fr('5<i>mg</i>Δ<i>h</i>','<i>U</i><sup>2</sup>'):'<i>q</i> = √(5<i>Cmg</i>Δ<i>h</i>)',p:1,d:FIN},A10(pb)];
  return pb}
};
GENS.ball.w=2;GENS.incline.w=1.5;
var OFFICIAL=[
{s:'sb26',g:'ball',p:{dir:'up',v1:20,h1:0,h2:25,T1:19,T2:20,c:400,ask:'h1'}},
{s:'ss26',g:'ball',p:{dir:'down',v1:20,h1:30,h2:10,T1:19,T2:0,c:200,ask:'T2'}},
{s:'pr26',g:'ball',p:{dir:'down',v1:30,h1:10,h2:0,T1:20,T2:22,c:250,ask:'h2'}},
{s:'es26-1',g:'ball',p:{dir:'down',v1:10,h1:12,h2:2,T1:20,T2:0,c:150,ask:'T2'}},
{s:'sb25',g:'incline',p:{up:true,ang:37,mu:0.1,v:6.8}},
{s:'ss25',g:'incline',p:{up:false,ang:30,mu:0.4,v:7.6}},
{s:'pr25',g:'piston',p:{m:50,dh:10,ask:'C',U:100}},
{s:'es25-1',g:'piston',p:{m:20,dh:20,ask:'q',C:0.5}}
];
var THEORY={
ro:'<h2>Cum se rezolvă itemul 10</h2><ul><li>11 p, cu mulți pași de câte 1 p: fiecare lege scrisă corect se punctează chiar dacă rezultatul final e greșit. Scrie toate relațiile, nu doar formula finală.</li><li><b>Bila care se încălzește:</b> <i>E</i><sub>1</sub> = <i>mv</i><sub>1</sub><sup>2</sup>/2 + <i>mgh</i><sub>1</sub>, <i>E</i><sub>2</sub> = <i>mgh</i><sub>2</sub>, iar diferența devine căldură: <i>E</i><sub>1</sub> − <i>E</i><sub>2</sub> = <i>cm</i>Δ<i>T</i>. Masa se reduce. Sensul aruncării (sus sau jos) nu contează pentru energie.</li><li><b>Plan înclinat:</b> desenul cu <i>mg⃗</i>, <i>N⃗</i>, <i>F⃗</i><sub>fr</sub> valorează 3 p. Proiecții: <i>N</i> = <i>mg</i> cos <i>α</i>, <i>F</i><sub>fr</sub> = <i>μN</i>; în sus <i>a</i> = <i>g</i>(sin <i>α</i> + <i>μ</i> cos <i>α</i>), în jos <i>a</i> = <i>g</i>(sin <i>α</i> − <i>μ</i> cos <i>α</i>).</li><li><b>Piston în vid:</b> presiunea gazului <i>p</i> = <i>mg</i>/<i>S</i> e constantă; <i>L</i> = <i>mg</i>Δ<i>h</i>; <i>Q</i> = (5/2)<i>L</i> = energia condensatorului <i>CU</i><sup>2</sup>/2 = <i>q</i><sup>2</sup>/(2<i>C</i>).</li><li>Răspunsul intermediar cerut (de ex. lucrul gazului) are separat 2 p.</li></ul>',
ru:'<h2>Как решать задание 10</h2><ul><li>11 б, много шагов по 1 б: каждый верно записанный закон оценивается, даже если итог неверен. Записывайте все соотношения.</li><li><b>Нагревающийся шарик:</b> <i>E</i><sub>1</sub> = <i>mv</i><sub>1</sub><sup>2</sup>/2 + <i>mgh</i><sub>1</sub>, <i>E</i><sub>2</sub> = <i>mgh</i><sub>2</sub>, разность идёт на нагрев: <i>E</i><sub>1</sub> − <i>E</i><sub>2</sub> = <i>cm</i>Δ<i>T</i>. Масса сокращается; направление броска не влияет на энергию.</li><li><b>Наклонная плоскость:</b> рисунок с <i>mg⃗</i>, <i>N⃗</i>, <i>F⃗</i><sub>тр</sub> — 3 б. <i>N</i> = <i>mg</i> cos <i>α</i>, <i>F</i><sub>тр</sub> = <i>μN</i>; вверх <i>a</i> = <i>g</i>(sin <i>α</i> + <i>μ</i> cos <i>α</i>), вниз <i>a</i> = <i>g</i>(sin <i>α</i> − <i>μ</i> cos <i>α</i>).</li><li><b>Поршень в вакууме:</b> <i>p</i> = <i>mg</i>/<i>S</i> = const; <i>A</i> = <i>mg</i>Δ<i>h</i>; <i>Q</i> = (5/2)<i>A</i> = энергия конденсатора <i>CU</i><sup>2</sup>/2 = <i>q</i><sup>2</sup>/(2<i>C</i>).</li><li>Промежуточный ответ (например, работа газа) оценивается отдельно — 2 б.</li></ul>',
en:'<h2>How to solve item 10</h2><ul><li>11 pts in many 1-pt steps: every correct law earns credit even if the final result is wrong. Write every relation, not just the final formula.</li><li><b>Ball that heats up:</b> <i>E</i><sub>1</sub> = <i>mv</i><sub>1</sub><sup>2</sup>/2 + <i>mgh</i><sub>1</sub>, <i>E</i><sub>2</sub> = <i>mgh</i><sub>2</sub>, and the difference becomes heat: <i>E</i><sub>1</sub> − <i>E</i><sub>2</sub> = <i>cm</i>Δ<i>T</i>. The mass cancels; throwing up or down makes no difference to the energy.</li><li><b>Inclined plane:</b> the drawing with <i>mg⃗</i>, <i>N⃗</i>, <i>F⃗</i><sub>fr</sub> is worth 3 pts. <i>N</i> = <i>mg</i> cos <i>α</i>, <i>F</i><sub>fr</sub> = <i>μN</i>; going up <i>a</i> = <i>g</i>(sin <i>α</i> + <i>μ</i> cos <i>α</i>), going down <i>a</i> = <i>g</i>(sin <i>α</i> − <i>μ</i> cos <i>α</i>).</li><li><b>Piston in a vacuum:</b> <i>p</i> = <i>mg</i>/<i>S</i> = const; <i>W</i> = <i>mg</i>Δ<i>h</i>; <i>Q</i> = (5/2)<i>W</i> = capacitor energy <i>CU</i><sup>2</sup>/2 = <i>q</i><sup>2</sup>/(2<i>C</i>).</li><li>An intermediate answer asked for (e.g. the work of the gas) earns a separate 2 pts.</li></ul>'
};
