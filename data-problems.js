// Задачи с полными решениями и SVG-графиками (20 задач, по одной на каждый вариант)
window.PROBLEMS_DATA = [
  {
    id: "p1",
    num: 1,
    variant: 1,
    title: "Движение тяжёлой точки с сопротивлением воздуха",
    short: "Снаряд в воздухе (F_сопр ∝ v): v<sub>0</sub>, α, h и L",
    statement: `Если тяжёлая материальная точка движется у поверхности Земли (ось x горизонтальна, ось y вертикально вверх) при сопротивлении воздуха, пропорциональном скорости, её движение описывается уравнениями:<div class="fb">x = <span class="fr"><span class="n">v<sub>0</sub> cos α</span><span class="d">kg</span></span>(1 − e<sup>−kgt</sup>)</div><div class="fb">y = <span class="fr"><span class="n">1</span><span class="d">kg</span></span><big>(</big>v<sub>0</sub> sin α + <span class="fr"><span class="n">1</span><span class="d">k</span></span><big>)</big>(1 − e<sup>−kgt</sup>) − <span class="fr"><span class="n">t</span><span class="d">k</span></span></div>где v<sub>0</sub>, α, k, g — постоянные. Найти модуль и направление скорости при t = 0, наибольшую высоту h подъёма и дальность L по горизонтали до наивысшей точки.`,
    solution: `
<h4>1. Начальная скорость (модуль и направление)</h4>
<p>Дифференцируем координаты по времени <span class="m">t</span>, чтобы найти проекции скорости:</p>
<div class="fb">v<sub>x</sub> = <span class="dt">x</span> = v<sub>0</sub> cos α · e<sup>−kgt</sup></div>
<div class="fb">v<sub>y</sub> = <span class="dt">y</span> = <big>(</big>v<sub>0</sub> sin α + <span class="fr"><span class="n">1</span><span class="d">k</span></span><big>)</big>e<sup>−kgt</sup> − <span class="fr"><span class="n">1</span><span class="d">k</span></span></div>
<p>При <span class="m">t = 0</span> (<span class="m">e<sup>0</sup> = 1</span>):</p>
<div class="fb">v<sub>x</sub>(0) = v<sub>0</sub> cos α, &nbsp; v<sub>y</sub>(0) = v<sub>0</sub> sin α</div>
<p>Модуль начальной скорости и направляющие косинусы:</p>
<div class="fb">v(0) = <span class="sq">v<sub>x</sub><sup>2</sup>(0) + v<sub>y</sub><sup>2</sup>(0)</span> = v<sub>0</sub></div>
<div class="fb">cos(x, <span class="v">v</span><sub>0</sub>) = cos α, &nbsp; cos(y, <span class="v">v</span><sub>0</sub>) = sin α</div>
<p>Вектор <span class="m"><span class="v">v</span><sub>0</sub></span> направлен под углом <span class="m">α</span> к горизонтальной оси <span class="m">Ox</span>.</p>

<h4>2. Время подъёма до наивысшей точки</h4>
<p>В наивысшей точке <span class="m">v<sub>y</sub>(t<sub>1</sub>) = 0</span>:</p>
<div class="fb"><big>(</big>v<sub>0</sub> sin α + <span class="fr"><span class="n">1</span><span class="d">k</span></span><big>)</big>e<sup>−kgt<sub>1</sub></sup> = <span class="fr"><span class="n">1</span><span class="d">k</span></span> &nbsp;⇒&nbsp; e<sup>−kgt<sub>1</sub></sup> = <span class="fr"><span class="n">1</span><span class="d">1 + kv<sub>0</sub> sin α</span></span></div>
<div class="fb">t<sub>1</sub> = <span class="fr"><span class="n">1</span><span class="d">kg</span></span> ln(1 + kv<sub>0</sub> sin α), &nbsp; 1 − e<sup>−kgt<sub>1</sub></sup> = <span class="fr"><span class="n">kv<sub>0</sub> sin α</span><span class="d">1 + kv<sub>0</sub> sin α</span></span></div>

<h4>3. Наибольшая высота h и дальность L до вершины</h4>
<p>Подставляем <span class="m">t<sub>1</sub></span> и <span class="m">1 − e<sup>−kgt<sub>1</sub></sup></span> в уравнения <span class="m">y(t)</span> и <span class="m">x(t)</span>:</p>
<div class="fb">h = <span class="fr"><span class="n">1</span><span class="d">kg</span></span>·<span class="fr"><span class="n">1 + kv<sub>0</sub> sin α</span><span class="d">k</span></span>·<span class="fr"><span class="n">kv<sub>0</sub> sin α</span><span class="d">1 + kv<sub>0</sub> sin α</span></span> − <span class="fr"><span class="n">1</span><span class="d">k<sup>2</sup>g</span></span> ln(1 + kv<sub>0</sub> sin α)</div>
<div class="fb">h = <span class="fr"><span class="n">v<sub>0</sub> sin α</span><span class="d">kg</span></span> − <span class="fr"><span class="n">1</span><span class="d">k<sup>2</sup>g</span></span> ln(1 + kv<sub>0</sub> sin α)</div>
<div class="fb">L = x(t<sub>1</sub>) = <span class="fr"><span class="n">v<sub>0</sub> cos α</span><span class="d">kg</span></span>·<span class="fr"><span class="n">kv<sub>0</sub> sin α</span><span class="d">1 + kv<sub>0</sub> sin α</span></span> = <span class="fr"><span class="n">v<sub>0</sub><sup>2</sup> sin 2α</span><span class="d">2g(1 + kv<sub>0</sub> sin α)</span></span></div>

<div class="fig">
<svg viewBox="0 0 260 125" aria-label="Баллистическая траектория с сопротивлением">
  <line x1="22" y1="106" x2="248" y2="106" stroke="#fff" stroke-width="1.3"/>
  <line x1="22" y1="106" x2="22" y2="12" stroke="#fff" stroke-width="1.3"/>
  <text x="242" y="120" fill="#fff" font-size="11">x</text>
  <text x="10" y="20" fill="#fff" font-size="11">y</text>
  <line x1="205" y1="14" x2="205" y2="106" stroke="#666" stroke-dasharray="3,3"/>
  <text x="193" y="120" fill="#aaa" font-size="9">x∞</text>
  <path d="M 22 106 Q 92 22 132 34 Q 175 46 196 106" fill="none" stroke="#fff" stroke-width="2"/>
  <line x1="22" y1="106" x2="62" y2="62" stroke="#ddd" stroke-width="1.5"/>
  <polygon points="65,59 57,61 62,67" fill="#ddd"/>
  <text x="58" y="56" fill="#fff" font-size="10">v<tspan baseline-shift="sub" font-size="7">0</tspan></text>
  <text x="40" y="101" fill="#ccc" font-size="9.5">α</text>
  <line x1="126" y1="33" x2="126" y2="106" stroke="#888" stroke-dasharray="3,2"/>
  <circle cx="126" cy="33" r="3" fill="#fff"/>
  <text x="131" y="75" fill="#fff" font-size="10">h</text>
  <text x="72" y="119" fill="#fff" font-size="10">L</text>
</svg>
<div class="cap">Асимметричная баллистическая кривая с асимптотой x∞ = v<sub>0</sub>cosα/(kg)</div>
</div>

<div class="ans"><b>Ответ:</b>
  <span class="ans-row">v(0) = v<sub>0</sub> (под углом α к оси Ox)</span>
  <span class="ans-row">h = <span class="fr"><span class="n">v<sub>0</sub> sin α</span><span class="d">kg</span></span> − <span class="fr"><span class="n">1</span><span class="d">k<sup>2</sup>g</span></span> ln(1 + kv<sub>0</sub> sin α)</span>
  <span class="ans-row">L = <span class="fr"><span class="n">v<sub>0</sub><sup>2</sup> sin 2α</span><span class="d">2g(1 + kv<sub>0</sub> sin α)</span></span></span>
</div>`
  },
  {
    id: "p2",
    num: 2,
    variant: 2,
    title: "Скорость точки на винтовой линии",
    short: "x = a cos ωt, y = a sin ωt, z = bt — найти скорость",
    statement: `Движение точки задано уравнениями:<div class="fb">x = a cos ωt, &nbsp; y = a sin ωt, &nbsp; z = bt</div>Найти скорость точки (проекции, модуль и направление).`,
    solution: `
<h4>1. Проекции вектора скорости</h4>
<p>Находим производные координат по времени <span class="m">t</span>:</p>
<div class="fb">v<sub>x</sub> = <span class="dt">x</span> = −aω sin ωt</div>
<div class="fb">v<sub>y</sub> = <span class="dt">y</span> = aω cos ωt</div>
<div class="fb">v<sub>z</sub> = <span class="dt">z</span> = b</div>
<p>В векторном виде: <span class="m"><span class="v">v</span> = (−aω sin ωt)<span class="v">i</span> + (aω cos ωt)<span class="v">j</span> + b<span class="v">k</span></span>.</p>

<h4>2. Модуль скорости</h4>
<div class="fb">v = <span class="sq">v<sub>x</sub><sup>2</sup> + v<sub>y</sub><sup>2</sup> + v<sub>z</sub><sup>2</sup></span> = <span class="sq">a<sup>2</sup>ω<sup>2</sup>(sin<sup>2</sup>ωt + cos<sup>2</sup>ωt) + b<sup>2</sup></span></div>
<div class="fb">v = <span class="sq">a<sup>2</sup>ω<sup>2</sup> + b<sup>2</sup></span> = const</div>
<p>Модуль скорости постоянен (<span class="m">v = const</span>), хотя направление вектора непрерывно меняется.</p>

<h4>3. Направление скорости и траектория</h4>
<p>Направляющие косинусы вектора скорости:</p>
<div class="fb">cos α = <span class="fr"><span class="n">−aω sin ωt</span><span class="d">v</span></span>, &nbsp; cos β = <span class="fr"><span class="n">aω cos ωt</span><span class="d">v</span></span>, &nbsp; cos γ = <span class="fr"><span class="n">b</span><span class="d"><span class="sq">a<sup>2</sup>ω<sup>2</sup> + b<sup>2</sup></span></span></span></div>
<p>Траектория точки — цилиндрическая <b>винтовая линия</b> радиуса <span class="m">a</span> с шагом <span class="m">h = <span class="fr"><span class="n">2πb</span><span class="d">ω</span></span></span>, причём вектор скорости составляет постоянный угол <span class="m">γ</span> с осью <span class="m">Oz</span>.</p>

<div class="fig">
<svg viewBox="0 0 260 120" aria-label="Винтовая линия">
  <line x1="130" y1="112" x2="130" y2="10" stroke="#777" stroke-dasharray="3,3"/>
  <text x="135" y="18" fill="#fff" font-size="11">z</text>
  <ellipse cx="130" cy="96" rx="45" ry="11" fill="none" stroke="#444" stroke-dasharray="3,3"/>
  <path d="M 175 96 C 175 84, 85 84, 85 72 C 85 60, 175 60, 175 48 C 175 36, 85 36, 85 24" fill="none" stroke="#fff" stroke-width="2"/>
  <circle cx="175" cy="48" r="3" fill="#fff"/>
  <line x1="175" y1="48" x2="195" y2="30" stroke="#fff" stroke-width="1.6"/>
  <polygon points="198,27 190,29 195,35" fill="#fff"/>
  <text x="200" y="34" fill="#fff" font-size="11">v</text>
  <line x1="130" y1="96" x2="175" y2="96" stroke="#aaa" stroke-width="1.2"/>
  <text x="148" y="92" fill="#ccc" font-size="10">a</text>
</svg>
<div class="cap">Винтовая траектория радиуса a: v = √(a²ω² + b²) = const</div>
</div>

<div class="ans"><b>Ответ:</b>
  <span class="ans-row">v<sub>x</sub> = −aω sin ωt, &nbsp; v<sub>y</sub> = aω cos ωt, &nbsp; v<sub>z</sub> = b</span>
  <span class="ans-row">v = <span class="sq">a<sup>2</sup>ω<sup>2</sup> + b<sup>2</sup></span> = const</span>
</div>`
  },
  {
    id: "p3",
    num: 3,
    variant: 3,
    title: "Траектория с постоянным углом между r и v",
    short: "Полярные координаты (r, φ), постоянный угол α → логарифмическая спираль",
    statement: `Точка движется в плоскости так, что её радиус-вектор <span class="m"><span class="v">r</span></span> образует с вектором скорости <span class="m"><span class="v">v</span></span> постоянный угол <span class="m">α</span>. Определить уравнение траектории в полярных координатах <span class="m">(r, φ)</span>.`,
    solution: `
<h4>1. Разложение скорости в полярных координатах</h4>
<p>В полярных координатах <span class="m">(r, φ)</span> вектор скорости раскладывается на две взаимно перпендикулярные составляющие:</p>
<ul>
  <li><b>Радиальную</b> (вдоль <span class="m"><span class="v">r</span></span>): <span class="m">v<sub>r</sub> = <span class="dt">r</span> = <span class="fr"><span class="n">dr</span><span class="d">dt</span></span></span>.</li>
  <li><b>Поперечную / трансверсальную</b> (перпендикулярно <span class="m"><span class="v">r</span></span>): <span class="m">v<sub>p</sub> = v<sub>φ</sub> = r<span class="dt">φ</span> = r<span class="fr"><span class="n">dφ</span><span class="d">dt</span></span></span>.</li>
</ul>

<div class="fig">
<svg viewBox="0 0 260 130" aria-label="Полярная схема и логарифмическая спираль">
  <!-- левая часть: схема из условия -->
  <line x1="15" y1="108" x2="130" y2="108" stroke="#fff" stroke-width="1.2"/>
  <circle cx="22" cy="108" r="2.5" fill="#fff"/>
  <text x="10" y="114" fill="#fff" font-size="10">O</text>
  <line x1="22" y1="108" x2="80" y2="66" stroke="#fff" stroke-width="1.8"/>
  <text x="45" y="83" fill="#fff" font-size="10">r</text>
  <path d="M 44 108 A 22 22 0 0 0 39 95" fill="none" stroke="#ccc"/>
  <text x="48" y="102" fill="#ccc" font-size="10">φ</text>
  <!-- vr и vp и v -->
  <line x1="80" y1="66" x2="114" y2="41" stroke="#ddd" stroke-width="1.5"/>
  <text x="115" y="45" fill="#ddd" font-size="10">v<tspan baseline-shift="sub" font-size="7">r</tspan></text>
  <line x1="80" y1="66" x2="55" y2="32" stroke="#ddd" stroke-width="1.5"/>
  <text x="40" y="34" fill="#ddd" font-size="10">v<tspan baseline-shift="sub" font-size="7">p</tspan></text>
  <line x1="114" y1="41" x2="89" y2="7" stroke="#666" stroke-dasharray="2,2"/>
  <line x1="55" y1="32" x2="89" y2="7" stroke="#666" stroke-dasharray="2,2"/>
  <line x1="80" y1="66" x2="89" y2="10" stroke="#fff" stroke-width="2"/>
  <polygon points="90,6 85,14 93,15" fill="#fff"/>
  <text x="94" y="16" fill="#fff" font-size="10">v</text>
  <path d="M 96 54 A 20 20 0 0 0 84 46" fill="none" stroke="#fff"/>
  <text x="93" y="42" fill="#fff" font-size="10">α</text>
  <!-- правая часть: спираль -->
  <path d="M 195 68 C 197 64, 202 64, 202 70 C 202 78, 188 80, 186 70 C 184 56, 208 50, 214 66 C 221 86, 182 98, 172 74 C 162 46, 212 24, 236 52" fill="none" stroke="#fff" stroke-width="1.7"/>
  <text x="166" y="114" fill="#ccc" font-size="9.5">r = r<tspan baseline-shift="sub" font-size="7">0</tspan> e^(φ ctg α)</text>
</svg>
<div class="cap">Разложение v на v<sub>r</sub>, v<sub>p</sub> и траектория — логарифмическая спираль</div>
</div>

<h4>2. Дифференциальное уравнение траектории</h4>
<p>Из прямоугольного треугольника скоростей находим тангенс угла <span class="m">α</span>:</p>
<div class="fb">tg α = <span class="fr"><span class="n">v<sub>p</sub></span><span class="d">v<sub>r</sub></span></span> = <span class="fr"><span class="n">r<span class="dt">φ</span></span><span class="d"><span class="dt">r</span></span></span> = r <span class="fr"><span class="n">dφ</span><span class="d">dr</span></span></div>
<p>Разделяем переменные <span class="m">r</span> и <span class="m">φ</span> (при <span class="m">α ≠ 0, π</span>):</p>
<div class="fb"><span class="fr"><span class="n">dr</span><span class="d">r</span></span> = ctg α · dφ</div>

<h4>3. Интегрирование</h4>
<p>Интегрируем обе части уравнения (постоянную интегрирования записываем как <span class="m">ln r<sub>0</sub></span>, где <span class="m">r<sub>0</sub> = r(0)</span>):</p>
<div class="fb">ln r = φ ctg α + ln r<sub>0</sub> &nbsp;⇒&nbsp; r = r<sub>0</sub> e<sup>φ ctg α</sup></div>
<p>Эта кривая — <b>логарифмическая спираль</b> (при противоположном направлении вращения <span class="m">r = r<sub>0</sub> e<sup>−φ ctg α</sup></span>).</p>
<ul>
  <li>При <span class="m">0 &lt; α &lt; <span class="fr"><span class="n">π</span><span class="d">2</span></span></span>: <span class="m">ctg α &gt; 0</span> — раскручивающаяся спираль.</li>
  <li>При <span class="m">α = <span class="fr"><span class="n">π</span><span class="d">2</span></span></span>: <span class="m">ctg α = 0 ⇒ r = r<sub>0</sub></span> — окружность.</li>
  <li>При <span class="m"><span class="fr"><span class="n">π</span><span class="d">2</span></span> &lt; α &lt; π</span>: <span class="m">ctg α &lt; 0</span> — скручивающаяся спираль.</li>
  <li>При <span class="m">α = 0</span> или <span class="m">π</span>: <span class="m">φ = const</span> — луч из полюса.</li>
</ul>

<div class="ans"><b>Ответ:</b>
  <span class="ans-row">r = r<sub>0</sub> e<sup>φ ctg α</sup> &nbsp; (логарифмическая спираль)</span>
</div>`
  },
  {
    id: "p4",
    num: 4,
    variant: 4,
    title: "Скорость при сокращении длины на 25%",
    short: "СТО: релятивистское сокращение длины Δl/l<sub>0</sub> = 25% → найти v",
    statement: `При какой относительной скорости <span class="m">v</span> движения релятивистское сокращение длины движущегося тела составляет <span class="m">25%</span>?`,
    solution: `
<h4>Дано</h4>
<p><span class="m">η = <span class="fr"><span class="n">l<sub>0</sub> − l</span><span class="d">l<sub>0</sub></span></span> = 25% = 0,25</span>; &nbsp; <span class="m">c = 3·10<sup>8</sup> м/с</span>.<br><b>Найти:</b> <span class="m">v</span>.</p>

<h4>1. Формула лоренцева сокращения длины</h4>
<p>Длина стержня <span class="m">l</span>, движущегося вдоль своей оси со скоростью <span class="m">v</span>, связана с собственной длиной <span class="m">l<sub>0</sub></span> соотношением:</p>
<div class="fb">l = l<sub>0</sub> <span class="sq">1 − <span class="fr"><span class="n">v<sup>2</sup></span><span class="d">c<sup>2</sup></span></span></span></div>

<h4>2. Вычисление скорости</h4>
<p>По условию длина сократилась на 25%, следовательно оставшаяся длина равна 75% от собственной:</p>
<div class="fb">l = (1 − 0,25) l<sub>0</sub> = 0,75 l<sub>0</sub> = <span class="fr"><span class="n">3</span><span class="d">4</span></span> l<sub>0</sub></div>
<p>Приравниваем и возводим в квадрат:</p>
<div class="fb"><span class="sq">1 − <span class="fr"><span class="n">v<sup>2</sup></span><span class="d">c<sup>2</sup></span></span></span> = <span class="fr"><span class="n">3</span><span class="d">4</span></span> &nbsp;⇒&nbsp; 1 − <span class="fr"><span class="n">v<sup>2</sup></span><span class="d">c<sup>2</sup></span></span> = <span class="fr"><span class="n">9</span><span class="d">16</span></span></div>
<div class="fb"><span class="fr"><span class="n">v<sup>2</sup></span><span class="d">c<sup>2</sup></span></span> = 1 − <span class="fr"><span class="n">9</span><span class="d">16</span></span> = <span class="fr"><span class="n">7</span><span class="d">16</span></span> &nbsp;⇒&nbsp; v = <span class="fr"><span class="n"><span class="sq">7</span></span><span class="d">4</span></span> c</div>
<p>Численно (<span class="m">√7 ≈ 2,6458</span>):</p>
<div class="fb">v ≈ 0,6614 c ≈ 1,984·10<sup>8</sup> м/с</div>

<div class="fig">
<svg viewBox="0 0 260 110" aria-label="График сокращения длины">
  <line x1="30" y1="92" x2="245" y2="92" stroke="#fff" stroke-width="1.3"/>
  <line x1="30" y1="92" x2="30" y2="12" stroke="#fff" stroke-width="1.3"/>
  <text x="232" y="106" fill="#fff" font-size="10">v/c</text>
  <text x="8" y="20" fill="#fff" font-size="10">l/l<tspan baseline-shift="sub" font-size="7">0</tspan></text>
  <path d="M 30 22 A 190 70 0 0 1 220 92" fill="none" stroke="#fff" stroke-width="2"/>
  <line x1="30" y1="40" x2="156" y2="40" stroke="#888" stroke-dasharray="3,2"/>
  <line x1="156" y1="40" x2="156" y2="92" stroke="#888" stroke-dasharray="3,2"/>
  <circle cx="156" cy="40" r="3.5" fill="#fff"/>
  <text x="4" y="43" fill="#ddd" font-size="9">0,75</text>
  <text x="142" y="106" fill="#ddd" font-size="9">0,661</text>
  <text x="216" y="106" fill="#aaa" font-size="9">1</text>
</svg>
<div class="cap">Зависимость l/l<sub>0</sub> = √(1 − v²/c²): при l/l<sub>0</sub> = 0,75 имеем v = 0,661c</div>
</div>

<div class="ans"><b>Ответ:</b>
  <span class="ans-row">v = <span class="fr"><span class="n"><span class="sq">7</span></span><span class="d">4</span></span> c ≈ 0,661 c ≈ 1,98·10<sup>8</sup> м/с</span>
</div>`
  },
  {
    id: "p5",
    num: 5,
    variant: 5,
    title: "Движение снаряда: скорость, высота, дальность и радиус кривизны",
    short: "Парабола x = v<sub>0</sub>t cos α, y = v<sub>0</sub>t sin α − gt²/2: v<sub>0</sub>, w, h, L, ρ<sub>0</sub>, ρ<sub>1</sub>",
    statement: `Снаряд движется в вертикальной плоскости по уравнениям:<div class="fb">x = v<sub>0</sub>t cos α, &nbsp; y = v<sub>0</sub>t sin α − <span class="fr"><span class="n">gt<sup>2</sup></span><span class="d">2</span></span></div>Определить скорость и ускорение в начальный момент, высоту траектории, дальность полёта, а также <b>радиус кривизны</b> в начальной и наивысшей точках траектории.`,
    solution: `
<h4>1. Скорость и ускорение в момент t = 0</h4>
<div class="fb">v<sub>x</sub> = <span class="dt">x</span> = v<sub>0</sub> cos α, &nbsp; v<sub>y</sub> = <span class="dt">y</span> = v<sub>0</sub> sin α − gt</div>
<div class="fb">v = <span class="sq">v<sub>0</sub><sup>2</sup> cos<sup>2</sup>α + (v<sub>0</sub> sin α − gt)<sup>2</sup></span></div>
<p>При <span class="m">t = 0</span>: <span class="m">v = v<sub>0</sub></span>, направляющие косинусы <span class="m">cos(x, <span class="v">v</span><sub>0</sub>) = cos α</span>, <span class="m">cos(y, <span class="v">v</span><sub>0</sub>) = sin α</span> (угол <span class="m">α</span> с осью <span class="m">Ox</span>).</p>
<p>Проекции и модуль ускорения:</p>
<div class="fb">w<sub>x</sub> = <span class="ddt">x</span> = 0, &nbsp; w<sub>y</sub> = <span class="ddt">y</span> = −g &nbsp;⇒&nbsp; w = g</div>
<p>Ускорение постоянно и направлено вертикально вниз.</p>

<h4>2. Высота траектории и дальность полёта</h4>
<p>В наивысшей точке <span class="m">v<sub>y</sub> = 0 ⇒ t<sub>1</sub> = <span class="fr"><span class="n">v<sub>0</sub> sin α</span><span class="d">g</span></span></span>:</p>
<div class="fb">y<sub>max</sub> = <span class="fr"><span class="n">v<sub>0</sub><sup>2</sup> sin<sup>2</sup>α</span><span class="d">2g</span></span></div>
<p>Дальность полёта находим из <span class="m">y = 0</span> (<span class="m">t<sub>2</sub> = <span class="fr"><span class="n">2v<sub>0</sub> sin α</span><span class="d">g</span></span></span>):</p>
<div class="fb">x<sub>max</sub> = v<sub>0</sub> t<sub>2</sub> cos α = <span class="fr"><span class="n">v<sub>0</sub><sup>2</sup> sin 2α</span><span class="d">g</span></span></div>
<p>(Максимальная дальность <span class="m"><span class="fr"><span class="n">v<sub>0</sub><sup>2</sup></span><span class="d">g</span></span></span> достигается при <span class="m">α = 45°</span>.)</p>

<h4>3. Радиус кривизны в начальной и наивысшей точках</h4>
<p>Используем формулу нормального ускорения <span class="m">w<sub>n</sub> = <span class="fr"><span class="n">v<sup>2</sup></span><span class="d">ρ</span></span> ⇒ ρ = <span class="fr"><span class="n">v<sup>2</sup></span><span class="d">w<sub>n</sub></span></span></span>:</p>
<ul>
  <li><b>В начальной точке (<span class="m">t = 0</span>):</b> скорость <span class="m">v = v<sub>0</sub></span> направлена под углом <span class="m">α</span> к горизонту; ускорение <span class="m"><span class="v">w</span> = <span class="v">g</span></span> направлено вертикально вниз, поэтому его проекция на нормаль к траектории <span class="m">w<sub>n0</sub> = g cos α</span>:
    <div class="fb">ρ<sub>0</sub> = <span class="fr"><span class="n">v<sub>0</sub><sup>2</sup></span><span class="d">g cos α</span></span></div>
  </li>
  <li><b>В наивысшей точке (<span class="m">t = t<sub>1</sub></span>):</b> скорость горизонтальна (<span class="m">v<sub>1</sub> = v<sub>x</sub> = v<sub>0</sub> cos α</span>), вектор <span class="m"><span class="v">g</span></span> полностью перпендикулярен скорости (<span class="m">w<sub>n1</sub> = g</span>):
    <div class="fb">ρ<sub>1</sub> = <span class="fr"><span class="n">v<sub>1</sub><sup>2</sup></span><span class="d">g</span></span> = <span class="fr"><span class="n">v<sub>0</sub><sup>2</sup> cos<sup>2</sup>α</span><span class="d">g</span></span></div>
  </li>
</ul>

<div class="fig">
<svg viewBox="0 0 260 120" aria-label="Траектория снаряда и радиус кривизны">
  <line x1="20" y1="100" x2="246" y2="100" stroke="#fff" stroke-width="1.3"/>
  <line x1="20" y1="100" x2="20" y2="12" stroke="#fff" stroke-width="1.3"/>
  <text x="240" y="114" fill="#fff" font-size="11">x</text>
  <text x="8" y="20" fill="#fff" font-size="11">y</text>
  <path d="M 20 100 Q 125 -15 230 100" fill="none" stroke="#fff" stroke-width="2"/>
  <!-- круг кривизны в вершине -->
  <circle cx="125" cy="70" r="28" fill="none" stroke="#888" stroke-dasharray="3,2"/>
  <circle cx="125" cy="42" r="2.8" fill="#fff"/>
  <line x1="125" y1="42" x2="125" y2="70" stroke="#ddd" stroke-width="1.2"/>
  <text x="129" y="61" fill="#ddd" font-size="10">ρ<tspan baseline-shift="sub" font-size="7">1</tspan></text>
  <line x1="20" y1="100" x2="54" y2="62" stroke="#fff" stroke-width="1.5"/>
  <text x="48" y="57" fill="#fff" font-size="10">v<tspan baseline-shift="sub" font-size="7">0</tspan></text>
  <text x="38" y="95" fill="#ccc" font-size="9.5">α</text>
  <text x="216" y="114" fill="#ccc" font-size="9.5">x<tspan baseline-shift="sub" font-size="7">max</tspan></text>
</svg>
<div class="cap">Параболическая траектория снаряда и окружность кривизны ρ<sub>1</sub> в вершине</div>
</div>

<div class="ans"><b>Ответ:</b>
  <span class="ans-row">v(0) = v<sub>0</sub> (угол α), &nbsp; w = g (вниз)</span>
  <span class="ans-row">y<sub>max</sub> = <span class="fr"><span class="n">v<sub>0</sub><sup>2</sup> sin<sup>2</sup>α</span><span class="d">2g</span></span>, &nbsp; x<sub>max</sub> = <span class="fr"><span class="n">v<sub>0</sub><sup>2</sup> sin 2α</span><span class="d">g</span></span></span>
  <span class="ans-row">ρ<sub>0</sub> = <span class="fr"><span class="n">v<sub>0</sub><sup>2</sup></span><span class="d">g cos α</span></span>, &nbsp; ρ<sub>1</sub> = <span class="fr"><span class="n">v<sub>0</sub><sup>2</sup> cos<sup>2</sup>α</span><span class="d">g</span></span></span>
</div>`
  },
  {
    id: "p6",
    num: 6,
    variant: 6,
    title: "Скорость при уменьшении размеров тела в 2 раза",
    short: "СТО: l = l<sub>0</sub>/2 → найти скорость v",
    statement: `Какую скорость <span class="m">v</span> должно иметь движущееся тело, чтобы его продольные размеры уменьшились в два раза?`,
    solution: `
<h4>Дано</h4>
<p><span class="m"><span class="fr"><span class="n">l<sub>0</sub></span><span class="d">l</span></span> = 2</span> (т. е. <span class="m">l = <span class="fr"><span class="n">l<sub>0</sub></span><span class="d">2</span></span></span>); &nbsp; <span class="m">c = 3·10<sup>8</sup> м/с</span>.<br><b>Найти:</b> <span class="m">v</span>.</p>

<h4>Решение</h4>
<p>По формуле релятивистского сокращения длины Лоренца:</p>
<div class="fb">l = l<sub>0</sub> <span class="sq">1 − <span class="fr"><span class="n">v<sup>2</sup></span><span class="d">c<sup>2</sup></span></span></span></div>
<p>Подставляем <span class="m"><span class="fr"><span class="n">l</span><span class="d">l<sub>0</sub></span></span> = <span class="fr"><span class="n">1</span><span class="d">2</span></span></span> и возводим в квадрат:</p>
<div class="fb"><span class="fr"><span class="n">1</span><span class="d">2</span></span> = <span class="sq">1 − <span class="fr"><span class="n">v<sup>2</sup></span><span class="d">c<sup>2</sup></span></span></span> &nbsp;⇒&nbsp; <span class="fr"><span class="n">1</span><span class="d">4</span></span> = 1 − <span class="fr"><span class="n">v<sup>2</sup></span><span class="d">c<sup>2</sup></span></span></div>
<div class="fb"><span class="fr"><span class="n">v<sup>2</sup></span><span class="d">c<sup>2</sup></span></span> = <span class="fr"><span class="n">3</span><span class="d">4</span></span> &nbsp;⇒&nbsp; v = <span class="fr"><span class="n"><span class="sq">3</span></span><span class="d">2</span></span> c</div>
<p>Численное значение (<span class="m"><span class="fr"><span class="n"><span class="sq">3</span></span><span class="d">2</span></span> ≈ 0,8660</span>):</p>
<div class="fb">v ≈ 0,866 c ≈ 2,60·10<sup>8</sup> м/с</div>

<div class="fig">
<svg viewBox="0 0 260 105" aria-label="Сокращение в 2 раза">
  <line x1="30" y1="88" x2="245" y2="88" stroke="#fff" stroke-width="1.3"/>
  <line x1="30" y1="88" x2="30" y2="10" stroke="#fff" stroke-width="1.3"/>
  <text x="232" y="102" fill="#fff" font-size="10">v/c</text>
  <text x="8" y="18" fill="#fff" font-size="10">l/l<tspan baseline-shift="sub" font-size="7">0</tspan></text>
  <path d="M 30 18 A 190 70 0 0 1 220 88" fill="none" stroke="#fff" stroke-width="2"/>
  <line x1="30" y1="53" x2="194" y2="53" stroke="#888" stroke-dasharray="3,2"/>
  <line x1="194" y1="53" x2="194" y2="88" stroke="#888" stroke-dasharray="3,2"/>
  <circle cx="194" cy="53" r="3.5" fill="#fff"/>
  <text x="8" y="56" fill="#ddd" font-size="9.5">0,5</text>
  <text x="176" y="102" fill="#ddd" font-size="9.5">0,866</text>
</svg>
<div class="cap">При v = (√3/2)c ≈ 0,866c продольный размер l = 0,5 l<sub>0</sub></div>
</div>

<div class="ans"><b>Ответ:</b>
  <span class="ans-row">v = <span class="fr"><span class="n"><span class="sq">3</span></span><span class="d">2</span></span> c ≈ 0,866 c ≈ 2,60·10<sup>8</sup> м/с</span>
</div>`
  },
  {
    id: "p7",
    num: 7,
    variant: 7,
    title: "Релятивистское сокращение размеров мезона (v = 0,95c)",
    short: "СТО: мезон при v = 0,95c → найти l/l<sub>0</sub> и Δl/l<sub>0</sub>",
    statement: `Мезоны космических лучей достигают поверхности Земли с разнообразными скоростями. Найти релятивистское сокращение размеров мезона, скорость которого равна <span class="m">95%</span> скорости света.`,
    solution: `
<h4>Дано</h4>
<p><span class="m">v = 0,95 c</span>.<br><b>Найти:</b> <span class="m"><span class="fr"><span class="n">l</span><span class="d">l<sub>0</sub></span></span></span>, <span class="m"><span class="fr"><span class="n">l<sub>0</sub></span><span class="d">l</span></span></span>, <span class="m"><span class="fr"><span class="n">Δl</span><span class="d">l<sub>0</sub></span></span></span>.</p>

<h4>Решение</h4>
<p>Отношение продольного размера <span class="m">l</span> к собственному <span class="m">l<sub>0</sub></span>:</p>
<div class="fb"><span class="fr"><span class="n">l</span><span class="d">l<sub>0</sub></span></span> = <span class="sq">1 − <span class="fr"><span class="n">v<sup>2</sup></span><span class="d">c<sup>2</sup></span></span></span> = <span class="sq">1 − 0,95<sup>2</sup></span> = <span class="sq">1 − 0,9025</span> = <span class="sq">0,0975</span> ≈ 0,3122</div>
<p>Кратность уменьшения продольного размера (фактор Лоренца <span class="m">γ</span>):</p>
<div class="fb"><span class="fr"><span class="n">l<sub>0</sub></span><span class="d">l</span></span> = <span class="fr"><span class="n">1</span><span class="d">0,31225</span></span> ≈ 3,20 раза</div>
<p>Относительное сокращение длины (в процентах):</p>
<div class="fb"><span class="fr"><span class="n">l<sub>0</sub> − l</span><span class="d">l<sub>0</sub></span></span> = 1 − 0,31225 ≈ 0,6878 ≈ 68,8%</div>

<div class="fig">
<svg viewBox="0 0 260 95" aria-label="Сжатие мезона">
  <circle cx="65" cy="48" r="28" fill="none" stroke="#aaa" stroke-width="1.6" stroke-dasharray="4,2"/>
  <text x="38" y="88" fill="#aaa" font-size="9.5">Покой: l<tspan baseline-shift="sub" font-size="7">0</tspan></text>
  <line x1="108" y1="48" x2="145" y2="48" stroke="#fff" stroke-width="1.5"/>
  <polygon points="148,48 140,44 140,52" fill="#fff"/>
  <text x="108" y="40" fill="#fff" font-size="9.5">v = 0,95c</text>
  <ellipse cx="195" cy="48" rx="9" ry="28" fill="none" stroke="#fff" stroke-width="2"/>
  <text x="155" y="88" fill="#fff" font-size="9.5">l ≈ 0,312 l<tspan baseline-shift="sub" font-size="7">0</tspan> (−68,8%)</text>
</svg>
<div class="cap">Сжатие продольного размера вдоль направления скорости</div>
</div>

<div class="ans"><b>Ответ:</b>
  <span class="ans-row"><span class="fr"><span class="n">l<sub>0</sub></span><span class="d">l</span></span> ≈ 3,20 раза &nbsp; (l ≈ 0,312 l<sub>0</sub>, сокращение ≈ 68,8%)</span>
</div>`
  },
  {
    id: "p8",
    num: 8,
    variant: 8,
    title: "Замедление времени нестабильной частицы (v = 0,99c)",
    short: "СТО: во сколько раз растёт время жизни при v = 0,99c",
    statement: `Во сколько раз увеличивается продолжительность существования нестабильной частицы по часам неподвижного наблюдателя, если она начинает двигаться со скоростью, составляющей <span class="m">99%</span> скорости света?`,
    solution: `
<h4>Дано</h4>
<p><span class="m">v = 0,99 c</span>.<br><b>Найти:</b> <span class="m"><span class="fr"><span class="n">Δt</span><span class="d">Δt<sub>0</sub></span></span></span>.</p>

<h4>Решение</h4>
<p>По формуле релятивистского замедления времени время жизни <span class="m">Δt</span> в лабораторной системе связано с собственным временем жизни <span class="m">Δt<sub>0</sub></span>:</p>
<div class="fb">Δt = <span class="fr"><span class="n">Δt<sub>0</sub></span><span class="d"><span class="sq">1 − <span class="fr"><span class="n">v<sup>2</sup></span><span class="d">c<sup>2</sup></span></span></span></span></span> = γ Δt<sub>0</sub></div>
<p>Вычисляем релятивистский фактор Лоренца <span class="m">γ</span> при <span class="m"><span class="fr"><span class="n">v</span><span class="d">c</span></span> = 0,99</span>:</p>
<div class="fb"><span class="fr"><span class="n">Δt</span><span class="d">Δt<sub>0</sub></span></span> = <span class="fr"><span class="n">1</span><span class="d"><span class="sq">1 − 0,99<sup>2</sup></span></span></span> = <span class="fr"><span class="n">1</span><span class="d"><span class="sq">1 − 0,9801</span></span></span> = <span class="fr"><span class="n">1</span><span class="d"><span class="sq">0,0199</span></span></span></div>
<p>Так как <span class="m">√0,0199 ≈ 0,141067</span>:</p>
<div class="fb"><span class="fr"><span class="n">Δt</span><span class="d">Δt<sub>0</sub></span></span> ≈ 7,0888 ≈ 7,09</div>

<div class="fig">
<svg viewBox="0 0 260 110" aria-label="Фактор Лоренца γ(v/c)">
  <line x1="28" y1="92" x2="245" y2="92" stroke="#fff" stroke-width="1.3"/>
  <line x1="28" y1="92" x2="28" y2="10" stroke="#fff" stroke-width="1.3"/>
  <text x="232" y="106" fill="#fff" font-size="10">v/c</text>
  <text x="12" y="18" fill="#fff" font-size="10">γ</text>
  <line x1="226" y1="12" x2="226" y2="92" stroke="#666" stroke-dasharray="3,3"/>
  <path d="M 28 82 Q 165 80 198 62 Q 214 48 222 16" fill="none" stroke="#fff" stroke-width="2"/>
  <circle cx="221" cy="20" r="3.5" fill="#fff"/>
  <text x="128" y="24" fill="#fff" font-size="9.5">v=0,99c → γ≈7,09</text>
  <text x="220" y="106" fill="#aaa" font-size="9">1</text>
</svg>
<div class="cap">Рост фактора Лоренца γ = 1/√(1 − v²/c²) при v → c</div>
</div>

<div class="ans"><b>Ответ:</b>
  <span class="ans-row"><span class="fr"><span class="n">Δt</span><span class="d">Δt<sub>0</sub></span></span> ≈ 7,09 раз</span>
</div>`
  },
  {
    id: "p9",
    num: 9,
    variant: 9,
    title: "Замедление времени космического мезона (v = 0,95c)",
    short: "СТО: v = 0,95c, Δt<sub>0</sub> = 1 с → найти Δt",
    statement: `Мезон, входящий в состав космических лучей, движется со скоростью, составляющей <span class="m">95%</span> скорости света. Какой промежуток времени <span class="m">Δt</span> по часам неподвижного наблюдателя соответствует <span class="m">1 с</span> «собственного времени» мезона?`,
    solution: `
<h4>Дано</h4>
<p><span class="m">v = 0,95 c</span>; &nbsp; <span class="m">Δt<sub>0</sub> = 1 с</span>.<br><b>Найти:</b> <span class="m">Δt</span>.</p>

<h4>Решение</h4>
<p>Используем формулу релятивистского замедления времени:</p>
<div class="fb">Δt = <span class="fr"><span class="n">Δt<sub>0</sub></span><span class="d"><span class="sq">1 − <span class="fr"><span class="n">v<sup>2</sup></span><span class="d">c<sup>2</sup></span></span></span></span></span></div>
<p>Подставляем числовые данные:</p>
<div class="fb">Δt = <span class="fr"><span class="n">1</span><span class="d"><span class="sq">1 − 0,95<sup>2</sup></span></span></span> = <span class="fr"><span class="n">1</span><span class="d"><span class="sq">1 − 0,9025</span></span></span> = <span class="fr"><span class="n">1</span><span class="d"><span class="sq">0,0975</span></span></span></div>
<p>Поскольку <span class="m">√0,0975 ≈ 0,31225</span>:</p>
<div class="fb">Δt ≈ <span class="fr"><span class="n">1</span><span class="d">0,31225</span></span> ≈ 3,2026 с ≈ 3,2 с</div>
<p>Именно благодаря этому эффекту короткоживущие космические мюоны успевают долететь сквозь атмосферу до поверхности Земли.</p>

<div class="fig">
<svg viewBox="0 0 260 95" aria-label="Сравнение интервалов времени">
  <text x="16" y="34" fill="#aaa" font-size="10">Собств. Δt<tspan baseline-shift="sub" font-size="7">0</tspan> = 1 с</text>
  <rect x="120" y="23" width="38" height="14" fill="none" stroke="#aaa" stroke-width="1.5"/>
  <text x="16" y="68" fill="#fff" font-size="10">Лаб. Δt ≈ 3,2 с</text>
  <rect x="120" y="57" width="122" height="14" fill="#fff"/>
</svg>
<div class="cap">1 с собственного времени мезона при 0,95c = 3,20 с по земным часам</div>
</div>

<div class="ans"><b>Ответ:</b>
  <span class="ans-row">Δt ≈ 3,20 с</span>
</div>`
  },
  {
    id: "p10",
    num: 10,
    variant: 10,
    title: "Увеличение массы α-частицы при ускорении до 0,9c",
    short: "СТО: α-частица от 0 до 0,9c → найти Δm",
    statement: `На сколько увеличится масса <span class="m">α</span>-частицы при ускорении её от начальной скорости, равной нулю, до скорости, равной <span class="m">0,9</span> скорости света?`,
    solution: `
<h4>Дано</h4>
<p><span class="m">v<sub>1</sub> = 0</span>; &nbsp; <span class="m">v<sub>2</sub> = 0,9 c</span>;<br>масса покоя <span class="m">α</span>-частицы (ядра <sup>4</sup>He): <span class="m">m<sub>0</sub> ≈ 6,645·10<sup>−27</sup> кг</span> (<span class="m">4,0015 а.е.м.</span>).<br><b>Найти:</b> <span class="m">Δm</span>.</p>

<h4>Решение</h4>
<p>По релятивистской формуле зависимости (релятивистской) массы от скорости:</p>
<div class="fb">m = <span class="fr"><span class="n">m<sub>0</sub></span><span class="d"><span class="sq">1 − <span class="fr"><span class="n">v<sup>2</sup></span><span class="d">c<sup>2</sup></span></span></span></span></span> = γ m<sub>0</sub></div>
<p>Вычисляем фактор Лоренца при <span class="m">v = 0,9 c</span>:</p>
<div class="fb">γ = <span class="fr"><span class="n">1</span><span class="d"><span class="sq">1 − 0,9<sup>2</sup></span></span></span> = <span class="fr"><span class="n">1</span><span class="d"><span class="sq">1 − 0,81</span></span></span> = <span class="fr"><span class="n">1</span><span class="d"><span class="sq">0,19</span></span></span> ≈ 2,2942</div>
<p>Приращение массы <span class="m">Δm = m − m<sub>0</sub> = m<sub>0</sub>(γ − 1)</span>:</p>
<div class="fb">Δm ≈ 1,2942 · m<sub>0</sub></div>
<p>Подставляя <span class="m">m<sub>0</sub> = 6,6447·10<sup>−27</sup> кг</span>:</p>
<div class="fb">Δm ≈ 1,2942 · 6,6447·10<sup>−27</sup> ≈ 8,60·10<sup>−27</sup> кг</div>
<p>В атомных единицах массы: <span class="m">Δm ≈ 5,18 а.е.м.</span> Относительное увеличение: <span class="m"><span class="fr"><span class="n">Δm</span><span class="d">m<sub>0</sub></span></span> ≈ 129,4%</span> (масса возросла в <span class="m">2,294</span> раза).</p>
<p><i>Примечание:</i> в современной формулировке СТО инвариантная масса <span class="m">m<sub>0</sub></span> постоянна, а величина <span class="m">Δm c<sup>2</sup> = E<sub>k</sub> = (γ − 1)m<sub>0</sub>c<sup>2</sup></span> представляет собой релятивистскую кинетическую энергию.</p>

<div class="fig">
<svg viewBox="0 0 260 105" aria-label="Рост релятивистской массы">
  <line x1="28" y1="88" x2="245" y2="88" stroke="#fff" stroke-width="1.3"/>
  <line x1="28" y1="88" x2="28" y2="10" stroke="#fff" stroke-width="1.3"/>
  <text x="230" y="102" fill="#fff" font-size="10">v/c</text>
  <text x="4" y="18" fill="#fff" font-size="10">m/m<tspan baseline-shift="sub" font-size="7">0</tspan></text>
  <path d="M 28 70 Q 150 68 195 45 Q 214 34 224 12" fill="none" stroke="#fff" stroke-width="2"/>
  <line x1="28" y1="43" x2="198" y2="43" stroke="#888" stroke-dasharray="3,2"/>
  <line x1="198" y1="43" x2="198" y2="88" stroke="#888" stroke-dasharray="3,2"/>
  <circle cx="198" cy="43" r="3.5" fill="#fff"/>
  <text x="4" y="46" fill="#ddd" font-size="9">2,29</text>
  <text x="190" y="102" fill="#ddd" font-size="9">0,9</text>
</svg>
<div class="cap">m/m<sub>0</sub> = 1/√(1 − v²/c²): при v = 0,9c масса возрастает на 1,294 m<sub>0</sub></div>
</div>

<div class="ans"><b>Ответ:</b>
  <span class="ans-row">Δm ≈ 1,294 m<sub>0</sub> ≈ 8,60·10<sup>−27</sup> кг</span>
  <span class="ans-row">(≈ 5,18 а.е.м., или +129,4%)</span>
</div>`
  },
  {
    id: "p11",
    num: 11,
    variant: 11,
    title: "Модуль равнодействующей силы по закону движения",
    short: "m = 8 кг, x = 0,05t³, y = 0,3t², t = 4 с → найти F",
    statement: `Движение материальной точки массой <span class="m">m = 8 кг</span> происходит в горизонтальной плоскости <span class="m">Oxy</span> согласно уравнениям:<div class="fb">x = 0,05 t<sup>3</sup>, &nbsp; y = 0,3 t<sup>2</sup> &nbsp; (в метрах)</div>Определить модуль равнодействующей приложенных к точке сил в момент времени <span class="m">t = 4 с</span>.`,
    solution: `
<h4>Дано</h4>
<p><span class="m">m = 8 кг</span>; &nbsp; <span class="m">x(t) = 0,05 t<sup>3</sup></span>; &nbsp; <span class="m">y(t) = 0,3 t<sup>2</sup></span>; &nbsp; <span class="m">t = 4 с</span>.<br><b>Найти:</b> <span class="m">F</span>.</p>

<h4>1. Проекции скорости и ускорения</h4>
<p>Дифференцируем уравнения движения дважды по времени <span class="m">t</span>:</p>
<div class="fb">v<sub>x</sub> = <span class="dt">x</span> = 0,15 t<sup>2</sup>, &nbsp; a<sub>x</sub> = <span class="ddt">x</span> = 0,3 t</div>
<div class="fb">v<sub>y</sub> = <span class="dt">y</span> = 0,6 t, &nbsp; a<sub>y</sub> = <span class="ddt">y</span> = 0,6</div>
<p>В момент времени <span class="m">t = 4 с</span>:</p>
<div class="fb">a<sub>x</sub> = 0,3 · 4 = 1,2 м/с<sup>2</sup>, &nbsp; a<sub>y</sub> = 0,6 м/с<sup>2</sup></div>

<h4>2. Применение второго закона Ньютона</h4>
<p>В проекциях на оси координат <span class="m">m<span class="v">a</span> = <span class="v">F</span></span>:</p>
<div class="fb">F<sub>x</sub> = m a<sub>x</sub> = 8 · 1,2 = 9,6 Н</div>
<div class="fb">F<sub>y</sub> = m a<sub>y</sub> = 8 · 0,6 = 4,8 Н</div>

<h4>3. Модуль равнодействующей силы</h4>
<div class="fb">F = <span class="sq">F<sub>x</sub><sup>2</sup> + F<sub>y</sub><sup>2</sup></span> = <span class="sq">9,6<sup>2</sup> + 4,8<sup>2</sup></span></div>
<div class="fb">F = <span class="sq">92,16 + 23,04</span> = <span class="sq">115,2</span> ≈ 10,73 Н</div>

<div class="fig">
<svg viewBox="0 0 260 120" aria-label="Траектория и векторы сил">
  <line x1="28" y1="102" x2="245" y2="102" stroke="#fff" stroke-width="1.3"/>
  <line x1="28" y1="102" x2="28" y2="12" stroke="#fff" stroke-width="1.3"/>
  <text x="240" y="116" fill="#fff" font-size="11">x</text>
  <text x="14" y="20" fill="#fff" font-size="11">y</text>
  <path d="M 28 102 Q 65 70 155 42 Q 195 32 232 28" fill="none" stroke="#888" stroke-width="1.6"/>
  <circle cx="135" cy="50" r="3.5" fill="#fff"/>
  <!-- Fx, Fy, F -->
  <line x1="135" y1="50" x2="205" y2="50" stroke="#ddd" stroke-width="1.5"/>
  <text x="194" y="64" fill="#ddd" font-size="10">F<tspan baseline-shift="sub" font-size="7">x</tspan>=9,6Н</text>
  <line x1="135" y1="50" x2="135" y2="16" stroke="#ddd" stroke-width="1.5"/>
  <text x="88" y="26" fill="#ddd" font-size="10">F<tspan baseline-shift="sub" font-size="7">y</tspan>=4,8Н</text>
  <line x1="135" y1="50" x2="205" y2="16" stroke="#fff" stroke-width="2.2"/>
  <polygon points="208,14 199,15 203,22" fill="#fff"/>
  <text x="208" y="22" fill="#fff" font-size="10">F≈10,73Н</text>
  <line x1="205" y1="50" x2="205" y2="16" stroke="#555" stroke-dasharray="2,2"/>
  <line x1="135" y1="16" x2="205" y2="16" stroke="#555" stroke-dasharray="2,2"/>
</svg>
<div class="cap">Точка в момент t = 4 с (x = 3,2 м, y = 4,8 м) и равнодействующая F</div>
</div>

<div class="ans"><b>Ответ:</b>
  <span class="ans-row">F = 4,8<span class="sq">5</span> ≈ 10,73 Н &nbsp; (F<sub>x</sub> = 9,6 Н, F<sub>y</sub> = 4,8 Н)</span>
</div>`
  },
  {
    id: "p12",
    num: 12,
    variant: 12,
    title: "Конический маятник: скорость груза и натяжение нити",
    short: "m = 0,102 кг, l = 30 см, φ = 60° → найти v и T",
    statement: `Груз массой <span class="m">m = 0,102 кг</span>, подвешенный на нити длиной <span class="m">l = 30 см</span> в неподвижной точке <span class="m">O</span>, описывает окружность в горизонтальной плоскости. Нить составляет с вертикалью угол <span class="m">φ = 60°</span>. Определить скорость груза <span class="m">v</span> и натяжение нити <span class="m">T</span>.`,
    solution: `
<h4>Дано</h4>
<p><span class="m">m = 0,102 кг</span>; &nbsp; <span class="m">l = 0,30 м</span>; &nbsp; <span class="m">φ = 60°</span>; &nbsp; <span class="m">g = 9,8 м/с<sup>2</sup></span>.<br><b>Найти:</b> <span class="m">v</span>, <span class="m">T</span>.</p>

<div class="fig">
<svg viewBox="0 0 260 135" aria-label="Конический маятник">
  <line x1="115" y1="14" x2="145" y2="14" stroke="#fff" stroke-width="2"/>
  <circle cx="130" cy="14" r="2.5" fill="#fff"/>
  <text x="114" y="25" fill="#fff" font-size="10">O</text>
  <!-- вертикаль -->
  <line x1="130" y1="14" x2="130" y2="96" stroke="#777" stroke-dasharray="3,3"/>
  <!-- эллипс окружности -->
  <ellipse cx="130" cy="96" rx="68" ry="18" fill="none" stroke="#777" stroke-dasharray="4,3"/>
  <!-- нить l -->
  <line x1="130" y1="14" x2="62" y2="96" stroke="#fff" stroke-width="1.8"/>
  <text x="86" y="54" fill="#ddd" font-size="10">l</text>
  <!-- угол φ -->
  <path d="M 130 42 A 28 28 0 0 1 112 36" fill="none" stroke="#fff"/>
  <text x="115" y="52" fill="#fff" font-size="10">φ</text>
  <!-- груз -->
  <circle cx="62" cy="96" r="4" fill="#fff"/>
  <!-- сила T -->
  <line x1="62" y1="96" x2="90" y2="62" stroke="#fff" stroke-width="2.2"/>
  <polygon points="93,59 84,63 90,68" fill="#fff"/>
  <text x="72" y="68" fill="#fff" font-size="10">T</text>
  <!-- сила P=mg -->
  <line x1="62" y1="96" x2="62" y2="130" stroke="#fff" stroke-width="1.8"/>
  <polygon points="62,133 58,125 66,125" fill="#fff"/>
  <text x="42" y="126" fill="#fff" font-size="10">P</text>
  <!-- ось n к центру C -->
  <line x1="62" y1="96" x2="130" y2="96" stroke="#ddd" stroke-width="1.3"/>
  <circle cx="130" cy="96" r="2.2" fill="#ddd"/>
  <text x="135" y="100" fill="#ddd" font-size="10">C (R)</text>
  <text x="95" y="92" fill="#ccc" font-size="10">n</text>
</svg>
<div class="cap">Конический маятник в осях естественного трёхгранника (τ, n, b)</div>
</div>

<h4>1. Уравнения динамики в осях (τ, n, b)</h4>
<p>Выбираем естественный трёхгранник: ось <span class="m">n</span> — по нормали к центру окружности <span class="m">C</span>, ось <span class="m">b</span> — вертикально вверх, ось <span class="m">τ</span> — по касательной. Радиус окружности <span class="m">R = l sin φ</span>.</p>
<p>На груз действуют сила тяжести <span class="m">P = mg</span> и сила натяжения нити <span class="m">T</span>. Проецируем <span class="m">m<span class="v">a</span> = <span class="v">P</span> + <span class="v">T</span></span> на оси <span class="m">b</span> и <span class="m">n</span>:</p>
<div class="fb">b: &nbsp; 0 = T cos φ − mg &nbsp;⇒&nbsp; T = <span class="fr"><span class="n">mg</span><span class="d">cos φ</span></span></div>
<div class="fb">n: &nbsp; m<span class="fr"><span class="n">v<sup>2</sup></span><span class="d">R</span></span> = T sin φ = mg tg φ</div>

<h4>2. Вычисление натяжения T и скорости v</h4>
<div class="fb">T = <span class="fr"><span class="n">0,102 · 9,8</span><span class="d">cos 60°</span></span> = <span class="fr"><span class="n">1,00</span><span class="d">0,5</span></span> = 2,00 Н</div>
<p>Из второго уравнения с учётом <span class="m">R = l sin φ</span>:</p>
<div class="fb">v = <span class="sq">g R tg φ</span> = <span class="sq">g l sin φ tg φ</span></div>
<p>Так как <span class="m">sin 60° = <span class="fr"><span class="n"><span class="sq">3</span></span><span class="d">2</span></span></span>, <span class="m">tg 60° = <span class="sq">3</span></span>, то <span class="m">sin 60°·tg 60° = <span class="fr"><span class="n">3</span><span class="d">2</span></span> = 1,5</span>:</p>
<div class="fb">v = <span class="sq">9,8 · 0,30 · 1,5</span> = <span class="sq">4,41</span> = 2,10 м/с</div>
<p><i>(При g = 9,81 м/с²: T ≈ 2,00 Н, v ≈ 2,10 м/с.)</i></p>

<div class="ans"><b>Ответ:</b>
  <span class="ans-row">v = 2,10 м/с, &nbsp; T = 2,00 Н</span>
</div>`
  },
  {
    id: "p13",
    num: 13,
    variant: 13,
    title: "Движение точки под действием гармонической силы F = H sin(kt)",
    short: "Горизонтальная плоскость, m<span class='ddt'>x</span> = H sin(kt) → интегрирование ДУ",
    statement: `Материальная точка массы <span class="m">m</span> движется по гладкой горизонтальной плоскости вдоль оси <span class="m">Ox</span> под действием периодической силы <span class="m">F = H sin(kt)</span> (на точку действуют сила тяжести <span class="m"><span class="v">P</span></span>, реакция <span class="m"><span class="v">N</span></span> и движущая сила <span class="m"><span class="v">F</span></span>). Проинтегрировать уравнение движения <span class="m">m<span class="ddt">x</span> = H sin(kt)</span> и найти <span class="m">v<sub>x</sub>(t)</span> и <span class="m">x(t)</span>.`,
    solution: `
<h4>1. Дифференциальное уравнение и система 1-го порядка</h4>
<p>Проецируя второй закон Ньютона <span class="m">m<span class="v">a</span> = <span class="v">P</span> + <span class="v">N</span> + <span class="v">F</span></span> на ось <span class="m">Ox</span> (<span class="m">P<sub>x</sub> = N<sub>x</sub> = 0</span>), получаем:</p>
<div class="fb">m<span class="ddt">x</span> = H sin(kt) &nbsp;⇒&nbsp; <span class="ddt">x</span> = <span class="fr"><span class="n">H</span><span class="d">m</span></span> sin(kt)</div>
<p>Это уравнение второго порядка эквивалентно системе двух дифференциальных уравнений первого порядка:</p>
<div class="fb"><span class="fr"><span class="n">dx</span><span class="d">dt</span></span> = v<sub>x</sub>, &nbsp; <span class="fr"><span class="n">dv<sub>x</sub></span><span class="d">dt</span></span> = <span class="fr"><span class="n">H</span><span class="d">m</span></span> sin(kt)</div>

<h4>2. Первое интегрирование — закон скорости v<sub>x</sub>(t)</h4>
<p>Разделяем переменные и интегрируем второе уравнение:</p>
<div class="fb">v<sub>x</sub>(t) = ∫ <span class="fr"><span class="n">H</span><span class="d">m</span></span> sin(kt) dt = −<span class="fr"><span class="n">H</span><span class="d">mk</span></span> cos(kt) + C<sub>1</sub></div>
<p>Находим <span class="m">C<sub>1</sub></span> из начального условия при <span class="m">t = 0</span> (<span class="m">v<sub>x</sub>(0) = v<sub>0</sub></span>):</p>
<div class="fb">v<sub>0</sub> = −<span class="fr"><span class="n">H</span><span class="d">mk</span></span> + C<sub>1</sub> &nbsp;⇒&nbsp; C<sub>1</sub> = v<sub>0</sub> + <span class="fr"><span class="n">H</span><span class="d">mk</span></span></div>
<div class="fb">v<sub>x</sub>(t) = v<sub>0</sub> + <span class="fr"><span class="n">H</span><span class="d">mk</span></span>(1 − cos kt)</div>

<h4>3. Второе интегрирование — закон движения x(t)</h4>
<div class="fb">x(t) = ∫ <big>[</big>v<sub>0</sub> + <span class="fr"><span class="n">H</span><span class="d">mk</span></span>(1 − cos kt)<big>]</big> dt = <big>(</big>v<sub>0</sub> + <span class="fr"><span class="n">H</span><span class="d">mk</span></span><big>)</big>t − <span class="fr"><span class="n">H</span><span class="d">mk<sup>2</sup></span></span> sin(kt) + C<sub>2</sub></div>
<p>Из начального условия <span class="m">x(0) = x<sub>0</sub></span> следует <span class="m">C<sub>2</sub> = x<sub>0</sub></span>:</p>
<div class="fb">x(t) = x<sub>0</sub> + <big>(</big>v<sub>0</sub> + <span class="fr"><span class="n">H</span><span class="d">mk</span></span><big>)</big>t − <span class="fr"><span class="n">H</span><span class="d">mk<sup>2</sup></span></span> sin(kt)</div>
<p><b>Частный случай (покой в начале координат: <span class="m">x<sub>0</sub> = 0, v<sub>0</sub> = 0</span>):</b></p>
<div class="fb">v<sub>x</sub>(t) = <span class="fr"><span class="n">H</span><span class="d">mk</span></span>(1 − cos kt) ≥ 0, &nbsp; x(t) = <span class="fr"><span class="n">H</span><span class="d">mk</span></span>t − <span class="fr"><span class="n">H</span><span class="d">mk<sup>2</sup></span></span> sin(kt)</div>
<p>Точка движется в одну сторону (вдоль <span class="m">+Ox</span>) с пульсирующей скоростью, периодически останавливаясь при <span class="m">kt = 2πn</span>.</p>

<div class="fig">
<svg viewBox="0 0 260 115" aria-label="Схема сил и график скорости">
  <!-- левая часть: силы -->
  <line x1="12" y1="62" x2="112" y2="62" stroke="#fff" stroke-width="1.2"/>
  <circle cx="52" cy="62" r="3" fill="#fff"/>
  <line x1="52" y1="62" x2="52" y2="26" stroke="#fff" stroke-width="1.6"/>
  <polygon points="52,22 48,30 56,30" fill="#fff"/>
  <text x="58" y="34" fill="#fff" font-size="10">N</text>
  <line x1="52" y1="62" x2="52" y2="98" stroke="#fff" stroke-width="1.6"/>
  <polygon points="52,102 48,94 56,94" fill="#fff"/>
  <text x="58" y="98" fill="#fff" font-size="10">P</text>
  <line x1="52" y1="62" x2="94" y2="62" stroke="#fff" stroke-width="2"/>
  <polygon points="98,62 90,58 90,66" fill="#fff"/>
  <text x="86" y="54" fill="#fff" font-size="10">F</text>
  <text x="104" y="74" fill="#aaa" font-size="9.5">x</text>
  <!-- правая часть: v(t) -->
  <line x1="132" y1="92" x2="248" y2="92" stroke="#fff" stroke-width="1.2"/>
  <line x1="132" y1="92" x2="132" y2="18" stroke="#fff" stroke-width="1.2"/>
  <text x="242" y="105" fill="#fff" font-size="10">t</text>
  <text x="120" y="24" fill="#fff" font-size="10">v<tspan baseline-shift="sub" font-size="7">x</tspan></text>
  <path d="M 132 92 C 144 92, 152 34, 162 34 C 172 34, 180 92, 192 92 C 204 92, 212 34, 222 34 C 232 34, 240 92, 246 92" fill="none" stroke="#fff" stroke-width="1.8"/>
  <text x="150" y="25" fill="#ccc" font-size="9">2H/(mk)</text>
</svg>
<div class="cap">Схема сил на точке (слева) и пульсация скорости v<sub>x</sub>(t) при v<sub>0</sub>=0 (справа)</div>
</div>

<div class="ans"><b>Ответ:</b>
  <span class="ans-row">v<sub>x</sub>(t) = v<sub>0</sub> + <span class="fr"><span class="n">H</span><span class="d">mk</span></span>(1 − cos kt)</span>
  <span class="ans-row">x(t) = x<sub>0</sub> + <big>(</big>v<sub>0</sub> + <span class="fr"><span class="n">H</span><span class="d">mk</span></span><big>)</big>t − <span class="fr"><span class="n">H</span><span class="d">mk<sup>2</sup></span></span> sin kt</span>
</div>`
  },
  {
    id: "p14",
    num: 14,
    variant: 14,
    title: "Функция Лагранжа двойного плоского маятника",
    short: "Двойной маятник (l<sub>1</sub>, l<sub>2</sub>, m<sub>1</sub>, m<sub>2</sub>, φ<sub>1</sub>, φ<sub>2</sub>) в однородном поле тяжести",
    statement: `Найти функцию Лагранжа двойного плоского маятника (длины стержней <span class="m">l<sub>1</sub>, l<sub>2</sub></span>, массы <span class="m">m<sub>1</sub>, m<sub>2</sub></span>, углы с вертикалью <span class="m">φ<sub>1</sub>, φ<sub>2</sub></span>), находящегося в однородном поле тяжести <span class="m">g</span>.`,
    solution: `
<div class="fig">
<svg viewBox="0 0 260 140" aria-label="Двойной плоский маятник">
  <line x1="60" y1="14" x2="120" y2="14" stroke="#fff" stroke-width="2"/>
  <line x1="90" y1="14" x2="180" y2="14" stroke="#777" stroke-dasharray="3,2"/>
  <text x="184" y="18" fill="#ccc" font-size="10">x</text>
  <line x1="90" y1="14" x2="90" y2="132" stroke="#777" stroke-dasharray="3,2"/>
  <text x="76" y="132" fill="#ccc" font-size="10">y</text>
  <!-- первый стержень -->
  <line x1="90" y1="14" x2="126" y2="72" stroke="#fff" stroke-width="2"/>
  <circle cx="126" cy="72" r="4.5" fill="#fff"/>
  <text x="134" y="74" fill="#fff" font-size="10">m<tspan baseline-shift="sub" font-size="7">1</tspan></text>
  <text x="114" y="42" fill="#ddd" font-size="10">l<tspan baseline-shift="sub" font-size="7">1</tspan></text>
  <path d="M 90 42 A 28 28 0 0 0 105 38" fill="none" stroke="#fff"/>
  <text x="94" y="54" fill="#fff" font-size="10">φ<tspan baseline-shift="sub" font-size="7">1</tspan></text>
  <!-- вертикаль от m1 -->
  <line x1="126" y1="72" x2="126" y2="132" stroke="#666" stroke-dasharray="3,3"/>
  <!-- второй стержень -->
  <line x1="126" y1="72" x2="186" y2="118" stroke="#fff" stroke-width="2"/>
  <circle cx="186" cy="118" r="4.5" fill="#fff"/>
  <text x="194" y="122" fill="#fff" font-size="10">m<tspan baseline-shift="sub" font-size="7">2</tspan></text>
  <text x="160" y="92" fill="#ddd" font-size="10">l<tspan baseline-shift="sub" font-size="7">2</tspan></text>
  <path d="M 126 98 A 26 26 0 0 0 146 88" fill="none" stroke="#fff"/>
  <text x="134" y="109" fill="#fff" font-size="10">φ<tspan baseline-shift="sub" font-size="7">2</tspan></text>
</svg>
<div class="cap">Двойной плоский маятник (ось y направлена вертикально вниз)</div>
</div>

<h4>1. Выбор обобщённых координат</h4>
<p>Система имеет <span class="m">s = 2</span> степени свободы. В качестве обобщённых координат выбираем углы <span class="m">φ<sub>1</sub></span> и <span class="m">φ<sub>2</sub></span>. Начало координат поместим в точку подвеса, ось <span class="m">x</span> направим горизонтально, ось <span class="m">y</span> — вертикально вниз.</p>

<h4>2. Кинетическая и потенциальная энергии точки m<sub>1</sub></h4>
<div class="fb">x<sub>1</sub> = l<sub>1</sub> sin φ<sub>1</sub>, &nbsp; y<sub>1</sub> = l<sub>1</sub> cos φ<sub>1</sub></div>
<div class="fb">T<sub>1</sub> = <span class="fr"><span class="n">1</span><span class="d">2</span></span> m<sub>1</sub> l<sub>1</sub><sup>2</sup> <span class="dt">φ</span><sub>1</sub><sup>2</sup>, &nbsp; U<sub>1</sub> = −m<sub>1</sub> g y<sub>1</sub> = −m<sub>1</sub> g l<sub>1</sub> cos φ<sub>1</sub></div>

<h4>3. Кинетическая и потенциальная энергии точки m<sub>2</sub></h4>
<div class="fb">x<sub>2</sub> = l<sub>1</sub> sin φ<sub>1</sub> + l<sub>2</sub> sin φ<sub>2</sub>, &nbsp; y<sub>2</sub> = l<sub>1</sub> cos φ<sub>1</sub> + l<sub>2</sub> cos φ<sub>2</sub></div>
<p>Дифференцируем по времени:</p>
<div class="fb"><span class="dt">x</span><sub>2</sub> = l<sub>1</sub><span class="dt">φ</span><sub>1</sub> cos φ<sub>1</sub> + l<sub>2</sub><span class="dt">φ</span><sub>2</sub> cos φ<sub>2</sub></div>
<div class="fb"><span class="dt">y</span><sub>2</sub> = −l<sub>1</sub><span class="dt">φ</span><sub>1</sub> sin φ<sub>1</sub> − l<sub>2</sub><span class="dt">φ</span><sub>2</sub> sin φ<sub>2</sub></div>
<p>Возводим в квадрат и складываем, используя <span class="m">cos φ<sub>1</sub> cos φ<sub>2</sub> + sin φ<sub>1</sub> sin φ<sub>2</sub> = cos(φ<sub>1</sub> − φ<sub>2</sub>)</span>:</p>
<div class="fb">T<sub>2</sub> = <span class="fr"><span class="n">m<sub>2</sub></span><span class="d">2</span></span>(<span class="dt">x</span><sub>2</sub><sup>2</sup> + <span class="dt">y</span><sub>2</sub><sup>2</sup>) =<br>= <span class="fr"><span class="n">m<sub>2</sub></span><span class="d">2</span></span><big>[</big>l<sub>1</sub><sup>2</sup><span class="dt">φ</span><sub>1</sub><sup>2</sup> + l<sub>2</sub><sup>2</sup><span class="dt">φ</span><sub>2</sub><sup>2</sup> + 2l<sub>1</sub>l<sub>2</sub><span class="dt">φ</span><sub>1</sub><span class="dt">φ</span><sub>2</sub> cos(φ<sub>1</sub> − φ<sub>2</sub>)<big>]</big></div>
<div class="fb">U<sub>2</sub> = −m<sub>2</sub> g y<sub>2</sub> = −m<sub>2</sub> g (l<sub>1</sub> cos φ<sub>1</sub> + l<sub>2</sub> cos φ<sub>2</sub>)</div>

<h4>4. Функция Лагранжа L = (T<sub>1</sub> + T<sub>2</sub>) − (U<sub>1</sub> + U<sub>2</sub>)</h4>
<div class="fb">L = <span class="fr"><span class="n">m<sub>1</sub>+m<sub>2</sub></span><span class="d">2</span></span> l<sub>1</sub><sup>2</sup><span class="dt">φ</span><sub>1</sub><sup>2</sup> + <span class="fr"><span class="n">m<sub>2</sub></span><span class="d">2</span></span> l<sub>2</sub><sup>2</sup><span class="dt">φ</span><sub>2</sub><sup>2</sup> + m<sub>2</sub>l<sub>1</sub>l<sub>2</sub><span class="dt">φ</span><sub>1</sub><span class="dt">φ</span><sub>2</sub> cos(φ<sub>1</sub>−φ<sub>2</sub>) +<br>+ (m<sub>1</sub>+m<sub>2</sub>)gl<sub>1</sub> cos φ<sub>1</sub> + m<sub>2</sub>gl<sub>2</sub> cos φ<sub>2</sub></div>

<div class="ans"><b>Ответ:</b>
  <span class="ans-row">L = <span class="fr"><span class="n">m<sub>1</sub>+m<sub>2</sub></span><span class="d">2</span></span>l<sub>1</sub><sup>2</sup><span class="dt">φ</span><sub>1</sub><sup>2</sup> + <span class="fr"><span class="n">m<sub>2</sub></span><span class="d">2</span></span>l<sub>2</sub><sup>2</sup><span class="dt">φ</span><sub>2</sub><sup>2</sup> + m<sub>2</sub>l<sub>1</sub>l<sub>2</sub><span class="dt">φ</span><sub>1</sub><span class="dt">φ</span><sub>2</sub> cos(φ<sub>1</sub>−φ<sub>2</sub>) +</span>
  <span class="ans-row">+ (m<sub>1</sub>+m<sub>2</sub>)gl<sub>1</sub> cos φ<sub>1</sub> + m<sub>2</sub>gl<sub>2</sub> cos φ<sub>2</sub></span>
</div>`
  },
  {
    id: "p15",
    num: 15,
    variant: 15,
    title: "Функция Лагранжа маятника с подвижной точкой подвеса",
    short: "Масса m<sub>1</sub> движется по горизонтальной прямой x, к ней подвешен маятник (l, m<sub>2</sub>, φ)",
    statement: `Найти функцию Лагранжа плоского маятника, состоящего из материальной точки <span class="m">m<sub>2</sub></span>, подвешенной на стержне длины <span class="m">l</span> к точке массы <span class="m">m<sub>1</sub></span>, которая может свободно перемещаться по горизонтальной прямой (ось <span class="m">x</span>), в однородном поле тяжести <span class="m">g</span>.`,
    solution: `
<div class="fig">
<svg viewBox="0 0 260 130" aria-label="Маятник с подвижной точкой подвеса">
  <line x1="30" y1="30" x2="230" y2="30" stroke="#fff" stroke-width="1.8"/>
  <line x1="65" y1="12" x2="65" y2="112" stroke="#777" stroke-dasharray="3,3"/>
  <text x="95" y="22" fill="#ddd" font-size="11">x</text>
  <line x1="65" y1="25" x2="128" y2="25" stroke="#aaa" stroke-width="1"/>
  <!-- масса m1 -->
  <circle cx="130" cy="30" r="5" fill="#fff"/>
  <text x="136" y="22" fill="#fff" font-size="11">m<tspan baseline-shift="sub" font-size="7">1</tspan></text>
  <!-- вертикаль от m1 -->
  <line x1="130" y1="30" x2="130" y2="122" stroke="#666" stroke-dasharray="3,3"/>
  <!-- стержень l -->
  <line x1="130" y1="30" x2="188" y2="108" stroke="#fff" stroke-width="2"/>
  <text x="165" y="66" fill="#ddd" font-size="11">l</text>
  <!-- угол φ -->
  <path d="M 130 62 A 32 32 0 0 0 149 56" fill="none" stroke="#fff"/>
  <text x="135" y="75" fill="#fff" font-size="11">φ</text>
  <!-- масса m2 -->
  <circle cx="188" cy="108" r="5" fill="#fff"/>
  <text x="197" y="112" fill="#fff" font-size="11">m<tspan baseline-shift="sub" font-size="7">2</tspan></text>
</svg>
<div class="cap">Плоский маятник (m<sub>2</sub>, l) на подвижной массе m<sub>1</sub> (координаты x и φ)</div>
</div>

<h4>1. Обобщённые координаты</h4>
<p>Система имеет <span class="m">s = 2</span> степени свободы. Выбираем обобщённые координаты: горизонтальное смещение <span class="m">x</span> массы <span class="m">m<sub>1</sub></span> и угол отклонения <span class="m">φ</span> нити от вертикали. Ось <span class="m">y</span> направляем вертикально вниз.</p>

<h4>2. Координаты и скорости обеих точек</h4>
<p>Для точки <span class="m">m<sub>1</sub></span>:</p>
<div class="fb">x<sub>1</sub> = x, &nbsp; y<sub>1</sub> = 0 &nbsp;⇒&nbsp; T<sub>1</sub> = <span class="fr"><span class="n">1</span><span class="d">2</span></span> m<sub>1</sub> <span class="dt">x</span><sup>2</sup>, &nbsp; U<sub>1</sub> = 0</div>
<p>Для точки <span class="m">m<sub>2</sub></span>:</p>
<div class="fb">x<sub>2</sub> = x + l sin φ, &nbsp; y<sub>2</sub> = l cos φ</div>
<p>Дифференцируем по времени:</p>
<div class="fb"><span class="dt">x</span><sub>2</sub> = <span class="dt">x</span> + l<span class="dt">φ</span> cos φ, &nbsp; <span class="dt">y</span><sub>2</sub> = −l<span class="dt">φ</span> sin φ</div>
<p>Квадрат скорости второй точки:</p>
<div class="fb"><span class="dt">x</span><sub>2</sub><sup>2</sup> + <span class="dt">y</span><sub>2</sub><sup>2</sup> = <span class="dt">x</span><sup>2</sup> + 2l<span class="dt">x</span><span class="dt">φ</span> cos φ + l<sup>2</sup><span class="dt">φ</span><sup>2</sup>(cos<sup>2</sup>φ + sin<sup>2</sup>φ) = <span class="dt">x</span><sup>2</sup> + l<sup>2</sup><span class="dt">φ</span><sup>2</sup> + 2l<span class="dt">x</span><span class="dt">φ</span> cos φ</div>

<h4>3. Кинетическая, потенциальная энергии и лагранжиан</h4>
<div class="fb">T = T<sub>1</sub> + T<sub>2</sub> = <span class="fr"><span class="n">m<sub>1</sub>+m<sub>2</sub></span><span class="d">2</span></span><span class="dt">x</span><sup>2</sup> + <span class="fr"><span class="n">m<sub>2</sub></span><span class="d">2</span></span>l<sup>2</sup><span class="dt">φ</span><sup>2</sup> + m<sub>2</sub>l<span class="dt">x</span><span class="dt">φ</span> cos φ</div>
<div class="fb">U = −m<sub>2</sub> g y<sub>2</sub> = −m<sub>2</sub> g l cos φ</div>
<div class="fb">L = <span class="fr"><span class="n">m<sub>1</sub>+m<sub>2</sub></span><span class="d">2</span></span><span class="dt">x</span><sup>2</sup> + <span class="fr"><span class="n">m<sub>2</sub></span><span class="d">2</span></span>l<sup>2</sup><span class="dt">φ</span><sup>2</sup> +<br>+ m<sub>2</sub>l<span class="dt">x</span><span class="dt">φ</span> cos φ + m<sub>2</sub>gl cos φ</div>
<p><i>Примечание:</i> координата <span class="m">x</span> циклическая, следовательно сохраняется горизонтальный импульс <span class="m">p<sub>x</sub> = (m<sub>1</sub>+m<sub>2</sub>)<span class="dt">x</span> + m<sub>2</sub>l<span class="dt">φ</span> cos φ = const</span>.</p>

<div class="ans"><b>Ответ:</b>
  <span class="ans-row">L = <span class="fr"><span class="n">m<sub>1</sub>+m<sub>2</sub></span><span class="d">2</span></span><span class="dt">x</span><sup>2</sup> + <span class="fr"><span class="n">m<sub>2</sub></span><span class="d">2</span></span>l<sup>2</sup><span class="dt">φ</span><sup>2</sup> + m<sub>2</sub>l<span class="dt">x</span><span class="dt">φ</span> cos φ + m<sub>2</sub>gl cos φ</span>
</div>`
  },
  {
    id: "p16",
    num: 16,
    variant: 16,
    title: "Исключение движения центра инерции системы (M и n частиц m)",
    short: "Массы M и n·m (μ = M + nm) → сведение к задаче о n частицах",
    statement: `Система состоит из одной частицы массой <span class="m">M</span> и <span class="m">n</span> частиц с одинаковыми массами <span class="m">m</span> (полная масса <span class="m">μ = M + nm</span>). Исключить движение центра инерции и свести задачу к задаче о движении <span class="m">n</span> частиц.`,
    solution: `
<div class="fig">
<svg viewBox="0 0 260 110" aria-label="Исключение центра инерции">
  <circle cx="72" cy="65" r="7" fill="#fff"/>
  <text x="58" y="88" fill="#fff" font-size="11">M (r<tspan baseline-shift="sub" font-size="7">0</tspan>)</text>
  <circle cx="110" cy="58" r="3" fill="#000" stroke="#fff" stroke-width="1.6"/>
  <text x="104" y="47" fill="#fff" font-size="10">R (Ц)</text>
  <circle cx="176" cy="28" r="4" fill="#fff"/>
  <text x="184" y="30" fill="#ddd" font-size="10">m (r<tspan baseline-shift="sub" font-size="7">1</tspan>)</text>
  <circle cx="212" cy="62" r="4" fill="#fff"/>
  <text x="219" y="65" fill="#ddd" font-size="10">m (r<tspan baseline-shift="sub" font-size="7">2</tspan>)</text>
  <circle cx="182" cy="92" r="4" fill="#fff"/>
  <text x="190" y="96" fill="#ddd" font-size="10">m (r<tspan baseline-shift="sub" font-size="7">n</tspan>)</text>
  <line x1="78" y1="62" x2="172" y2="30" stroke="#fff" stroke-width="1.3"/>
  <line x1="79" y1="65" x2="208" y2="62" stroke="#ddd" stroke-width="1.3"/>
  <line x1="78" y1="68" x2="178" y2="91" stroke="#bbb" stroke-width="1.3"/>
  <text x="128" y="37" fill="#fff" font-size="10">ρ<tspan baseline-shift="sub" font-size="7">1</tspan></text>
  <text x="150" y="59" fill="#ddd" font-size="10">ρ<tspan baseline-shift="sub" font-size="7">2</tspan></text>
  <text x="128" y="88" fill="#bbb" font-size="10">ρ<tspan baseline-shift="sub" font-size="7">n</tspan></text>
</svg>
<div class="cap">Относительные радиус-векторы ρ<sub>a</sub> = r<sub>a</sub> − r<sub>0</sub> от частицы M к частицам m</div>
</div>

<h4>1. Введение координат центра инерции и относительных координат</h4>
<p>Пусть <span class="m"><span class="v">r</span><sub>0</sub></span> — радиус-вектор частицы массы <span class="m">M</span>, а <span class="m"><span class="v">r</span><sub>a</sub></span> (<span class="m">a = 1,…,n</span>) — радиус-векторы частиц массы <span class="m">m</span>. Введём радиус-вектор центра инерции <span class="m"><span class="v">R</span></span> и <span class="m">n</span> относительных векторов <span class="m"><span class="v">ρ</span><sub>a</sub></span>:</p>
<div class="fb"><span class="v">R</span> = <span class="fr"><span class="n">M<span class="v">r</span><sub>0</sub> + m∑<span class="v">r</span><sub>a</sub></span><span class="d">μ</span></span>, &nbsp; <span class="v">ρ</span><sub>a</sub> = <span class="v">r</span><sub>a</sub> − <span class="v">r</span><sub>0</sub> &nbsp; (a = 1,…,n)</div>
<p>Выразим исходные координаты через <span class="m"><span class="v">R</span></span> и <span class="m"><span class="v">ρ</span><sub>a</sub></span>. Подставляя <span class="m"><span class="v">r</span><sub>a</sub> = <span class="v">r</span><sub>0</sub> + <span class="v">ρ</span><sub>a</sub></span> в <span class="m"><span class="v">R</span></span>:</p>
<div class="fb">μ<span class="v">R</span> = (M + nm)<span class="v">r</span><sub>0</sub> + m∑<span class="v">ρ</span><sub>a</sub> = μ<span class="v">r</span><sub>0</sub> + m∑<span class="v">ρ</span><sub>a</sub></div>
<p>Отсюда (в системе центра инерции полагаем <span class="m"><span class="v">R</span> = 0, <span class="dt"><span class="v">R</span></span> = 0</span>):</p>
<div class="fb"><span class="v">r</span><sub>0</sub> = −<span class="fr"><span class="n">m</span><span class="d">μ</span></span> ∑<sub>a</sub><span class="v">ρ</span><sub>a</sub>, &nbsp; <span class="v">r</span><sub>a</sub> = <span class="v">ρ</span><sub>a</sub> − <span class="fr"><span class="n">m</span><span class="d">μ</span></span> ∑<sub>b</sub><span class="v">ρ</span><sub>b</sub></div>

<h4>2. Вычисление кинетической энергии в Ц-системе</h4>
<p>Обозначим <span class="m"><span class="v">S</span> = ∑<sub>a=1</sub><sup>n</sup> <span class="dt"><span class="v">ρ</span></span><sub>a</sub></span>. Тогда <span class="m"><span class="dt"><span class="v">r</span></span><sub>0</sub> = −<span class="fr"><span class="n">m</span><span class="d">μ</span></span><span class="v">S</span></span>, <span class="m"><span class="dt"><span class="v">r</span></span><sub>a</sub> = <span class="dt"><span class="v">ρ</span></span><sub>a</sub> − <span class="fr"><span class="n">m</span><span class="d">μ</span></span><span class="v">S</span></span>. Подставляем в <span class="m">T = <span class="fr"><span class="n">M</span><span class="d">2</span></span><span class="dt"><span class="v">r</span></span><sub>0</sub><sup>2</sup> + <span class="fr"><span class="n">m</span><span class="d">2</span></span>∑<span class="dt"><span class="v">r</span></span><sub>a</sub><sup>2</sup></span>:</p>
<div class="fb">T = <span class="fr"><span class="n">M m<sup>2</sup></span><span class="d">2μ<sup>2</sup></span></span><span class="v">S</span><sup>2</sup> + <span class="fr"><span class="n">m</span><span class="d">2</span></span>∑<span class="dt"><span class="v">ρ</span></span><sub>a</sub><sup>2</sup> − <span class="fr"><span class="n">m<sup>2</sup></span><span class="d">μ</span></span><span class="v">S</span><sup>2</sup> + <span class="fr"><span class="n">n m<sup>3</sup></span><span class="d">2μ<sup>2</sup></span></span><span class="v">S</span><sup>2</sup></div>
<p>Объединяем члены с <span class="m"><span class="v">S</span><sup>2</sup></span>, учитывая <span class="m">M + nm = μ</span>:</p>
<div class="fb"><span class="fr"><span class="n">(M + nm)m<sup>2</sup></span><span class="d">2μ<sup>2</sup></span></span> − <span class="fr"><span class="n">m<sup>2</sup></span><span class="d">μ</span></span> = <span class="fr"><span class="n">m<sup>2</sup></span><span class="d">2μ</span></span> − <span class="fr"><span class="n">m<sup>2</sup></span><span class="d">μ</span></span> = −<span class="fr"><span class="n">m<sup>2</sup></span><span class="d">2μ</span></span></div>

<h4>3. Итоговый лагранжиан системы из n частиц</h4>
<div class="fb">L = <span class="fr"><span class="n">m</span><span class="d">2</span></span> <span class="opb"><span class="hi">n</span><span class="sy">∑</span><span class="lo">a=1</span></span> <span class="dt"><span class="v">ρ</span></span><sub>a</sub><sup>2</sup> − <span class="fr"><span class="n">m<sup>2</sup></span><span class="d">2μ</span></span><big>(</big><span class="opb"><span class="hi">n</span><span class="sy">∑</span><span class="lo">a=1</span></span> <span class="dt"><span class="v">ρ</span></span><sub>a</sub><big>)</big><sup>2</sup> − U(<span class="v">ρ</span><sub>1</sub>,…,<span class="v">ρ</span><sub>n</sub>)</div>
<p><i>Проверка при <span class="m">n = 1</span>:</i> <span class="m">T = <span class="fr"><span class="n">m</span><span class="d">2</span></span><big>(</big>1 − <span class="fr"><span class="n">m</span><span class="d">M+m</span></span><big>)</big><span class="dt"><span class="v">ρ</span></span><sup>2</sup> = <span class="fr"><span class="n">1</span><span class="d">2</span></span><span class="fr"><span class="n">mM</span><span class="d">M+m</span></span><span class="dt"><span class="v">ρ</span></span><sup>2</sup></span> — точная формула приведённой массы!</p>

<div class="ans"><b>Ответ:</b>
  <span class="ans-row">L = <span class="fr"><span class="n">m</span><span class="d">2</span></span><span class="opb"><span class="hi">n</span><span class="sy">∑</span><span class="lo">a=1</span></span><span class="dt"><span class="v">ρ</span></span><sub>a</sub><sup>2</sup> − <span class="fr"><span class="n">m<sup>2</sup></span><span class="d">2μ</span></span><big>(</big><span class="opb"><span class="hi">n</span><span class="sy">∑</span><span class="lo">a=1</span></span><span class="dt"><span class="v">ρ</span></span><sub>a</sub><big>)</big><sup>2</sup> − U(<span class="v">ρ</span><sub>1</sub>,…,<span class="v">ρ</span><sub>n</sub>)</span>
  <span class="ans-row">где <span class="v">ρ</span><sub>a</sub> = <span class="v">r</span><sub>a</sub> − <span class="v">r</span><sub>0</sub></span>
</div>`
  },
  {
    id: "p17",
    num: 17,
    variant: 17,
    title: "Траектория луча на экране осциллографа",
    short: "U_y = a sin ωt, U_x = b cos 2ωt (в условии 6 cos 2ωt) → парабола",
    statement: `На вертикально и горизонтально отклоняющие пластины осциллографа поданы напряжения:<div class="fb">U<sub>y</sub> = a sin ωt, &nbsp; U<sub>x</sub> = b cos 2ωt</div><i>(Примечание: в условии варианта стоит опечатка «6» вместо буквы «b» — ниже приведено общее решение и значение при b = 6.)</i> Определить траекторию луча <span class="m">U<sub>x</sub>(U<sub>y</sub>)</span> на экране осциллографа.`,
    solution: `
<h4>1. Исключение параметра времени t</h4>
<p>Выразим тригонометрические функции из обоих уравнений:</p>
<div class="fb">sin ωt = <span class="fr"><span class="n">U<sub>y</sub></span><span class="d">a</span></span> &nbsp; (1), &nbsp; cos 2ωt = <span class="fr"><span class="n">U<sub>x</sub></span><span class="d">b</span></span> &nbsp; (2)</div>

<h4>2. Использование формулы двойного угла</h4>
<p>Применим тождество <span class="m">cos 2ωt = cos<sup>2</sup>ωt − sin<sup>2</sup>ωt = 1 − 2 sin<sup>2</sup>ωt</span> и подставим (1) в (2):</p>
<div class="fb"><span class="fr"><span class="n">U<sub>x</sub></span><span class="d">b</span></span> = 1 − 2 sin<sup>2</sup>ωt = 1 − 2<span class="fr"><span class="n">U<sub>y</sub><sup>2</sup></span><span class="d">a<sup>2</sup></span></span></div>
<p>Выражая <span class="m">U<sub>x</sub></span> явно (уравнение параболы):</p>
<div class="fb">U<sub>x</sub> = b<big>(</big>1 − <span class="fr"><span class="n">2U<sub>y</sub><sup>2</sup></span><span class="d">a<sup>2</sup></span></span><big>)</big></div>
<p>При <span class="m">b = 6</span>: <span class="m">U<sub>x</sub> = 6<big>(</big>1 − <span class="fr"><span class="n">2U<sub>y</sub><sup>2</sup></span><span class="d">a<sup>2</sup></span></span><big>)</big></span>. Поскольку <span class="m">|sin ωt| ≤ 1</span>, луч вычерчивает ограниченную <b>дугу параболы</b> в пределах <span class="m">−a ≤ U<sub>y</sub> ≤ a</span> и <span class="m">−b ≤ U<sub>x</sub> ≤ b</span> (фигура Лиссажу при отношении частот 2:1).</p>

<div class="fig">
<svg viewBox="0 0 260 125" aria-label="Траектория луча осциллографа">
  <line x1="25" y1="62" x2="245" y2="62" stroke="#888" stroke-width="1.2"/>
  <line x1="130" y1="115" x2="130" y2="10" stroke="#888" stroke-width="1.2"/>
  <text x="235" y="76" fill="#fff" font-size="10">U<tspan baseline-shift="sub" font-size="7">x</tspan></text>
  <text x="136" y="18" fill="#fff" font-size="10">U<tspan baseline-shift="sub" font-size="7">y</tspan></text>
  <!-- границы [-b, b] x [-a, a] -->
  <rect x="60" y="22" width="140" height="80" fill="none" stroke="#444" stroke-dasharray="3,3"/>
  <!-- парабола Ux = b(1 - 2(Uy/a)^2): вершины (b,0)=(200,62), концы (-b, ±a)=(60,22) и (60,102) -->
  <path d="M 60 22 Q 340 62 60 102" fill="none" stroke="#fff" stroke-width="2.2"/>
  <circle cx="200" cy="62" r="3" fill="#fff"/>
  <circle cx="60" cy="22" r="3" fill="#fff"/>
  <circle cx="60" cy="102" r="3" fill="#fff"/>
  <text x="204" y="56" fill="#ddd" font-size="9.5">+b</text>
  <text x="42" y="57" fill="#ddd" font-size="9.5">−b</text>
  <text x="135" y="30" fill="#ddd" font-size="9.5">+a</text>
  <text x="135" y="110" fill="#ddd" font-size="9.5">−a</text>
</svg>
<div class="cap">Дуга параболы U<sub>x</sub> = b(1 − 2U<sub>y</sub>²/a²) при |U<sub>y</sub>| ≤ a</div>
</div>

<div class="ans"><b>Ответ:</b> дуга параболы (<span class="m">|U<sub>y</sub>| ≤ a</span>):
  <span class="ans-row">U<sub>x</sub> = b<big>(</big>1 − <span class="fr"><span class="n">2U<sub>y</sub><sup>2</sup></span><span class="d">a<sup>2</sup></span></span><big>)</big> &nbsp; (при b = 6: U<sub>x</sub> = 6 − <span class="fr"><span class="n">12U<sub>y</sub><sup>2</sup></span><span class="d">a<sup>2</sup></span></span>)</span>
</div>`
  },
  {
    id: "p18",
    num: 18,
    variant: 18,
    title: "Период малых колебаний однородного стержня",
    short: "Физический маятник: l = 60 см, a = 15 см → теорема Штейнера, найти T",
    statement: `Тонкий однородный стержень длиной <span class="m">l = 60 см</span> может свободно вращаться вокруг горизонтальной оси, отстоящей на расстоянии <span class="m">a = 15 см</span> от его середины. Определить период малых колебаний <span class="m">T</span> стержня.`,
    solution: `
<h4>Дано</h4>
<p><span class="m">l = 60 см = 0,6 м</span>; &nbsp; <span class="m">a = 15 см = 0,15 м</span>; &nbsp; <span class="m">g = 9,8 м/с<sup>2</sup></span>.<br><b>Найти:</b> <span class="m">T</span>.</p>

<div class="fig">
<svg viewBox="0 0 260 85" aria-label="Физический маятник — стержень">
  <rect x="30" y="24" width="200" height="18" fill="none" stroke="#fff" stroke-width="1.8"/>
  <circle cx="80" cy="33" r="3" fill="#fff"/>
  <text x="74" y="18" fill="#fff" font-size="11">O</text>
  <circle cx="130" cy="33" r="3" fill="#fff"/>
  <text x="125" y="18" fill="#fff" font-size="11">C</text>
  <!-- размер a -->
  <line x1="80" y1="42" x2="80" y2="62" stroke="#888"/>
  <line x1="130" y1="42" x2="130" y2="62" stroke="#888"/>
  <line x1="80" y1="56" x2="130" y2="56" stroke="#fff" stroke-width="1.2"/>
  <text x="97" y="53" fill="#fff" font-size="10">a=15см</text>
  <!-- размер l -->
  <line x1="30" y1="74" x2="230" y2="74" stroke="#aaa" stroke-width="1"/>
  <text x="115" y="71" fill="#ccc" font-size="10">l = 60 см</text>
</svg>
<div class="cap">Тонкий однородный стержень: ось подвеса O и центр масс C</div>
</div>

<h4>1. Формула периода физического маятника</h4>
<p>Стержень является физическим маятником, период малых колебаний которого:</p>
<div class="fb">T = 2π <span class="sq"><span class="fr"><span class="n">I</span><span class="d">mga</span></span></span></div>
<p>где <span class="m">I</span> — момент инерции относительно оси подвеса <span class="m">O</span>.</p>

<h4>2. Момент инерции по теореме Штейнера</h4>
<p>Момент инерции тонкого стержня относительно оси через центр масс <span class="m">C</span> равен <span class="m">I<sub>0</sub> = <span class="fr"><span class="n">ml<sup>2</sup></span><span class="d">12</span></span></span>. По теореме Гюйгенса–Штейнера:</p>
<div class="fb">I = I<sub>0</sub> + ma<sup>2</sup> = <span class="fr"><span class="n">ml<sup>2</sup></span><span class="d">12</span></span> + ma<sup>2</sup> = m<span class="fr"><span class="n">l<sup>2</sup> + 12a<sup>2</sup></span><span class="d">12</span></span></div>

<h4>3. Подстановка и расчёт</h4>
<div class="fb">T = 2π <span class="sq"><span class="fr"><span class="n">l<sup>2</sup> + 12a<sup>2</sup></span><span class="d">12ga</span></span></span></div>
<div class="fb">T = 2 · 3,1416 <span class="sq"><span class="fr"><span class="n">0,6<sup>2</sup> + 12 · 0,15<sup>2</sup></span><span class="d">12 · 9,8 · 0,15</span></span></span></div>
<div class="fb">T = 6,283 <span class="sq"><span class="fr"><span class="n">0,36 + 0,27</span><span class="d">17,64</span></span></span> = 6,283 <span class="sq">0,03571</span> ≈ 1,19 с</div>

<div class="ans"><b>Ответ:</b>
  <span class="ans-row">T ≈ 1,19 с</span>
</div>`
  },
  {
    id: "p19",
    num: 19,
    variant: 19,
    title: "Затухающие колебания маятника: β, λ и уравнение x(t)",
    short: "A<sub>1</sub> = 20 см, A<sub>10</sub> = 1 см, N = 10, T = 5 с → найти β, λ, x(t)",
    statement: `Начальная амплитуда колебаний механического маятника <span class="m">A<sub>1</sub> = 20 см</span>, амплитуда после <span class="m">10</span> полных колебаний равна <span class="m">A<sub>10</sub> = 1 см</span>. Определить логарифмический декремент затухания <span class="m">λ</span> и коэффициент затухания <span class="m">β</span>, если период колебаний <span class="m">T = 5 с</span>. Записать уравнение колебаний <span class="m">x(t)</span>.`,
    solution: `
<h4>Дано</h4>
<p><span class="m">A<sub>1</sub> = 0,20 м</span>; &nbsp; <span class="m">A<sub>10</sub> = 0,01 м</span>; &nbsp; <span class="m">N = 10</span>; &nbsp; <span class="m">T = 5 с</span>.<br><b>Найти:</b> <span class="m">β</span>, <span class="m">λ</span>, <span class="m">x(t)</span>.</p>

<h4>1. Коэффициент затухания β</h4>
<p>Амплитуда затухающих колебаний убывает по закону <span class="m">A(t) = A<sub>1</sub> e<sup>−βt</sup></span>. За <span class="m">N</span> периодов проходит время <span class="m">t = NT = 50 с</span>:</p>
<div class="fb">A<sub>10</sub> = A<sub>1</sub> e<sup>−βNT</sup> &nbsp;⇒&nbsp; <span class="fr"><span class="n">A<sub>1</sub></span><span class="d">A<sub>10</sub></span></span> = e<sup>βNT</sup></div>
<p>Логарифмируем обе части:</p>
<div class="fb">β = <span class="fr"><span class="n">1</span><span class="d">NT</span></span> ln<span class="fr"><span class="n">A<sub>1</sub></span><span class="d">A<sub>10</sub></span></span> = <span class="fr"><span class="n">1</span><span class="d">10 · 5</span></span> ln<span class="fr"><span class="n">20</span><span class="d">1</span></span> = <span class="fr"><span class="n">2,9957</span><span class="d">50</span></span> ≈ 0,0599 с<sup>−1</sup></div>

<h4>2. Логарифмический декремент затухания λ</h4>
<div class="fb">λ = βT = <span class="fr"><span class="n">1</span><span class="d">N</span></span> ln<span class="fr"><span class="n">A<sub>1</sub></span><span class="d">A<sub>10</sub></span></span> = 0,0599 · 5 ≈ 0,2996 ≈ 0,30</div>

<h4>3. Уравнение колебаний x(t)</h4>
<p>Циклическая частота затухающих колебаний (начальная фаза <span class="m">φ<sub>0</sub> = 0</span>, т. к. при <span class="m">t = 0</span> отклонение максимально):</p>
<div class="fb">ω = <span class="sq">ω<sub>0</sub><sup>2</sup> − β<sup>2</sup></span> = <span class="fr"><span class="n">2π</span><span class="d">T</span></span> = <span class="fr"><span class="n">2π</span><span class="d">5</span></span> = 0,4π с<sup>−1</sup></div>
<div class="fb">x(t) = A<sub>1</sub> e<sup>−βt</sup> cos(ωt) = 0,2 e<sup>−0,0599 t</sup> cos(0,4π t) &nbsp; (м)</div>

<div class="fig">
<svg viewBox="0 0 260 110" aria-label="Затухание маятника за 10 периодов">
  <line x1="22" y1="58" x2="248" y2="58" stroke="#777" stroke-width="1"/>
  <line x1="22" y1="104" x2="22" y2="10" stroke="#fff" stroke-width="1.3"/>
  <text x="236" y="72" fill="#fff" font-size="10">t, с</text>
  <text x="6" y="18" fill="#fff" font-size="10">x</text>
  <!-- огибающие -->
  <path d="M 22 14 Q 90 48 232 56" fill="none" stroke="#888" stroke-dasharray="3,2"/>
  <path d="M 22 102 Q 90 68 232 60" fill="none" stroke="#888" stroke-dasharray="3,2"/>
  <!-- 10 циклов -->
  <path d="M 22 14 L 32 93 L 43 26 L 53 84 L 64 34 L 74 77 L 85 40 L 95 72 L 106 44 L 116 69 L 127 48 L 137 66 L 148 50 L 158 64 L 169 52 L 179 62 L 190 54 L 200 61 L 211 55 L 221 60 L 232 56" fill="none" stroke="#fff" stroke-width="1.5"/>
  <text x="26" y="16" fill="#ddd" font-size="9">20см</text>
  <text x="206" y="48" fill="#ddd" font-size="9">1см (50с)</text>
</svg>
<div class="cap">Спад амплитуды с 20 см до 1 см за 10 периодов (t = 50 с)</div>
</div>

<div class="ans"><b>Ответ:</b>
  <span class="ans-row">β ≈ 0,0599 с<sup>−1</sup>, &nbsp; λ ≈ 0,30</span>
  <span class="ans-row">x(t) = 0,2 e<sup>−0,0599 t</sup> cos(0,4π t) &nbsp; (м)</span>
</div>`
  },
  {
    id: "p20",
    num: 20,
    variant: 20,
    title: "Время и число колебаний для уменьшения амплитуды в 20 раз",
    short: "ν = 50 Гц, λ = 0,01, A<sub>0</sub>/A = 20 → найти время t и число N",
    statement: `Логарифмический декремент затухания колебаний, имеющих частоту <span class="m">ν = 50 Гц</span>, равен <span class="m">λ = 0,01</span>. Определить: 1) время <span class="m">t</span>, за которое амплитуда уменьшится в <span class="m">20</span> раз; 2) число полных колебаний <span class="m">N</span> за это время.`,
    solution: `
<h4>Дано</h4>
<p><span class="m">ν = 50 Гц</span>; &nbsp; <span class="m">λ = 0,01</span>; &nbsp; <span class="m"><span class="fr"><span class="n">A<sub>0</sub></span><span class="d">A</span></span> = 20</span>.<br><b>Найти:</b> <span class="m">t</span>, <span class="m">N</span>.</p>

<h4>1. Период T и коэффициент затухания β</h4>
<p>Находим период колебаний <span class="m">T</span> и связываем <span class="m">λ</span> с коэффициентом затухания <span class="m">β</span>:</p>
<div class="fb">T = <span class="fr"><span class="n">1</span><span class="d">ν</span></span> = <span class="fr"><span class="n">1</span><span class="d">50</span></span> = 0,02 с</div>
<div class="fb">λ = βT &nbsp;⇒&nbsp; β = <span class="fr"><span class="n">λ</span><span class="d">T</span></span> = λν = 0,01 · 50 = 0,5 с<sup>−1</sup></div>

<h4>2. Время уменьшения амплитуды в 20 раз</h4>
<p>Из закона убывания амплитуды <span class="m">A = A<sub>0</sub> e<sup>−βt</sup></span>:</p>
<div class="fb"><span class="fr"><span class="n">A<sub>0</sub></span><span class="d">A</span></span> = e<sup>βt</sup> &nbsp;⇒&nbsp; βt = ln<span class="fr"><span class="n">A<sub>0</sub></span><span class="d">A</span></span></div>
<div class="fb">t = <span class="fr"><span class="n">1</span><span class="d">β</span></span> ln<span class="fr"><span class="n">A<sub>0</sub></span><span class="d">A</span></span> = <span class="fr"><span class="n">ln 20</span><span class="d">0,5</span></span> = <span class="fr"><span class="n">2,9957</span><span class="d">0,5</span></span> ≈ 5,99 с ≈ 6,0 с</div>

<h4>3. Число полных колебаний N</h4>
<div class="fb">N = <span class="fr"><span class="n">t</span><span class="d">T</span></span> = νt = <span class="fr"><span class="n">1</span><span class="d">λ</span></span> ln<span class="fr"><span class="n">A<sub>0</sub></span><span class="d">A</span></span> = <span class="fr"><span class="n">2,9957</span><span class="d">0,01</span></span> ≈ 299,6 ≈ 300</div>

<div class="fig">
<svg viewBox="0 0 260 105" aria-label="Убывание амплитуды в 20 раз">
  <line x1="28" y1="88" x2="245" y2="88" stroke="#fff" stroke-width="1.3"/>
  <line x1="28" y1="88" x2="28" y2="12" stroke="#fff" stroke-width="1.3"/>
  <text x="234" y="102" fill="#fff" font-size="10">t, с</text>
  <text x="4" y="20" fill="#fff" font-size="9.5">A/A<tspan baseline-shift="sub" font-size="7">0</tspan></text>
  <path d="M 28 18 Q 75 72 208 84 L 240 86" fill="none" stroke="#fff" stroke-width="2"/>
  <line x1="28" y1="84" x2="208" y2="84" stroke="#888" stroke-dasharray="3,2"/>
  <line x1="208" y1="84" x2="208" y2="88" stroke="#888"/>
  <circle cx="208" cy="84" r="3.2" fill="#fff"/>
  <text x="148" y="76" fill="#fff" font-size="9.5">t ≈ 6 с (0,05 A<tspan baseline-shift="sub" font-size="7">0</tspan>)</text>
  <text x="6" y="22" fill="#ccc" font-size="9">1</text>
</svg>
<div class="cap">Экспоненциальное убывание огибающей A(t)/A<sub>0</sub> = e<sup>−0,5t</sup></div>
</div>

<div class="ans"><b>Ответ:</b>
  <span class="ans-row">1) t ≈ 5,99 с ≈ 6 с; &nbsp; 2) N ≈ 300 колебаний</span>
</div>`
  }
];
