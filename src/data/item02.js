/* =========================================================
   ITEMUL 2 · Mărimi fizice și unități de măsură (10 p)
   Q: mărimile. k = cheie, dim = dimensiunea (două mărimi cu aceeași dimensiune
   nu apar împreună, ca să nu existe două răspunsuri corecte),
   u = unitățile acceptate [ro/en, ru]. e = explicația (relația care dă unitatea).
   ========================================================= */
var ITEM={n:2,type:'match',points:10,per:5,
title:{ro:'Mărimi fizice și unități',ru:'Физические величины и единицы',en:'Quantities and units'},
task:{ro:'Stabiliți (prin săgeți) corespondența dintre următoarele mărimi fizice și unitățile de măsură ce le exprimă:',
      ru:'Установите (стрелками) соответствие между физическими величинами и их единицами измерения:',
      en:'Match (with arrows) each physical quantity to the unit that expresses it:'},
domains:['all']};

var Q=[
{k:'v',dim:'speed',d:'mec',ro:'Viteza',ru:'Скорость',en:'Velocity',u:[['m/s','м/с'],['km/h','км/ч']],e:'v = s/t'},
{k:'vmom',dim:'speed',d:'mec',ro:'Viteza momentană',ru:'Мгновенная скорость',en:'Instantaneous velocity',u:[['m/s','м/с']],e:'v = Δx/Δt'},
{k:'vang',dim:'freq',d:'mec',ro:'Viteza unghiulară',ru:'Угловая скорость',en:'Angular velocity',u:[['rad/s','рад/с']],e:'ω = Δφ/Δt'},
{k:'nu',dim:'freq',d:'mec',ro:'Frecvența',ru:'Частота',en:'Frequency',u:[['Hz','Гц'],['1/s','1/с'],['kHz','кГц']],e:'ν = N/t'},
{k:'nuf',dim:'freq',d:'cua',ro:'Frecvența fotonului',ru:'Частота фотона',en:'Photon frequency',u:[['Hz','Гц'],['MHz','МГц']],e:'ν = E/h'},
{k:'T',dim:'time',d:'mec',ro:'Perioada oscilațiilor',ru:'Период колебаний',en:'Period of oscillation',u:[['s','с'],['ms','мс']],e:'T = t/N'},
{k:'ac',dim:'acc',d:'mec',ro:'Accelerația centripetă',ru:'Центростремительное ускорение',en:'Centripetal acceleration',u:[['m/s²','м/с²']],e:'a = v²/r'},
{k:'a',dim:'acc',d:'mec',ro:'Accelerația',ru:'Ускорение',en:'Acceleration',u:[['m/s²','м/с²']],e:'a = Δv/Δt'},
{k:'F',dim:'force',d:'mec',ro:'Forța',ru:'Сила',en:'Force',u:[['N','Н'],['kN','кН']],e:'F = ma'},
{k:'Fel',dim:'force',d:'mec',ro:'Forța elastică',ru:'Сила упругости',en:'Elastic force',u:[['N','Н']],e:'F = kΔl'},
{k:'Ff',dim:'force',d:'mec',ro:'Forța de frecare',ru:'Сила трения',en:'Friction force',u:[['N','Н']],e:'F = μN'},
{k:'m',dim:'mass',d:'mec',ro:'Masa',ru:'Масса',en:'Mass',u:[['kg','кг'],['t','т'],['g','г']],e:'SI'},
{k:'p',dim:'mom',d:'mec',ro:'Impulsul mecanic',ru:'Импульс тела',en:'Momentum',u:[['kg⋅m/s','кг⋅м/с'],['N⋅s','Н⋅с']],e:'p = mv'},
{k:'L',dim:'energy',d:'mec',ro:'Lucrul mecanic',ru:'Механическая работа',en:'Mechanical work',u:[['J','Дж'],['kJ','кДж']],e:'L = Fs cos α'},
{k:'E',dim:'energy',d:'mec',ro:'Energia',ru:'Энергия',en:'Energy',u:[['J','Дж'],['kWh','кВт⋅ч'],['MJ','МДж']],e:'1 kWh = 3,6 MJ'},
{k:'Emec',dim:'energy',d:'mec',ro:'Energia mecanică',ru:'Механическая энергия',en:'Mechanical energy',u:[['kJ','кДж'],['J','Дж']],e:'E = Ec + Ep'},
{k:'Uint',dim:'energy',d:'term',ro:'Energia internă',ru:'Внутренняя энергия',en:'Internal energy',u:[['kJ','кДж'],['J','Дж']],e:'U = (3/2)νRT'},
{k:'Q',dim:'energy',d:'term',ro:'Cantitatea de căldură',ru:'Количество теплоты',en:'Quantity of heat',u:[['J','Дж'],['kJ','кДж']],e:'Q = cmΔT'},
{k:'Ef',dim:'energy',d:'cua',ro:'Energia fotonului',ru:'Энергия фотона',en:'Photon energy',u:[['eV','эВ'],['keV','кэВ']],e:'1 eV = 1,6⋅10⁻¹⁹ J'},
{k:'P',dim:'power',d:'mec',ro:'Puterea mecanică',ru:'Механическая мощность',en:'Mechanical power',u:[['W','Вт'],['kW','кВт']],e:'P = L/t'},
{k:'pr',dim:'press',d:'term',ro:'Presiunea',ru:'Давление',en:'Pressure',u:[['Pa','Па'],['kPa','кПа']],e:'p = F/S'},
{k:'M',dim:'torque',d:'mec',ro:'Momentul forței',ru:'Момент силы',en:'Torque',u:[['N⋅m','Н⋅м']],e:'M = Fd'},
{k:'k',dim:'stiff',d:'mec',ro:'Constanta de elasticitate',ru:'Жёсткость пружины',en:'Spring constant',u:[['N/m','Н/м']],e:'k = F/Δl'},
{k:'sigma',dim:'stiff',d:'term',ro:'Coeficientul tensiunii superficiale',ru:'Коэффициент поверхностного натяжения',en:'Surface tension',u:[['N/m','Н/м'],['mN/m','мН/м']],e:'σ = F/l'},
{k:'G',dim:'G',d:'mec',ro:'Constanta gravitațională',ru:'Гравитационная постоянная',en:'Gravitational constant',u:[['N⋅m²/kg²','Н⋅м²/кг²']],e:'F = Km₁m₂/r²'},
{k:'rho',dim:'dens',d:'mec',ro:'Densitatea',ru:'Плотность',en:'Density',u:[['kg/m³','кг/м³'],['g/cm³','г/см³']],e:'ρ = m/V'},
{k:'V',dim:'vol',d:'term',ro:'Volumul',ru:'Объём',en:'Volume',u:[['m³','м³'],['L','л'],['dm³','дм³']],e:'1 L = 1 dm³'},
{k:'s',dim:'len',d:'mec',ro:'Deplasarea',ru:'Перемещение',en:'Displacement',u:[['m','м'],['dm','дм'],['km','км']],e:'SI'},
{k:'lam',dim:'len',d:'opt',ro:'Lungimea de undă a fotonului',ru:'Длина волны фотона',en:'Photon wavelength',u:[['m','м'],['nm','нм']],e:'λ = c/ν'},
{k:'lamB',dim:'len',d:'cua',ro:'Lungimea de undă de Broglie',ru:'Длина волны де Бройля',en:'de Broglie wavelength',u:[['m','м'],['nm','нм']],e:'λ = h/p'},
{k:'Tk',dim:'temp',d:'term',ro:'Temperatura absolută',ru:'Абсолютная температура',en:'Absolute temperature',u:[['K','К']],e:'SI'},
{k:'nmol',dim:'mol',d:'term',ro:'Cantitatea de substanță',ru:'Количество вещества',en:'Amount of substance',u:[['mol','моль']],e:'ν = m/M'},
{k:'Mm',dim:'molar',d:'term',ro:'Masa molară',ru:'Молярная масса',en:'Molar mass',u:[['kg/mol','кг/моль'],['g/mol','г/моль']],e:'M = m/ν'},
{k:'n',dim:'conc',d:'term',ro:'Concentrația moleculelor',ru:'Концентрация молекул',en:'Number concentration',u:[['m⁻³','м⁻³']],e:'n = N/V'},
{k:'c',dim:'spheat',d:'term',ro:'Căldura specifică',ru:'Удельная теплоёмкость',en:'Specific heat capacity',u:[['J/(kg⋅K)','Дж/(кг⋅К)']],e:'c = Q/(mΔT)'},
{k:'Cm',dim:'molheat',d:'term',ro:'Căldura molară',ru:'Молярная теплоёмкость',en:'Molar heat capacity',u:[['J/(mol⋅K)','Дж/(моль⋅К)']],e:'C = Q/(νΔT)'},
{k:'Cc',dim:'heatcap',d:'term',ro:'Capacitatea calorică',ru:'Теплоёмкость тела',en:'Heat capacity',u:[['J/K','Дж/К']],e:'C = Q/ΔT'},
{k:'lt',dim:'latent',d:'term',ro:'Căldura latentă specifică de topire',ru:'Удельная теплота плавления',en:'Specific latent heat of fusion',u:[['J/kg','Дж/кг'],['kJ/kg','кДж/кг']],e:'λ = Q/m'},
{k:'q',dim:'charge',d:'el',ro:'Sarcina electrică',ru:'Электрический заряд',en:'Electric charge',u:[['C','Кл'],['μC','мкКл'],['nC','нКл']],e:'q = It'},
{k:'Eel',dim:'efield',d:'el',ro:'Intensitatea câmpului electric',ru:'Напряжённость электрического поля',en:'Electric field strength',u:[['V/m','В/м'],['N/C','Н/Кл']],e:'E = F/q = U/d'},
{k:'phi',dim:'volt',d:'el',ro:'Potențialul electric',ru:'Электрический потенциал',en:'Electric potential',u:[['V','В']],e:'φ = W/q'},
{k:'U',dim:'volt',d:'el',ro:'Tensiunea electrică',ru:'Электрическое напряжение',en:'Voltage',u:[['V','В'],['kV','кВ'],['MV','МВ']],e:'U = L/q'},
{k:'emf',dim:'volt',d:'el',ro:'Tensiunea electromotoare',ru:'Электродвижущая сила',en:'Electromotive force',u:[['V','В'],['kV','кВ']],e:'ε = L/q'},
{k:'C',dim:'cap',d:'el',ro:'Capacitatea electrică',ru:'Электроёмкость',en:'Capacitance',u:[['F','Ф'],['nF','нФ'],['μF','мкФ'],['pF','пФ']],e:'C = q/U'},
{k:'I',dim:'curr',d:'el',ro:'Intensitatea curentului electric',ru:'Сила тока',en:'Electric current',u:[['A','А'],['mA','мА'],['kA','кА']],e:'I = Δq/Δt'},
{k:'R',dim:'res',d:'el',ro:'Rezistența electrică',ru:'Электрическое сопротивление',en:'Resistance',u:[['Ω','Ом'],['kΩ','кОм']],e:'R = U/I'},
{k:'XC',dim:'res',d:'el',ro:'Reactanța capacitivă',ru:'Ёмкостное сопротивление',en:'Capacitive reactance',u:[['Ω','Ом']],e:'X = 1/(ωC)'},
{k:'rhoE',dim:'resist',d:'el',ro:'Rezistivitatea',ru:'Удельное сопротивление',en:'Resistivity',u:[['Ω⋅m','Ом⋅м']],e:'ρ = RS/l'},
{k:'B',dim:'B',d:'el',ro:'Inducția câmpului magnetic',ru:'Индукция магнитного поля',en:'Magnetic induction',u:[['T','Тл'],['mT','мТл']],e:'B = F/(Il)'},
{k:'Phi',dim:'flux',d:'el',ro:'Fluxul magnetic',ru:'Магнитный поток',en:'Magnetic flux',u:[['Wb','Вб'],['mWb','мВб']],e:'Φ = BS cos α'},
{k:'Lind',dim:'ind',d:'el',ro:'Inductanța',ru:'Индуктивность',en:'Inductance',u:[['H','Гн'],['mH','мГн']],e:'L = Φ/I'}
];

/* Seturile din teste: [cheie mărime, unitate (ro)] ×5 + unitatea în plus */
var OFFICIAL=[
{s:'es25-1',pairs:[['m','t'],['Fel','N'],['Eel','V/m'],['nuf','MHz'],['Uint','kJ']],extra:['kg⁻¹','кг⁻¹']},
{s:'es25-2',pairs:[['v','m/s'],['p','kg⋅m/s'],['Phi','mWb'],['lam','m'],['n','m⁻³']],extra:['T','Тл']},
{s:'es26-1',pairs:[['s','dm'],['nu','1/s'],['I','kA'],['E','kWh'],['Tk','K']],extra:['m/s','м/с']},
{s:'es26-2',pairs:[['ac','m/s²'],['P','kW'],['B','T'],['nuf','Hz'],['pr','Pa']],extra:['mWb','мВб']},
{s:'pr25',pairs:[['p','kg⋅m/s'],['Ff','N'],['C','nF'],['lamB','m'],['n','m⁻³']],extra:['L','л']},
{s:'pr26',pairs:[['vang','rad/s'],['p','kg⋅m/s'],['C','nF'],['c','J/(kg⋅K)'],['nmol','mol']],extra:['K','К']},
{s:'sb25',pairs:[['vang','rad/s'],['s','dm'],['I','A'],['Ef','keV'],['pr','Pa']],extra:['m/s','м/с']},
{s:'sb26',pairs:[['ac','m/s²'],['L','J'],['Cm','J/(mol⋅K)'],['emf','kV'],['B','mT']],extra:['V/m','В/м']},
{s:'ss25',pairs:[['F','N'],['L','kJ'],['emf','V'],['lam','nm'],['nmol','mol']],extra:['kg','кг']},
{s:'ss26',pairs:[['vmom','m/s'],['Emec','kJ'],['Mm','g/mol'],['U','MV'],['B','kT']],extra:['V/m','В/м']}
];

var THEORY={
ro:'<h2>Cum se rezolvă itemul 2</h2><ul><li>5 mărimi și 6 unități: <b>o unitate este în plus</b>. Fiecare săgeată corectă = <b>2 p</b>.</li><li>Unitatea se deduce din <b>formula de definiție</b>: p = mv ⇒ kg⋅m/s; E = F/q ⇒ N/C = V/m; c = Q/(mΔT) ⇒ J/(kg⋅K).</li><li>Atenție la <b>prefixe</b>: în test apar des kJ, kV, MV, mT, kT, mWb, nF, nm, dm, MHz, keV.</li><li>Unele mărimi au mai multe unități echivalente: Hz = 1/s, V/m = N/C, kg⋅m/s = N⋅s, L = dm³. Energia mai poate apărea în kWh sau eV.</li><li>Începe cu perechile sigure; unitatea rămasă la final te ajută să verifici.</li></ul><h3>Prefixe SI</h3><table class="t"><thead><tr><th>Prefix</th><th>Simbol</th><th>Factor</th></tr></thead><tbody><tr><td>piko</td><td class="m">p</td><td class="m">10⁻¹²</td></tr><tr><td>nano</td><td class="m">n</td><td class="m">10⁻⁹</td></tr><tr><td>micro</td><td class="m">μ</td><td class="m">10⁻⁶</td></tr><tr><td>mili</td><td class="m">m</td><td class="m">10⁻³</td></tr><tr><td>deci</td><td class="m">d</td><td class="m">10⁻¹</td></tr><tr><td>kilo</td><td class="m">k</td><td class="m">10³</td></tr><tr><td>mega</td><td class="m">M</td><td class="m">10⁶</td></tr><tr><td>giga</td><td class="m">G</td><td class="m">10⁹</td></tr></tbody></table>',
ru:'<h2>Как решать задание 2</h2><ul><li>5 величин и 6 единиц: <b>одна единица лишняя</b>. Каждая верная стрелка = <b>2 б</b>.</li><li>Единица выводится из <b>определяющей формулы</b>: p = mv ⇒ кг⋅м/с; E = F/q ⇒ Н/Кл = В/м; c = Q/(mΔT) ⇒ Дж/(кг⋅К).</li><li>Внимание к <b>приставкам</b>: в тестах часто встречаются кДж, кВ, МВ, мТл, кТл, мВб, нФ, нм, дм, МГц, кэВ.</li><li>У некоторых величин несколько равноценных единиц: Гц = 1/с, В/м = Н/Кл, кг⋅м/с = Н⋅с, л = дм³. Энергия бывает и в кВт⋅ч или эВ.</li><li>Начинайте с очевидных пар; оставшаяся единица помогает себя проверить.</li></ul><h3>Приставки СИ</h3><table class="t"><thead><tr><th>Приставка</th><th>Обозначение</th><th>Множитель</th></tr></thead><tbody><tr><td>пико</td><td class="m">п</td><td class="m">10⁻¹²</td></tr><tr><td>нано</td><td class="m">н</td><td class="m">10⁻⁹</td></tr><tr><td>микро</td><td class="m">мк</td><td class="m">10⁻⁶</td></tr><tr><td>милли</td><td class="m">м</td><td class="m">10⁻³</td></tr><tr><td>деци</td><td class="m">д</td><td class="m">10⁻¹</td></tr><tr><td>кило</td><td class="m">к</td><td class="m">10³</td></tr><tr><td>мега</td><td class="m">М</td><td class="m">10⁶</td></tr><tr><td>гига</td><td class="m">Г</td><td class="m">10⁹</td></tr></tbody></table>',
en:'<h2>How to solve item 2</h2><ul><li>5 quantities and 6 units: <b>one unit is left over</b>. Each correct arrow = <b>2 pts</b>.</li><li>Derive the unit from the <b>defining formula</b>: p = mv ⇒ kg⋅m/s; E = F/q ⇒ N/C = V/m; c = Q/(mΔT) ⇒ J/(kg⋅K).</li><li>Watch the <b>prefixes</b>: tests often use kJ, kV, MV, mT, kT, mWb, nF, nm, dm, MHz, keV.</li><li>Some quantities have several equivalent units: Hz = 1/s, V/m = N/C, kg⋅m/s = N⋅s, L = dm³. Energy may also appear in kWh or eV.</li><li>Start with the pairs you are sure of; the unit left at the end is your check.</li></ul><h3>SI prefixes</h3><table class="t"><thead><tr><th>Prefix</th><th>Symbol</th><th>Factor</th></tr></thead><tbody><tr><td>pico</td><td class="m">p</td><td class="m">10⁻¹²</td></tr><tr><td>nano</td><td class="m">n</td><td class="m">10⁻⁹</td></tr><tr><td>micro</td><td class="m">μ</td><td class="m">10⁻⁶</td></tr><tr><td>milli</td><td class="m">m</td><td class="m">10⁻³</td></tr><tr><td>deci</td><td class="m">d</td><td class="m">10⁻¹</td></tr><tr><td>kilo</td><td class="m">k</td><td class="m">10³</td></tr><tr><td>mega</td><td class="m">M</td><td class="m">10⁶</td></tr><tr><td>giga</td><td class="m">G</td><td class="m">10⁹</td></tr></tbody></table>'
};
