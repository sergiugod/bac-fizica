#!/usr/bin/env python3
"""Construiește paginile item-NN.html (autonome) din șablon + motor + date.
Rulare: python3 src/build.py   (din folderul bac-fizica)"""
import pathlib
root = pathlib.Path(__file__).resolve().parent.parent
tpl = (root/'src/item-template.html').read_text(encoding='utf8')
calc = (root/'src/calc-engine.js').read_text(encoding='utf8')
TITLES = {1:('Completarea enunțurilor','Дополнение утверждений','Sentence completion'),
          2:('Mărimi fizice și unități','Величины и единицы','Quantities and units'),
          3:('Adevărat sau fals','Верно или неверно','True or false'),
          4:('Reprezentarea forțelor','Изображение сил','Drawing forces'),
          5:('Fotoefect și modelul Bohr','Фотоэффект и модель Бора','Photoelectric effect & Bohr'),
          6:('Cinematică și impuls','Кинематика и импульс','Kinematics & momentum'),
          7:('Electrostatică și lucru mecanic','Электростатика и работа','Electrostatics & work'),
          8:('Termodinamica gazului ideal','Термодинамика идеального газа','Ideal-gas thermodynamics'),
          9:('Circuite electrice','Электрические цепи','Electric circuits'),
          10:('Problemă: legi de conservare','Задача: законы сохранения','Problem: conservation laws'),
          11:('Problemă: câmpuri, optică, gaze','Задача: поля, оптика, газы','Problem: fields, optics, gases'),
          12:('Experimentul','Эксперимент','The experiment')}
built = sorted(int(p.stem[4:]) for p in (root/'src/data').glob('item*.js'))
def link(n, cls):
    ro, ru, en = TITLES.get(n, ('', '', ''))
    return (f'<a class="{cls}" href="item-{n:02d}.html" data-l="{n}" data-ro="{ro}" data-ru="{ru}" data-en="{en}">'
            f'<small></small><b></b></a>')
for i, n in enumerate(built):
    data = (root/f'src/data/item{n:02d}.js').read_text(encoding='utf8')
    prev = link(built[i-1], 'prev') if i > 0 else '<span></span>'
    nxt = link(built[i+1], 'next') if i+1 < len(built) else '<span></span>'
    html = (tpl.replace('{{DATA}}', data).replace('{{CALC}}', calc).replace('{{N}}', str(n))
               .replace('{{TITLE}}', f'Itemul {n} · {TITLES[n][0]}')
               .replace('{{PREV}}', prev).replace('{{NEXT}}', nxt))
    (root/f'item-{n:02d}.html').write_text(html, encoding='utf8')
    print('ok', f'item-{n:02d}.html', len(html)//1024, 'KB')
