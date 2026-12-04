/* ITEMUL 4 · Reprezentarea forțelor / interpretarea graficelor (4 p)
   Tip „vec”: elevul alege pentru fiecare forță direcția (sau „nu acționează”), iar săgeata apare pe desen. */
var ITEM={n:4,type:'calc',printN:6,points:4,
title:{ro:'Reprezentarea forțelor',ru:'Изображение сил',en:'Drawing forces'},
part:{ro:'Partea a II-a',ru:'Часть II',en:'Part II'},domains:['mec','el','term']};
var NONE=L3('nu acționează','не действует','does not act');
var D={down:L3('↓ vertical în jos','↓ вертикально вниз','↓ straight down'),up:L3('↑ vertical în sus','↑ вертикально вверх','↑ straight up'),
  l:L3('← orizontal, spre stânga','← горизонтально влево','← horizontal, left'),r:L3('→ orizontal, spre dreapta','→ горизонтально вправо','→ horizontal, right'),
  us:L3('în sus, de-a lungul planului','вверх вдоль плоскости','up along the plane'),ds:L3('în jos, de-a lungul planului','вниз вдоль плоскости','down along the plane'),
  n:L3('perpendicular pe plan, de la plan','перпендикулярно плоскости, от неё','perpendicular to the plane, away from it'),ni:L3('perpendicular pe plan, spre plan','перпендикулярно плоскости, к ней','perpendicular to the plane, into it'),
  th:L3('de-a lungul firului, spre punctul de suspensie','вдоль нити, к точке подвеса','along the thread, towards the support'),tb:L3('de-a lungul firului, dinspre suspensie','вдоль нити, от точки подвеса','along the thread, away from the support')};
function opt(keys){return keys.map(function(k){return {k:k,lab:D[k]}})}
var SIGN=[{k:'+',lab:L3('pozitivă (+)','положительный (+)','positive (+)')},{k:'-',lab:L3('negativă (−)','отрицательный (−)','negative (−)')}];
var PCH=[{k:'up',lab:L3('crește','увеличивается','increases')},{k:'dn',lab:L3('scade','уменьшается','decreases')},{k:'eq',lab:L3('nu se modifică','не изменяется','does not change')}];
var COL={G:'var(--d-mec)',N:'var(--d-el)',A:'var(--d-term)',B:'var(--d-cua)',T:'var(--d-opt)',E:'var(--d-term)',F:'#888'};
function arrowAt(x,y,dx,dy,len,col,lab,id){var x2=x+dx*len,y2=y+dy*len;return '<g style="color:'+col+'"><line x1="'+x+'" y1="'+y+'" x2="'+x2+'" y2="'+y2+'" stroke="currentColor" stroke-width="2.4" marker-end="url(#'+id+')"/><text x="'+(x2+(dx>=0?6:-8)+(Math.abs(dx)<.2?6:0))+'" y="'+(y2+(dy>0?14:-4))+'" font-size="14" font-style="italic" font-weight="700" fill="currentColor" text-anchor="'+(dx<-.2?'end':'start')+'">'+lab+'</text></g>'}
function spring(x1,y1,x2,y2,n){var dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,px=-uy,py=ux,pts=[[x1,y1]];
  for(var i=1;i<n;i++){var t=i/n,s=(i%2?1:-1)*7;pts.push([x1+dx*t+px*s,y1+dy*t+py*s])}pts.push([x2,y2]);
  return '<polyline points="'+pts.map(function(p){return p.join(',')}).join(' ')+'" fill="none" stroke="currentColor" stroke-width="1.5"/>'}
var STEPV=function(txt){return {f:txt,p:1,k:'v'}};
var GENS={
/* corp pe plan înclinat neted, ținut de două arcuri A (jos) și B (sus) */
incline:function(p){
  p=p||{A:rpick(['c','s']),B:rpick(['c','s'])};
  var a=30*Math.PI/180,ca=Math.cos(a),sa=Math.sin(a),dirs={down:[0,1],up:[0,-1],us:[ca,-sa],ds:[-ca,sa],n:[-sa,-ca],ni:[sa,ca],l:[-1,0],r:[1,0]};
  var aA=p.A==='c'?'us':'ds',aB=p.B==='c'?'ds':'us';
  var w=function(x){return {c:L3('comprimat','сжата','compressed'),s:L3('întins','растянута','stretched')}[x]};
  var pb={pts:4,
    text:{ro:'Un corp plasat pe un plan înclinat neted este menținut în repaus prin intermediul a două arcuri elastice: <i>A</i> – '+w(p.A).ro+' și <i>B</i> – '+w(p.B).ro+'. Reprezentați calitativ toate forțele care acționează asupra corpului: alegeți pentru fiecare forță direcția sau „nu acționează”.',
          ru:'Тело на гладкой наклонной плоскости удерживается в покое двумя пружинами: <i>A</i> – '+w(p.A).ru+', <i>B</i> – '+w(p.B).ru+'. Качественно изобразите все силы, действующие на тело: для каждой силы выберите направление или «не действует».',
          en:'A body on a smooth inclined plane is held at rest by two springs: <i>A</i> is '+w(p.A).en+' and <i>B</i> is '+w(p.B).en+'. Show every force acting on the body: for each force choose its direction or “does not act”.'},
    vec:{none:NONE,opts:opt(['down','up','us','ds','n','ni','l','r']),items:[
      {k:'G',lab:L3('Greutatea m<i>g⃗</i>','Сила тяжести m<i>g⃗</i>','Weight m<i>g⃗</i>'),ans:'down',col:COL.G,sym:'mg'},
      {k:'N',lab:L3('Reacțiunea normală <i>N⃗</i>','Сила реакции <i>N⃗</i>','Normal force <i>N⃗</i>'),ans:'n',col:COL.N,sym:'N'},
      {k:'A',lab:L3('Forța elastică a arcului A','Сила упругости пружины A','Spring force of A'),ans:aA,col:COL.A,sym:'F<tspan font-size="10" dy="3">A</tspan>'},
      {k:'B',lab:L3('Forța elastică a arcului B','Сила упругости пружины B','Spring force of B'),ans:aB,col:COL.B,sym:'F<tspan font-size="10" dy="3">B</tspan>'},
      {k:'F',lab:L3('Forța de frecare','Сила трения','Friction force'),ans:null,col:COL.F,sym:'F<tspan font-size="10" dy="3">fr</tspan>'}]}};
  pb.scene=function(arr){var s='',id='v'+Math.random().toString(36).slice(2,6);s+=arrowDefs(id);
    var X0=20,Y0=215,L=330,X1=X0+L*ca,Y1=Y0-L*sa;
    s+='<path d="M'+X0+' '+Y0+' L'+X1+' '+Y0+' L'+X1+' '+Y1+' Z" fill="color-mix(in srgb,var(--acc) 7%,transparent)" stroke="currentColor" stroke-width="1.6"/>';
    s+='<line x1="'+X1+'" y1="'+Y1+'" x2="'+(X1-14*sa)+'" y2="'+(Y1-14*ca)+'" stroke="currentColor" stroke-width="4"/>';
    var at=function(t,h){return [X0+t*L*ca-h*sa,Y0-t*L*sa-h*ca]};
    var bA=0.06,b0=p.A==='c'?0.30:0.44,b1=b0+0.13;
    s+='<line x1="'+at(bA,0)[0]+'" y1="'+at(bA,0)[1]+'" x2="'+at(bA,22)[0]+'" y2="'+at(bA,22)[1]+'" stroke="currentColor" stroke-width="3"/>';
    var c1=at(bA,11),c2=at(b0,11);s+=spring(c1[0],c1[1],c2[0],c2[1],Math.max(5,Math.round((b0-bA)*(p.A==='c'?45:22))*2))+'<text x="'+((c1[0]+c2[0])/2-6)+'" y="'+((c1[1]+c2[1])/2-14)+'" font-size="13" font-style="italic">A</text>';
    var d1=at(b1,11),d2=at(0.99,11);s+=spring(d1[0],d1[1],d2[0],d2[1],Math.max(5,Math.round((0.99-b1)*(p.B==='c'?45:22))*2))+'<text x="'+((d1[0]+d2[0])/2-6)+'" y="'+((d1[1]+d2[1])/2-14)+'" font-size="13" font-style="italic">B</text>';
    var q=[at(b0,0),at(b1,0),at(b1,24),at(b0,24)];s+='<polygon points="'+q.map(function(p){return p.join(',')}).join(' ')+'" fill="var(--paper)" stroke="currentColor" stroke-width="1.8"/>';
    var c=at((b0+b1)/2,12);
    arr.forEach(function(a){var it=pb.vec.items.filter(function(i){return i.k===a.k})[0],d=dirs[a.d],off=(a.k==='A'||a.k==='B'||a.k==='F')?[-30*sa,-30*ca]:[0,0];
      if(a.k==='B')off=[-48*sa,-48*ca];s+=arrowAt(c[0]+off[0],c[1]+off[1],d[0],d[1],a.k==='G'?64:56,it.col,it.sym,id)});
    s+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="2.5" fill="currentColor"/><text x="'+(X0+44)+'" y="'+(Y0-6)+'" font-size="13" font-style="italic">30°</text>';
    return svgWrap(330,265,s,'incline',1.15)};
  pb.fig=function(){return pb.scene([])};
  pb.steps=[STEPV(L3('Greutatea m<i>g⃗</i> e îndreptată vertical în jos.','Сила тяжести направлена вертикально вниз.','Weight points straight down.')),
    STEPV(L3('Planul este neted: acționează doar reacțiunea normală <i>N⃗</i>, perpendicular pe plan; forța de frecare nu există.','Плоскость гладкая: есть только нормальная реакция <i>N⃗</i>, перпендикулярно плоскости; силы трения нет.','The plane is smooth: only the normal force <i>N⃗</i>, perpendicular to it; there is no friction.')),
    STEPV(L3('Arcul A (jos) '+(p.A==='c'?'comprimat împinge corpul în sus pe plan':'întins trage corpul în jos pe plan')+'.','Пружина A (снизу) '+(p.A==='c'?'сжата и толкает тело вверх по плоскости':'растянута и тянет тело вниз по плоскости')+'.','Spring A (below) '+(p.A==='c'?'is compressed and pushes the body up the plane':'is stretched and pulls the body down the plane')+'.')),
    STEPV(L3('Arcul B (sus) '+(p.B==='c'?'comprimat împinge corpul în jos pe plan':'întins trage corpul în sus pe plan')+'.','Пружина B (сверху) '+(p.B==='c'?'сжата и толкает тело вниз по плоскости':'растянута и тянет тело вверх по плоскости')+'.','Spring B (above) '+(p.B==='c'?'is compressed and pushes the body down the plane':'is stretched and pulls the body up the plane')+'.'))];
  pb.steps.forEach(function(s){var t=s.f;s.d=null;s.f=function(){return t[lang]}});
  return pb},
/* bilă electrizată pe fir, deviată de un câmp electric orizontal */
hfield:function(p){
  p=p||{side:rpick(['l','r']),E:rpick(['l','r'])};
  var sgn=p.side===p.E?'+':'-',th=p.side==='l'?'thr':'thl';
  var pb={pts:4,
    text:{ro:'Un corp cu sarcină electrică, suspendat de un fir izolator, este abătut de la verticală, din poziția 1 în poziția 2, de un câmp electric orizontal (vezi figura). Indicați în poziția 2 forțele care acționează asupra corpului și semnul sarcinii acestuia.',
          ru:'Заряженное тело на изолирующей нити отклонено от вертикали из положения 1 в положение 2 горизонтальным электрическим полем (см. рисунок). Укажите силы, действующие на тело в положении 2, и знак его заряда.',
          en:'A charged body hanging on an insulating thread is deflected from the vertical, from position 1 to position 2, by a horizontal electric field (see figure). Show the forces acting on it in position 2 and the sign of its charge.'},
    vec:{none:NONE,opts:opt(['down','up','l','r','th']),items:[
      {k:'T',lab:L3('Tensiunea firului <i>T⃗</i>','Сила натяжения нити <i>T⃗</i>','Tension <i>T⃗</i>'),ans:'th',col:COL.T,sym:'T'},
      {k:'G',lab:L3('Greutatea m<i>g⃗</i>','Сила тяжести m<i>g⃗</i>','Weight m<i>g⃗</i>'),ans:'down',col:COL.G,sym:'mg'},
      {k:'E',lab:L3('Forța electrică <i>F⃗</i><sub>E</sub>','Электрическая сила <i>F⃗</i><sub>E</sub>','Electric force <i>F⃗</i><sub>E</sub>'),ans:p.side,col:COL.E,sym:'F<tspan font-size="10" dy="3">E</tspan>'},
      {k:'F',lab:L3('Forța de rezistență a aerului','Сила сопротивления воздуха','Air resistance'),ans:null,col:COL.F,sym:'F<tspan font-size="10" dy="3">r</tspan>'},
      {k:'S',lab:L3('Semnul sarcinii','Знак заряда','Sign of the charge'),ans:sgn,opts:SIGN}]}};
  pb.scene=function(arr){var s='',id='h'+Math.random().toString(36).slice(2,6);s+=arrowDefs(id);
    var Px=150,Py=25,Lr=120,ang=(p.side==='l'?-1:1)*0.45,bx=Px+Lr*Math.sin(ang),by=Py+Lr*Math.cos(ang);
    s+='<line x1="'+(Px-30)+'" y1="'+Py+'" x2="'+(Px+30)+'" y2="'+Py+'" stroke="currentColor" stroke-width="3"/>';
    s+='<line x1="'+Px+'" y1="'+Py+'" x2="'+Px+'" y2="'+(Py+Lr)+'" stroke="currentColor" stroke-dasharray="4 4" opacity=".5"/><circle cx="'+Px+'" cy="'+(Py+Lr)+'" r="9" fill="none" stroke="currentColor" stroke-dasharray="3 3" opacity=".6"/><text x="'+(Px+(p.side==='l'?14:-22))+'" y="'+(Py+Lr+22)+'" font-size="13">1</text>';
    s+='<line x1="'+Px+'" y1="'+Py+'" x2="'+bx+'" y2="'+by+'" stroke="currentColor" stroke-width="1.6"/><circle cx="'+bx+'" cy="'+by+'" r="9" fill="var(--paper)" stroke="currentColor" stroke-width="1.8"/><text x="'+(bx+(p.side==='l'?-24:16))+'" y="'+(by-8)+'" font-size="13">2</text>';
    var ex=p.E==='l'?-1:1;s+='<g style="color:currentColor"><line x1="'+(240-ex*30)+'" y1="190" x2="'+(240+ex*30)+'" y2="190" stroke="currentColor" stroke-width="1.8" marker-end="url(#'+id+')"/><text x="235" y="182" font-size="14" font-style="italic">E⃗</text></g>';
    var dirs={down:[0,1],up:[0,-1],l:[-1,0],r:[1,0],th:[(Px-bx)/Lr,(Py-by)/Lr]};
    arr.forEach(function(a){if(a.k==='S')return;var it=pb.vec.items.filter(function(i){return i.k===a.k})[0],d=dirs[a.d];if(d)s+=arrowAt(bx,by,d[0],d[1],a.k==='G'?58:50,it.col,it.sym,id)});
    var sg=arr.filter(function(a){return a.k==='S'})[0];if(sg)s+='<text x="'+bx+'" y="'+(by+5)+'" font-size="14" text-anchor="middle" font-weight="700">'+(sg.d==='+'?'+':'–')+'</text>';
    return svgWrap(300,210,s,'charge',1.1)};
  pb.fig=function(){return pb.scene([])};
  var st=[L3('Tensiunea <i>T⃗</i> acționează de-a lungul firului, spre punctul de suspensie.','Натяжение <i>T⃗</i> направлено вдоль нити к точке подвеса.','Tension <i>T⃗</i> acts along the thread towards the support.'),
    L3('Greutatea m<i>g⃗</i> e vertical în jos.','Сила тяжести — вертикально вниз.','Weight acts straight down.'),
    L3('Forța electrică e orizontală, spre partea în care a fost abătut corpul ('+(p.side==='l'?'stânga':'dreapta')+'). Rezistența aerului nu există: corpul e în echilibru.','Электрическая сила горизонтальна, в сторону отклонения ('+(p.side==='l'?'влево':'вправо')+'). Сопротивления воздуха нет: тело в равновесии.','The electric force is horizontal, towards the side of deflection ('+(p.side==='l'?'left':'right')+'). There is no air resistance: the body is at rest.'),
    L3('<i>F⃗</i><sub>E</sub> '+(sgn==='+'?'are același sens cu':'are sens opus lui')+' <i>E⃗</i>, deci sarcina este '+(sgn==='+'?'pozitivă':'negativă')+'.','<i>F⃗</i><sub>E</sub> '+(sgn==='+'?'сонаправлена с':'противоположна')+' <i>E⃗</i>, значит заряд '+(sgn==='+'?'положительный':'отрицательный')+'.','<i>F⃗</i><sub>E</sub> '+(sgn==='+'?'points along':'points against')+' <i>E⃗</i>, so the charge is '+(sgn==='+'?'positive':'negative')+'.')];
  pb.steps=st.map(function(t){return {f:function(){return t[lang]},p:1,k:'v'}});
  return pb},
/* pendul electrizat în câmp electric vertical; frecvența/perioada se compară */
vfield:function(p){
  p=p||{E:rpick(['up','down']),more:Math.random()<.5,say:rpick(['f','T'])};
  /* „more” = forța electrică mărește accelerația efectivă (frecvența crește în câmp) ⇒ F_E în jos */
  var Fdir=p.more?'down':'up',sgn=Fdir===p.E?'+':'-';
  var cond=p.say==='f'?(p.more?L3('frecvența aceluiași pendul în absența câmpului electric este mai mică decât în prezența lui','частота того же маятника без поля меньше, чем в поле','the frequency without the field is lower than with it')
                                 :L3('frecvența aceluiași pendul în absența câmpului electric este mai mare decât în prezența lui','частота того же маятника без поля больше, чем в поле','the frequency without the field is higher than with it'))
                       :(p.more?L3('perioada aceluiași pendul în absența câmpului electric este mai mare decât în prezența lui','период того же маятника без поля больше, чем в поле','the period without the field is longer than with it')
                               :L3('perioada aceluiași pendul în absența câmpului electric este mai mică decât în prezența lui','период того же маятника без поля меньше, чем в поле','the period without the field is shorter than with it'));
  var pb={pts:4,
    text:{ro:'Un corp cu sarcină, suspendat de un fir izolat, efectuează oscilații într-un câmp electric cu liniile de câmp verticale (vezi figura). Indicați în poziția dată forțele care acționează asupra corpului și semnul sarcinii, dacă se știe că '+cond.ro+'.',
          ru:'Заряженное тело на изолирующей нити колеблется в электрическом поле с вертикальными линиями (см. рисунок). Укажите силы, действующие на тело в данном положении, и знак заряда, если известно, что '+cond.ru+'.',
          en:'A charged body on an insulating thread oscillates in an electric field with vertical field lines (see figure). Show the forces acting on it in the given position and the sign of its charge, knowing that '+cond.en+'.'},
    vec:{none:NONE,opts:opt(['down','up','l','r','th']),items:[
      {k:'T',lab:L3('Tensiunea firului <i>T⃗</i>','Сила натяжения нити <i>T⃗</i>','Tension <i>T⃗</i>'),ans:'th',col:COL.T,sym:'T'},
      {k:'G',lab:L3('Greutatea m<i>g⃗</i>','Сила тяжести m<i>g⃗</i>','Weight m<i>g⃗</i>'),ans:'down',col:COL.G,sym:'mg'},
      {k:'E',lab:L3('Forța electrică <i>F⃗</i><sub>E</sub>','Электрическая сила <i>F⃗</i><sub>E</sub>','Electric force <i>F⃗</i><sub>E</sub>'),ans:Fdir,col:COL.E,sym:'F<tspan font-size="10" dy="3">E</tspan>'},
      {k:'S',lab:L3('Semnul sarcinii','Знак заряда','Sign of the charge'),ans:sgn,opts:SIGN}]}};
  pb.scene=function(arr){var s='',id='p'+Math.random().toString(36).slice(2,6);s+=arrowDefs(id);
    var Px=120,Py=25,Lr=130,ang=-0.38,bx=Px+Lr*Math.sin(ang),by=Py+Lr*Math.cos(ang);
    s+='<line x1="'+(Px-30)+'" y1="'+Py+'" x2="'+(Px+30)+'" y2="'+Py+'" stroke="currentColor" stroke-width="3"/><line x1="'+Px+'" y1="'+Py+'" x2="'+Px+'" y2="'+(Py+Lr+10)+'" stroke="currentColor" stroke-dasharray="4 4" opacity=".4"/>';
    s+='<line x1="'+Px+'" y1="'+Py+'" x2="'+bx+'" y2="'+by+'" stroke="currentColor" stroke-width="1.6"/><circle cx="'+bx+'" cy="'+by+'" r="9" fill="var(--paper)" stroke="currentColor" stroke-width="1.8"/>';
    var ey=p.E==='up'?-1:1;s+='<line x1="230" y1="'+(110-ey*35)+'" x2="230" y2="'+(110+ey*35)+'" stroke="currentColor" stroke-width="1.8" marker-end="url(#'+id+')"/><text x="240" y="114" font-size="14" font-style="italic">E⃗</text>';
    s+='<line x1="270" y1="80" x2="270" y2="130" stroke="currentColor" stroke-width="1.4" marker-end="url(#'+id+')"/><text x="278" y="112" font-size="13" font-style="italic">g⃗</text>';
    var dirs={down:[0,1],up:[0,-1],l:[-1,0],r:[1,0],th:[(Px-bx)/Lr,(Py-by)/Lr]};
    arr.forEach(function(a){if(a.k==='S')return;var it=pb.vec.items.filter(function(i){return i.k===a.k})[0],d=dirs[a.d];if(d)s+=arrowAt(bx+(a.k==='E'?14:0),by,d[0],d[1],a.k==='G'?56:46,it.col,it.sym,id)});
    var sg=arr.filter(function(a){return a.k==='S'})[0];if(sg)s+='<text x="'+bx+'" y="'+(by+5)+'" font-size="14" text-anchor="middle" font-weight="700">'+(sg.d==='+'?'+':'–')+'</text>';
    return svgWrap(300,230,s,'pendulum',1.1)};
  pb.fig=function(){return pb.scene([])};
  var st=[L3('Tensiunea <i>T⃗</i> — de-a lungul firului, spre suspensie.','Натяжение <i>T⃗</i> — вдоль нити к подвесу.','Tension <i>T⃗</i> — along the thread to the support.'),
    L3('Greutatea m<i>g⃗</i> — vertical în jos.','Сила тяжести — вертикально вниз.','Weight — straight down.'),
    L3('<i>T</i> = 2π√(<i>l</i>/<i>a</i>): '+(p.more?'frecvența crește în câmp, deci accelerația efectivă crește — forța electrică e în jos':'frecvența scade în câmp, deci accelerația efectivă scade — forța electrică e în sus')+'.','<i>T</i> = 2π√(<i>l</i>/<i>a</i>): '+(p.more?'в поле частота больше, эффективное ускорение больше — электрическая сила вниз':'в поле частота меньше, эффективное ускорение меньше — электрическая сила вверх')+'.','<i>T</i> = 2π√(<i>l</i>/<i>a</i>): '+(p.more?'the frequency rises in the field, so the effective acceleration is larger — the electric force points down':'the frequency falls in the field, so the effective acceleration is smaller — the electric force points up')+'.'),
    L3('<i>F⃗</i><sub>E</sub> '+(sgn==='+'?'are sensul lui':'e opusă lui')+' <i>E⃗</i> ⇒ sarcina este '+(sgn==='+'?'pozitivă':'negativă')+'.','<i>F⃗</i><sub>E</sub> '+(sgn==='+'?'сонаправлена с':'противоположна')+' <i>E⃗</i> ⇒ заряд '+(sgn==='+'?'положительный':'отрицательный')+'.','<i>F⃗</i><sub>E</sub> '+(sgn==='+'?'points along':'points against')+' <i>E⃗</i> ⇒ the charge is '+(sgn==='+'?'positive':'negative')+'.')];
  pb.steps=st.map(function(t){return {f:function(){return t[lang]},p:1,k:'v'}});
  return pb},
/* ciclu în coordonatele V–T: cum se modifică presiunea în fiecare proces */
cycle:function(p){
  var TPL=[[[2,3],[4,3],[4,2],[4/3,2]],[[1,2],[2,2],[3,3],[1.5,3]],[[1.5,1.5],[3.5,1.5],[3.5,3.2],[1.5,3.2]],[[2,1],[2,2],[4,4],[4,2]]];
  if(!p){var t=TPL[rint(0,TPL.length-1)].slice(),rot=rint(0,3);t=t.slice(rot).concat(t.slice(0,rot));if(Math.random()<.5)t=[t[0]].concat(t.slice(1).reverse());p={pts:t}}
  var P=p.pts,ans=[];for(var i=0;i<4;i++){var a=P[i],b=P[(i+1)%4],ra=a[0]/a[1],rb=b[0]/b[1];ans.push(Math.abs(ra-rb)<1e-6?'eq':rb>ra?'up':'dn')}
  var labs=['1-2','2-3','3-4','4-1'];
  var pb={pts:4,
    text:{ro:'O masă constantă de gaz ideal a fost supusă transformării ciclice 1-2-3-4-1, reprezentată în coordonatele <i>V</i>–<i>T</i> (vezi figura). Cum se modifică presiunea gazului în fiecare dintre aceste procese?',
          ru:'Постоянная масса идеального газа совершает цикл 1-2-3-4-1, изображённый в координатах <i>V</i>–<i>T</i> (см. рисунок). Как меняется давление газа в каждом процессе?',
          en:'A fixed mass of ideal gas goes through the cycle 1-2-3-4-1 shown on <i>V</i>–<i>T</i> axes (see figure). How does the pressure change in each process?'},
    vec:{none:null,opts:PCH,items:labs.map(function(l,i){return {k:'p'+i,lab:L3(l,l,l),ans:ans[i]}})}};
  pb.scene=function(){var s='',id='c'+Math.random().toString(36).slice(2,6);s+=arrowDefs(id);
    var X=function(t){return 40+t*55},Y=function(v){return 200-v*45};
    s+='<line x1="40" y1="200" x2="300" y2="200" stroke="currentColor" stroke-width="1.4" marker-end="url(#'+id+')"/><line x1="40" y1="200" x2="40" y2="10" stroke="currentColor" stroke-width="1.4" marker-end="url(#'+id+')"/>';
    s+='<text x="292" y="218" font-size="14" font-style="italic">T</text><text x="20" y="22" font-size="14" font-style="italic">V</text><text x="28" y="214" font-size="12">0</text>';
    for(var i=0;i<4;i++){var a=P[i],b=P[(i+1)%4];
      if(Math.abs(a[0]/a[1]-b[0]/b[1])<1e-6)s+='<line x1="40" y1="200" x2="'+X(Math.min(a[0],b[0]))+'" y2="'+Y(Math.min(a[1],b[1]))+'" stroke="currentColor" stroke-dasharray="4 4" opacity=".45"/>';
      var mx=(X(a[0])+X(b[0]))/2,my=(Y(a[1])+Y(b[1]))/2;
      s+='<line x1="'+X(a[0])+'" y1="'+Y(a[1])+'" x2="'+mx+'" y2="'+my+'" stroke="var(--acc)" stroke-width="2.4" marker-end="url(#'+id+')" style="color:var(--acc)"/><line x1="'+mx+'" y1="'+my+'" x2="'+X(b[0])+'" y2="'+Y(b[1])+'" stroke="var(--acc)" stroke-width="2.4"/>'}
    P.forEach(function(q,i){s+='<circle cx="'+X(q[0])+'" cy="'+Y(q[1])+'" r="3.5" fill="currentColor"/><text x="'+(X(q[0])+6)+'" y="'+(Y(q[1])-7)+'" font-size="13" font-weight="700">'+(i+1)+'</text>'});
    return svgWrap(310,225,s,'cycle',1.1)};
  pb.fig=pb.scene;
  var why={up:L3('crește','увеличивается','increases'),dn:L3('scade','уменьшается','decreases'),eq:L3('nu se modifică','не изменяется','does not change')};
  pb.steps=labs.map(function(l,i){var a=P[i],b=P[(i+1)%4],typ=Math.abs(a[1]-b[1])<1e-9?'V':Math.abs(a[0]-b[0])<1e-9?'T':Math.abs(a[0]/a[1]-b[0]/b[1])<1e-6?'p':'x';
    return {f:function(){var w={V:{ro:'V = const (izocor): p ~ T',ru:'V = const (изохора): p ~ T',en:'V = const (isochoric): p ~ T'},T:{ro:'T = const (izoterm): p ~ 1/V',ru:'T = const (изотерма): p ~ 1/V',en:'T = const (isothermal): p ~ 1/V'},p:{ro:'dreaptă prin origine: izobar',ru:'прямая через начало: изобара',en:'line through the origin: isobaric'},x:{ro:'p ~ T/V',ru:'p ~ T/V',en:'p ~ T/V'}}[typ][lang];
      return '<b>'+l+'</b>: '+w+' ⇒ <b>'+why[ans[i]][lang]+'</b>'},p:1,k:'v'}});
  return pb}
};
GENS.incline.w=1.5;GENS.cycle.w=1.2;
var OFFICIAL=[
{s:'sb26',g:'incline',p:{A:'c',B:'c'}},
{s:'ss26',g:'incline',p:{A:'s',B:'s'}},
{s:'pr26',g:'incline',p:{A:'c',B:'s'}},
{s:'es26-1',g:'incline',p:{A:'s',B:'s'}},
{s:'es26-2',g:'cycle',p:{pts:[[2,3],[4,3],[4,2],[4/3,2]]}},
{s:'sb25',g:'hfield',p:{side:'l',E:'l'}},
{s:'pr25',g:'vfield',p:{E:'up',more:true,say:'f'}}
];
var THEORY={
ro:'<h2>Cum se rezolvă itemul 4</h2><ul><li>4 p: fiecare forță desenată corect (punct de aplicație și direcție) valorează 1 p; la corpurile electrizate, semnul sarcinii e 1 p.</li><li>Ia corpurile din jur pe rând: <b>Pământul</b> → greutatea, vertical în jos; <b>suprafața</b> → reacțiunea normală, perpendicular pe suprafață (+ frecarea, doar dacă suprafața nu e netedă); <b>firul</b> → tensiunea, de-a lungul firului spre suspensie; <b>arcul</b> → forța elastică; <b>câmpul electric</b> → <i>F⃗</i> = <i>qE⃗</i>.</li><li><b>Arcul comprimat împinge</b> corpul, <b>arcul întins îl trage</b>.</li><li>Sarcina pozitivă: forța are sensul lui <i>E⃗</i>; sarcina negativă: sens opus. La pendulul în câmp vertical: frecvența crește ⇔ forța electrică are sensul greutății.</li><li><b>Ciclu în V–T:</b> <i>p</i> ~ <i>T</i>/<i>V</i>. Orizontală (V const): p crește cu T. Verticală (T const): p scade când V crește. Dreaptă prin origine: p constant.</li></ul>',
ru:'<h2>Как решать задание 4</h2><ul><li>4 б: каждая верно изображённая сила (точка приложения и направление) — 1 б; для заряженных тел знак заряда — 1 б.</li><li>Перебирайте окружающие тела: <b>Земля</b> → сила тяжести вниз; <b>поверхность</b> → нормальная реакция перпендикулярно поверхности (+ трение, только если поверхность не гладкая); <b>нить</b> → натяжение вдоль нити к подвесу; <b>пружина</b> → сила упругости; <b>электрическое поле</b> → <i>F⃗</i> = <i>qE⃗</i>.</li><li><b>Сжатая пружина толкает</b> тело, <b>растянутая — тянет</b>.</li><li>Положительный заряд: сила сонаправлена с <i>E⃗</i>; отрицательный — противоположна. Маятник в вертикальном поле: частота растёт ⇔ электрическая сила направлена как сила тяжести.</li><li><b>Цикл в V–T:</b> <i>p</i> ~ <i>T</i>/<i>V</i>. Горизонталь (V const): p растёт с T. Вертикаль (T const): p падает при росте V. Прямая через начало координат: p постоянно.</li></ul>',
en:'<h2>How to solve item 4</h2><ul><li>4 pts: each force drawn correctly (point of application and direction) earns 1 pt; for charged bodies, the sign of the charge is 1 pt.</li><li>Go through the surrounding bodies: <b>the Earth</b> → weight, straight down; <b>the surface</b> → normal force, perpendicular to it (+ friction only if the surface is not smooth); <b>the thread</b> → tension along the thread to the support; <b>the spring</b> → spring force; <b>the electric field</b> → <i>F⃗</i> = <i>qE⃗</i>.</li><li><b>A compressed spring pushes</b>, <b>a stretched spring pulls</b>.</li><li>Positive charge: force along <i>E⃗</i>; negative: opposite. Pendulum in a vertical field: higher frequency ⇔ the electric force points the same way as gravity.</li><li><b>Cycle on V–T axes:</b> <i>p</i> ~ <i>T</i>/<i>V</i>. Horizontal line (V const): p rises with T. Vertical line (T const): p falls as V grows. Line through the origin: p constant.</li></ul>'
};
