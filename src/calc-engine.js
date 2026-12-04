/* =========================================================
   MOTOR „calc” — probleme numerice (itemii 5–11)
   Fiecare item definește GENS = {cheie: function(p){…}} și OFFICIAL = [{s, g, p}].
   Un generator primește parametri (p) sau îi alege singur și întoarce:
   {pts, text:{ro,ru,en}, fig:function(){svg}, ans:{v, u:[[eticheta, multiplicator]…], k:indexul unității corecte},
    steps:[{f:'formulă HTML', p:puncte, d:{ro,ru,en}}]}
   ========================================================= */
var C={h:6.63e-34,e:1.6e-19,c:3e8,me:9.11e-31,ke:9e9,R:8.31,g:10,e0:8.85e-12};
function L3(ro,ru,en){return {ro:ro,ru:ru,en:en||ro}}
function rint(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function rpick(a){return a[Math.floor(Math.random()*a.length)]}
function rstep(a,b,s){var n=Math.round((b-a)/s);return +(a+s*rint(0,n)).toFixed(6)}
function dsep(s){s=String(s);return (typeof lang!=='undefined'&&lang==='en')?s:s.replace('.',',')}
/* număr pentru afișare: s cifre semnificative; notație științifică pentru valori foarte mari/mici */
function fmt(x,s){
  s=s||3; if(x===0)return '0'; var a=Math.abs(x);
  if(a>=1e5||a<1e-3){var e=Math.floor(Math.log10(a)),m=+(x/Math.pow(10,e)).toPrecision(s);if(Math.abs(m)>=10){m=+(m/10).toPrecision(s);e++}
    return dsep(m)+'·10<sup>'+(e<0?'−'+(-e):e)+'</sup>'}
  return dsep(+x.toPrecision(s)).replace('-','−');
}
/* vectori: litera urmată de U+20D7 → săgeată deasupra (afișare corectă în orice font) */
function vecfix(h){return String(h).replace(/([A-Za-zα-ω])\u20D7/g,'<span class="vc">$1</span>')}
function fr(a,b){return '<span class="fr"><span>'+a+'</span><span>'+b+'</span></span>'}
function v_(x,sub){return '<i>'+x+'</i>'+(sub!=null?'<sub>'+sub+'</sub>':'')}
/* textul răspunsului: „2,5 V” */
function ansText(pb){var u=pb.ans.u[pb.ans.k];return fmt(pb.ans.v/u[1],pb.ans.sig||3)+' '+uLab(u[0])}
function uLab(u){return typeof u==='string'?u:u[lang]||u.ro}
/* citește răspunsul elevului: „2,5”, „1,6e15”, „1,6·10^15”, „1.6*10^-19” */
function parseNum(s){
  s=String(s||'').trim().replace(/\s/g,'').replace(/−/g,'-').replace(/,/g,'.');
  s=s.replace(/(\d)(?:·|\*|x|×)10\^?\(?([+-]?\d+)\)?/i,'$1e$2');
  if(!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(s))return NaN;
  return parseFloat(s);
}
function near(a,b,tol){if(b===0)return Math.abs(a)<1e-9;return Math.abs(a-b)<=Math.abs(b)*(tol||0.03)}

/* ---------- desene SVG ---------- */
var SV={ink:'currentColor'};
function svgWrap(w,h,body,label,sc){return '<svg class="figsvg" viewBox="0 0 '+w+' '+h+'" width="'+Math.round(w*(sc||1))+'" role="img" aria-label="'+(label||'')+'">'+body+'</svg>'}
function arrowDefs(id){return '<defs><marker id="'+id+'" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>'}
/* grafic: axe + polilinie; opt={W,H,xmax,ymin,ymax,xl,yl,pts:[[x,y]..],xt:[..],yt:[..],dash:[[x,y]..]} */
function plot(o){
  var W=o.W||300,H=o.H||190,L=46,B=30,T=18,Rr=20,pw=W-L-Rr,ph=H-T-B,
      ymin=Math.min(0,o.ymin),ymax=Math.max(0,o.ymax),
      X=function(x){return L+pw*x/o.xmax},Y=function(y){return T+ph*(ymax-y)/(ymax-ymin)};
  var id='ar'+Math.random().toString(36).slice(2,7),s=arrowDefs(id);
  s+='<line x1="'+L+'" y1="'+Y(0)+'" x2="'+(W-6)+'" y2="'+Y(0)+'" stroke="currentColor" stroke-width="1.4" marker-end="url(#'+id+')"/>';
  s+='<line x1="'+L+'" y1="'+(H-B+8)+'" x2="'+L+'" y2="6" stroke="currentColor" stroke-width="1.4" marker-end="url(#'+id+')"/>';
  s+='<text x="'+(W-8)+'" y="'+(Y(0)+16)+'" font-size="12" text-anchor="end" font-style="italic">'+o.xl+'</text>';
  s+='<text x="'+(L+8)+'" y="14" font-size="12" font-style="italic">'+o.yl+'</text>';
  s+='<text x="'+(L-6)+'" y="'+(Y(0)+14)+'" font-size="11" text-anchor="end">0</text>';
  (o.xt||[]).forEach(function(x){s+='<line x1="'+X(x)+'" y1="'+(Y(0)-3)+'" x2="'+X(x)+'" y2="'+(Y(0)+3)+'" stroke="currentColor"/><text x="'+X(x)+'" y="'+(Y(0)+15)+'" font-size="11" text-anchor="middle">'+dsep(x)+'</text>'});
  (o.yt||[]).forEach(function(y){s+='<line x1="'+(L-3)+'" y1="'+Y(y)+'" x2="'+(L+3)+'" y2="'+Y(y)+'" stroke="currentColor"/><text x="'+(L-6)+'" y="'+(Y(y)+4)+'" font-size="11" text-anchor="end">'+dsep(y).replace('-','−')+'</text>'});
  (o.dash||[]).forEach(function(p){s+='<path d="M'+L+' '+Y(p[1])+' H'+X(p[0])+' V'+Y(0)+'" fill="none" stroke="currentColor" stroke-dasharray="3 3" opacity=".6"/>'});
  s+='<polyline points="'+o.pts.map(function(p){return X(p[0])+','+Y(p[1])}).join(' ')+'" fill="none" stroke="var(--acc)" stroke-width="2.6" stroke-linejoin="round"/>';
  (o.labels||[]).forEach(function(l){s+='<text x="'+X(l[0])+'" y="'+(Y(0)+(l[2]||-6))+'" font-size="12" font-style="italic" text-anchor="middle">'+l[1]+'</text>'});
  return svgWrap(W,H,s,'graph',1.2);
}
/* rezistor orizontal centrat în (x,y) */
function res(x,y,lab,w){w=w||46;return '<line x1="'+(x-w/2-14)+'" y1="'+y+'" x2="'+(x-w/2)+'" y2="'+y+'" stroke="currentColor" stroke-width="1.6"/><rect x="'+(x-w/2)+'" y="'+(y-8)+'" width="'+w+'" height="16" fill="var(--paper)" stroke="currentColor" stroke-width="1.6"/><line x1="'+(x+w/2)+'" y1="'+y+'" x2="'+(x+w/2+14)+'" y2="'+y+'" stroke="currentColor" stroke-width="1.6"/><text x="'+x+'" y="'+(y-13)+'" font-size="13" text-anchor="middle" font-style="italic">'+lab+'</text>'}
function cell(x,y,lab){return '<line x1="'+(x-6)+'" y1="'+(y-14)+'" x2="'+(x-6)+'" y2="'+(y+14)+'" stroke="currentColor" stroke-width="1.6"/><line x1="'+(x+4)+'" y1="'+(y-7)+'" x2="'+(x+4)+'" y2="'+(y+7)+'" stroke="currentColor" stroke-width="3"/><text x="'+x+'" y="'+(y+30)+'" font-size="13" text-anchor="middle" font-style="italic">'+lab+'</text>'}
function meter(x,y,l){return '<circle cx="'+x+'" cy="'+y+'" r="13" fill="var(--paper)" stroke="currentColor" stroke-width="1.6"/><text x="'+x+'" y="'+(y+5)+'" font-size="13" text-anchor="middle" font-style="italic" font-weight="700">'+l+'</text>'}
function wire(d){return '<path d="'+d+'" fill="none" stroke="currentColor" stroke-width="1.6"/>'}
function dot(x,y){return '<circle cx="'+x+'" cy="'+y+'" r="3" fill="currentColor"/>'}

/* ---------- starea unei probleme ---------- */
function newProb(g,p){var pb=GENS[g](p||null);pb.g=g;return {pb:pb,val:'',unit:pb.ans?pb.ans.k:0,val2:'',unit2:pb.ans2?pb.ans2.k:0,ch:-1,sel:{},done:false,shown:false,ok:null,ok2:null,cok:null,self:{}}}
function ansText2(pb){var u=pb.ans2.u[pb.ans2.k];return fmt(pb.ans2.v/u[1],pb.ans2.sig||3)+' '+uLab(u[0])}
/* punctajul după barem: pașii „principali” se acordă dacă răspunsul principal e corect;
   k:'a2' — dacă al doilea răspuns e corect; k:'ch' — dacă alegerea e corectă; man:true — doar prin bifă (desene) */
function calcScore(st){var pb=st.pb,sum=0;if(pb.vec)return st.vs||0;pb.steps.forEach(function(s,j){
  if(s.k==='a2'){if(st.ok2)sum+=s.p}else if(s.k==='ch'){if(st.cok)sum+=s.p}
  else if(s.man){if(st.self[j])sum+=s.p}else if(st.ok||st.self[j])sum+=s.p});return sum}
function autoMax(pb){return pb.steps.reduce(function(a,s){return a+(s.man?0:s.p)},0)}
function randGen(){var keys=Object.keys(GENS);var w=keys.map(function(k){return GENS[k].w||1});var t=w.reduce(function(a,b){return a+b},0),r=Math.random()*t;
  for(var i=0;i<keys.length;i++){r-=w[i];if(r<=0)return keys[i]}return keys[0]}
function calcNewEx(){S.ex=newProb(randGen())}
function calcNewTest(){S.test={list:[0,1,2,3,4].map(function(){return newProb(randGen())}),done:false,t0:Date.now()}}
function calcNewReal(src){
  var avail=OFFICIAL.map(function(o){return o.s});
  src=src||(S.real&&S.real.src)||avail[0];
  var o=OFFICIAL.filter(function(x){return x.s===src})[0]||OFFICIAL[0];
  S.real=newProb(o.g,o.p);S.real.src=o.s;
}

/* ---------- afișarea unei probleme ---------- */
function probHTML(st,mode,idx){
  var pb=st.pb,rev=st.done||st.shown,pre=mode==='test'?'<span class="pn">'+(idx+1)+'</span>':'';
  var h='<div class="prob" data-i="'+(idx||0)+'">'+pre+'<div class="ptext">'+vecfix(pb.text[lang])+'</div>';
  if(pb.vec){h+=vecHTML(st,mode,idx||0)+'</div>';return h}
  if(pb.noAns){h+=(pb.fig?'<div class="fig">'+pb.fig()+'</div>':'')+'<p class="note" style="padding:10px 0 0">'+u('noAnsHint')+'</p>';if(rev)h+=stepsHTML(st,mode,idx||0);return h+'</div>'}
  if(pb.fig)h+='<div class="fig">'+pb.fig()+'</div>';
  if(pb.ans2){h+='<div class="ansrow"><label>'+pb.ans2.lab[lang]+'</label><input class="numin numin2'+(st.ok2===true?' ok':st.ok2===false?' no':'')+'" data-i="'+(idx||0)+'" inputmode="decimal" value="'+esc(st.val2)+'" '+(rev?'disabled':'')+' placeholder="'+u('numPh')+'" autocomplete="off">';
    h+='<select class="unitsel unitsel2" data-i="'+(idx||0)+'" '+(rev?'disabled':'')+'>'+pb.ans2.u.map(function(x,i){return '<option value="'+i+'"'+(i===st.unit2?' selected':'')+'>'+uLab(x[0])+'</option>'}).join('')+'</select>';
    if(teach&&!rev)h+='<span class="key">= '+ansText2(pb)+'</span>';
    if(st.done&&!st.shown)h+='<span class="mk2">'+(st.ok2?'<span class="key">✓</span>':'<span style="color:var(--bad)">✗ '+u('correct')+' <b>'+ansText2(pb)+'</b></span>')+'</span>';
    h+='</div>'}
  h+='<div class="ansrow"><label>'+(pb.ans.lab?pb.ans.lab[lang]:u('answer'))+'</label><input class="numin numin1'+(st.ok===true?' ok':st.ok===false?' no':'')+'" data-i="'+(idx||0)+'" inputmode="decimal" value="'+esc(st.val)+'" '+(rev?'disabled':'')+' placeholder="'+u('numPh')+'" autocomplete="off">';
  h+='<select class="unitsel unitsel1" data-i="'+(idx||0)+'" '+(rev?'disabled':'')+'>'+pb.ans.u.map(function(x,i){return '<option value="'+i+'"'+(i===st.unit?' selected':'')+'>'+uLab(x[0])+'</option>'}).join('')+'</select>';
  if(teach&&!rev)h+='<span class="key">= '+ansText(pb)+'</span>';
  if(st.done&&!st.shown)h+='<span class="mk2">'+(st.ok?'<span class="key">✓</span>':'<span style="color:var(--bad)">✗ '+u('correct')+' <b>'+ansText(pb)+'</b></span>')+'</span>';
  h+='</div>';
  if(pb.choice){h+='<div class="ansrow"><label>'+pb.choice.q[lang]+'</label><select class="chsel" data-i="'+(idx||0)+'" '+(rev?'disabled':'')+'><option value="-1">—</option>'+pb.choice.o.map(function(o,i){return '<option value="'+i+'"'+(i===st.ch?' selected':'')+'>'+o[lang]+'</option>'}).join('')+'</select>';
    if(teach&&!rev)h+='<span class="key">'+pb.choice.o[pb.choice.k][lang]+'</span>';
    if(st.done&&!st.shown)h+='<span class="mk2">'+(st.cok?'<span class="key">✓</span>':'<span style="color:var(--bad)">✗ '+u('correct')+' <b>'+pb.choice.o[pb.choice.k][lang]+'</b></span>')+'</span>';
    h+='</div>'}
  if(pb.partA)h+='<p class="note" style="padding:8px 0 0">'+pb.partA[lang]+'</p>';
  if(rev)h+=stepsHTML(st,mode,idx||0);
  return h+'</div>';
}
function stepsHTML(st,mode,idx){
  var pb=st.pb,self=mode!=='test'&&mode!=='th'&&pb.steps.some(function(s){return s.man||(!st.ok&&!s.k)});
  var h='<div class="steps"><div class="steps-h">'+u('solution')+(self?' · <span>'+u('selfHint')+'</span>':'')+'</div><ol>';
  pb.steps.forEach(function(s,j){
    var box=mode!=='test'&&mode!=='th'&&(s.man||(!st.ok&&!s.k)),
        chk=mode==='th'?true:s.k==='a2'?st.ok2:s.k==='ch'?st.cok:s.man?st.self[j]:(st.ok||st.self[j]);
    h+='<li>'+(box?'<label class="sc"><input type="checkbox" data-step="'+j+'" data-i="'+idx+'"'+(st.self[j]?' checked':'')+'>':'<span class="sc">')+
      '<span class="f">'+(/<svg/.test(typeof s.f==='function'?s.f():s.f)?(typeof s.f==='function'?s.f():s.f):vecfix(typeof s.f==='function'?s.f():s.f))+'</span><span class="d">'+(s.d?s.d[lang]:'')+'</span><span class="sp">'+(chk?'<b>'+s.p+'</b>':s.p)+' '+u('pts')+'</span>'+(box?'</label>':'</span>')+'</li>'});
  h+='</ol>';
  if(self)h+='<div class="selfsum">'+u('selfScore')+': <b>'+calcScore(st)+'</b> / '+pb.pts+' '+u('pts')+'</div>';
  return h+'</div>';
}
function calcSheet(st,mode){
  var h='<div class="sheet" data-mode="'+mode+'"><div class="sheet-h"><span class="task">'+u('item')+' '+ITEM.n+' · '+st.pb.pts+' '+u('pts')+'</span>'+(mode==='real'?'<span class="src">'+SRC[st.src][lang]+'</span>':'')+'</div>';
  h+='<div class="sheet-b">'+probHTML(st,mode,0)+'</div>';
  if(st.shown&&!st.done)h+='<p class="note">'+u('locked')+'</p>';
  h+='<div class="actions">'+(st.pb.noAns?'':'<button class="btn solid" data-act="ccheck" '+(st.done||st.shown?'disabled':'')+'>'+u('check')+'</button>');
  h+='<button class="btn" data-act="cshow" '+(st.done||st.shown?'disabled':'')+'>'+u('show')+'</button>';
  h+='<button class="btn" data-act="cnew">'+u('next')+'</button>';
  if(mode==='real')h+='<select class="sess" data-act="csess" style="margin:0">'+OFFICIAL.map(function(o){return '<option value="'+o.s+'"'+(o.s===st.src?' selected':'')+'>'+SRC[o.s][lang]+'</option>'}).join('')+'</select>';
  if(st.done&&!st.shown||st.pb.noAns&&st.shown)h+='<span class="score">'+calcScore(st)+' <small>/ '+st.pb.pts+' '+u('pts')+'</small></span>';
  return h+'</div></div>';
}
function calcTest(){
  var T=S.test,h='<p class="note" style="padding:0 0 12px">'+u('testIntroC')+' <span class="timer" id="timer"></span></p><div class="sheet" data-mode="test"><div class="sheet-b">';
  T.list.forEach(function(st,i){h+=probHTML(st,'test',i)});
  h+='</div><div class="actions"><button class="btn solid" data-act="cfinish" '+(T.done?'disabled':'')+'>'+u('finish')+'</button><button class="btn" data-act="cnewtest">'+u('again')+'</button>';
  if(T.done){var got=0,max=0;T.list.forEach(function(s){max+=autoMax(s.pb);got+=calcScore(s)});h+='<span class="score">'+u('result')+': '+got+' <small>/ '+max+' '+u('pts')+'</small></span>'}
  return h+'</div></div>';
}
function calcCheck(st){
  if(st.pb.vec)return vecCheck(st);
  if(st.pb.noAns){st.done=true;st.ok=false;return true}
  var x=parseNum(st.val);if(isNaN(x))return false;
  var pb=st.pb,mult=pb.ans.u[st.unit][1];
  if(pb.ans2){var y=parseNum(st.val2);if(isNaN(y))return false;st.ok2=near(y*pb.ans2.u[st.unit2][1],pb.ans2.v,pb.ans2.tol||0.03)}
  if(pb.choice){if(st.ch<0)return false;st.cok=st.ch===pb.choice.k}
  var got=x*mult;st.ok=pb.ans.abs?near(Math.abs(got),Math.abs(pb.ans.v),pb.ans.tol||0.03):near(got,pb.ans.v,pb.ans.tol||0.03);st.done=true;return true;
}
function calcBind(v){
  v.querySelectorAll('.numin').forEach(function(inp){inp.oninput=function(){var st=calcState(inp);if(inp.classList.contains('numin2'))st.val2=inp.value;else st.val=inp.value};
    inp.onkeydown=function(e){if(e.key==='Enter'){var b=v.querySelector('[data-act=ccheck],[data-act=cfinish]');if(b&&!b.disabled)b.click()}}});
  v.querySelectorAll('.unitsel').forEach(function(s){s.onchange=function(){var st=calcState(s);if(s.classList.contains('unitsel2'))st.unit2=+s.value;else st.unit=+s.value}});
  v.querySelectorAll('.chsel').forEach(function(s){s.onchange=function(){calcState(s).ch=+s.value}});
  v.querySelectorAll('.vsel').forEach(function(s){s.onchange=function(){var st=calcState(s);st.sel[s.dataset.k]=s.value;var box=s.closest('.prob').querySelector('.vscene');if(box)box.innerHTML=st.pb.scene(vecArrows(st,false))}});
  v.querySelectorAll('input[data-step]').forEach(function(c){c.onchange=function(){calcState(c).self[+c.dataset.step]=c.checked;render()}});
}
function calcState(el){var mode=el.closest('[data-mode]').dataset.mode;return mode==='test'?S.test.list[+el.dataset.i]:stateOf(mode)}
function calcAct(act,mode,b){
  var st=stateOf(mode);
  if(act==='ccheck'){if(!calcCheck(st)){toast(u('numBad'));return}if(st.ok)addProg(1);render()}
  else if(act==='cshow'){st.shown=true;render()}
  else if(act==='cnew'){if(mode==='ex')calcNewEx();else{var l=OFFICIAL.map(function(o){return o.s}),i=l.indexOf(st.src);calcNewReal(l[(i+1)%l.length])}render()}
  else if(act==='cfinish'){var bad=S.test.list.some(function(s){if(s.pb.vec||s.pb.noAns)return false;return isNaN(parseNum(s.val))||(s.pb.ans2&&isNaN(parseNum(s.val2)))||(s.pb.choice&&s.ch<0)});if(bad){toast(u('numBad'));return}
    var c=0;S.test.list.forEach(function(s){calcCheck(s);if(s.ok)c++});S.test.done=true;addProg(c);render()}
  else if(act==='cnewtest'){calcNewTest();render()}
}
/* fișa de tipar: 6 probleme + spațiu de rezolvare, apoi răspunsurile */
function calcPrint(){
  var list=[];for(var i=0;i<(ITEM.printN||6);i++)list.push(GENS[randGen()](null));
  var h='<div class="ph"><span>BAC Fizică · '+u('item')+' '+ITEM.n+' · '+ITEM.title[lang]+'</span><span>'+list[0].pts+' '+u('pts')+'</span></div>';
  h+='<h2>'+u('sheetT')+' — '+ITEM.title[lang]+'</h2><div class="who"><span>'+u('name')+':</span><span style="flex:.4">'+u('cls')+':</span><span style="flex:.5">'+u('date')+':</span></div>';
  list.forEach(function(pb,i){h+='<div class="set pprob"><div class="h">'+(i+1)+'.</div><div class="pt">'+pb.text[lang]+'</div>'+(pb.fig?'<div class="pfig">'+pb.fig()+'</div>':'')+'<div class="lines"><div></div><div></div><div></div></div><div class="pans">'+u('answer')+' ____________________</div></div>'});
  h+='<div class="keyp"><h2>'+u('keyT')+'</h2>';
  list.forEach(function(pb,i){if(pb.vec){h+='<div class="kk"><b>'+(i+1)+'.</b> '+pb.vec.items.map(function(it){var o=(it.opts||pb.vec.opts).filter(function(x){return x.k===it.ans})[0];return vecfix(it.lab[lang])+': <b>'+(o?o.lab[lang]:pb.vec.none?pb.vec.none[lang]:'—')+'</b>'}).join('; ')+'</div>';return}
    if(pb.noAns){h+='<div class="kk"><b>'+(i+1)+'.</b> '+pb.steps.filter(function(s){return s.fin}).map(function(s){return typeof s.f==='function'?s.f():s.f}).join(' ')+'</div>';return}
    var fin=pb.steps.filter(function(s){return s.d&&s.d.ro==='formula finală'})[0]||pb.steps[pb.steps.length-2];
    h+='<div class="kk"><b>'+(i+1)+'.</b> '+(pb.ans2?pb.ans2.lab[lang]+' '+ansText2(pb)+'; ':'')+(typeof fin.f==='function'?fin.f():fin.f)+' <b>= '+ansText(pb)+'</b>'+(pb.choice?'; '+pb.choice.o[pb.choice.k][lang]:'')+'</div>'});
  h+='<div class="foot">BAC Fizică · '+u('aut')+' Godovaniuc Sergiu, Godovaniuc Ana · CC BY-NC-SA 4.0</div></div>';
  $('print').innerHTML=h;
}
/* teorie pentru itemii de calcul: text + formulele folosite de generatoare */
function calcTheory(){
  var h='<div class="theory"><div class="card">'+(THEORY[lang]||THEORY.ro)+'</div>';
  h+='<div class="card"><h2>'+u('example')+'</h2>';
  var st=newProb(OFFICIAL[0].g,OFFICIAL[0].p);st.shown=true;st.ok=true;
  h+='<div class="sheet-b" style="padding:0">'+probHTML(st,'th',0).replace('class="prob"','class="prob" style="border:0"')+'</div><p class="note" style="padding:6px 0 0">'+SRC[OFFICIAL[0].s][lang]+'</p></div>';
  return h+'</div>';
}

/* ---------- probleme „vec”: elevul alege direcția fiecărei forțe (sau răspunsul fiecărui proces) ----------
   pb.vec = {items:[{k, lab:{ro,ru,en}, ans: cheia corectă sau null (nu acționează), col}], opts:[{k, lab:{ro,ru,en}}], none:{ro,ru,en}} */
function vecArrows(st,correct){var out=[];st.pb.vec.items.forEach(function(it){var d=correct?it.ans:st.sel[it.k];if(d&&d!=='0')out.push({k:it.k,d:d,col:it.col||'var(--acc)',lab:it.sym||''})});return out}
function vecHTML(st,mode,idx){
  var pb=st.pb,V=pb.vec,rev=st.done||st.shown,h='<div class="vwrap">';
  if(pb.scene)h+='<div class="vscene fig">'+pb.scene(vecArrows(st,rev))+'</div>';
  h+='<div class="vlist">';
  V.items.forEach(function(it){var cur=st.sel[it.k]||'0',ok=st.vr?st.vr[it.k]:null;
    h+='<div class="vrow"><span class="vlab"'+(it.col?' style="color:'+it.col+'"':'')+'>'+vecfix(it.lab[lang])+'</span><select class="vsel'+(ok===true?' ok':ok===false?' no':'')+'" data-k="'+it.k+'" data-i="'+idx+'" '+(rev?'disabled':'')+'>'+
      (V.none?'<option value="0">'+V.none[lang]+'</option>':'<option value="0">—</option>')+
      (it.opts||V.opts).map(function(o){return '<option value="'+o.k+'"'+(o.k===cur?' selected':'')+'>'+o.lab[lang]+'</option>'}).join('')+'</select>';
    if(teach&&!rev||rev)h+='<span class="key vk">'+(it.ans?((it.opts||V.opts).filter(function(o){return o.k===it.ans})[0].lab[lang]):(V.none?V.none[lang]:'—'))+'</span>';
    h+='</div>'});
  h+='</div></div>';
  if(rev)h+=stepsHTML(st,mode,idx);
  if(st.done&&!st.shown)h+='<p class="note" style="padding:8px 0 0">'+u('vecRule')+'</p>';
  return h;
}
function vecCheck(st){
  var pb=st.pb,good=0,extra=0;st.vr={};
  pb.vec.items.forEach(function(it){var c=st.sel[it.k]||'0',a=it.ans||'0';st.vr[it.k]=c===a;
    if(it.ans){if(c===a)good+=it.p||1}else if(c!=='0')extra++});
  st.vs=Math.max(0,good-extra);st.ok=st.vs===pb.pts;st.done=true;return true;
}
