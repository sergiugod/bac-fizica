# BAC Fizică · profil real

Pagini de pregătire pentru examenul de bacalaureat la fizică (profil real), RO · RU · EN.
Autori: Godovaniuc Sergiu, Godovaniuc Ana · Licență CC BY-NC-SA 4.0

## Fișiere publicate
- `index.html` — pagina de start
- `item-01.html` … `item-12.html` — paginile itemilor (autonome, se pot încărca direct)

## Sursele paginilor de item (`src/`)
- `src/item-template.html` — designul și motorul comun
- `src/calc-engine.js` — motorul comun pentru itemii 4–12 (probleme numerice, desene cu forțe, experimente): generatoare, desene SVG, barem pe pași
- `src/data/itemNN.js` — băncile de enunțuri și generatoarele (teste ANCE 2025–2026 + variante noi)
- `python3 src/build.py` — regenerează `item-0N.html` după orice modificare în `src/`
