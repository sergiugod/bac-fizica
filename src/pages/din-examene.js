/* Pagina „Examene anterioare”: fiecare test ANCE cu link spre testul complet și spre fiecare item.
   AVAIL e generat de build.py: AVAIL[sesiune] = itemii care au datele reale ale testului. */
var AVAIL={{AVAIL}};
var INFO={'sb26':{d:'iunie 2026'},'ss26':{d:'iulie 2026'},'pr26':{d:'martie 2026'},'es26-1':{d:'februarie 2026'},'es26-2':{d:'februarie 2026'},
  'sb25':{d:'iunie 2025'},'ss25':{d:'iulie 2025'},'pr25':{d:'martie 2025'},'es25-1':{d:'februarie 2025'},'es25-2':{d:'februarie 2025'}};
var MON={'iunie':{ru:'июнь',en:'June'},'iulie':{ru:'июль',en:'July'},'martie':{ru:'март',en:'March'},'februarie':{ru:'февраль',en:'February'}};
var PAGE={
  h:{ro:'Examene anterioare',ru:'Прошлые экзамены',en:'Past exams'},
  sub:{ro:'Testele ANCE la fizică, profil real, din 2025 și 2026: rezolvă un test întreg cu cronometru sau deschide un singur item din testul ales.',
       ru:'Тесты ANCE по физике (реальный профиль) 2025 и 2026 годов: решайте весь тест с таймером или откройте отдельное задание.',
       en:'ANCE physics papers (science track) from 2025 and 2026: take a whole paper against the clock or open a single item from it.'},
  render:function(){
    var T={full:{ro:'Rezolvă testul complet',ru:'Решить весь тест',en:'Take the full paper'},items:{ro:'Itemii disponibili:',ru:'Доступные задания:',en:'Items available:'},
      note:{ro:'Itemii marcați punctat nu au putut fi preluați integral din test (desenul nu permite citirea datelor); în testul complet sunt înlocuiți cu o variantă de același tip.',ru:'Задания, отмеченные пунктиром, не удалось перенести полностью; в полном тесте они заменяются вариантом того же типа.',en:'Items shown dashed could not be taken over in full; in the full paper they are replaced by a variant of the same type.'},
      src:{ro:'Sursa: testele și baremele publicate de Agenția Națională pentru Curriculum și Evaluare (ANCE).',ru:'Источник: тесты и критерии оценивания, опубликованные ANCE.',en:'Source: papers and marking schemes published by the National Agency for Curriculum and Evaluation (ANCE).'}};
    var h='<div class="sess-grid">';
    SRC_ORDER.forEach(function(s){var av=AVAIL[s]||[],d=INFO[s].d,parts=d.split(' '),dd=lang==='ro'?d:MON[parts[0]][lang]+' '+parts[1];
      h+='<div class="card sess-card"><span class="k">'+dd+' · '+av.length+'/12</span><h3>'+SRC[s][lang]+'</h3>';
      h+='<div class="ilinks" aria-label="'+T.items[lang]+'">';
      for(var n=1;n<=12;n++){h+=av.indexOf(n)>-1?'<a href="item-'+(n<10?'0':'')+n+'.html?tab=real&src='+s+'" title="'+u('item')+' '+n+'">'+n+'</a>':'<span title="'+u('item')+' '+n+'">'+n+'</span>'}
      h+='</div><a class="btn solid" href="test-complet.html?src='+s+'">'+T.full[lang]+' →</a></div>'});
    return h+'</div><p class="note2" style="margin-top:16px;color:var(--muted);font-size:13.5px">'+T.note[lang]+'<br>'+T.src[lang]+'</p>';
  }
};
