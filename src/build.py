#!/usr/bin/env python3
"""Construiește paginile item-0N.html (autonome) din șablon + date.
Rulare: python3 src/build.py   (din folderul bac-fizica)"""
import pathlib, re
root = pathlib.Path(__file__).resolve().parent.parent
tpl = (root/'src/item-template.html').read_text(encoding='utf8')
TITLES = {1:('Completarea enunțurilor','Дополнение утверждений','Sentence completion'),
          2:('Mărimi fizice și unități','Величины и единицы','Quantities and units'),
          3:('Adevărat sau fals','Верно или неверно','True or false'),
          4:('Reprezentarea forțelor','Изображение сил','Drawing forces')}
def link(n, cls):
    if n < 1 or n > 12: return '<span></span>'
    ro, ru, en = TITLES.get(n, ('', '', ''))
    href = f'item-{n:02d}.html'
    return (f'<a class="{cls}" href="{href}" data-l="{n}" data-ro="{ro}" data-ru="{ru}" data-en="{en}">'
            f'<small></small><b></b></a>')
for n in (1, 2, 3):
    data = (root/f'src/data/item{n:02d}.js').read_text(encoding='utf8')
    html = (tpl.replace('{{DATA}}', data).replace('{{N}}', str(n))
               .replace('{{TITLE}}', f'Itemul {n} · {TITLES[n][0]}')
               .replace('{{PREV}}', link(n-1, 'prev') if n > 1 else '<span></span>')
               .replace('{{NEXT}}', link(n+1, 'next')))
    (root/f'item-{n:02d}.html').write_text(html, encoding='utf8')
    print('ok', f'item-{n:02d}.html', len(html)//1024, 'KB')
