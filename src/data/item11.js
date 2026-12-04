/* ITEMUL 11 · Problemă: câmpuri, optică, gaze (11 p) */
var ITEM={n:11,type:'calc',printN:6,points:11,
title:{ro:'Problemă: câmpuri, optică, gaze',ru:'Задача: поля, оптика, газы',en:'Problem: fields, optics, gases'},
part:{ro:'Partea a III-a',ru:'Часть III',en:'Part III'},domains:['opt','el','term']};
function A11(pb){return {f:function(){return ansText(pb)},p:2,d:L3('valoarea numerică 1 p, unitatea 1 p','числовое значение 1 б, единица 1 б','value 1 pt, unit 1 pt')}}
var FIN=L3('formula finală','итоговая формула','final formula');
function Ulam(){return [[L3('nm','нм'),1e-9],[L3('μm','мкм'),1e-6],[L3('m','м'),1]]}
function Ur(){return [[L3('mm','мм'),1e-3],[L3('cm','см'),1e-2],[L3('m','м'),1]]}
function gratingFig(mover){
  var s='',id='gr'+Math.random().toString(36).slice(2,6);s+=arrowDefs(id);
  s+='<line x1="10" y1="80" x2="70" y2="80" stroke="var(--d-term)" stroke-width="2.4"/><text x="12" y="70" font-size="12">laser</text>';
  s+='<line x1="80" y1="30" x2="80" y2="130" stroke="currentColor" stroke-width="2" stroke-dasharray="2 3"/>';
  s+='<line x1="250" y1="20" x2="250" y2="140" stroke="currentColor" stroke-width="3"/>';
  s+='<path d="M80 80 L250 80 M80 80 L250 45 M80 80 L250 115" stroke="var(--d-term)" stroke-width="1.2" opacity=".7" fill="none"/>';
  s+='<circle cx="250" cy="45" r="3" fill="var(--d-term)"/><circle cx="250" cy="80" r="3" fill="var(--d-term)"/><circle cx="250" cy="115" r="3" fill="var(--d-term)"/>';
  s+='<line x1="80" y1="150" x2="250" y2="150" stroke="currentColor" marker-end="url(#'+id+')" marker-start="url(#'+id+')"/><text x="165" y="146" font-size="13" text-anchor="middle" font-style="italic">x</text>';
  var mx=mover==='screen'?250:80;
  s+='<line x1="'+(mx-18)+'" y1="18" x2="'+(mx+18)+'" y2="18" stroke="var(--acc)" stroke-width="2" marker-end="url(#'+id+')" marker-start="url(#'+id+')" style="color:var(--acc)"/><text x="'+mx+'" y="12" font-size="12" text-anchor="middle" font-style="italic" fill="var(--acc)">v⃗ ?</text>';
  return svgWrap(280,165,s,'grating',1.2)}
var GENS={
/* rețeaua (sau ecranul) se deplasează; maximul de ordinul 1 revine în același loc */
grating:function(p){
  if(!p){var l1=rpick([0.40,0.45,0.50,0.55,0.60,0.65,0.70]),x=rpick([2,2.4,3,4,5]),v=rpick([10,20,25,40,50]),t=rpick([5,10,15,20,30]),dx=v*1e-3*t,sg=rpick([1,-1]);
    if(x+sg*dx<0.5)sg=1;p={l1:l1,x:x,v:v,t:t,sg:sg,mover:rpick(['grating','screen']),ask:rpick(['l2','l2','t'])};p.l2=+(l1*x/(x+sg*dx)).toFixed(3)}
  var x2=p.ask==='t'?p.x*p.l1/p.l2:p.x+p.sg*p.v*1e-3*p.t,l2=p.ask==='t'?p.l2:p.l1*p.x/x2,away=x2>p.x,t=Math.abs(x2-p.x)/(p.v*1e-3);
  var who=p.mover==='screen'?L3('ecranul','экран','the screen'):L3('rețeaua','решётка','the grating');
  var rel=p.ask==='t'?'':(away?' (λ₂ < λ₁)':' (λ₂ > λ₁)');
  var pb={pts:11,fig:function(){return gratingFig(p.mover)},
    text:{ro:'Pe o rețea de difracție este incidentă normal o rază laser cu lungimea de undă '+v_('λ','1')+' = '+fmt(p.l1,3)+' μm, astfel că pe un ecran plasat la distanța '+v_('x')+' = '+fmt(p.x,3)+' m se obțin maxime de difracție. '+(p.ask==='t'?'Lungimea de undă a fost schimbată la '+v_('λ','2')+' = '+fmt(p.l2*1000,3)+' nm':'Lungimea de undă a radiației a fost schimbată la '+v_('λ','2')+rel)+', iar '+who.ro+' a fost deplasat'+(p.mover==='screen'?'':'ă')+' uniform cu viteza '+v_('v')+' = '+fmt(p.v,3)+' mm/s de-a lungul razei incidente'+(p.ask==='t'?', astfel că maximul de ordinul 1 a revenit la poziția inițială. Cât timp s-a deplasat '+who.ro+'?':'. După '+v_('t')+' = '+fmt(p.t,3)+' s maximul de ordinul 1 a revenit la poziția inițială. Determinați lungimea de undă '+v_('λ','2')+'.')+' Identificați dacă '+who.ro+' s-a apropiat sau s-a îndepărtat de '+(p.mover==='screen'?'rețea':'ecran')+'. Se consideră aproximația unghiurilor mici.',
          ru:'На дифракционную решётку нормально падает луч лазера с длиной волны '+v_('λ','1')+' = '+fmt(p.l1,3)+' мкм, и на экране на расстоянии '+v_('x')+' = '+fmt(p.x,3)+' м наблюдаются дифракционные максимумы. '+(p.ask==='t'?'Длину волны изменили на '+v_('λ','2')+' = '+fmt(p.l2*1000,3)+' нм':'Длину волны изменили на '+v_('λ','2')+rel)+', а '+who.ru+' равномерно перемещали со скоростью '+v_('v')+' = '+fmt(p.v,3)+' мм/с вдоль падающего луча'+(p.ask==='t'?', так что максимум первого порядка вернулся на прежнее место. Сколько времени перемещали '+(p.mover==='screen'?'экран':'решётку')+'?':'. Через '+v_('t')+' = '+fmt(p.t,3)+' с максимум первого порядка вернулся на прежнее место. Определите длину волны '+v_('λ','2')+'.')+' Укажите, приблизился или удалился '+who.ru+'. Углы считать малыми.',
          en:'A laser beam of wavelength '+v_('λ','1')+' = '+fmt(p.l1,3)+' μm falls normally on a diffraction grating, giving maxima on a screen '+v_('x')+' = '+fmt(p.x,3)+' m away. '+(p.ask==='t'?'The wavelength is changed to '+v_('λ','2')+' = '+fmt(p.l2*1000,3)+' nm':'The wavelength is changed to '+v_('λ','2')+rel)+' and '+who.en+' is moved uniformly along the beam at '+v_('v')+' = '+fmt(p.v,3)+' mm/s'+(p.ask==='t'?', until the first-order maximum is back in its original place. For how long did '+who.en+' move?':'. After '+v_('t')+' = '+fmt(p.t,3)+' s the first-order maximum is back in its original place. Find '+v_('λ','2')+'.')+' State whether '+who.en+' moved closer or farther. Use the small-angle approximation.'},
    ans:p.ask==='t'?{v:t,u:[[L3('s','с'),1],[L3('min','мин'),60]],k:0,sig:3}:{v:l2*1e-6,u:Ulam(),k:1,sig:2},
    choice:{q:L3(who.ro.charAt(0).toUpperCase()+who.ro.slice(1)+':',who.ru.charAt(0).toUpperCase()+who.ru.slice(1)+':',who.en.charAt(0).toUpperCase()+who.en.slice(1)+':'),
      o:[L3('s-a apropiat','приблизился','moved closer'),L3('s-a îndepărtat','удалился','moved farther')],k:away?1:0}};
  pb.steps=[{f:'<i>d</i> sin <i>α</i><sub>1</sub> = <i>kλ</i><sub>1</sub>; <i>d</i> sin <i>α</i><sub>2</sub> = <i>kλ</i><sub>2</sub>',p:2,d:L3('formula rețelei pentru fiecare caz (câte 1 p)','формула решётки для каждого случая (по 1 б)','grating equation for each case (1 pt each)')},
    {f:'sin <i>α</i> ≈ tg <i>α</i>',p:1,d:L3('unghiuri mici','малые углы','small angles')},
    {f:'tg <i>α</i> = '+fr('<i>y</i>','<i>x</i>'),p:1,d:L3('expresia tangentei','выражение тангенса','tangent')},
    {f:'<i>y</i><sub>1</sub> = <i>y</i><sub>2</sub> ⇒ <i>λ</i><sub>1</sub><i>x</i> = <i>λ</i><sub>2</sub><i>x</i><sub>2</sub>',p:1,d:L3('poziția maximului nu se schimbă','положение максимума не меняется','the maximum stays in place')},
    {f:'<i>x</i><sub>2</sub> = <i>x</i> '+(away?'+':'−')+' Δ<i>x</i>',p:1,d:L3('noua distanță rețea–ecran','новое расстояние решётка–экран','new grating–screen distance')},
    {f:'<i>v</i> = '+fr('Δ<i>x</i>','Δ<i>t</i>'),p:1,d:L3('viteza','скорость','speed')},
    {f:p.ask==='t'?'Δ<i>t</i> = '+fr('<i>x</i>|<i>λ</i><sub>1</sub> − <i>λ</i><sub>2</sub>|','<i>λ</i><sub>2</sub><i>v</i>'):'<i>λ</i><sub>2</sub> = <i>λ</i><sub>1</sub>'+fr('<i>x</i>','<i>x</i> '+(away?'+':'−')+' <i>v</i>Δ<i>t</i>'),p:1,d:FIN},A11(pb),
    {f:function(){return '<i>'+(away?{ro:'s-a îndepărtat',ru:'удалился',en:'moved farther'}[lang]:{ro:'s-a apropiat',ru:'приблизился',en:'moved closer'}[lang])+'</i>'},p:1,k:'ch',d:L3('sensul deplasării','направление перемещения','direction of motion')}];
  return pb},
/* filtru de viteze (câmpuri E ⟂ B), apoi doar câmpul magnetic */
selector:function(p){
  p=p||{E:rpick([100,120,160,200,250,400]),B:rpick([5,8,10,20,25]),part:'p'};
  var m=1.67e-27,q=1.6e-19,v=p.E/(p.B*1e-3),r=m*v/(q*p.B*1e-3);
  var pb={pts:11,ans:{v:r,u:Ur(),k:r<0.01?0:1,sig:3,lab:L3('b) Raza:','b) Радиус:','b) Radius:')},partA:PAforce,
    text:{ro:'Un proton intră în câmpurile magnetic și electric omogene, reciproc perpendiculare, cu viteza perpendiculară pe <i>E⃗</i> și <i>B⃗</i>, și continuă să se miște rectiliniu uniform. Intensitatea câmpului electric este '+fmt(p.E,3)+' N/C, iar inducția câmpului magnetic '+fmt(p.B,3)+' mT. Masa protonului este 1,67·10<sup>−27</sup> kg.<br>a) Reprezentați forțele care acționează asupra protonului.<br>b) Determinați raza cercului pe care s-ar fi mișcat protonul în câmpul magnetic în lipsa câmpului electric, dacă ar intra cu aceeași viteză, perpendicular pe liniile de câmp.',
          ru:'Протон влетает в однородные взаимно перпендикулярные электрическое и магнитное поля со скоростью, перпендикулярной <i>E⃗</i> и <i>B⃗</i>, и продолжает двигаться прямолинейно равномерно. Напряжённость электрического поля '+fmt(p.E,3)+' Н/Кл, индукция магнитного поля '+fmt(p.B,3)+' мТл. Масса протона 1,67·10<sup>−27</sup> кг.<br>a) Изобразите силы, действующие на протон.<br>b) Определите радиус окружности, по которой двигался бы протон в магнитном поле без электрического, влетев с той же скоростью перпендикулярно линиям индукции.',
          en:'A proton enters uniform, mutually perpendicular electric and magnetic fields with a velocity perpendicular to <i>E⃗</i> and <i>B⃗</i>, and keeps moving in a straight line at constant speed. The electric field is '+fmt(p.E,3)+' N/C and the magnetic induction '+fmt(p.B,3)+' mT. The proton mass is 1.67·10<sup>−27</sup> kg.<br>a) Draw the forces acting on the proton.<br>b) Find the radius of the circle the proton would follow in the magnetic field alone, entering with the same velocity perpendicular to the field lines.'}};
  pb.steps=[{f:'<span style="display:inline-block;width:200px">'+selFig()+'</span>',p:3,man:true,d:L3('a) forța electrică și forța Lorentz: egale și opuse (3 p)','a) электрическая сила и сила Лоренца: равны и противоположны (3 б)','a) electric force and Lorentz force: equal and opposite (3 pts)')},
    {f:'<i>qE</i> = <i>qvB</i>',p:1,d:L3('mișcare uniformă: forțele se compensează','равномерное движение: силы скомпенсированы','uniform motion: the forces balance')},
    {f:'<i>v</i> = '+fr('<i>E</i>','<i>B</i>'),p:1,d:L3('viteza protonului','скорость протона','proton speed')},
    {f:'<i>F</i><sub>L</sub> = <i>qvB</i>',p:1,d:L3('forța Lorentz','сила Лоренца','Lorentz force')},
    {f:'<i>ma</i><sub>c</sub> = <i>qvB</i>, <i>a</i><sub>c</sub> = '+fr('<i>v</i><sup>2</sup>','<i>r</i>'),p:2,d:L3('legea a II-a și accelerația centripetă (câte 1 p)','второй закон и центростремительное ускорение (по 1 б)','Newton’s 2nd law and centripetal acceleration (1 pt each)')},
    {f:'<i>r</i> = '+fr('<i>mE</i>','<i>qB</i><sup>2</sup>'),p:1,d:FIN},A11(pb)];
  return pb},
/* particulă accelerată de tensiunea U, apoi în câmp magnetic */
accel:function(p){
  p=p||(Math.random()<.5?{part:'e',U:rpick([500,1000,2000,4000]),B:rpick([0.1,0.2,0.5,1])}:{part:'x',q:rpick([10,20,40]),m:rpick([0.01,0.02,0.04]),U:rpick([10,20,40,80]),B:rpick([0.2,0.5,1])});
  var q=p.part==='e'?1.6e-19:p.q*1e-6,m=p.part==='e'?9.0e-31:p.m*1e-6,B=p.part==='e'?p.B*1e-3:p.B,v=Math.sqrt(2*q*p.U/m),r=m*v/(q*B);
  var tx=p.part==='e'?{ro:'Un electron accelerat din stare de repaus la o diferență de potențial de '+fmt(p.U/1000,3)+' kV pătrunde într-un câmp magnetic omogen cu inducția '+fmt(p.B,3)+' mT, cu viteza perpendiculară pe liniile acestuia. Considerați masa electronului 9,0·10<sup>−31</sup> kg.<br>a) Indicați accelerația și forța ce acționează asupra electronului în câmpul magnetic.<br>b) Determinați raza traiectoriei descrise de electron.',
      ru:'Электрон, ускоренный из состояния покоя разностью потенциалов '+fmt(p.U/1000,3)+' кВ, влетает в однородное магнитное поле с индукцией '+fmt(p.B,3)+' мТл перпендикулярно линиям индукции. Масса электрона 9,0·10<sup>−31</sup> кг.<br>a) Укажите ускорение и силу, действующие на электрон в магнитном поле.<br>b) Определите радиус траектории электрона.',
      en:'An electron accelerated from rest through a potential difference of '+fmt(p.U/1000,3)+' kV enters a uniform magnetic field of '+fmt(p.B,3)+' mT perpendicular to the field lines. Take the electron mass as 9.0·10<sup>−31</sup> kg.<br>a) Show the acceleration and the force acting on the electron in the field.<br>b) Find the radius of its path.'}
   :{ro:'O particulă încărcată, cu modulul sarcinii '+fmt(p.q,3)+' μC și masa '+fmt(p.m,3)+' mg, este accelerată din repaus de un câmp electric omogen la o diferență de potențial de '+fmt(p.U,3)+' V, apoi pătrunde într-un câmp magnetic omogen cu inducția '+fmt(p.B,3)+' T, unde descrie un semicerc.<br>a) Indicați semnul sarcinii și sensul inducției câmpului magnetic, după desenul din test.<br>b) Determinați raza semicercului descris de particulă.',
      ru:'Заряженная частица с модулем заряда '+fmt(p.q,3)+' мкКл и массой '+fmt(p.m,3)+' мг ускоряется из покоя однородным электрическим полем, пройдя разность потенциалов '+fmt(p.U,3)+' В, затем влетает в однородное магнитное поле с индукцией '+fmt(p.B,3)+' Тл и описывает полуокружность.<br>a) Укажите знак заряда и направление индукции (по рисунку).<br>b) Определите радиус полуокружности.',
      en:'A charged particle with charge magnitude '+fmt(p.q,3)+' μC and mass '+fmt(p.m,3)+' mg is accelerated from rest through a potential difference of '+fmt(p.U,3)+' V, then enters a uniform magnetic field of '+fmt(p.B,3)+' T where it describes a semicircle.<br>a) State the sign of the charge and the direction of the field (from the figure).<br>b) Find the radius of the semicircle.'};
  var pb={pts:11,text:tx,ans:{v:r,u:Ur(),k:r<0.01?0:r<1?1:2,sig:2,lab:L3('b) Raza:','b) Радиус:','b) Radius:')},partA:PAforce};
  pb.steps=[{f:p.part==='e'?'<i>F⃗</i><sub>L</sub> și <i>a⃗</i> ⟂ <i>v⃗</i>, spre centrul traiectoriei':'semnul sarcinii (regula mâinii stângi) și sensul <i>B⃗</i>',p:3,man:true,d:L3('a) după barem (3 p)','a) по критериям (3 б)','a) per marking scheme (3 pts)')},
    {f:'<i>qU</i> = '+fr('<i>mv</i><sup>2</sup>','2'),p:1,d:L3('lucrul câmpului electric = energia cinetică','работа поля = кинетическая энергия','work of the field = kinetic energy')},
    {f:'<i>v</i> = √('+fr('2<i>qU</i>','<i>m</i>')+')',p:1,d:L3('viteza la intrarea în câmpul magnetic','скорость на входе в магнитное поле','speed entering the magnetic field')},
    {f:'<i>F</i><sub>L</sub> = <i>qvB</i>',p:1,d:L3('forța Lorentz','сила Лоренца','Lorentz force')},
    {f:'<i>qvB</i> = '+fr('<i>mv</i><sup>2</sup>','<i>r</i>'),p:2,d:L3('forța Lorentz este forță centripetă (2 p)','сила Лоренца — центростремительная (2 б)','the Lorentz force is centripetal (2 pts)')},
    {f:'<i>r</i> = '+fr('1','<i>B</i>')+'√('+fr('2<i>mU</i>','<i>q</i>')+')',p:1,d:FIN},A11(pb)];
  return pb},
/* piston în vid: căldura din condensator ridică pistonul; se cere h sau masa */
piston:function(p){
  if(!p){var ask=rpick(['h','m']);p=ask==='h'?{ask:'h',C:rpick([10,20,25,40,50]),U:rpick([100,150,200,300]),m:rpick([50,100,200,250])}:{ask:'m',C:rpick([10,20,30,40]),qm:rpick([2,3,4,5,6]),h:rpick([5,8,10,12,15,20])}}
  var Q=p.ask==='h'?p.C*1e-6*p.U*p.U/2:Math.pow(p.qm*1e-3,2)/(2*p.C*1e-6),res=p.ask==='h'?2*Q/(5*p.m*1e-3*C.g):2*Q/(5*C.g*p.h*1e-2);
  var pb={pts:11,
    text:{ro:'Într-un cilindru vertical aflat în vid, închis la capătul de jos și dotat cu un piston'+(p.ask==='h'?' cu masa '+fmt(p.m,3)+' g':' mobil')+' la capătul de sus, se află un gaz ideal monoatomic. În cilindru se află un rezistor conectat la un condensator cu capacitatea de '+fmt(p.C,3)+' μF, inițial '+(p.ask==='h'?'încărcat până la tensiunea '+fmt(p.U,3)+' V':'încărcat cu sarcina '+fmt(p.qm,3)+' mC')+'. Căldura degajată pe rezistor a cauzat deplasarea pistonului în sus. Neglijând frecarea, pierderile de energie și capacitățile calorice ale vasului și rezistorului, determinați căldura degajată de rezistor și '+(p.ask==='h'?'înălțimea la care va urca pistonul':'masa pistonului, dacă acesta a urcat cu '+fmt(p.h,3)+' cm')+', dacă toată energia condensatorului s-a disipat pe rezistor. '+v_('g')+' = 10 m/s².',
          ru:'В вертикальном цилиндре, находящемся в вакууме, закрытом снизу и снабжённом сверху '+(p.ask==='h'?'поршнем массой '+fmt(p.m,3)+' г':'подвижным поршнем')+', находится идеальный одноатомный газ. В цилиндре есть резистор, подключённый к конденсатору ёмкостью '+fmt(p.C,3)+' мкФ, '+(p.ask==='h'?'заряженному до напряжения '+fmt(p.U,3)+' В':'имеющему заряд '+fmt(p.qm,3)+' мКл')+'. Теплота, выделившаяся на резисторе, подняла поршень. Пренебрегая трением, потерями и теплоёмкостями, определите количество теплоты и '+(p.ask==='h'?'высоту подъёма поршня':'массу поршня, если он поднялся на '+fmt(p.h,3)+' см')+', если вся энергия конденсатора выделилась на резисторе. '+v_('g')+' = 10 м/с².',
          en:'A vertical cylinder in a vacuum, closed at the bottom and fitted with '+(p.ask==='h'?'a '+fmt(p.m,3)+' g piston':'a movable piston')+' at the top, contains a monatomic ideal gas. A resistor inside is connected to a '+fmt(p.C,3)+' μF capacitor '+(p.ask==='h'?'charged to '+fmt(p.U,3)+' V':'holding a charge of '+fmt(p.qm,3)+' mC')+'. The heat released in the resistor pushes the piston up. Neglecting friction, losses and heat capacities, find the heat released and '+(p.ask==='h'?'the height the piston rises':'the piston mass, if it rose '+fmt(p.h,3)+' cm')+', assuming all the capacitor’s energy is dissipated. '+v_('g')+' = 10 m/s².'},
    ans2:{v:Q,u:[[L3('mJ','мДж'),1e-3],[L3('J','Дж'),1]],k:1,sig:3,lab:L3('Căldura:','Теплота:','Heat:')},
    ans:p.ask==='h'?{v:res,u:Ur(),k:1,sig:3,lab:L3('Înălțimea:','Высота:','Height:')}:{v:res,u:[[L3('g','г'),1e-3],[L3('kg','кг'),1]],k:res<1?0:1,sig:3,lab:L3('Masa:','Масса:','Mass:')}};
  pb.steps=[{f:'<i>Q</i> = '+(p.ask==='h'?fr('<i>CU</i><sup>2</sup>','2'):fr('<i>q</i><sup>2</sup>','2<i>C</i>')),p:1,d:L3('cantitatea de căldură = energia condensatorului','теплота = энергия конденсатора','heat = capacitor energy')},
    {f:function(){return '<i>Q</i> = '+ansText2(pb)},p:2,k:'a2',d:L3('răspunsul pentru căldură (valoare 1 p, unitate 1 p)','ответ для теплоты (число 1 б, единица 1 б)','answer for the heat (value 1 pt, unit 1 pt)')},
    {f:'<i>L</i> = <i>mgh</i>',p:1,d:L3('lucrul gazului','работа газа','work of the gas')},
    {f:'<i>Q</i> = <i>L</i> + Δ<i>U</i>',p:1,d:L3('principiul I al termodinamicii','первый закон термодинамики','first law')},
    {f:'<i>L</i> = <i>p</i>Δ<i>V</i>',p:1,d:L3('lucrul gazului la p = const','работа газа при p = const','work at constant p')},
    {f:'Δ<i>U</i> = '+fr('3','2')+'<i>νR</i>Δ<i>T</i>',p:1,d:L3('variația energiei interne','изменение внутренней энергии','change in internal energy')},
    {f:'<i>p</i>Δ<i>V</i> = <i>νR</i>Δ<i>T</i> ⇒ <i>Q</i> = '+fr('5','2')+'<i>mgh</i>',p:1,d:L3('variația volumului prin variația temperaturii','изменение объёма через температуру','volume change via temperature')},
    {f:p.ask==='h'?'<i>h</i> = '+fr('2<i>Q</i>','5<i>mg</i>'):'<i>m</i> = '+fr('2<i>Q</i>','5<i>gh</i>'),p:1,d:FIN},A11(pb)];
  return pb}
};
var PAforce=L3('Partea a) se apreciază prin bifare, după ce vezi rezolvarea.','Часть a) оценивается отметкой после просмотра решения.','Part a) is scored by ticking after you see the solution.');
function selFig(){var s='',id='sf'+Math.random().toString(36).slice(2,6);s+=arrowDefs(id);
  [[25,20],[160,20],[25,120],[160,120],[25,70],[195,95]].forEach(function(c){s+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="4" fill="none" stroke="currentColor" opacity=".45"/><circle cx="'+c[0]+'" cy="'+c[1]+'" r="1" fill="currentColor" opacity=".45"/>'});
  s+='<text x="180" y="18" font-size="12" font-style="italic">B⃗ ⊙</text>';
  s+='<circle cx="95" cy="70" r="9" fill="var(--paper)" stroke="currentColor" stroke-width="1.6"/><text x="95" y="74" font-size="12" text-anchor="middle">+</text>';
  s+='<g style="color:var(--acc)"><line x1="105" y1="70" x2="150" y2="70" stroke="currentColor" stroke-width="2" marker-end="url(#'+id+')"/><text x="152" y="66" font-size="13" font-style="italic" fill="currentColor">v⃗</text></g>';
  s+='<g style="color:var(--d-el)"><line x1="95" y1="61" x2="95" y2="22" stroke="currentColor" stroke-width="2.2" marker-end="url(#'+id+')"/><text x="100" y="30" font-size="13" font-style="italic" fill="currentColor">F⃗<tspan font-size="9" dy="3">L</tspan></text></g>';
  s+='<g style="color:var(--d-term)"><line x1="95" y1="79" x2="95" y2="118" stroke="currentColor" stroke-width="2.2" marker-end="url(#'+id+')"/><text x="100" y="116" font-size="13" font-style="italic" fill="currentColor">F⃗<tspan font-size="9" dy="3">e</tspan></text></g>';
  s+='<text x="180" y="125" font-size="12" font-style="italic">E⃗ ↓</text>';
  return svgWrap(215,140,s,'forces')}
GENS.grating.w=2.5;
var OFFICIAL=[
{s:'sb26',g:'grating',p:{l1:0.70,x:2.4,v:20,t:30,sg:1,mover:'grating',ask:'l2'}},
{s:'ss26',g:'grating',p:{l1:0.55,x:5.0,v:25,t:20,sg:1,mover:'screen',ask:'l2'}},
{s:'pr26',g:'grating',p:{l1:0.40,x:2.4,v:40,t:10,sg:-1,mover:'grating',ask:'l2'}},
{s:'es26-1',g:'grating',p:{l1:0.65,l2:0.50,x:2.0,v:20,sg:1,mover:'grating',ask:'t'}},
{s:'es26-2',g:'selector',p:{E:160,B:10,part:'p'}},
{s:'sb25',g:'piston',p:{ask:'h',C:25,U:200,m:100}},
{s:'ss25',g:'piston',p:{ask:'m',C:30,qm:6,h:12}},
{s:'pr25',g:'accel',p:{part:'x',q:20,m:0.01,U:40,B:0.5}},
{s:'es25-2',g:'accel',p:{part:'e',U:2000,B:0.1}}
];
var THEORY={
ro:'<h2>Cum se rezolvă itemul 11</h2><ul><li>11 p. La rețeaua de difracție 1 p e pentru sensul deplasării; la problemele cu desen, partea a) are 3 p.</li><li><b>Rețeaua de difracție:</b> <i>d</i> sin <i>α</i> = <i>kλ</i>; pentru unghiuri mici sin <i>α</i> ≈ tg <i>α</i> = <i>y</i>/<i>x</i>, deci <i>y</i> = <i>kλx</i>/<i>d</i>. Dacă maximul rămâne pe loc, <i>λ</i><sub>1</sub><i>x</i><sub>1</sub> = <i>λ</i><sub>2</sub><i>x</i><sub>2</sub>: la o lungime de undă mai mică distanța trebuie să crească (rețeaua sau ecranul se <b>îndepărtează</b>).</li><li><b>Particule în câmpuri:</b> accelerarea: <i>qU</i> = <i>mv</i><sup>2</sup>/2; în câmp magnetic <i>qvB</i> = <i>mv</i><sup>2</sup>/<i>r</i> ⇒ <i>r</i> = <i>mv</i>/(<i>qB</i>). Filtru de viteze: <i>qE</i> = <i>qvB</i> ⇒ <i>v</i> = <i>E</i>/<i>B</i>.</li><li><b>Piston în vid:</b> căldura = energia condensatorului (<i>CU</i><sup>2</sup>/2 sau <i>q</i><sup>2</sup>/2<i>C</i>), iar pentru gazul monoatomic la <i>p</i> = const <i>Q</i> = (5/2)<i>mgh</i>.</li></ul>',
ru:'<h2>Как решать задание 11</h2><ul><li>11 б. В задаче с решёткой 1 б — за направление перемещения; в задачах с рисунком часть a) — 3 б.</li><li><b>Дифракционная решётка:</b> <i>d</i> sin <i>α</i> = <i>kλ</i>; при малых углах sin <i>α</i> ≈ tg <i>α</i> = <i>y</i>/<i>x</i>, т.е. <i>y</i> = <i>kλx</i>/<i>d</i>. Если максимум на месте, <i>λ</i><sub>1</sub><i>x</i><sub>1</sub> = <i>λ</i><sub>2</sub><i>x</i><sub>2</sub>: при меньшей длине волны расстояние должно расти (решётка или экран <b>удаляется</b>).</li><li><b>Частицы в полях:</b> разгон: <i>qU</i> = <i>mv</i><sup>2</sup>/2; в магнитном поле <i>qvB</i> = <i>mv</i><sup>2</sup>/<i>r</i> ⇒ <i>r</i> = <i>mv</i>/(<i>qB</i>). Фильтр скоростей: <i>qE</i> = <i>qvB</i> ⇒ <i>v</i> = <i>E</i>/<i>B</i>.</li><li><b>Поршень в вакууме:</b> теплота = энергия конденсатора, а для одноатомного газа при <i>p</i> = const <i>Q</i> = (5/2)<i>mgh</i>.</li></ul>',
en:'<h2>How to solve item 11</h2><ul><li>11 pts. In the grating problem 1 pt is for the direction of motion; in problems with a drawing, part a) is worth 3 pts.</li><li><b>Diffraction grating:</b> <i>d</i> sin <i>α</i> = <i>kλ</i>; for small angles sin <i>α</i> ≈ tan <i>α</i> = <i>y</i>/<i>x</i>, so <i>y</i> = <i>kλx</i>/<i>d</i>. If the maximum stays put, <i>λ</i><sub>1</sub><i>x</i><sub>1</sub> = <i>λ</i><sub>2</sub><i>x</i><sub>2</sub>: a shorter wavelength needs a larger distance (the grating or screen moves <b>away</b>).</li><li><b>Particles in fields:</b> acceleration: <i>qU</i> = <i>mv</i><sup>2</sup>/2; in a magnetic field <i>qvB</i> = <i>mv</i><sup>2</sup>/<i>r</i> ⇒ <i>r</i> = <i>mv</i>/(<i>qB</i>). Velocity selector: <i>qE</i> = <i>qvB</i> ⇒ <i>v</i> = <i>E</i>/<i>B</i>.</li><li><b>Piston in a vacuum:</b> heat = capacitor energy, and for a monatomic gas at constant <i>p</i>, <i>Q</i> = (5/2)<i>mgh</i>.</li></ul>'
};
