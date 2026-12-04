/* Pagina „Formule și constante”: anexa testului de BAC la fizică (profil real), pe domenii, cu explicații în 3 limbi. */
function f(a,b){return '<span class="fr"><span>'+a+'</span><span>'+b+'</span></span>'}
function sq(x){return '√<span style="border-top:1px solid currentColor;padding:0 2px">'+x+'</span>'}
function V(x){return '<span class="vc"><i>'+x+'</i></span>'}
function T(ro,ru,en){return {ro:ro,ru:ru,en:en}}
var D='Δ';
var CONST=[
 ['<i>e</i> = 1,60·10<sup>−19</sup> C',T('Sarcina elementară','Элементарный заряд','Elementary charge')],
 ['<i>m<sub>e</sub></i> = 9,11·10<sup>−31</sup> kg',T('Masa de repaus a electronului','Масса покоя электрона','Electron rest mass')],
 ['<i>c</i> = 3,00·10<sup>8</sup> m/s',T('Viteza luminii în vid','Скорость света в вакууме','Speed of light in vacuum')],
 ['<i>K</i> = 6,67·10<sup>−11</sup> N·m<sup>2</sup>/kg<sup>2</sup>',T('Constanta gravitațională','Гравитационная постоянная','Gravitational constant')],
 ['<i>ε</i><sub>0</sub> = 8,85·10<sup>−12</sup> F/m',T('Constanta electrică','Электрическая постоянная','Electric constant')],
 ['<i>k<sub>e</sub></i> = 9,0·10<sup>9</sup> N·m<sup>2</sup>/C<sup>2</sup>',T('Constanta electrostatică','Электростатическая постоянная','Coulomb constant')],
 ['<i>N<sub>A</sub></i> = 6,02·10<sup>23</sup> mol<sup>−1</sup>',T('Constanta Avogadro','Постоянная Авогадро','Avogadro constant')],
 ['<i>k</i> = 1,38·10<sup>−23</sup> J/K',T('Constanta Boltzmann','Постоянная Больцмана','Boltzmann constant')],
 ['<i>R</i> = 8,31 J/(mol·K)',T('Constanta universală a gazelor','Универсальная газовая постоянная','Molar gas constant')],
 ['<i>h</i> = 6,63·10<sup>−34</sup> J·s',T('Constanta Planck','Постоянная Планка','Planck constant')],
 ['1 eV = 1,6·10<sup>−19</sup> J',T('Electronvoltul în jouli','Электронвольт в джоулях','Electronvolt in joules')],
 ['1 u = 1,66·10<sup>−27</sup> kg',T('Unitatea atomică de masă','Атомная единица массы','Atomic mass unit')],
 ['<i>g</i> ≈ 10 m/s<sup>2</sup>',T('Accelerația gravitațională (dacă testul nu indică altfel)','Ускорение свободного падения (если не указано иначе)','Free-fall acceleration (unless stated otherwise)')]
];
var SEC=[
 {d:'mec',rows:[
  ['<i>x</i> = <i>x</i><sub>0</sub> + <i>υ<sub>x</sub>t</i>',T('Mișcarea rectilinie uniformă','Равномерное прямолинейное движение','Uniform motion'),T('viteza constantă','скорость постоянна','constant velocity')],
  ['<i>x</i> = <i>x</i><sub>0</sub> + <i>υ</i><sub>0<i>x</i></sub><i>t</i> + '+f('<i>a<sub>x</sub>t</i><sup>2</sup>','2'),T('Coordonata în mișcarea uniform variată','Координата при равнопеременном движении','Position, uniform acceleration'),T('semnele proiecțiilor contează','знаки проекций важны','mind the signs of projections')],
  ['<i>υ<sub>x</sub></i> = <i>υ</i><sub>0<i>x</i></sub> + <i>a<sub>x</sub>t</i>',T('Viteza în mișcarea uniform variată','Скорость при равнопеременном движении','Velocity, uniform acceleration')],
  ['<i>υ<sub>x</sub></i><sup>2</sup> − <i>υ</i><sub>0<i>x</i></sub><sup>2</sup> = 2<i>a<sub>x</sub>s<sub>x</sub></i>',T('Formula lui Galilei (fără timp)','Формула без времени','Timeless equation'),T('utilă când nu se cunoaște t','удобна, если неизвестно t','useful when t is unknown')],
  ['<i>ν</i> = '+f('1','<i>T</i>')+'; <i>ω</i> = '+f('2π','<i>T</i>')+'; <i>υ</i> = <i>ωr</i>; <i>a<sub>c</sub></i> = '+f('<i>υ</i><sup>2</sup>','<i>r</i>'),T('Mișcarea circulară uniformă','Равномерное движение по окружности','Uniform circular motion'),T('a<sub>c</sub> e îndreptată spre centru','a<sub>c</sub> направлено к центру','a<sub>c</sub> points to the centre')],
  [V('F')+' = <i>m</i>'+V('a'),T('Principiul II al lui Newton','Второй закон Ньютона','Newton’s second law'),T('F este rezultanta forțelor','F — равнодействующая сил','F is the net force')],
  [V('F')+'<sub>12</sub> = −'+V('F')+'<sub>21</sub>',T('Principiul III (acțiune și reacțiune)','Третий закон Ньютона','Newton’s third law'),T('forțele acționează asupra unor corpuri diferite','силы приложены к разным телам','the forces act on different bodies')],
  ['<i>F</i> = <i>K</i>'+f('<i>m</i><sub>1</sub><i>m</i><sub>2</sub>','<i>r</i><sup>2</sup>')+'; <i>Γ</i> = <i>K</i>'+f('<i>m</i>','<i>r</i><sup>2</sup>'),T('Atracția universală; intensitatea câmpului gravitațional','Закон всемирного тяготения; напряжённость поля','Gravitation; field strength')],
  ['<i>G</i> = <i>mg</i>',T('Greutatea (forța de greutate)','Сила тяжести','Weight')],
  [V('F')+'<sub><i>e</i></sub> = −<i>k</i>'+D+V('l'),T('Legea lui Hooke (forța elastică)','Закон Гука','Hooke’s law'),T('semnul „−”: forța e opusă deformării','знак «−»: сила противоположна деформации','“−”: opposite to the deformation')],
  ['<i>F<sub>f</sub></i> = <i>μN</i>',T('Forța de frecare la alunecare','Сила трения скольжения','Sliding friction'),T('N — reacțiunea normală, nu mereu egală cu mg','N — сила нормальной реакции, не всегда mg','N is the normal force, not always mg')],
  ['<i>F<sub>A</sub></i> = <i>ρ</i><sub>0</sub><i>Vg</i>',T('Forța arhimedică','Сила Архимеда','Buoyant force'),T('ρ<sub>0</sub> — densitatea lichidului, V — volumul scufundat','ρ<sub>0</sub> — плотность жидкости, V — погружённый объём','ρ<sub>0</sub> of the fluid, V immersed volume')],
  ['<i>p</i> = '+f('<i>F</i>','<i>S</i>')+'; <i>p</i> = <i>ρgh</i>',T('Presiunea; presiunea hidrostatică','Давление; гидростатическое давление','Pressure; hydrostatic pressure')],
  ['<i>M</i> = <i>Fd</i>',T('Momentul forței','Момент силы','Moment of a force'),T('d — brațul forței','d — плечо силы','d is the lever arm')],
  [V('p')+' = <i>m</i>'+V('υ')+'; '+D+V('p')+' = '+V('F')+D+'<i>t</i>',T('Impulsul corpului; teorema impulsului','Импульс тела; теорема об импульсе','Momentum; impulse–momentum theorem'),T('în sistem izolat Σp se conservă','в замкнутой системе Σp сохраняется','Σp is conserved in an isolated system')],
  ['<i>L</i> = <i>Fs</i> cos<i>α</i>; <i>P</i> = '+f('<i>L</i>','<i>t</i>'),T('Lucrul mecanic; puterea','Механическая работа; мощность','Work; power'),T('α — unghiul dintre F și deplasare','α — угол между F и перемещением','α between F and displacement')],
  ['<i>E<sub>c</sub></i> = '+f('<i>mυ</i><sup>2</sup>','2')+'; <i>L</i><sub>12</sub> = <i>E</i><sub><i>c</i>2</sub> − <i>E</i><sub><i>c</i>1</sub>',T('Energia cinetică; teorema variației energiei cinetice','Кинетическая энергия; теорема о кинетической энергии','Kinetic energy; work–energy theorem'),T('L<sub>12</sub> — lucrul tuturor forțelor','L<sub>12</sub> — работа всех сил','L<sub>12</sub>: work of all forces')],
  ['<i>E<sub>p</sub></i> = <i>mgh</i>; <i>E<sub>p</sub></i> = '+f('<i>kx</i><sup>2</sup>','2')+'; <i>L</i><sub>12</sub> = −(<i>E</i><sub><i>p</i>2</sub> − <i>E</i><sub><i>p</i>1</sub>)',T('Energia potențială (gravitațională, elastică); lucrul forțelor conservative','Потенциальная энергия; работа консервативных сил','Potential energy; work of conservative forces'),T('fără frecare: E<sub>c</sub> + E<sub>p</sub> = const','без трения: E<sub>c</sub> + E<sub>p</sub> = const','no friction: E<sub>c</sub> + E<sub>p</sub> = const')]
 ]},
 {d:'opt',rows:[
  ['<i>ν</i> = '+f('<i>N</i>','<i>t</i>')+'; <i>T</i> = '+f('<i>t</i>','<i>N</i>'),T('Frecvența și perioada oscilațiilor','Частота и период колебаний','Frequency and period')],
  ['<i>T</i> = 2π'+sq(f('<i>l</i>','<i>g</i>'))+'; <i>T</i> = 2π'+sq(f('<i>m</i>','<i>k</i>')),T('Pendulul gravitațional; pendulul elastic','Математический и пружинный маятники','Simple pendulum; mass on a spring')],
  ['<i>x</i> = <i>A</i> sin(<i>ωt</i> + <i>φ</i><sub>0</sub>); <i>υ<sub>m</sub></i> = <i>Aω</i>; <i>a<sub>m</sub></i> = <i>Aω</i><sup>2</sup>',T('Ecuația oscilațiilor armonice; viteza și accelerația maxime','Уравнение гармонических колебаний; максимальные скорость и ускорение','Harmonic motion; maximum speed and acceleration')],
  ['<i>υ</i> = <i>λν</i>; <i>λ</i> = <i>υT</i>',T('Lungimea de undă','Длина волны','Wavelength')],
  ['Δ<sub>max</sub> = ±2<i>k</i>'+f('<i>λ</i>','2')+'; Δ<sub>min</sub> = ±(2<i>k</i> + 1)'+f('<i>λ</i>','2'),T('Condițiile de maxim și minim la interferență','Условия максимума и минимума интерференции','Interference maxima and minima'),T('Δ — diferența de drum','Δ — разность хода','Δ is the path difference')],
  ['<i>d</i> sin<i>φ</i> = ±<i>kλ</i>; <i>d</i> = '+f('<i>l</i>','<i>N</i>')+' = '+f('1','<i>n</i>'),T('Rețeaua de difracție','Дифракционная решётка','Diffraction grating'),T('n — numărul de trăsături pe unitatea de lungime','n — число штрихов на единицу длины','n: lines per unit length')]
 ]},
 {d:'term',rows:[
  ['<i>p</i> = '+f('1','3')+'<i>m</i><sub>0</sub><i>n</i><span style="text-decoration:overline"><i>υ</i><sup>2</sup></span> = '+f('2','3')+'<i>n</i><span style="text-decoration:overline"><i>ε</i></span><sub>tr</sub>',T('Ecuația fundamentală a teoriei cinetico-moleculare','Основное уравнение МКТ','Kinetic theory pressure equation')],
  ['<span style="text-decoration:overline"><i>ε</i></span><sub>tr</sub> = '+f('3','2')+'<i>kT</i>; <i>p</i> = <i>nkT</i>',T('Energia cinetică medie a moleculelor; presiunea gazului','Средняя кинетическая энергия молекул; давление газа','Mean kinetic energy; gas pressure'),T('T în kelvini: T = t + 273','T в кельвинах','T in kelvins')],
  ['<i>υ<sub>T</sub></i> = '+sq(f('3<i>RT</i>','<i>M</i>')),T('Viteza termică (pătratică medie)','Средняя квадратичная скорость','Root-mean-square speed')],
  ['<i>pV</i> = <i>νRT</i>; <i>ν</i> = '+f('<i>m</i>','<i>M</i>')+' = '+f('<i>N</i>','<i>N<sub>A</sub></i>'),T('Ecuația de stare (Clapeyron–Mendeleev); cantitatea de substanță','Уравнение Менделеева–Клапейрона; количество вещества','Ideal-gas equation; amount of substance'),T('M în kg/mol','M в кг/моль','M in kg/mol')],
  ['<i>R</i> = <i>kN<sub>A</sub></i>; <i>M</i> = <i>m</i><sub>0</sub><i>N<sub>A</sub></i>',T('Legături între constante; masa molară','Связь постоянных; молярная масса','Constants; molar mass')],
  ['<i>pV</i> = const (<i>T</i> = const); '+f('<i>p</i>','<i>T</i>')+' = const (<i>V</i> = const); '+f('<i>V</i>','<i>T</i>')+' = const (<i>p</i> = const)',T('Procesele izoterm, izocor, izobar','Изотермический, изохорный, изобарный процессы','Isothermal, isochoric, isobaric processes'),T('pentru m = const','при m = const','at constant mass')],
  [f('<i>pV</i>','<i>T</i>')+' = const (<i>m</i> = const)',T('Ecuația transformării generale','Уравнение Клапейрона','Combined gas law')],
  ['<i>Q</i> = Δ<i>U</i> + <i>L</i>',T('Principiul I al termodinamicii','Первый закон термодинамики','First law of thermodynamics'),T('L > 0 la destindere, Q > 0 când gazul primește căldură','L > 0 при расширении, Q > 0 при получении теплоты','L > 0 on expansion, Q > 0 when heat is received')],
  ['<i>U</i> = '+f('3<i>m</i>','2<i>M</i>')+'<i>RT</i>; <i>L</i> = <i>p</i>Δ<i>V</i>',T('Energia internă a gazului ideal monoatomic; lucrul la p = const','Внутренняя энергия одноатомного газа; работа при p = const','Internal energy (monatomic); work at constant p'),T('la V = const lucrul este 0','при V = const работа равна 0','no work at constant V')],
  ['<i>Q</i> = <i>cm</i>Δ<i>T</i> = <i>C<sub>M</sub>ν</i>Δ<i>T</i>; <i>Q</i> = <i>λm</i>; <i>Q</i> = <i>qm</i>',T('Căldura: încălzire, topire, ardere','Количество теплоты: нагрев, плавление, сгорание','Heat: heating, melting, burning')],
  ['<i>c<sub>p</sub></i> − <i>c<sub>V</sub></i> = '+f('<i>R</i>','<i>M</i>'),T('Relația lui Robert Mayer','Соотношение Майера','Mayer’s relation')],
  ['<i>η</i> = '+f('<i>Q</i><sub>1</sub> − |<i>Q</i><sub>2</sub>|','<i>Q</i><sub>1</sub>')+'; <i>η</i><sub>max</sub> = '+f('<i>T</i><sub>1</sub> − <i>T</i><sub>2</sub>','<i>T</i><sub>1</sub>'),T('Randamentul motorului termic; ciclul Carnot','КПД теплового двигателя; цикл Карно','Heat-engine efficiency; Carnot cycle')],
  ['<i>φ</i> = '+f('<i>ρ<sub>a</sub></i>','<i>ρ<sub>s</sub></i>')+' = '+f('<i>p<sub>a</sub></i>','<i>p<sub>s</sub></i>'),T('Umiditatea relativă a aerului','Относительная влажность воздуха','Relative humidity')],
  ['<i>σ</i> = '+f('<i>F</i>','<i>l</i>')+'; <i>h</i> = '+f('4<i>σ</i>','<i>ρgd</i>'),T('Tensiunea superficială; înălțimea în capilar','Поверхностное натяжение; высота подъёма в капилляре','Surface tension; capillary rise'),T('d — diametrul capilarului','d — диаметр капилляра','d: tube diameter')],
  [f('<i>F</i>','<i>S</i>')+' = <i>E</i>'+f('Δ<i>l</i>','<i>l</i><sub>0</sub>'),T('Legea lui Hooke pentru deformarea solidelor','Закон Гука для твёрдых тел','Hooke’s law for solids'),T('E — modulul lui Young','E — модуль Юнга','E: Young’s modulus')],
  ['<i>l</i> = <i>l</i><sub>0</sub>(1 + <i>αt</i>); <i>V</i> = <i>V</i><sub>0</sub>(1 + <i>βt</i>)',T('Dilatarea liniară și volumică','Линейное и объёмное расширение','Linear and volume expansion')]
 ]},
 {d:'el',rows:[
  ['<i>q</i> = ±<i>Ne</i>',T('Cuantificarea sarcinii','Квантование заряда','Charge quantisation')],
  ['<i>F</i> = '+f('<i>k<sub>e</sub></i>|<i>q</i><sub>1</sub><i>q</i><sub>2</sub>|','<i>ε<sub>r</sub>r</i><sup>2</sup>')+'; <i>k<sub>e</sub></i> = '+f('1','4π<i>ε</i><sub>0</sub>'),T('Legea lui Coulomb','Закон Кулона','Coulomb’s law'),T('ε<sub>r</sub> = 1 în vid','ε<sub>r</sub> = 1 в вакууме','ε<sub>r</sub> = 1 in vacuum')],
  [V('E')+' = '+f(V('F'),'<i>q</i>')+'; <i>E</i> = '+f('<i>k<sub>e</sub>q</i>','<i>ε<sub>r</sub>r</i><sup>2</sup>')+'; <i>E</i> = '+f('<i>U</i>','<i>d</i>'),T('Intensitatea câmpului: definiție, sarcină punctiformă, câmp uniform','Напряжённость поля: определение, точечный заряд, однородное поле','Field strength: definition, point charge, uniform field')],
  ['<i>φ</i> = '+f('<i>k<sub>e</sub>Q</i>','<i>ε<sub>r</sub>r</i>')+'; <i>W</i> = <i>φq</i>; <i>U</i> = <i>φ</i><sub>1</sub> − <i>φ</i><sub>2</sub>; <i>U</i> = '+f('<i>L</i>','<i>q</i>'),T('Potențialul; energia potențială; tensiunea','Потенциал; потенциальная энергия; напряжение','Potential; potential energy; voltage')],
  ['<i>C</i> = '+f('<i>q</i>','<i>U</i>')+'; <i>C</i> = '+f('<i>ε</i><sub>0</sub><i>ε<sub>r</sub>S</i>','<i>d</i>')+'; <i>W<sub>e</sub></i> = '+f('<i>CU</i><sup>2</sup>','2'),T('Capacitatea; condensatorul plan; energia condensatorului','Ёмкость; плоский конденсатор; энергия конденсатора','Capacitance; parallel-plate capacitor; energy')],
  ['<i>C<sub>p</sub></i> = Σ<i>C<sub>i</sub></i>; '+f('1','<i>C<sub>s</sub></i>')+' = Σ'+f('1','<i>C<sub>i</sub></i>'),T('Grupări de condensatoare (paralel, serie)','Соединение конденсаторов','Capacitors in parallel and series')],
  ['<i>I</i> = '+f('Δ<i>q</i>','Δ<i>t</i>')+'; <i>I</i> = '+f('<i>U</i>','<i>R</i>')+'; <i>R</i> = <i>ρ</i>'+f('<i>l</i>','<i>S</i>'),T('Intensitatea curentului; legea lui Ohm pentru o porțiune; rezistența conductorului','Сила тока; закон Ома для участка; сопротивление проводника','Current; Ohm’s law; resistance of a wire')],
  ['<i>I</i> = '+f('<i>ℰ</i>','<i>R</i> + <i>r</i>')+'; <i>I<sub>sc</sub></i> = '+f('<i>ℰ</i>','<i>r</i>'),T('Legea lui Ohm pentru circuitul întreg; curentul de scurtcircuit','Закон Ома для полной цепи; ток короткого замыкания','Ohm’s law, full circuit; short-circuit current')],
  ['<i>R<sub>s</sub></i> = Σ<i>R<sub>i</sub></i>; '+f('1','<i>R<sub>p</sub></i>')+' = Σ'+f('1','<i>R<sub>i</sub></i>'),T('Grupări de rezistoare (serie, paralel)','Соединение резисторов','Resistors in series and parallel')],
  ['<i>L</i> = <i>UIt</i>; <i>Q</i> = <i>I</i><sup>2</sup><i>Rt</i>; <i>P</i> = <i>UI</i>; <i>η</i> = '+f('<i>L<sub>u</sub></i>','<i>L<sub>t</sub></i>'),T('Lucrul și puterea curentului; legea Joule–Lenz; randamentul','Работа и мощность тока; закон Джоуля–Ленца; КПД','Electric work and power; Joule’s law; efficiency')],
  ['<i>F</i> = <i>IBl</i> sin<i>α</i>; <i>F<sub>L</sub></i> = <i>qυB</i> sin<i>α</i>',T('Forța Ampère; forța Lorentz','Сила Ампера; сила Лоренца','Force on a current; Lorentz force'),T('direcția — regula mâinii stângi','направление — правило левой руки','direction: left-hand rule')],
  ['Φ = <i>BS</i> cos<i>α</i>; <i>ℰ<sub>i</sub></i> = −'+f('ΔΦ','Δ<i>t</i>'),T('Fluxul magnetic; legea inducției electromagnetice','Магнитный поток; закон электромагнитной индукции','Magnetic flux; Faraday’s law')],
  ['Φ = <i>Li</i>; <i>ℰ<sub>ai</sub></i> = −<i>L</i>'+f('Δ<i>i</i>','Δ<i>t</i>')+'; <i>W<sub>m</sub></i> = '+f('<i>LI</i><sup>2</sup>','2'),T('Autoinducția; energia câmpului magnetic','Самоиндукция; энергия магнитного поля','Self-induction; magnetic energy')],
  ['<i>I</i> = '+f('<i>I<sub>m</sub></i>','√2')+'; <i>U</i> = '+f('<i>U<sub>m</sub></i>','√2')+'; <i>X<sub>L</sub></i> = <i>ωL</i>; <i>X<sub>C</sub></i> = '+f('1','<i>ωC</i>'),T('Valorile efective; reactanțele','Действующие значения; реактивные сопротивления','RMS values; reactances')],
  ['<i>K</i> = '+f('<i>N</i><sub>1</sub>','<i>N</i><sub>2</sub>')+' = '+f('<i>U</i><sub>1</sub>','<i>U</i><sub>2</sub>')+' ≈ '+f('<i>I</i><sub>2</sub>','<i>I</i><sub>1</sub>')+'; <i>P</i> = <i>UI</i> cos<i>φ</i>',T('Transformatorul; puterea în curent alternativ','Трансформатор; мощность переменного тока','Transformer; AC power')],
  ['<i>T</i> = 2π'+sq('<i>LC</i>')+'; <i>q</i> = <i>q<sub>m</sub></i> cos(<i>ωt</i> + <i>φ</i><sub>0</sub>)',T('Circuitul oscilant (formula lui Thomson)','Колебательный контур (формула Томсона)','LC circuit (Thomson’s formula)')]
 ]},
 {d:'cua',rows:[
  ['<i>m</i> = '+f('<i>m</i><sub>0</sub>',sq('1 − <i>υ</i><sup>2</sup>/<i>c</i><sup>2</sup>'))+'; '+V('p')+' = '+f('<i>m</i><sub>0</sub>'+V('υ'),sq('1 − <i>υ</i><sup>2</sup>/<i>c</i><sup>2</sup>')),T('Masa și impulsul relativist','Релятивистские масса и импульс','Relativistic mass and momentum')],
  ['<i>E</i> = <i>mc</i><sup>2</sup>; <i>E</i><sub>0</sub> = <i>m</i><sub>0</sub><i>c</i><sup>2</sup>; <i>E<sub>c</sub></i> = <i>E</i> − <i>E</i><sub>0</sub>',T('Energia totală, de repaus și cinetică','Полная энергия, энергия покоя, кинетическая','Total, rest and kinetic energy')],
  ['<i>ε<sub>f</sub></i> = '+f('<i>hc</i>','<i>λ</i>')+'; <i>p<sub>f</sub></i> = '+f('<i>h</i>','<i>λ</i>')+'; <i>m<sub>f</sub></i> = '+f('<i>h</i>','<i>λc</i>'),T('Energia, impulsul și masa fotonului','Энергия, импульс и масса фотона','Photon energy, momentum and mass'),T('ε = hν','ε = hν','ε = hν')],
  ['<i>hν</i> = <i>L<sub>e</sub></i> + '+f('<i>mυ</i><sub>max</sub><sup>2</sup>','2')+'; <i>ν</i> = '+f('<i>c</i>','<i>λ</i>'),T('Ecuația lui Einstein pentru efectul fotoelectric','Уравнение Эйнштейна для фотоэффекта','Einstein’s photoelectric equation'),T('pragul roșu: hν<sub>0</sub> = L<sub>e</sub>; E<sub>c max</sub> = eU<sub>f</sub>','красная граница: hν<sub>0</sub> = L<sub>e</sub>; E<sub>к max</sub> = eU<sub>з</sub>','threshold: hν<sub>0</sub> = L<sub>e</sub>; E<sub>k max</sub> = eU<sub>s</sub>')],
  ['<i>hν</i> = <i>E<sub>n</sub></i> − <i>E<sub>m</sub></i>',T('Postulatul frecvențelor (Bohr)','Постулат частот Бора','Bohr frequency condition'),T('emisie: n > m; absorbție: invers','излучение: n > m; поглощение: наоборот','emission: n > m; absorption: reverse')],
  ['<i>N</i> = <i>N</i><sub>0</sub><i>e</i><sup>−<i>λt</i></sup>; <i>λ</i> = '+f('ln 2','<i>T</i><sub>1/2</sub>')+'; <i>N</i> = <i>N</i><sub>0</sub>·2<sup>−<i>t</i>/<i>T</i><sub>1/2</sub></sup>',T('Legea dezintegrării radioactive','Закон радиоактивного распада','Radioactive decay law'),T('aici λ e constanta de dezintegrare','здесь λ — постоянная распада','here λ is the decay constant')],
  ['<sup><i>A</i></sup><sub><i>Z</i></sub>X → <sup><i>A</i>−4</sup><sub><i>Z</i>−2</sub>Y + <sup>4</sup><sub>2</sub>He; <sup><i>A</i></sup><sub><i>Z</i></sub>X → <sup><i>A</i></sup><sub><i>Z</i>+1</sub>Y + <sup>0</sup><sub>−1</sub>e',T('Regulile deplasării (α și β<sup>−</sup>)','Правила смещения (α и β<sup>−</sup>)','Displacement rules (α and β<sup>−</sup>)'),T('se conservă A și Z','сохраняются A и Z','A and Z are conserved')]
 ]}
];
var PAGE={
  h:{ro:'Formule și constante',ru:'Формулы и постоянные',en:'Formulas & constants'},
  sub:{ro:'Anexa testului de BAC la fizică (profil real), pe domenii, cu explicații scurte. Aceleași formule le ai și pe foaia de examen.',
       ru:'Приложение к тесту БАК по физике (реальный профиль) по разделам, с короткими пояснениями. Те же формулы есть и в экзаменационном листе.',
       en:'The formula annex of the physics BAC paper (science track), by topic, with short notes. The same formulas are printed on the exam paper.'},
  render:function(){
    var CT=T('Constante fizice','Физические постоянные','Physical constants'),PR=T('Tipărește','Печать','Print');
    var h='<div class="ftoc"><a href="#f-const">'+CT[lang]+'</a>';
    SEC.forEach(function(s){h+='<a href="#f-'+s.d+'" style="color:var('+DOM[s.d].c+')">'+DOM[s.d][lang]+'</a>'});
    h+='<a href="#" onclick="print();return false" class="noprint">⎙ '+PR[lang]+'</a></div>';
    h+='<div class="card fsec" id="f-const" style="--c:var(--d-all)"><h2><i></i>'+CT[lang]+'</h2><table class="ft">';
    CONST.forEach(function(r){h+='<tr><td class="nm">'+r[1][lang]+'</td><td class="fx">'+r[0]+'</td></tr>'});
    h+='</table></div>';
    SEC.forEach(function(s){
      h+='<div class="card fsec" id="f-'+s.d+'" style="--c:var('+DOM[s.d].c+')"><h2><i></i>'+DOM[s.d][lang]+'</h2><table class="ft">';
      s.rows.forEach(function(r){h+='<tr><td class="fx">'+r[0]+'</td><td class="nm">'+r[1][lang]+'</td><td class="nt">'+(r[2]?r[2][lang]:'')+'</td></tr>'});
      h+='</table></div>'});
    return h;
  }
};
