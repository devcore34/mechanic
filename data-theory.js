// Теоретические вопросы (20 уникальных тем из 20 вариантов, ФГУ, 3 курс)
window.THEORY_DATA = [
  {
    id: "t1",
    num: 1,
    variants: [1, 11],
    title: "Роль теоретической механики. Степени свободы. Обобщённые координаты. Принцип наименьшего действия",
    short: "Степени свободы, обобщ. координаты, принцип Гамильтона",
    body: `
<h4>1. Роль теоретической механики и понятие материальной точки</h4>
<p><b>Теоретическая (классическая) механика</b> — фундаментальный раздел физики, созданный трудами Галилея, Ньютона, Эйлера, Лагранжа, Гамильтона и Якоби. Именно в курсе теоретической механики впервые вводятся понятия, применяемые во всех разделах теоретической физики: формализмы Лагранжа и Гамильтона, интеграл действия, принцип наименьшего действия, интегралы движения, движение в полях, теория рассеяния и малых колебаний.</p>
<p><b>Материальная точка</b> — тело, линейными размерами которого в условиях данной задачи можно пренебречь (например, планета при движении вокруг Солнца, но не при суточном вращении). Положение задаётся радиус-вектором <span class="m"><span class="v">r</span>(x, y, z)</span>, скорость <span class="m"><span class="v">v</span> = <span class="dt"><span class="v">r</span></span></span>, ускорение <span class="m"><span class="v">a</span> = <span class="ddt"><span class="v">r</span></span></span>.</p>

<h4>2. Число степеней свободы</h4>
<p><b>Число степеней свободы</b> <span class="m">s</span> — наименьшее число независимых величин, однозначно определяющих положение системы в пространстве:</p>
<ul>
  <li>Свободная материальная точка: <span class="m">s = 3</span>; система из <span class="m">N</span> свободных точек: <span class="m">s = 3N</span>.</li>
  <li>При наличии <span class="m">k</span> независимых голономных связей <span class="m">f<sub>α</sub>(<span class="v">r</span><sub>1</sub>,…,<span class="v">r</span><sub>N</sub>,t) = 0</span>:</li>
</ul>
<div class="fb">s = 3N − k</div>
<p>Пример: твёрдое тело в пространстве имеет <span class="m">s = 6</span> (3 координаты центра масс + 3 угла); плоский маятник — <span class="m">s = 1</span>.</p>

<h4>3. Обобщённые координаты и скорости</h4>
<p><b>Обобщённые координаты</b> <span class="m">q<sub>1</sub>, q<sub>2</sub>, …, q<sub>s</sub></span> — любые <span class="m">s</span> независимых величин, полностью задающих положение системы; <b>обобщённые скорости</b> — их производные <span class="m"><span class="dt">q</span><sub>i</sub> = <span class="fr"><span class="n">dq<sub>i</sub></span><span class="d">dt</span></span></span>:</p>
<div class="fb"><span class="v">r</span><sub>a</sub> = <span class="v">r</span><sub>a</sub>(q<sub>1</sub>, q<sub>2</sub>, …, q<sub>s</sub>, t), &nbsp; a = 1,…,N</div>
<p>Одни лишь координаты <span class="m">q</span> не определяют механического состояния; одновременное задание всех <span class="m">q</span> и <span class="m"><span class="dt">q</span></span> однозначно определяет ускорения <span class="m"><span class="ddt">q</span></span> и дальнейшее движение. Общее решение системы <span class="m">s</span> уравнений движения 2-го порядка содержит <span class="m">2s</span> произвольных постоянных (находятся из начальных <span class="m">q(0)</span> и <span class="m"><span class="dt">q</span>(0)</span>).</p>

<h4>4. Принцип наименьшего действия (принцип Гамильтона)</h4>
<p>Каждая механическая система характеризуется <b>функцией Лагранжа</b> <span class="m">L(q, <span class="dt">q</span>, t)</span>. Движение системы из заданного положения <span class="m">q<sup>(1)</sup></span> в момент <span class="m">t<sub>1</sub></span> в заданное положение <span class="m">q<sup>(2)</sup></span> в момент <span class="m">t<sub>2</sub></span> происходит так, что функционал <b>действия</b>:</p>
<div class="fb">S = <span class="opb"><span class="hi">t<sub>2</sub></span><span class="sy">∫</span><span class="lo">t<sub>1</sub></span></span> L(q, <span class="dt">q</span>, t) dt</div>
<p>принимает стационарное (для малых интервалов — минимальное) значение, т. е. его первая вариация равна нулю:</p>
<div class="fb">δS = δ<span class="opb"><span class="hi">t<sub>2</sub></span><span class="sy">∫</span><span class="lo">t<sub>1</sub></span></span> L(q, <span class="dt">q</span>, t) dt = 0, &nbsp; δq(t<sub>1</sub>) = δq(t<sub>2</sub>) = 0</div>

<div class="fig">
<svg viewBox="0 0 260 130" aria-label="Принцип Гамильтона">
  <line x1="25" y1="110" x2="245" y2="110" stroke="#fff" stroke-width="1.3"/>
  <line x1="25" y1="110" x2="25" y2="12" stroke="#fff" stroke-width="1.3"/>
  <text x="242" y="124" fill="#fff" font-size="11">t</text>
  <text x="12" y="20" fill="#fff" font-size="11">q</text>
  <line x1="55" y1="110" x2="55" y2="80" stroke="#666" stroke-dasharray="3,3"/>
  <line x1="215" y1="110" x2="215" y2="35" stroke="#666" stroke-dasharray="3,3"/>
  <text x="50" y="124" fill="#ccc" font-size="10">t<tspan baseline-shift="sub" font-size="7">1</tspan></text>
  <text x="210" y="124" fill="#ccc" font-size="10">t<tspan baseline-shift="sub" font-size="7">2</tspan></text>
  <path d="M 55 80 Q 135 55 215 35" fill="none" stroke="#fff" stroke-width="2"/>
  <path d="M 55 80 Q 130 15 215 35" fill="none" stroke="#aaa" stroke-width="1.4" stroke-dasharray="4,3"/>
  <line x1="135" y1="56" x2="135" y2="36" stroke="#fff" stroke-width="1"/>
  <text x="140" y="48" fill="#ddd" font-size="10">δq(t)</text>
  <text x="115" y="78" fill="#fff" font-size="10">q(t) — истинная</text>
  <text x="85" y="22" fill="#bbb" font-size="10">q(t)+δq(t)</text>
  <circle cx="55" cy="80" r="3" fill="#fff"/>
  <circle cx="215" cy="35" r="3" fill="#fff"/>
</svg>
<div class="cap">Истинная q(t) и варьированная траектории при δq(t<sub>1</sub>)=δq(t<sub>2</sub>)=0</div>
</div>

<p><b>Свойства функции Лагранжа:</b></p>
<ul>
  <li><b>Аддитивность:</b> для невзаимодействующих систем <span class="m">L = L<sub>A</sub> + L<sub>B</sub></span>.</li>
  <li><b>Неоднозначность:</b> прибавление полной производной по времени <span class="m">L' = L + <span class="fr"><span class="n">df(q,t)</span><span class="d">dt</span></span></span> не меняет уравнений движения (меняет <span class="m">S</span> на константу, вариация которой равна 0).</li>
</ul>`
  },
  {
    id: "t2",
    num: 2,
    variants: [2, 12],
    title: "Функция Лагранжа. Уравнения Лагранжа. Принцип относительности Галилея",
    short: "Вывод уравнений Эйлера–Лагранжа и принцип относительности",
    body: `
<h4>1. Функция Лагранжа</h4>
<p><b>Функция Лагранжа (лагранжиан)</b> <span class="m">L(q, <span class="dt">q</span>, t)</span> — скалярная функция обобщённых координат, обобщённых скоростей и времени, полностью задающая динамику голономной системы. Для консервативных систем:</p>
<div class="fb">L = T − U</div>
<p>где <span class="m">T</span> — кинетическая, <span class="m">U</span> — потенциальная энергия системы.</p>

<h4>2. Вывод уравнений Лагранжа (Эйлера–Лагранжа)</h4>
<p>Варьируем действие <span class="m">S = ∫<sub>t<sub>1</sub></sub><sup>t<sub>2</sub></sup> L(q, <span class="dt">q</span>, t) dt</span> при закреплённых концах <span class="m">δq<sub>i</sub>(t<sub>1</sub>) = δq<sub>i</sub>(t<sub>2</sub>) = 0</span>:</p>
<div class="fb">δS = <span class="opb"><span class="hi">t<sub>2</sub></span><span class="sy">∫</span><span class="lo">t<sub>1</sub></span></span> <span class="opb"><span class="hi">s</span><span class="sy">∑</span><span class="lo">i=1</span></span> <big>(</big><span class="fr"><span class="n">∂L</span><span class="d">∂q<sub>i</sub></span></span>δq<sub>i</sub> + <span class="fr"><span class="n">∂L</span><span class="d">∂<span class="dt">q</span><sub>i</sub></span></span>δ<span class="dt">q</span><sub>i</sub><big>)</big> dt = 0</div>
<p>Учитывая <span class="m">δ<span class="dt">q</span><sub>i</sub> = <span class="fr"><span class="n">d(δq<sub>i</sub>)</span><span class="d">dt</span></span></span>, интегрируем второй член по частям:</p>
<div class="fb">δS = <big>[</big>∑<span class="fr"><span class="n">∂L</span><span class="d">∂<span class="dt">q</span><sub>i</sub></span></span>δq<sub>i</sub><span class="opb"><span class="hi">t<sub>2</sub></span><span class="sy">]</span><span class="lo">t<sub>1</sub></span></span> + <span class="opb"><span class="hi">t<sub>2</sub></span><span class="sy">∫</span><span class="lo">t<sub>1</sub></span></span> ∑<big>(</big><span class="fr"><span class="n">∂L</span><span class="d">∂q<sub>i</sub></span></span> − <span class="fr"><span class="n">d</span><span class="d">dt</span></span><span class="fr"><span class="n">∂L</span><span class="d">∂<span class="dt">q</span><sub>i</sub></span></span><big>)</big>δq<sub>i</sub> dt = 0</div>
<p>Внеинтегральный член обращается в 0 из-за граничных условий. Ввиду произвольности и независимости <span class="m">δq<sub>i</sub>(t)</span> получаем <b>уравнения Лагранжа</b> (система <span class="m">s</span> ОДУ второго порядка):</p>
<div class="fb"><span class="fr"><span class="n">d</span><span class="d">dt</span></span><big>(</big><span class="fr"><span class="n">∂L</span><span class="d">∂<span class="dt">q</span><sub>i</sub></span></span><big>)</big> − <span class="fr"><span class="n">∂L</span><span class="d">∂q<sub>i</sub></span></span> = 0, &nbsp; i = 1, 2, …, s</div>
<p>Величина <span class="m">p<sub>i</sub> = <span class="fr"><span class="n">∂L</span><span class="d">∂<span class="dt">q</span><sub>i</sub></span></span></span> — обобщённый импульс, <span class="m">Q<sub>i</sub> = <span class="fr"><span class="n">∂L</span><span class="d">∂q<sub>i</sub></span></span></span> — обобщённая сила.</p>

<h4>3. Принцип относительности Галилея</h4>
<p><b>Инерциальная система отсчёта (ИСО)</b> — система, в которой пространство однородно и изотропно, а время однородно. Всякая система, движущаяся относительно ИСО равномерно и прямолинейно со скоростью <span class="m"><span class="v">V</span> = const</span>, также является инерциальной.</p>
<p><b>Принцип относительности Галилея:</b> законы механики (уравнения движения) инвариантны относительно перехода из одной ИСО в другую. Никакими механическими опытами внутри замкнутой системы нельзя отличить покой от равномерного прямолинейного движения.</p>
<p><b>Преобразования Галилея</b> (время в классической механике абсолютно, <span class="m">t = t'</span>):</p>
<div class="fb"><span class="v">r</span> = <span class="v">r</span>' + <span class="v">V</span>t, &nbsp; t = t', &nbsp; <span class="v">v</span> = <span class="v">v</span>' + <span class="v">V</span></div>
<p><b>Инвариантность уравнений Лагранжа:</b> при переходе к новой ИСО функция Лагранжа может измениться лишь на полную производную по времени <span class="m"><span class="fr"><span class="n">df(<span class="v">r</span>, t)</span><span class="d">dt</span></span></span>, что оставляет уравнения движения неизменными.</p>`
  },
  {
    id: "t3",
    num: 3,
    variants: [3, 13],
    title: "Функция Лагранжа свободной материальной точки",
    short: "Вывод L = mv²/2 из свойств пространства-времени и Галилея",
    body: `
<h4>1. Следствия симметрий пространства и времени</h4>
<p>Рассмотрим свободную материальную точку в инерциальной системе отсчёта (ИСО). В общем случае <span class="m">L = L(<span class="v">r</span>, <span class="v">v</span>, t)</span>.</p>
<ul>
  <li><b>Однородность пространства:</b> свойства замкнутой системы не зависят от сдвига в пространстве ⇒ <span class="m">L</span> не зависит от <span class="m"><span class="v">r</span></span>.</li>
  <li><b>Однородность времени:</b> свойства не зависят от выбора начала отсчёта времени ⇒ <span class="m">L</span> не зависит явно от <span class="m">t</span>.</li>
  <li><b>Изотропность пространства:</b> свойства не зависят от направления движения ⇒ <span class="m">L</span> зависит только от модуля скорости, т. е. от её квадрата <span class="m">v<sup>2</sup></span>:</li>
</ul>
<div class="fb">L = L(v<sup>2</sup>)</div>
<p>Из уравнения Лагранжа <span class="m"><span class="fr"><span class="n">d</span><span class="d">dt</span></span>(<span class="fr"><span class="n">∂L</span><span class="d">∂<span class="v">v</span></span></span>) = 0</span> сразу следует <span class="m"><span class="v">v</span> = const</span> — <b>закон инерции</b> (первый закон Ньютона).</p>

<h4>2. Вывод вида L(v²) из принципа относительности Галилея</h4>
<p>Перейдём в другую ИСО <span class="m">K'</span>, движущуюся относительно <span class="m">K</span> с бесконечно малой скоростью <span class="m"><span class="v">ε</span></span>. Тогда <span class="m"><span class="v">v</span>' = <span class="v">v</span> + <span class="v">ε</span></span>. Разложим <span class="m">L' = L(v'<sup>2</sup>)</span> в ряд Тейлора с точностью до первого порядка по <span class="m"><span class="v">ε</span></span>:</p>
<div class="fb">L' = L(v<sup>2</sup> + 2<span class="v">v</span>·<span class="v">ε</span> + ε<sup>2</sup>) ≈ L(v<sup>2</sup>) + <span class="fr"><span class="n">∂L</span><span class="d">∂(v<sup>2</sup>)</span></span> · 2<span class="v">v</span>·<span class="v">ε</span></div>
<p>По принципу относительности Галилея разность <span class="m">L' − L</span> должна быть полной производной по времени от некоторой функции координат и времени <span class="m"><span class="fr"><span class="n">df(<span class="v">r</span>, t)</span><span class="d">dt</span></span> = <span class="fr"><span class="n">∂f</span><span class="d">∂<span class="v">r</span></span></span>·<span class="v">v</span> + <span class="fr"><span class="n">∂f</span><span class="d">∂t</span></span></span>.</p>
<p>Поскольку <span class="m"><span class="fr"><span class="n">df</span><span class="d">dt</span></span></span> линейна по скорости <span class="m"><span class="v">v</span></span>, коэффициент <span class="m"><span class="fr"><span class="n">∂L</span><span class="d">∂(v<sup>2</sup>)</span></span></span> не может зависеть от скорости — это постоянная величина! Обозначим её <span class="m"><span class="fr"><span class="n">m</span><span class="d">2</span></span></span>:</p>
<div class="fb"><span class="fr"><span class="n">∂L</span><span class="d">∂(v<sup>2</sup>)</span></span> = <span class="fr"><span class="n">m</span><span class="d">2</span></span> = const &nbsp;⇒&nbsp; L = <span class="fr"><span class="n">mv<sup>2</sup></span><span class="d">2</span></span></div>

<h4>3. Проверка для конечной скорости V и свойства массы</h4>
<p>При конечном преобразовании <span class="m"><span class="v">v</span>' = <span class="v">v</span> + <span class="v">V</span></span>:</p>
<div class="fb">L' = <span class="fr"><span class="n">m</span><span class="d">2</span></span>(<span class="v">v</span> + <span class="v">V</span>)<sup>2</sup> = <span class="fr"><span class="n">mv<sup>2</sup></span><span class="d">2</span></span> + <span class="fr"><span class="n">d</span><span class="d">dt</span></span><big>(</big>m<span class="v">r</span>·<span class="v">V</span> + <span class="fr"><span class="n">mV<sup>2</sup></span><span class="d">2</span></span>t<big>)</big></div>
<p>Дополнительный член — точная полная производная по времени, следовательно уравнения движения строго инвариантны.</p>
<ul>
  <li><b>Положительность массы (<span class="m">m &gt; 0</span>):</b> если бы <span class="m">m &lt; 0</span>, действие <span class="m">S = ∫ <span class="fr"><span class="n">mv<sup>2</sup></span><span class="d">2</span></span> dt</span> можно было бы сделать сколь угодно большим по модулю отрицательным (быстро удаляясь и возвращаясь), и минимума не существовало бы.</li>
  <li><b>Аддитивность и масштаб:</b> для невзаимодействующих частиц <span class="m">L = ∑ <span class="fr"><span class="n">m<sub>a</sub>v<sub>a</sub><sup>2</sup></span><span class="d">2</span></span></span>. Умножение <span class="m">L</span> на константу лишь меняет единицу массы, оставляя физические отношения масс неизменными.</li>
</ul>

<h4>4. Функция Лагранжа в различных системах координат</h4>
<p>Так как <span class="m">v<sup>2</sup> = <big>(</big><span class="fr"><span class="n">dl</span><span class="d">dt</span></span><big>)</big><sup>2</sup></span>, для записи <span class="m">L</span> достаточно выразить квадрат элемента дуги <span class="m">dl<sup>2</sup></span>:</p>
<ul>
  <li><b>Декартовы</b> (<span class="m">dl<sup>2</sup> = dx<sup>2</sup> + dy<sup>2</sup> + dz<sup>2</sup></span>):
    <div class="fb">L = <span class="fr"><span class="n">m</span><span class="d">2</span></span>(<span class="dt">x</span><sup>2</sup> + <span class="dt">y</span><sup>2</sup> + <span class="dt">z</span><sup>2</sup>)</div>
  </li>
  <li><b>Цилиндрические</b> (<span class="m">dl<sup>2</sup> = dr<sup>2</sup> + r<sup>2</sup>dφ<sup>2</sup> + dz<sup>2</sup></span>):
    <div class="fb">L = <span class="fr"><span class="n">m</span><span class="d">2</span></span>(<span class="dt">r</span><sup>2</sup> + r<sup>2</sup><span class="dt">φ</span><sup>2</sup> + <span class="dt">z</span><sup>2</sup>)</div>
  </li>
  <li><b>Сферические</b> (<span class="m">dl<sup>2</sup> = dr<sup>2</sup> + r<sup>2</sup>dθ<sup>2</sup> + r<sup>2</sup>sin<sup>2</sup>θ dφ<sup>2</sup></span>):
    <div class="fb">L = <span class="fr"><span class="n">m</span><span class="d">2</span></span>(<span class="dt">r</span><sup>2</sup> + r<sup>2</sup><span class="dt">θ</span><sup>2</sup> + r<sup>2</sup>sin<sup>2</sup>θ <span class="dt">φ</span><sup>2</sup>)</div>
  </li>
</ul>`
  },
  {
    id: "t4",
    num: 4,
    variants: [4, 14],
    title: "Функция Лагранжа системы материальных точек",
    short: "Замкнутые системы, взаимодействие, обобщённые координаты и связи",
    body: `
<h4>1. Замкнутая система взаимодействующих частиц</h4>
<p>Для системы невзаимодействующих точек в силу аддитивности <span class="m">L = ∑<sub>a</sub> <span class="fr"><span class="n">m<sub>a</sub>v<sub>a</sub><sup>2</sup></span><span class="d">2</span></span></span>. Если частицы взаимодействуют друг с другом (замкнутая система), к этой сумме добавляется функция координат всех частиц, взятая со знаком минус — <b>потенциальная энергия</b> <span class="m">U(<span class="v">r</span><sub>1</sub>, <span class="v">r</span><sub>2</sub>, …, <span class="v">r</span><sub>N</sub>)</span>:</p>
<div class="fb">L = T − U = <span class="opb"><span class="hi">N</span><span class="sy">∑</span><span class="lo">a=1</span></span> <span class="fr"><span class="n">m<sub>a</sub>v<sub>a</sub><sup>2</sup></span><span class="d">2</span></span> − U(<span class="v">r</span><sub>1</sub>, …, <span class="v">r</span><sub>N</sub>)</div>
<p>В классической механике взаимодействия распространяются <b>мгновенно</b> (это неизбежное следствие абсолютности времени и принципа относительности Галилея: конечная скорость взаимодействия менялась бы при переходе между ИСО). Поэтому <span class="m">U</span> зависит только от координат в один и тот же момент времени (в замкнутой системе — лишь от <span class="m"><span class="v">r</span><sub>a</sub> − <span class="v">r</span><sub>b</sub></span>) и определена с точностью до постоянной (обычно <span class="m">U → 0</span> на бесконечности). Замена <span class="m">t → −t</span> не меняет <span class="m">L</span> ⇒ время <b>изотропно</b>, а механические движения <b>обратимы</b>.</p>

<h4>2. Уравнения Ньютона из лагранжиана</h4>
<p>Подставляя <span class="m">L = T − U</span> в уравнения Лагранжа в декартовых координатах:</p>
<div class="fb"><span class="fr"><span class="n">d</span><span class="d">dt</span></span><big>(</big><span class="fr"><span class="n">∂L</span><span class="d">∂<span class="v">v</span><sub>a</sub></span></span><big>)</big> = <span class="fr"><span class="n">∂L</span><span class="d">∂<span class="v">r</span><sub>a</sub></span></span> &nbsp;⇒&nbsp; m<sub>a</sub><span class="fr"><span class="n">d<span class="v">v</span><sub>a</sub></span><span class="d">dt</span></span> = −<span class="fr"><span class="n">∂U</span><span class="d">∂<span class="v">r</span><sub>a</sub></span></span> = <span class="v">F</span><sub>a</sub></div>
<p>где <span class="m"><span class="v">F</span><sub>a</sub> = −∇<sub>a</sub>U</span> — сила, действующая на <span class="m">a</span>-ю частицу.</p>

<h4>3. Система во внешнем поле</h4>
<p>Если незамкнутая система <span class="m">A</span> взаимодействует с системой <span class="m">B</span>, совершающей заданное движение <span class="m">q<sub>B</sub>(t)</span> (внешнее поле), то в <span class="m">L<sub>A+B</sub></span> член <span class="m">T<sub>B</sub>(t)</span> опускается как полная производная по времени, а <span class="m">U</span> может зависеть от <span class="m">t</span> явно:</p>
<div class="fb">L = <span class="opb"><span class="hi">N</span><span class="sy">∑</span><span class="lo">a=1</span></span> <span class="fr"><span class="n">m<sub>a</sub>v<sub>a</sub><sup>2</sup></span><span class="d">2</span></span> − U(<span class="v">r</span><sub>1</sub>, …, <span class="v">r</span><sub>N</sub>, t)</div>
<p>Для частицы в <b>однородном внешнем поле</b> (<span class="m"><span class="v">F</span> = const</span>): <span class="m">U(<span class="v">r</span>) = −<span class="v">F</span>·<span class="v">r</span></span>.</p>

<h4>4. Обобщённые координаты и механические связи</h4>
<p>При наличии идеальных голономных связей (стержни, нити, шарниры без трения и пренебрежимо малой массы) число степеней свободы уменьшается (<span class="m">s &lt; 3N</span>). Переходя к обобщённым координатам <span class="m"><span class="v">r</span><sub>a</sub> = <span class="v">r</span><sub>a</sub>(q<sub>1</sub>,…,q<sub>s</sub>)</span>, получаем кинетическую энергию как квадратичную форму скоростей:</p>
<div class="fb">L = <span class="fr"><span class="n">1</span><span class="d">2</span></span> <span class="opb"><span class="hi">s</span><span class="sy">∑</span><span class="lo">i,k=1</span></span> a<sub>ik</sub>(q) <span class="dt">q</span><sub>i</sub><span class="dt">q</span><sub>k</sub> − U(q)</div>
<p>где <span class="m">a<sub>ik</sub>(q) = ∑<sub>a</sub> m<sub>a</sub> <span class="fr"><span class="n">∂<span class="v">r</span><sub>a</sub></span><span class="d">∂q<sub>i</sub></span></span>·<span class="fr"><span class="n">∂<span class="v">r</span><sub>a</sub></span><span class="d">∂q<sub>k</sub></span></span></span> — симметричные функции координат.</p>`
  },
  {
    id: "t5",
    num: 5,
    variants: [5, 15],
    title: "Законы сохранения. Энергия и импульс",
    short: "Однородность времени → энергия; однородность пространства → импульс",
    body: `
<h4>1. Интегралы движения и теорема Нётер</h4>
<p><b>Интегралы движения</b> — функции координат и скоростей, остающиеся постоянными во время движения. В замкнутой системе 7 аддитивных интегралов движения (энергия, 3 компоненты импульса, 3 компоненты момента импульса) напрямую вытекают из симметрий пространства-времени.</p>

<h4>2. Закон сохранения энергии (однородность времени)</h4>
<p>Для замкнутой системы (или системы в постоянном внешнем поле) время однородно, поэтому <span class="m">L</span> не зависит явно от времени: <span class="m"><span class="fr"><span class="n">∂L</span><span class="d">∂t</span></span> = 0</span>. Вычислим полную производную <span class="m"><span class="fr"><span class="n">dL</span><span class="d">dt</span></span></span>:</p>
<div class="fb"><span class="fr"><span class="n">dL</span><span class="d">dt</span></span> = ∑<sub>i</sub><span class="fr"><span class="n">∂L</span><span class="d">∂q<sub>i</sub></span></span><span class="dt">q</span><sub>i</sub> + ∑<sub>i</sub><span class="fr"><span class="n">∂L</span><span class="d">∂<span class="dt">q</span><sub>i</sub></span></span><span class="ddt">q</span><sub>i</sub></div>
<p>Заменяя <span class="m"><span class="fr"><span class="n">∂L</span><span class="d">∂q<sub>i</sub></span></span> = <span class="fr"><span class="n">d</span><span class="d">dt</span></span><big>(</big><span class="fr"><span class="n">∂L</span><span class="d">∂<span class="dt">q</span><sub>i</sub></span></span><big>)</big></span> по уравнениям Лагранжа:</p>
<div class="fb"><span class="fr"><span class="n">dL</span><span class="d">dt</span></span> = <span class="fr"><span class="n">d</span><span class="d">dt</span></span><big>(</big>∑<sub>i</sub><span class="dt">q</span><sub>i</sub><span class="fr"><span class="n">∂L</span><span class="d">∂<span class="dt">q</span><sub>i</sub></span></span><big>)</big> &nbsp;⇒&nbsp; <span class="fr"><span class="n">d</span><span class="d">dt</span></span><big>(</big>∑<sub>i</sub><span class="dt">q</span><sub>i</sub><span class="fr"><span class="n">∂L</span><span class="d">∂<span class="dt">q</span><sub>i</sub></span></span> − L<big>)</big> = 0</div>
<p>Сохраняющаяся величина — <b>полная энергия системы</b>:</p>
<div class="fb">E = ∑<sub>i</sub><span class="dt">q</span><sub>i</sub><span class="fr"><span class="n">∂L</span><span class="d">∂<span class="dt">q</span><sub>i</sub></span></span> − L = const</div>
<p>Если <span class="m">T</span> — однородная квадратичная функция <span class="m"><span class="dt">q</span><sub>i</sub></span> (по теореме Эйлера об однородных функциях <span class="m">∑<span class="dt">q</span><sub>i</sub><span class="fr"><span class="n">∂T</span><span class="d">∂<span class="dt">q</span><sub>i</sub></span></span> = 2T</span>), то:</p>
<div class="fb">E = 2T − (T − U) = T + U = const</div>

<h4>3. Закон сохранения импульса (однородность пространства)</h4>
<p>Вследствие однородности пространства параллельный перенос замкнутой системы как целого <span class="m"><span class="v">r</span><sub>a</sub> → <span class="v">r</span><sub>a</sub> + <span class="v">ε</span></span> (при <span class="m"><span class="v">v</span><sub>a</sub> = const</span>) не меняет <span class="m">L</span>:</p>
<div class="fb">δL = ∑<sub>a</sub><span class="fr"><span class="n">∂L</span><span class="d">∂<span class="v">r</span><sub>a</sub></span></span>·<span class="v">ε</span> = <span class="v">ε</span>·∑<sub>a</sub><span class="fr"><span class="n">∂L</span><span class="d">∂<span class="v">r</span><sub>a</sub></span></span> = 0</div>
<p>Ввиду произвольности <span class="m"><span class="v">ε</span></span> имеем <span class="m">∑<sub>a</sub> <span class="fr"><span class="n">∂L</span><span class="d">∂<span class="v">r</span><sub>a</sub></span></span> = 0</span>. Из уравнений Лагранжа <span class="m"><span class="fr"><span class="n">∂L</span><span class="d">∂<span class="v">r</span><sub>a</sub></span></span> = <span class="fr"><span class="n">d</span><span class="d">dt</span></span><big>(</big><span class="fr"><span class="n">∂L</span><span class="d">∂<span class="v">v</span><sub>a</sub></span></span><big>)</big></span>:</p>
<div class="fb"><span class="fr"><span class="n">d</span><span class="d">dt</span></span>∑<sub>a</sub><span class="fr"><span class="n">∂L</span><span class="d">∂<span class="v">v</span><sub>a</sub></span></span> = 0 &nbsp;⇒&nbsp; <span class="v">P</span> = ∑<sub>a</sub><span class="v">p</span><sub>a</sub> = ∑<sub>a</sub>m<sub>a</sub><span class="v">v</span><sub>a</sub> = const</div>
<p><b>Третий закон Ньютона</b> как следствие однородности: <span class="m">∑<sub>a</sub> <span class="v">F</span><sub>a</sub> = 0</span>; для двух частиц <span class="m"><span class="v">F</span><sub>12</sub> = −<span class="v">F</span><sub>21</sub></span>. Если внешнее поле однородно вдоль оси <span class="m">z</span> (<span class="m"><span class="fr"><span class="n">∂U</span><span class="d">∂z</span></span> = 0</span>), сохраняется проекция <span class="m">P<sub>z</sub></span>.</p>`
  },
  {
    id: "t6",
    num: 6,
    variants: [6, 16],
    title: "Законы сохранения. Центр инерции и момент импульса",
    short: "Центр масс (Ц-система), изотропность пространства → момент импульса",
    body: `
<h4>1. Центр инерции (центр масс)</h4>
<p>При переходе между ИСО (<span class="m"><span class="v">v</span><sub>a</sub> = <span class="v">v</span><sub>a</sub>' + <span class="v">V</span></span>) импульс замкнутой системы преобразуется как:</p>
<div class="fb"><span class="v">P</span> = <span class="v">P</span>' + <span class="v">V</span>∑<sub>a</sub>m<sub>a</sub> = <span class="v">P</span>' + M<span class="v">V</span></div>
<p>где <span class="m">M = ∑<sub>a</sub> m<sub>a</sub></span> — полная масса. Всегда существует ИСО (<b>система центра инерции, Ц-система</b>), в которой <span class="m"><span class="v">P</span>' = 0</span>. Её скорость:</p>
<div class="fb"><span class="v">V</span> = <span class="fr"><span class="n"><span class="v">P</span></span><span class="d">M</span></span> = <span class="fr"><span class="n">∑m<sub>a</sub><span class="v">v</span><sub>a</sub></span><span class="d">∑m<sub>a</sub></span></span> = <span class="fr"><span class="n">d<span class="v">R</span></span><span class="d">dt</span></span> = const</div>
<p>Точка с радиус-вектором <span class="m"><span class="v">R</span></span> называется <b>центром инерции</b>:</p>
<div class="fb"><span class="v">R</span> = <span class="fr"><span class="n">∑<sub>a</sub> m<sub>a</sub><span class="v">r</span><sub>a</sub></span><span class="d">∑<sub>a</sub> m<sub>a</sub></span></span></div>
<p><b>Теорема Кёнига для энергии:</b> полная энергия системы равна сумме кинетической энергии движения как целого и внутренней энергии <span class="m">E<sub>вн</sub></span> в Ц-системе:</p>
<div class="fb">E = <span class="fr"><span class="n">MV<sup>2</sup></span><span class="d">2</span></span> + E<sub>вн</sub></div>

<h4>2. Закон сохранения момента импульса (изотропность пространства)</h4>
<p>В замкнутой системе бесконечно малый поворот как целого на угол <span class="m">δ<span class="v">φ</span></span> не меняет <span class="m">L</span>. При этом <span class="m">δ<span class="v">r</span><sub>a</sub> = [δ<span class="v">φ</span>, <span class="v">r</span><sub>a</sub>]</span>, <span class="m">δ<span class="v">v</span><sub>a</sub> = [δ<span class="v">φ</span>, <span class="v">v</span><sub>a</sub>]</span>. Вариация лагранжиана:</p>
<div class="fb">δL = ∑<sub>a</sub>(<span class="dt"><span class="v">p</span></span><sub>a</sub>·[δ<span class="v">φ</span>,<span class="v">r</span><sub>a</sub>] + <span class="v">p</span><sub>a</sub>·[δ<span class="v">φ</span>,<span class="v">v</span><sub>a</sub>]) = δ<span class="v">φ</span>·<span class="fr"><span class="n">d</span><span class="d">dt</span></span>∑<sub>a</sub>[<span class="v">r</span><sub>a</sub>, <span class="v">p</span><sub>a</sub>] = 0</div>
<p>Ввиду произвольности <span class="m">δ<span class="v">φ</span></span> сохраняется вектор <b>момента импульса</b>:</p>
<div class="fb"><span class="v">M</span> = <span class="opb"><span class="hi">N</span><span class="sy">∑</span><span class="lo">a=1</span></span> [<span class="v">r</span><sub>a</sub>, <span class="v">p</span><sub>a</sub>] = const</div>
<p><b>Свойства момента импульса:</b></p>
<ul>
  <li>Зависит от выбора начала отсчёта: при сдвиге <span class="m"><span class="v">r</span><sub>a</sub> = <span class="v">r</span><sub>a</sub>' + <span class="v">a</span></span> имеем <span class="m"><span class="v">M</span> = <span class="v">M</span>' + [<span class="v">a</span>, <span class="v">P</span>]</span>.</li>
  <li>Связь с Ц-системой: <span class="m"><span class="v">M</span> = <span class="v">M</span><sub>вн</sub> + [<span class="v">R</span>, <span class="v">P</span>]</span> (сумма собственного и орбитального моментов).</li>
  <li>В центрально-симметричном поле сохраняется весь вектор <span class="m"><span class="v">M</span></span>; в аксиально-симметричном (вокруг оси <span class="m">z</span>) — только проекция <span class="m">M<sub>z</sub></span>.</li>
  <li>В цилиндрических координатах <span class="m">M<sub>z</sub> = <span class="fr"><span class="n">∂L</span><span class="d">∂<span class="dt">φ</span></span></span></span>.</li>
</ul>`
  },
  {
    id: "t7",
    num: 7,
    variants: [7, 17],
    title: "Интегрирование уравнений движения. Одномерное движение",
    short: "Интегрирование через энергию E, точки поворота, период колебаний",
    body: `
<h4>1. Интегрирование в квадратурах</h4>
<p>Движение системы с одной степенью свободы (<span class="m">s = 1</span>) называется <b>одномерным</b>. Функция Лагранжа:</p>
<div class="fb">L = <span class="fr"><span class="n">m<span class="dt">x</span><sup>2</sup></span><span class="d">2</span></span> − U(x)</div>
<p>Уравнение движения можно сразу проинтегрировать с помощью интеграла энергии <span class="m">E = const</span>:</p>
<div class="fb"><span class="fr"><span class="n">m<span class="dt">x</span><sup>2</sup></span><span class="d">2</span></span> + U(x) = E &nbsp;⇒&nbsp; <span class="fr"><span class="n">dx</span><span class="d">dt</span></span> = ±<span class="sq"><span class="fr"><span class="n">2</span><span class="d">m</span></span>(E − U(x))</span></div>
<p>Разделяя переменные, получаем закон движения в квадратурах:</p>
<div class="fb">t = ±<span class="sq"><span class="fr"><span class="n">m</span><span class="d">2</span></span></span> ∫ <span class="fr"><span class="n">dx</span><span class="d"><span class="sq">E − U(x)</span></span></span> + const</div>

<h4>2. Анализ характера движения по графику U(x)</h4>
<p>Поскольку кинетическая энергия <span class="m">T = E − U(x) ≥ 0</span>, движение возможно лишь в областях, где <span class="m">U(x) ≤ E</span>. Точки, в которых <span class="m">U(x) = E</span> (и скорость <span class="m"><span class="dt">x</span> = 0</span>), называются <b>точками поворота</b>.</p>

<div class="fig">
<svg viewBox="0 0 260 140" aria-label="Потенциальная яма U(x)">
  <line x1="22" y1="120" x2="248" y2="120" stroke="#fff" stroke-width="1.3"/>
  <line x1="22" y1="120" x2="22" y2="12" stroke="#fff" stroke-width="1.3"/>
  <text x="242" y="134" fill="#fff" font-size="11">x</text>
  <text x="8" y="20" fill="#fff" font-size="11">U</text>
  <path d="M 32 18 Q 52 108 90 105 Q 128 102 150 52 Q 178 16 245 48" fill="none" stroke="#fff" stroke-width="2"/>
  <line x1="22" y1="76" x2="245" y2="76" stroke="#ddd" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="26" y="72" fill="#fff" font-size="10">E<tspan baseline-shift="sub" font-size="7">1</tspan> (финит.)</text>
  <line x1="22" y1="30" x2="245" y2="30" stroke="#888" stroke-width="1" stroke-dasharray="2,3"/>
  <text x="155" y="24" fill="#ccc" font-size="10">E<tspan baseline-shift="sub" font-size="7">2</tspan> (инфинит.)</text>
  <line x1="51" y1="76" x2="51" y2="120" stroke="#888" stroke-dasharray="2,2"/>
  <line x1="136" y1="76" x2="136" y2="120" stroke="#888" stroke-dasharray="2,2"/>
  <circle cx="51" cy="76" r="3" fill="#fff"/>
  <circle cx="136" cy="76" r="3" fill="#fff"/>
  <text x="46" y="134" fill="#ccc" font-size="10">x<tspan baseline-shift="sub" font-size="7">1</tspan></text>
  <text x="131" y="134" fill="#ccc" font-size="10">x<tspan baseline-shift="sub" font-size="7">2</tspan></text>
</svg>
<div class="cap">Финитное движение между точками поворота x<sub>1</sub>, x<sub>2</sub> при E<sub>1</sub> и инфинитное при E<sub>2</sub></div>
</div>

<ul>
  <li><b>Финитное движение (уровень E<sub>1</sub>):</b> область ограничена двумя точками поворота <span class="m">x<sub>1</sub></span> и <span class="m">x<sub>2</sub></span> (потенциальная яма). Всякое одномерное финитное движение является <b>периодическим (колебательным)</b>!</li>
  <li><b>Инфинитное движение (уровень E<sub>2</sub>):</b> область уходит на бесконечность — частица уходит на <span class="m">+∞</span> и не возвращается.</li>
</ul>

<h4>3. Период финитного движения</h4>
<p>Время движения от <span class="m">x<sub>1</sub></span> до <span class="m">x<sub>2</sub></span> равно времени обратного хода. Полный период колебаний:</p>
<div class="fb">T(E) = <span class="sq">2m</span> <span class="opb"><span class="hi">x<sub>2</sub>(E)</span><span class="sy">∫</span><span class="lo">x<sub>1</sub>(E)</span></span> <span class="fr"><span class="n">dx</span><span class="d"><span class="sq">E − U(x)</span></span></span></div>
<p>Особый случай: если энергия <span class="m">E</span> совпадает с локальным максимумом <span class="m">U(x)</span> (неустойчивое равновесие), интеграл логарифмически расходится — частица приближается к максимуму асимптотически за <span class="m">t → ∞</span>.</p>`
  },
  {
    id: "t8",
    num: 8,
    variants: [8, 18],
    title: "Определение потенциальной энергии по периоду колебаний. Приведённая масса",
    short: "Обратная задача (интеграл Абеля) и сведение задачи двух тел",
    body: `
<h4>1. Определение U(x) по периоду колебаний T(E)</h4>
<p>Пусть частица совершает одномерные колебания в потенциальной яме с одним минимумом <span class="m">U(0) = 0</span>, и известна зависимость периода <span class="m">T(E)</span> от энергии. Требуется найти <span class="m">U(x)</span>. Разбиваем интеграл периода на две ветви (<span class="m">x &lt; 0</span> и <span class="m">x &gt; 0</span>) и переходим к переменной интегрирования <span class="m">U</span>:</p>
<div class="fb">T(E) = <span class="sq">2m</span> <span class="opb"><span class="hi">E</span><span class="sy">∫</span><span class="lo">0</span></span> <big>(</big><span class="fr"><span class="n">dx<sub>2</sub></span><span class="d">dU</span></span> − <span class="fr"><span class="n">dx<sub>1</sub></span><span class="d">dU</span></span><big>)</big> <span class="fr"><span class="n">dU</span><span class="d"><span class="sq">E − U</span></span></span></div>
<p>Это <b>интегральное уравнение Абеля</b>. Делим обе части на <span class="m"><span class="sq">α − E</span></span> и интегрируем по <span class="m">E</span> от <span class="m">0</span> до <span class="m">α</span>, меняя порядок интегрирования (с использованием интеграла <span class="m">∫<sub>U</sub><sup>α</sup> dE / √[(α−E)(E−U)] = π</span>):</p>
<div class="fb">x<sub>2</sub>(U) − x<sub>1</sub>(U) = <span class="fr"><span class="n">1</span><span class="d">π<span class="sq">2m</span></span></span> <span class="opb"><span class="hi">U</span><span class="sy">∫</span><span class="lo">0</span></span> <span class="fr"><span class="n">T(E) dE</span><span class="d"><span class="sq">U − E</span></span></span></div>
<p><b>Вывод:</b> зависимость <span class="m">T(E)</span> однозначно определяет <i>ширину</i> потенциальной ямы <span class="m">x<sub>2</sub>(U) − x<sub>1</sub>(U)</span>. Если яма симметрична (<span class="m">U(−x) = U(x)</span>, т. е. <span class="m">x<sub>2</sub> = −x<sub>1</sub> = x</span>), потенциал восстанавливается однозначно:</p>
<div class="fb">x(U) = <span class="fr"><span class="n">1</span><span class="d">2π<span class="sq">2m</span></span></span> <span class="opb"><span class="hi">U</span><span class="sy">∫</span><span class="lo">0</span></span> <span class="fr"><span class="n">T(E) dE</span><span class="d"><span class="sq">U − E</span></span></span></div>
<p>Например, при постоянном периоде <span class="m">T = const</span> (изохронность) получаем <span class="m">x ∝ <span class="sq">U</span> ⇒ U(x) = <span class="fr"><span class="n">mω<sup>2</sup>x<sup>2</sup></span><span class="d">2</span></span></span> (гармонический осциллятор).</p>

<h4>2. Приведённая масса (задача двух тел)</h4>
<p>Рассмотрим замкнутую систему двух взаимодействующих частиц с массами <span class="m">m<sub>1</sub>, m<sub>2</sub></span> и потенциальной энергией <span class="m">U(|<span class="v">r</span><sub>1</sub> − <span class="v">r</span><sub>2</sub>|)</span>:</p>
<div class="fb">L = <span class="fr"><span class="n">m<sub>1</sub><span class="dt"><span class="v">r</span></span><sub>1</sub><sup>2</sup></span><span class="d">2</span></span> + <span class="fr"><span class="n">m<sub>2</sub><span class="dt"><span class="v">r</span></span><sub>2</sub><sup>2</sup></span><span class="d">2</span></span> − U(|<span class="v">r</span><sub>1</sub> − <span class="v">r</span><sub>2</sub>|)</div>
<p>Переходим к координатам центра инерции <span class="m"><span class="v">R</span></span> и относительного положения <span class="m"><span class="v">r</span> = <span class="v">r</span><sub>1</sub> − <span class="v">r</span><sub>2</sub></span>. В Ц-системе (<span class="m"><span class="v">R</span> = 0</span>):</p>
<div class="fb"><span class="v">r</span><sub>1</sub> = <span class="fr"><span class="n">m<sub>2</sub></span><span class="d">m<sub>1</sub>+m<sub>2</sub></span></span><span class="v">r</span>, &nbsp; <span class="v">r</span><sub>2</sub> = −<span class="fr"><span class="n">m<sub>1</sub></span><span class="d">m<sub>1</sub>+m<sub>2</sub></span></span><span class="v">r</span></div>
<p>Подстановка в <span class="m">L</span> сводит задачу двух тел к задаче о движении <b>одной</b> частицы в неподвижном центральном поле <span class="m">U(r)</span>:</p>
<div class="fb">L = <span class="fr"><span class="n">m<span class="dt"><span class="v">r</span></span><sup>2</sup></span><span class="d">2</span></span> − U(r), &nbsp; m = <span class="fr"><span class="n">m<sub>1</sub>m<sub>2</sub></span><span class="d">m<sub>1</sub> + m<sub>2</sub></span></span></div>
<p>Величина <span class="m">m</span> (часто обозначают <span class="m">μ</span>) называется <b>приведённой массой</b>. Если <span class="m">m<sub>1</sub> ≪ m<sub>2</sub></span>, то <span class="m">μ ≈ m<sub>1</sub></span>.</p>

<div class="fig">
<svg viewBox="0 0 260 100" aria-label="Задача двух тел и приведённая масса">
  <line x1="25" y1="50" x2="235" y2="50" stroke="#777" stroke-dasharray="3,3"/>
  <circle cx="60" cy="50" r="8" fill="#fff"/>
  <text x="51" y="76" fill="#fff" font-size="11">m<tspan baseline-shift="sub" font-size="7">1</tspan></text>
  <circle cx="205" cy="50" r="5" fill="#fff"/>
  <text x="198" y="76" fill="#fff" font-size="11">m<tspan baseline-shift="sub" font-size="7">2</tspan></text>
  <circle cx="110" cy="50" r="3" fill="#000" stroke="#fff" stroke-width="1.5"/>
  <text x="104" y="36" fill="#fff" font-size="11">C</text>
  <line x1="110" y1="50" x2="68" y2="50" stroke="#fff" stroke-width="2"/>
  <line x1="110" y1="50" x2="200" y2="50" stroke="#fff" stroke-width="2"/>
  <text x="78" y="42" fill="#ccc" font-size="10">r<tspan baseline-shift="sub" font-size="7">1</tspan></text>
  <text x="150" y="42" fill="#ccc" font-size="10">r<tspan baseline-shift="sub" font-size="7">2</tspan></text>
  <text x="75" y="92" fill="#ddd" font-size="10">m<tspan baseline-shift="sub" font-size="7">1</tspan>r<tspan baseline-shift="sub" font-size="7">1</tspan> = m<tspan baseline-shift="sub" font-size="7">2</tspan>r<tspan baseline-shift="sub" font-size="7">2</tspan>, &nbsp; μ = m<tspan baseline-shift="sub" font-size="7">1</tspan>m<tspan baseline-shift="sub" font-size="7">2</tspan>/(m<tspan baseline-shift="sub" font-size="7">1</tspan>+m<tspan baseline-shift="sub" font-size="7">2</tspan>)</text>
</svg>
<div class="cap">Положение двух тел относительно центра инерции C</div>
</div>`
  },
  {
    id: "t9",
    num: 9,
    variants: [9, 19],
    title: "Движение в центральном поле",
    short: "Закон площадей Кеплера, эффективный потенциал, траектории, задача Кеплера",
    body: `
<h4>1. Плоский характер движения и закон площадей</h4>
<p>В <b>центральном поле</b> потенциальная энергия зависит только от расстояния до центра: <span class="m">U = U(r)</span>. Вследствие сферической симметрии сохраняется вектор момента импульса <span class="m"><span class="v">M</span> = [<span class="v">r</span>, <span class="v">p</span>] = const</span>. Поскольку <span class="m"><span class="v">r</span> ⊥ <span class="v">M</span></span>, траектория всегда лежит в одной плоскости.</p>
<p>В полярных координатах <span class="m">(r, φ)</span> в этой плоскости:</p>
<div class="fb">L = <span class="fr"><span class="n">m</span><span class="d">2</span></span>(<span class="dt">r</span><sup>2</sup> + r<sup>2</sup><span class="dt">φ</span><sup>2</sup>) − U(r)</div>
<p>Координата <span class="m">φ</span> циклическая, поэтому сохраняется момент импульса:</p>
<div class="fb">M = <span class="fr"><span class="n">∂L</span><span class="d">∂<span class="dt">φ</span></span></span> = mr<sup>2</sup><span class="dt">φ</span> = const</div>
<p>Секториальная скорость <span class="m"><span class="dt">f</span> = <span class="fr"><span class="n">1</span><span class="d">2</span></span> r<sup>2</sup><span class="dt">φ</span> = <span class="fr"><span class="n">M</span><span class="d">2m</span></span> = const</span> — <b>второй закон Кеплера</b> (закон площадей): радиус-вектор заметает равные площади за равные промежутки времени.</p>

<h4>2. Сведение к одномерному движению</h4>
<p>Подставляя <span class="m"><span class="dt">φ</span> = <span class="fr"><span class="n">M</span><span class="d">mr<sup>2</sup></span></span></span> в интеграл энергии:</p>
<div class="fb">E = <span class="fr"><span class="n">m<span class="dt">r</span><sup>2</sup></span><span class="d">2</span></span> + U<sub>эфф</sub>(r), &nbsp; U<sub>эфф</sub>(r) = U(r) + <span class="fr"><span class="n">M<sup>2</sup></span><span class="d">2mr<sup>2</sup></span></span></div>
<p>Член <span class="m"><span class="fr"><span class="n">M<sup>2</sup></span><span class="d">2mr<sup>2</sup></span></span></span> называется <b>центробежной энергией</b>. Интегрирование в квадратурах:</p>
<div class="fb">t = ∫ <span class="fr"><span class="n">dr</span><span class="d"><span class="sq"><span class="fr"><span class="n">2</span><span class="d">m</span></span>(E − U<sub>эфф</sub>(r))</span></span></span>, &nbsp; φ = ∫ <span class="fr"><span class="n">M dr</span><span class="d">r<sup>2</sup><span class="sq">2m(E − U<sub>эфф</sub>(r))</span></span></span></div>

<div class="fig">
<svg viewBox="0 0 260 140" aria-label="Эффективная потенциальная энергия">
  <line x1="22" y1="75" x2="250" y2="75" stroke="#888" stroke-width="1"/>
  <line x1="22" y1="130" x2="22" y2="10" stroke="#fff" stroke-width="1.3"/>
  <text x="242" y="88" fill="#fff" font-size="11">r</text>
  <text x="27" y="18" fill="#fff" font-size="10">Uэфф(r)</text>
  <path d="M 38 14 C 46 82, 62 118, 92 118 C 130 118, 175 84, 245 78" fill="none" stroke="#fff" stroke-width="2"/>
  <line x1="22" y1="98" x2="220" y2="98" stroke="#ddd" stroke-dasharray="4,3"/>
  <text x="165" y="94" fill="#fff" font-size="9.5">E &lt; 0 (эллипс)</text>
  <line x1="22" y1="45" x2="220" y2="45" stroke="#aaa" stroke-dasharray="3,3"/>
  <text x="145" y="40" fill="#ccc" font-size="9.5">E &gt; 0 (гипербола)</text>
  <circle cx="92" cy="118" r="2.8" fill="#fff"/>
  <text x="80" y="131" fill="#ccc" font-size="9.5">r<tspan baseline-shift="sub" font-size="7">0</tspan> (окр.)</text>
  <circle cx="60" cy="98" r="2.5" fill="#fff"/>
  <circle cx="162" cy="98" r="2.5" fill="#fff"/>
  <text x="46" y="111" fill="#aaa" font-size="9">r<tspan baseline-shift="sub" font-size="7">min</tspan></text>
  <text x="158" y="111" fill="#aaa" font-size="9">r<tspan baseline-shift="sub" font-size="7">max</tspan></text>
</svg>
<div class="cap">Эффективный потенциал Uэфф(r) = −α/r + M²/(2mr²)</div>
</div>

<h4>3. Задача Кеплера (<span class="m">U = −<span class="fr"><span class="n">α</span><span class="d">r</span></span></span>, α &gt; 0)</h4>
<p>Уравнение траектории — коническое сечение:</p>
<div class="fb"><span class="fr"><span class="n">p</span><span class="d">r</span></span> = 1 + e cos φ, &nbsp; p = <span class="fr"><span class="n">M<sup>2</sup></span><span class="d">mα</span></span>, &nbsp; e = <span class="sq">1 + <span class="fr"><span class="n">2EM<sup>2</sup></span><span class="d">mα<sup>2</sup></span></span></span></div>
<ul>
  <li><span class="m">E &lt; 0</span> (<span class="m">e &lt; 1</span>): <b>эллипс</b> (при <span class="m">e = 0</span> — окружность), большая полуось <span class="m">a = <span class="fr"><span class="n">α</span><span class="d">2|E|</span></span></span>, третий закон Кеплера <span class="m">T<sup>2</sup> = <span class="fr"><span class="n">4π<sup>2</sup>ma<sup>3</sup></span><span class="d">α</span></span></span>.</li>
  <li><span class="m">E = 0</span> (<span class="m">e = 1</span>): <b>парабола</b>.</li>
  <li><span class="m">E &gt; 0</span> (<span class="m">e &gt; 1</span>): <b>гипербола</b>.</li>
</ul>
<p><b>Теорема Бертрана:</b> замкнутые финитные орбиты при любых начальных условиях существуют только в полях <span class="m">U = −<span class="fr"><span class="n">α</span><span class="d">r</span></span></span> и <span class="m">U = <span class="fr"><span class="n">kr<sup>2</sup></span><span class="d">2</span></span></span>.</p>`
  },
  {
    id: "t10",
    num: 10,
    variants: [1, 10, 20],
    title: "Столкновение частиц. Л-система и Ц-система. Самопроизвольный распад и рассеяние",
    short: "Л- и Ц-системы, распад частицы, упругое столкновение, связь углов",
    body: `
<h4>1. Лабораторная система (Л) и система центра инерции (Ц)</h4>
<ul>
  <li><b>Л-система:</b> система отсчёта, в которой одна из частиц (мишень <span class="m">m<sub>2</sub></span>) до столкновения покоится (<span class="m"><span class="v">v</span><sub>2</sub> = 0</span>), а налетающая <span class="m">m<sub>1</sub></span> имеет скорость <span class="m"><span class="v">v</span><sub>1</sub></span>.</li>
  <li><b>Ц-система:</b> система, в которой суммарный импульс равен нулю (<span class="m"><span class="v">p</span><sub>10</sub> + <span class="v">p</span><sub>20</sub> = 0</span>). Движется относительно Л-системы со скоростью <span class="m"><span class="v">V</span> = <span class="fr"><span class="n">m<sub>1</sub><span class="v">v</span><sub>1</sub></span><span class="d">m<sub>1</sub>+m<sub>2</sub></span></span></span>.</li>
</ul>

<h4>2. Самопроизвольный распад частицы</h4>
<p>При «самопроизвольном» (без внешних сил) распаде на две частицы <span class="m">m<sub>1</sub>, m<sub>2</sub></span> в Ц-системе (где исходная частица покоилась) импульсы продуктов равны и противоположны (<span class="m"><span class="v">p</span><sub>10</sub> = −<span class="v">p</span><sub>20</sub> = <span class="v">p</span><sub>0</sub></span>). Из закона сохранения энергии <span class="m">E<sub>вн</sub> = E<sub>1вн</sub> + E<sub>2вн</sub> + <span class="fr"><span class="n">p<sub>0</sub><sup>2</sup></span><span class="d">2m<sub>1</sub></span></span> + <span class="fr"><span class="n">p<sub>0</sub><sup>2</sup></span><span class="d">2m<sub>2</sub></span></span></span> вводим <b>энергию распада</b> <span class="m">ε = E<sub>вн</sub> − E<sub>1вн</sub> − E<sub>2вн</sub> &gt; 0</span>:</p>
<div class="fb">ε = <span class="fr"><span class="n">p<sub>0</sub><sup>2</sup></span><span class="d">2</span></span><big>(</big><span class="fr"><span class="n">1</span><span class="d">m<sub>1</sub></span></span> + <span class="fr"><span class="n">1</span><span class="d">m<sub>2</sub></span></span><big>)</big> = <span class="fr"><span class="n">p<sub>0</sub><sup>2</sup></span><span class="d">2m</span></span></div>
<div class="fb">v<sub>10</sub> = <span class="fr"><span class="n">p<sub>0</sub></span><span class="d">m<sub>1</sub></span></span> = <span class="sq"><span class="fr"><span class="n">2m<sub>2</sub>ε</span><span class="d">m<sub>1</sub>(m<sub>1</sub>+m<sub>2</sub>)</span></span></span>, &nbsp; v<sub>20</sub> = <span class="fr"><span class="n">p<sub>0</sub></span><span class="d">m<sub>2</sub></span></span> = <span class="sq"><span class="fr"><span class="n">2m<sub>1</sub>ε</span><span class="d">m<sub>2</sub>(m<sub>1</sub>+m<sub>2</sub>)</span></span></span></div>
<p>где <span class="m">m = <span class="fr"><span class="n">m<sub>1</sub>m<sub>2</sub></span><span class="d">m<sub>1</sub>+m<sub>2</sub></span></span></span> — приведённая масса. В Л-системе (<span class="m"><span class="v">v</span><sub>1</sub> = <span class="v">v</span><sub>10</sub> + <span class="v">V</span></span>): при <span class="m">V &lt; v<sub>10</sub></span> частица может вылететь под любым углом <span class="m">θ</span>; при <span class="m">V &gt; v<sub>10</sub></span> вылет возможен лишь в конусе с предельным углом <span class="m">sin θ<sub>max</sub> = <span class="fr"><span class="n">v<sub>10</sub></span><span class="d">V</span></span></span>.</p>

<h4>3. Упругое столкновение и рассеяние частиц</h4>
<p>В Ц-системе при упругом столкновении модули скоростей не меняются, меняется лишь их направление на угол рассеяния <span class="m">χ</span>:</p>
<div class="fb">v<sub>10</sub> = <span class="fr"><span class="n">m<sub>2</sub></span><span class="d">m<sub>1</sub>+m<sub>2</sub></span></span>v, &nbsp; v<sub>20</sub> = <span class="fr"><span class="n">m<sub>1</sub></span><span class="d">m<sub>1</sub>+m<sub>2</sub></span></span>v, &nbsp; v = |<span class="v">v</span><sub>1</sub> − <span class="v">v</span><sub>2</sub>|</div>
<p>Переходя обратно в Л-систему (<span class="m"><span class="v">v</span><sub>1</sub>' = <span class="v">v</span><sub>10</sub>' + <span class="v">V</span></span>), получаем связь угла рассеяния <span class="m">θ<sub>1</sub></span> в Л-системе и <span class="m">χ</span> в Ц-системе:</p>
<div class="fb">tg θ<sub>1</sub> = <span class="fr"><span class="n">m<sub>2</sub> sin χ</span><span class="d">m<sub>1</sub> + m<sub>2</sub> cos χ</span></span>, &nbsp; θ<sub>2</sub> = <span class="fr"><span class="n">π − χ</span><span class="d">2</span></span></div>

<div class="fig">
<svg viewBox="0 0 260 115" aria-label="Связь углов в Л- и Ц-системах">
  <line x1="20" y1="88" x2="245" y2="88" stroke="#777" stroke-dasharray="3,3"/>
  <circle cx="145" cy="88" r="52" fill="none" stroke="#555" stroke-dasharray="4,3"/>
  <line x1="55" y1="88" x2="145" y2="88" stroke="#fff" stroke-width="1.8"/>
  <line x1="145" y1="88" x2="175" y2="45" stroke="#fff" stroke-width="1.8"/>
  <line x1="55" y1="88" x2="175" y2="45" stroke="#fff" stroke-width="2"/>
  <text x="95" y="102" fill="#ddd" font-size="10">V</text>
  <text x="166" y="72" fill="#ddd" font-size="10">v<tspan baseline-shift="sub" font-size="7">10</tspan>'</text>
  <text x="102" y="60" fill="#fff" font-size="10">v<tspan baseline-shift="sub" font-size="7">1</tspan>'</text>
  <text x="90" y="83" fill="#fff" font-size="10">θ<tspan baseline-shift="sub" font-size="7">1</tspan></text>
  <text x="163" y="84" fill="#ccc" font-size="10">χ</text>
  <circle cx="55" cy="88" r="2.5" fill="#fff"/>
  <circle cx="145" cy="88" r="2.5" fill="#fff"/>
  <circle cx="175" cy="45" r="2.5" fill="#fff"/>
</svg>
<div class="cap">Диаграмма скоростей: v<sub>1</sub>' = V + v<sub>10</sub>' (переход Ц → Л)</div>
</div>

<ul>
  <li>При <span class="m">m<sub>1</sub> = m<sub>2</sub></span>: <span class="m">θ<sub>1</sub> = <span class="fr"><span class="n">χ</span><span class="d">2</span></span></span>, угол разлёта <span class="m">θ<sub>1</sub> + θ<sub>2</sub> = <span class="fr"><span class="n">π</span><span class="d">2</span></span></span> (разлёт под прямым углом!).</li>
  <li>При <span class="m">m<sub>1</sub> &gt; m<sub>2</sub></span>: максимальный угол отклонения <span class="m">sin θ<sub>1max</sub> = <span class="fr"><span class="n">m<sub>2</sub></span><span class="d">m<sub>1</sub></span></span></span>.</li>
  <li>Потеря энергии частицы <span class="m">m<sub>1</sub></span>:
    <div class="fb">ΔE = <span class="fr"><span class="n">4m<sub>1</sub>m<sub>2</sub></span><span class="d">(m<sub>1</sub>+m<sub>2</sub>)<sup>2</sup></span></span> E<sub>1</sub> sin<sup>2</sup><span class="fr"><span class="n">χ</span><span class="d">2</span></span></div>
  </li>
</ul>`
  },
  {
    id: "t11",
    num: 11,
    variants: [2],
    title: "Столкновение частиц. Л- и Ц-системы. Эффективное сечение рассеяния. Формула Резерфорда",
    short: "Прицельный параметр, дифференциальное сечение dσ, формула Резерфорда",
    body: `
<h4>1. Л-система и Ц-система при рассеянии</h4>
<p>Задача рассеяния двух частиц <span class="m">m<sub>1</sub>, m<sub>2</sub></span> в Ц-системе эквивалентна рассеянию одной частицы с приведённой массой <span class="m">m = <span class="fr"><span class="n">m<sub>1</sub>m<sub>2</sub></span><span class="d">m<sub>1</sub>+m<sub>2</sub></span></span></span> в неподвижном центральном поле <span class="m">U(r)</span> со скоростью на бесконечности <span class="m">v<sub>∞</sub></span>.</p>
<p><b>Прицельный параметр</b> <span class="m">ρ</span> — расстояние от силового центра до прямой первоначального движения частицы. Момент импульса <span class="m">M = mv<sub>∞</sub>ρ</span>, энергия <span class="m">E = <span class="fr"><span class="n">mv<sub>∞</sub><sup>2</sup></span><span class="d">2</span></span></span>.</p>

<h4>2. Эффективное сечение рассеяния</h4>
<p>Пусть на мишень падает однородный пучок частиц с плотностью потока <span class="m">n</span> (число частиц в 1 с через 1 м²). Если <span class="m">dN</span> — число частиц, рассеянных в единицу времени в интервал углов <span class="m">(χ, χ + dχ)</span>, то <b>дифференциальное эффективное сечение рассеяния</b> определяется как:</p>
<div class="fb">dσ = <span class="fr"><span class="n">dN</span><span class="d">n</span></span></div>
<p>В этот интервал углов попадают частицы с прицельными параметрами от <span class="m">ρ</span> до <span class="m">ρ + dρ</span>, проходящие через кольцо площадью <span class="m">2πρ|dρ|</span>:</p>
<div class="fb">dσ = 2πρ<big>|</big><span class="fr"><span class="n">dρ</span><span class="d">dχ</span></span><big>|</big> dχ = <span class="fr"><span class="n">ρ(χ)</span><span class="d">sin χ</span></span><big>|</big><span class="fr"><span class="n">dρ</span><span class="d">dχ</span></span><big>|</big> dΩ</div>
<p>где <span class="m">dΩ = 2π sin χ dχ</span> — элемент телесного угла. Размерность <span class="m">σ</span> — площадь (м² или барн = 10<sup>−28</sup> м²).</p>

<div class="fig">
<svg viewBox="0 0 260 125" aria-label="Схема рассеяния Резерфорда">
  <line x1="15" y1="85" x2="245" y2="85" stroke="#777" stroke-dasharray="3,3"/>
  <circle cx="155" cy="85" r="4" fill="#fff"/>
  <text x="150" y="102" fill="#fff" font-size="10">O (Ze)</text>
  <line x1="15" y1="50" x2="155" y2="50" stroke="#999" stroke-dasharray="3,2"/>
  <line x1="40" y1="50" x2="40" y2="85" stroke="#fff" stroke-width="1.2"/>
  <text x="45" y="71" fill="#fff" font-size="11">ρ</text>
  <path d="M 15 50 C 95 50, 128 45, 198 12" fill="none" stroke="#fff" stroke-width="2"/>
  <line x1="125" y1="48" x2="215" y2="48" stroke="#666" stroke-dasharray="2,2"/>
  <path d="M 165 48 A 35 35 0 0 0 156 32" fill="none" stroke="#fff" stroke-width="1.2"/>
  <text x="171" y="42" fill="#fff" font-size="11">χ</text>
  <text x="18" y="44" fill="#ccc" font-size="10">v∞</text>
</svg>
<div class="cap">Рассеяние в кулоновском поле отталкивания: прицельный параметр ρ и угол χ</div>
</div>

<h4>3. Формула Резерфорда (кулоновское поле)</h4>
<p>В кулоновском поле <span class="m">U = <span class="fr"><span class="n">α</span><span class="d">r</span></span></span> (где <span class="m">α = <span class="fr"><span class="n">q<sub>1</sub>q<sub>2</sub></span><span class="d">4πε<sub>0</sub></span></span></span> в СИ или <span class="m">q<sub>1</sub>q<sub>2</sub></span> в СГС) эксцентриситет гиперболы <span class="m">e = <span class="sq">1 + <span class="fr"><span class="n">4E<sup>2</sup>ρ<sup>2</sup></span><span class="d">α<sup>2</sup></span></span></span> = <span class="fr"><span class="n">1</span><span class="d">sin<span class="fr"><span class="n">χ</span><span class="d">2</span></span></span></span></span>. Отсюда связь <span class="m">ρ(χ)</span>:</p>
<div class="fb">ρ = <span class="fr"><span class="n">|α|</span><span class="d">2E</span></span> ctg<span class="fr"><span class="n">χ</span><span class="d">2</span></span> &nbsp;⇒&nbsp; <big>|</big><span class="fr"><span class="n">dρ</span><span class="d">dχ</span></span><big>|</big> = <span class="fr"><span class="n">|α|</span><span class="d">4E sin<sup>2</sup><span class="fr"><span class="n">χ</span><span class="d">2</span></span></span></span></div>
<p>Подставляя в выражение для <span class="m">dσ</span>, получаем знаменитую <b>формулу Резерфорда</b> в Ц-системе (одинаковую для притяжения и отталкивания):</p>
<div class="fb">dσ = <big>(</big><span class="fr"><span class="n">α</span><span class="d">4E</span></span><big>)</big><sup>2</sup> <span class="fr"><span class="n">dΩ</span><span class="d">sin<sup>4</sup><span class="fr"><span class="n">χ</span><span class="d">2</span></span></span></span> = <big>(</big><span class="fr"><span class="n">α</span><span class="d">2mv<sub>∞</sub><sup>2</sup></span></span><big>)</big><sup>2</sup> <span class="fr"><span class="n">dΩ</span><span class="d">sin<sup>4</sup><span class="fr"><span class="n">χ</span><span class="d">2</span></span></span></span></div>
<p><b>В Л-системе</b> (при <span class="m">m<sub>1</sub> = m<sub>2</sub></span>, <span class="m">χ = 2θ<sub>1</sub></span>; и для покоившейся мишени <span class="m">m<sub>2</sub></span>, <span class="m">χ = π − 2θ<sub>2</sub></span>):</p>
<div class="fb">dσ<sub>1</sub> = <big>(</big><span class="fr"><span class="n">α</span><span class="d">E<sub>1</sub></span></span><big>)</big><sup>2</sup> <span class="fr"><span class="n">cos θ<sub>1</sub></span><span class="d">sin<sup>4</sup>θ<sub>1</sub></span></span> dΩ<sub>1</sub>, &nbsp; dσ<sub>2</sub> = <big>(</big><span class="fr"><span class="n">α</span><span class="d">mv<sub>∞</sub><sup>2</sup></span></span><big>)</big><sup>2</sup> <span class="fr"><span class="n">dΩ<sub>2</sub></span><span class="d">cos<sup>3</sup>θ<sub>2</sub></span></span></div>
<p>Полное сечение <span class="m">∫ dσ</span> расходится при <span class="m">χ → 0</span> из-за дальнодействия кулоновского поля.</p>`
  },
  {
    id: "t12",
    num: 12,
    variants: [3],
    title: "Малые колебания. Малые одномерные колебания",
    short: "Разложение U(q) около минимума, гармонический осциллятор, энергия",
    body: `
<h4>1. Условие устойчивого равновесия и разложение L</h4>
<p>Рассмотрим консервативную систему с одной степенью свободы (<span class="m">s = 1</span>) вблизи положения устойчивого равновесия <span class="m">q = q<sub>0</sub></span>, где потенциальная энергия <span class="m">U(q)</span> имеет строгий минимум:</p>
<div class="fb"><big>(</big><span class="fr"><span class="n">dU</span><span class="d">dq</span></span><big>)</big><sub>q<sub>0</sub></sub> = 0, &nbsp; k = <big>(</big><span class="fr"><span class="n">d<sup>2</sup>U</span><span class="d">dq<sup>2</sup></span></span><big>)</big><sub>q<sub>0</sub></sub> &gt; 0</div>
<p>Введём малое отклонение <span class="m">x = q − q<sub>0</sub></span>. Разложим <span class="m">U(q)</span> и коэффициент инерции <span class="m">m(q)</span> в ряды Тейлора, сохраняя первые неисчезающие члены (до <span class="m">x<sup>2</sup></span> и <span class="m"><span class="dt">x</span><sup>2</sup></span>):</p>
<div class="fb">U(x) ≈ U(q<sub>0</sub>) + <span class="fr"><span class="n">1</span><span class="d">2</span></span>kx<sup>2</sup>, &nbsp; T ≈ <span class="fr"><span class="n">1</span><span class="d">2</span></span>m<span class="dt">x</span><sup>2</sup></div>
<p>Отбрасывая несущественную константу <span class="m">U(q<sub>0</sub>)</span>, получаем <b>лагранжиан гармонического осциллятора</b>:</p>
<div class="fb">L = <span class="fr"><span class="n">m<span class="dt">x</span><sup>2</sup></span><span class="d">2</span></span> − <span class="fr"><span class="n">kx<sup>2</sup></span><span class="d">2</span></span></div>

<h4>2. Уравнение движения и его решение</h4>
<p>Уравнение Лагранжа даёт линейное однородное ДУ 2-го порядка:</p>
<div class="fb">m<span class="ddt">x</span> + kx = 0 &nbsp;⇒&nbsp; <span class="ddt">x</span> + ω<sup>2</sup>x = 0, &nbsp; ω = <span class="sq"><span class="fr"><span class="n">k</span><span class="d">m</span></span></span></div>
<p>где <span class="m">ω</span> — собственная циклическая частота. Общее решение (гармонические колебания):</p>
<div class="fb">x(t) = a cos(ωt + α) = Re(A e<sup>iωt</sup>)</div>
<p>где <span class="m">a</span> — амплитуда, <span class="m">α</span> — начальная фаза (определяются из <span class="m">x(0), <span class="dt">x</span>(0)</span>), <span class="m">A = a e<sup>iα</sup></span> — комплексная амплитуда. Период колебаний <span class="m">T = <span class="fr"><span class="n">2π</span><span class="d">ω</span></span></span> не зависит от амплитуды (<b>изохронность</b>).</p>

<div class="fig">
<svg viewBox="0 0 260 115" aria-label="Гармонические колебания">
  <line x1="20" y1="60" x2="250" y2="60" stroke="#888" stroke-width="1"/>
  <line x1="20" y1="108" x2="20" y2="10" stroke="#fff" stroke-width="1.3"/>
  <text x="242" y="73" fill="#fff" font-size="11">t</text>
  <text x="8" y="18" fill="#fff" font-size="11">x</text>
  <line x1="20" y1="24" x2="245" y2="24" stroke="#555" stroke-dasharray="3,3"/>
  <line x1="20" y1="96" x2="245" y2="96" stroke="#555" stroke-dasharray="3,3"/>
  <text x="6" y="28" fill="#ccc" font-size="9">+a</text>
  <text x="6" y="99" fill="#ccc" font-size="9">−a</text>
  <path d="M 20 24 C 38 24, 48 96, 70 96 C 92 96, 102 24, 120 24 C 138 24, 148 96, 170 96 C 192 96, 202 24, 220 24 C 232 24, 240 50, 245 60" fill="none" stroke="#fff" stroke-width="2"/>
  <line x1="20" y1="16" x2="120" y2="16" stroke="#fff" stroke-width="1"/>
  <text x="58" y="13" fill="#fff" font-size="10">T = 2π/ω</text>
</svg>
<div class="cap">Гармоническое колебание x(t) = a cos(ωt) с периодом T</div>
</div>

<h4>3. Энергия осциллятора</h4>
<div class="fb">E = <span class="fr"><span class="n">m<span class="dt">x</span><sup>2</sup></span><span class="d">2</span></span> + <span class="fr"><span class="n">mω<sup>2</sup>x<sup>2</sup></span><span class="d">2</span></span> = <span class="fr"><span class="n">mω<sup>2</sup>a<sup>2</sup></span><span class="d">2</span></span> = const</div>
<p>Средние за период значения кинетической и потенциальной энергий равны: <span class="m">⟨T⟩ = ⟨U⟩ = <span class="fr"><span class="n">E</span><span class="d">2</span></span></span>.</p>`
  },
  {
    id: "t13",
    num: 13,
    variants: [4, 18],
    title: "Малые колебания. Вынужденные колебания (без трения)",
    short: "Внешняя периодическая сила, явление резонанса, интегрирование в общем виде",
    body: `
<h4>1. Уравнение вынужденных колебаний</h4>
<p>Пусть на одномерный осциллятор помимо возвращающей силы <span class="m">−kx</span> действует внешняя переменная сила <span class="m">F(t)</span> (добавка к лагранжиану <span class="m">xF(t)</span>):</p>
<div class="fb">L = <span class="fr"><span class="n">m<span class="dt">x</span><sup>2</sup></span><span class="d">2</span></span> − <span class="fr"><span class="n">kx<sup>2</sup></span><span class="d">2</span></span> + xF(t) &nbsp;⇒&nbsp; <span class="ddt">x</span> + ω<sup>2</sup>x = <span class="fr"><span class="n">F(t)</span><span class="d">m</span></span></div>
<p>Общее решение неоднородного линейного уравнения — сумма общего решения однородного (<span class="m">x<sub>0</sub></span>, собственные колебания) и частного решения неоднородного (<span class="m">x<sub>1</sub></span>, вынужденные колебания): <span class="m">x = x<sub>0</sub> + x<sub>1</sub></span>.</p>

<h4>2. Гармоническая вынуждающая сила F(t) = f cos(γt + β)</h4>
<p>Ищем частное решение в виде <span class="m">x<sub>1</sub> = b cos(γt + β)</span>. Подстановка даёт амплитуду вынужденных колебаний:</p>
<div class="fb">b = <span class="fr"><span class="n">f</span><span class="d">m(ω<sup>2</sup> − γ<sup>2</sup>)</span></span>, &nbsp; x(t) = a cos(ωt + α) + <span class="fr"><span class="n">f</span><span class="d">m(ω<sup>2</sup> − γ<sup>2</sup>)</span></span> cos(γt + β)</div>
<p>При <span class="m">γ &lt; ω</span> вынужденные колебания в фазе с силой, при <span class="m">γ &gt; ω</span> — в противофазе.</p>

<h4>3. Резонанс (γ → ω)</h4>
<p>При приближении частоты внешней силы <span class="m">γ</span> к собственной частоте <span class="m">ω</span> амплитуда <span class="m">|b| → ∞</span>. В точном резонансе (<span class="m">γ = ω</span>) частное решение содержит вековой член — амплитуда растёт линейно со временем:</p>
<div class="fb">x(t) = a cos(ωt + α) + <span class="fr"><span class="n">f</span><span class="d">2mω</span></span> t sin(ωt + β)</div>
<p>Вблизи резонанса (<span class="m">γ = ω + ε</span>, <span class="m">|ε| ≪ ω</span>) возникают <b>биения</b> — периодическая модуляция амплитуды с частотой <span class="m">ε</span>.</p>

<div class="fig">
<svg viewBox="0 0 260 120" aria-label="Резонанс без трения">
  <line x1="25" y1="102" x2="248" y2="102" stroke="#fff" stroke-width="1.3"/>
  <line x1="25" y1="102" x2="25" y2="12" stroke="#fff" stroke-width="1.3"/>
  <text x="240" y="116" fill="#fff" font-size="11">γ</text>
  <text x="8" y="20" fill="#fff" font-size="10">|b|</text>
  <line x1="125" y1="12" x2="125" y2="102" stroke="#aaa" stroke-dasharray="4,3"/>
  <text x="120" y="116" fill="#fff" font-size="11">ω</text>
  <path d="M 25 82 Q 95 78 119 14" fill="none" stroke="#fff" stroke-width="2"/>
  <path d="M 131 14 Q 145 86 242 98" fill="none" stroke="#fff" stroke-width="2"/>
  <text x="135" y="30" fill="#ddd" font-size="9.5">|b| → ∞</text>
  <text x="32" y="74" fill="#ccc" font-size="9">f/(mω²)</text>
</svg>
<div class="cap">Амплитуда |b(γ)| при вынужденных колебаниях без трения</div>
</div>

<h4>4. Произвольная сила F(t) (комплексный метод)</h4>
<p>Вводя комплексную величину <span class="m">ξ = <span class="dt">x</span> + iωx</span>, сводим уравнение к 1-му порядку <span class="m"><span class="dt">ξ</span> − iωξ = <span class="fr"><span class="n">F(t)</span><span class="d">m</span></span></span>:</p>
<div class="fb">ξ(t) = e<sup>iωt</sup><big>[</big>ξ<sub>0</sub> + <span class="fr"><span class="n">1</span><span class="d">m</span></span><span class="opb"><span class="hi">t</span><span class="sy">∫</span><span class="lo">0</span></span> F(τ)e<sup>−iωτ</sup>dτ<big>]</big>, &nbsp; x(t) = <span class="fr"><span class="n">Im ξ(t)</span><span class="d">ω</span></span></div>
<p>Энергия, переданная осциллятору за всё время (если при <span class="m">t → −∞</span> он покоился), определяется квадратом модуля фурье-компоненты силы на частоте <span class="m">ω</span>:</p>
<div class="fb">E = <span class="fr"><span class="n">1</span><span class="d">2m</span></span> <big>|</big><span class="opb"><span class="hi">+∞</span><span class="sy">∫</span><span class="lo">−∞</span></span> F(t)e<sup>−iωt</sup>dt<big>|</big><sup>2</sup></div>`
  },
  {
    id: "t14",
    num: 14,
    variants: [5],
    title: "Малые колебания. Затухающие колебания",
    short: "Диссипативная функция Рэлея, три режима затухания, логарифмический декремент",
    body: `
<h4>1. Сила трения и диссипативная функция Рэлея</h4>
<p>При движении в среде энергия тела диссипируется (переходит в тепло), поэтому в общем случае задача выходит за рамки чистой механики. Однако при частотах колебаний, малых по сравнению с характерными частотами внутренних диссипативных процессов среды, сопротивление описывается силой трения, зависящей только от скорости. Раскладывая её на малых скоростях (нулевой член равен 0), получаем линейную силу трения <span class="m">f<sub>тр</sub> = −α<span class="dt">x</span></span> (<span class="m">α &gt; 0</span>).</p>
<p>Она выражается через <b>диссипативную функцию Рэлея</b> <span class="m">F = <span class="fr"><span class="n">1</span><span class="d">2</span></span>α<span class="dt">x</span><sup>2</sup></span>: <span class="m">f<sub>тр</sub> = −<span class="fr"><span class="n">∂F</span><span class="d">∂<span class="dt">x</span></span></span></span>. Скорость диссипации энергии: <span class="m"><span class="fr"><span class="n">dE</span><span class="d">dt</span></span> = −2F = −α<span class="dt">x</span><sup>2</sup> &lt; 0</span>.</p>

<h4>2. Уравнение затухающих колебаний</h4>
<div class="fb">m<span class="ddt">x</span> + α<span class="dt">x</span> + kx = 0 &nbsp;⇒&nbsp; <span class="ddt">x</span> + 2λ<span class="dt">x</span> + ω<sub>0</sub><sup>2</sup>x = 0</div>
<p>где <span class="m">λ = <span class="fr"><span class="n">α</span><span class="d">2m</span></span></span> — <b>коэффициент затухания</b> (часто обозначают <span class="m">β</span>), <span class="m">ω<sub>0</sub> = <span class="sq"><span class="fr"><span class="n">k</span><span class="d">m</span></span></span></span> — собственная частота без трения. Характеристическое уравнение <span class="m">r<sup>2</sup> + 2λr + ω<sub>0</sub><sup>2</sup> = 0</span> имеет корни:</p>
<div class="fb">r<sub>1,2</sub> = −λ ± <span class="sq">λ<sup>2</sup> − ω<sub>0</sub><sup>2</sup></span></div>

<h4>3. Три режима движения</h4>
<ul>
  <li><b>Слабое затухание (<span class="m">λ &lt; ω<sub>0</sub></span>) — затухающие колебания:</b>
    <div class="fb">x(t) = a<sub>0</sub>e<sup>−λt</sup> cos(ωt + α<sub>0</sub>), &nbsp; ω = <span class="sq">ω<sub>0</sub><sup>2</sup> − λ<sup>2</sup></span></div>
    Амплитуда убывает по экспоненте <span class="m">A(t) = a<sub>0</sub>e<sup>−λt</sup></span>. Условный период <span class="m">T = <span class="fr"><span class="n">2π</span><span class="d">ω</span></span> &gt; T<sub>0</sub></span>.
    <b>Логарифмический декремент затухания:</b>
    <div class="fb">δ = ln<span class="fr"><span class="n">A(t)</span><span class="d">A(t+T)</span></span> = λT = <span class="fr"><span class="n">1</span><span class="d">N<sub>e</sub></span></span></div>
    <b>Добротность:</b> <span class="m">Q = <span class="fr"><span class="n">π</span><span class="d">δ</span></span> ≈ <span class="fr"><span class="n">ω<sub>0</sub></span><span class="d">2λ</span></span></span>.
  </li>
  <li><b>Сильное затухание (<span class="m">λ &gt; ω<sub>0</sub></span>) — апериодическое затухание:</b>
    <div class="fb">x(t) = c<sub>1</sub>e<sup>−(λ − α)t</sup> + c<sub>2</sub>e<sup>−(λ + α)t</sup>, &nbsp; α = <span class="sq">λ<sup>2</sup> − ω<sub>0</sub><sup>2</sup></span></div>
    Колебаний нет; система монотонно (или с 1 переходом через 0) стремится к равновесию.
  </li>
  <li><b>Критическое затухание (<span class="m">λ = ω<sub>0</sub></span>):</b>
    <div class="fb">x(t) = (c<sub>1</sub> + c<sub>2</sub>t)e<sup>−λt</sup></div>
    Наибыстрейшее возвращение к равновесию без колебаний.
  </li>
</ul>

<div class="fig">
<svg viewBox="0 0 260 120" aria-label="Затухающие колебания">
  <line x1="20" y1="62" x2="250" y2="62" stroke="#888" stroke-width="1"/>
  <line x1="20" y1="112" x2="20" y2="10" stroke="#fff" stroke-width="1.3"/>
  <text x="242" y="75" fill="#fff" font-size="11">t</text>
  <text x="8" y="18" fill="#fff" font-size="11">x</text>
  <path d="M 20 14 Q 95 40 245 57" fill="none" stroke="#888" stroke-dasharray="4,3"/>
  <path d="M 20 110 Q 95 84 245 67" fill="none" stroke="#888" stroke-dasharray="4,3"/>
  <path d="M 20 14 C 33 14, 42 100, 56 100 C 70 100, 78 30, 92 30 C 106 30, 114 88, 128 88 C 142 88, 150 42, 164 42 C 178 42, 186 78, 200 78 C 214 78, 222 50, 236 50" fill="none" stroke="#fff" stroke-width="2"/>
  <text x="150" y="26" fill="#ccc" font-size="9.5">±a<tspan baseline-shift="sub" font-size="7">0</tspan>e<tspan baseline-shift="super" font-size="7">−λt</tspan></text>
</svg>
<div class="cap">Затухающие колебания при λ &lt; ω<sub>0</sub> с огибающими ±a<sub>0</sub>e<sup>−λt</sup></div>
</div>`
  },
  {
    id: "t15",
    num: 15,
    variants: [6, 16, 17, 19],
    title: "Вынужденные колебания при наличии трения",
    short: "Установившийся режим, резонансная кривая, сдвиг фаз, поглощение энергии",
    body: `
<h4>1. Уравнение и стационарное решение</h4>
<p>При действии внешней гармонической силы <span class="m">F(t) = f cos(γt)</span> на затухающий осциллятор:</p>
<div class="fb"><span class="ddt">x</span> + 2λ<span class="dt">x</span> + ω<sub>0</sub><sup>2</sup>x = <span class="fr"><span class="n">f</span><span class="d">m</span></span> cos(γt)</div>
<p>Собственные колебания <span class="m">∝ e<sup>−λt</sup></span> быстро затухают, и устанавливаются <b>стационарные вынужденные колебания</b> с частотой внешней силы <span class="m">γ</span>. Решая в комплексной форме <span class="m">x = Re(B e<sup>iγt</sup>)</span>:</p>
<div class="fb">B = <span class="fr"><span class="n">f</span><span class="d">m(ω<sub>0</sub><sup>2</sup> − γ<sup>2</sup> + 2iλγ)</span></span> = b e<sup>iδ</sup></div>
<p>Отсюда получаем установившиеся колебания <span class="m">x(t) = b cos(γt + δ)</span>, где амплитуда <span class="m">b</span> и сдвиг фаз <span class="m">δ</span> равны:</p>
<div class="fb">b(γ) = <span class="fr"><span class="n">f</span><span class="d">m<span class="sq">(ω<sub>0</sub><sup>2</sup> − γ<sup>2</sup>)<sup>2</sup> + 4λ<sup>2</sup>γ<sup>2</sup></span></span></span>, &nbsp; tg δ = <span class="fr"><span class="n">2λγ</span><span class="d">γ<sup>2</sup> − ω<sub>0</sub><sup>2</sup></span></span></div>
<p>Сдвиг фаз <span class="m">δ</span> всегда отрицателен (<span class="m">−π &lt; δ &lt; 0</span>) — колебания <b>отстают по фазе</b> от вынуждающей силы (при <span class="m">γ = ω<sub>0</sub></span> отставание точно <span class="m"><span class="fr"><span class="n">π</span><span class="d">2</span></span></span>).</p>

<h4>2. Резонансная частота и резонансные кривые</h4>
<p>Находя максимум <span class="m">b(γ)</span> из <span class="m"><span class="fr"><span class="n">db</span><span class="d">dγ</span></span> = 0</span>, получаем <b>резонансную частоту</b>:</p>
<div class="fb">γ<sub>рез</sub> = <span class="sq">ω<sub>0</sub><sup>2</sup> − 2λ<sup>2</sup></span>, &nbsp; b<sub>max</sub> = <span class="fr"><span class="n">f</span><span class="d">2mλ<span class="sq">ω<sub>0</sub><sup>2</sup> − λ<sup>2</sup></span></span></span></div>
<p>Трение оставляет амплитуду конечной и смещает пик влево от <span class="m">ω<sub>0</sub></span>. При <span class="m">ω<sub>0</sub><sup>2</sup> &lt; 2λ<sup>2</sup></span> резонансный пик исчезает вовсе.</p>

<div class="fig">
<svg viewBox="0 0 260 125" aria-label="Резонансные кривые с трением">
  <line x1="25" y1="106" x2="248" y2="106" stroke="#fff" stroke-width="1.3"/>
  <line x1="25" y1="106" x2="25" y2="12" stroke="#fff" stroke-width="1.3"/>
  <text x="240" y="120" fill="#fff" font-size="11">γ</text>
  <text x="8" y="20" fill="#fff" font-size="11">b</text>
  <line x1="125" y1="15" x2="125" y2="106" stroke="#666" stroke-dasharray="3,3"/>
  <text x="119" y="120" fill="#fff" font-size="10">ω<tspan baseline-shift="sub" font-size="7">0</tspan></text>
  <!-- малая λ -->
  <path d="M 25 84 C 78 82, 106 72, 121 18 C 134 72, 165 96, 244 102" fill="none" stroke="#fff" stroke-width="2"/>
  <!-- средняя λ -->
  <path d="M 25 84 C 65 82, 95 72, 114 52 C 135 76, 170 96, 244 102" fill="none" stroke="#bbb" stroke-width="1.5" stroke-dasharray="5,3"/>
  <!-- большая λ -->
  <path d="M 25 84 C 70 84, 130 92, 244 103" fill="none" stroke="#777" stroke-width="1.3" stroke-dasharray="2,3"/>
  <text x="132" y="26" fill="#fff" font-size="9.5">λ<tspan baseline-shift="sub" font-size="7">1</tspan> (мал.)</text>
  <text x="136" y="55" fill="#bbb" font-size="9.5">λ<tspan baseline-shift="sub" font-size="7">2</tspan> (сред.)</text>
  <text x="155" y="88" fill="#888" font-size="9.5">λ<tspan baseline-shift="sub" font-size="7">3</tspan> &gt; ω<tspan baseline-shift="sub" font-size="7">0</tspan>/√2</text>
</svg>
<div class="cap">Резонансные кривые b(γ) при различных коэффициентах трения λ<sub>1</sub> &lt; λ<sub>2</sub> &lt; λ<sub>3</sub></div>
</div>

<h4>3. Средняя поглощаемая мощность (резонанс по энергии)</h4>
<p>В установившемся режиме работа внешней силы компенсирует потери на трение. Вблизи резонанса (<span class="m">|γ − ω<sub>0</sub>| = |ε| ≪ ω<sub>0</sub></span>) средняя поглощаемая мощность имеет лоренцевскую форму:</p>
<div class="fb">I(ε) = ⟨2F⟩ = <span class="fr"><span class="n">f<sup>2</sup>λ</span><span class="d">4m(ε<sup>2</sup> + λ<sup>2</sup>)</span></span></div>
<p>Полуширина резонансной кривой (на уровне половины максимума) равна <span class="m">Δγ = 2λ</span>.</p>`
  },
  {
    id: "t16",
    num: 16,
    variants: [9, 13],
    title: "Движение твёрдого тела. Угловая скорость",
    short: "6 степеней свободы, формула Эйлера v = V + [Ω, r], свойства вектора Ω",
    body: `
<h4>1. Определение твёрдого тела и системы отсчёта</h4>
<p><b>Абсолютно твёрдое тело</b> — система материальных точек, расстояния между которыми неизменны (<span class="m">|<span class="v">r</span><sub>a</sub> − <span class="v">r</span><sub>b</sub>| = const</span>). Его положение полностью задаётся <b>6 координатами</b>: 3 координатами радиус-вектора <span class="m"><span class="v">R</span></span> начала подвижной системы <span class="m">x<sub>1</sub>x<sub>2</sub>x<sub>3</sub></span> (жёстко связанной с телом) относительно неподвижной <span class="m">XYZ</span> и 3 углами поворота (например, углами Эйлера <span class="m">φ, θ, ψ</span>).</p>

<h4>2. Вывод формулы распределения скоростей (формула Эйлера)</h4>
<p>Положение произвольной точки тела в неподвижной системе: <span class="m"><span class="v">r</span><sub>неп</sub> = <span class="v">R</span> + <span class="v">r</span></span>, где <span class="m"><span class="v">r</span></span> — радиус-вектор точки из подвижного начала <span class="m">O</span>. Бесконечно малое перемещение <span class="m">d<span class="v">r</span><sub>неп</sub></span> складывается из поступательного сдвига <span class="m">d<span class="v">R</span></span> и бесконечно малого поворота на угол <span class="m">d<span class="v">φ</span></span> вокруг оси, проходящей через <span class="m">O</span>:</p>
<div class="fb">d<span class="v">r</span><sub>неп</sub> = d<span class="v">R</span> + [d<span class="v">φ</span>, <span class="v">r</span>]</div>
<p>Деля на <span class="m">dt</span>, вводим поступательную скорость <span class="m"><span class="v">V</span> = <span class="fr"><span class="n">d<span class="v">R</span></span><span class="d">dt</span></span></span> и вектор <b>мгновенной угловой скорости</b> <span class="m"><span class="v">Ω</span> = <span class="fr"><span class="n">d<span class="v">φ</span></span><span class="d">dt</span></span></span>:</p>
<div class="fb"><span class="v">v</span> = <span class="v">V</span> + [<span class="v">Ω</span>, <span class="v">r</span>]</div>

<div class="fig">
<svg viewBox="0 0 260 125" aria-label="Угловая скорость твёрдого тела">
  <ellipse cx="145" cy="65" rx="68" ry="42" fill="none" stroke="#888" stroke-width="1.4"/>
  <!-- неподвижная ось -->
  <line x1="20" y1="108" x2="65" y2="108" stroke="#aaa" stroke-width="1.2"/>
  <line x1="20" y1="108" x2="20" y2="62" stroke="#aaa" stroke-width="1.2"/>
  <text x="10" y="116" fill="#aaa" font-size="10">O<tspan baseline-shift="sub" font-size="7">0</tspan></text>
  <!-- R -->
  <line x1="20" y1="108" x2="128" y2="74" stroke="#ccc" stroke-width="1.3" stroke-dasharray="4,2"/>
  <text x="68" y="88" fill="#ccc" font-size="10">R</text>
  <!-- O и Ω -->
  <circle cx="128" cy="74" r="3" fill="#fff"/>
  <text x="115" y="86" fill="#fff" font-size="10">O</text>
  <line x1="128" y1="74" x2="128" y2="14" stroke="#fff" stroke-width="2"/>
  <polygon points="128,10 124,18 132,18" fill="#fff"/>
  <text x="135" y="22" fill="#fff" font-size="11">Ω</text>
  <!-- r и точка P -->
  <line x1="128" y1="74" x2="188" y2="52" stroke="#fff" stroke-width="1.6"/>
  <circle cx="188" cy="52" r="3" fill="#fff"/>
  <text x="158" y="59" fill="#ddd" font-size="10">r</text>
  <!-- v -->
  <line x1="188" y1="52" x2="225" y2="30" stroke="#fff" stroke-width="1.8"/>
  <polygon points="228,28 219,29 223,36" fill="#fff"/>
  <text x="228" y="34" fill="#fff" font-size="11">v</text>
  <!-- V -->
  <line x1="128" y1="74" x2="160" y2="92" stroke="#bbb" stroke-width="1.5"/>
  <text x="163" y="96" fill="#bbb" font-size="10">V</text>
</svg>
<div class="cap">Разложение скорости точки твёрдого тела: v = V + [Ω, r]</div>
</div>

<h4>3. Инвариантность угловой скорости Ω</h4>
<p>При переносе подвижного начала в другую точку <span class="m">O'</span> тела (<span class="m"><span class="v">r</span> = <span class="v">r</span>' + <span class="v">a</span></span>): <span class="m"><span class="v">v</span> = (<span class="v">V</span> + [<span class="v">Ω</span>, <span class="v">a</span>]) + [<span class="v">Ω</span>, <span class="v">r</span>'] = <span class="v">V</span>' + [<span class="v">Ω</span>', <span class="v">r</span>']</span>. Отсюда:</p>
<div class="fb"><span class="v">V</span>' = <span class="v">V</span> + [<span class="v">Ω</span>, <span class="v">a</span>], &nbsp; <span class="v">Ω</span>' = <span class="v">Ω</span></div>
<p><b>Важнейшее свойство:</b> вектор угловой скорости <span class="m"><span class="v">Ω</span></span> не зависит от выбора начала координат в теле (является свободным аксиальным вектором). При <span class="m"><span class="v">V</span> ⊥ <span class="v">Ω</span></span> всегда существует <b>мгновенная ось вращения</b> (линия точек с <span class="m"><span class="v">v</span> = 0</span>).</p>`
  },
  {
    id: "t17",
    num: 17,
    variants: [10, 12],
    title: "Канонические уравнения. Уравнения Гамильтона",
    short: "Преобразование Лежандра, гамильтониан H(p,q,t), канонические уравнения",
    body: `
<h4>1. Переход от лагранжева к гамильтонову формализму</h4>
<p>В механике Лагранжа состояние описывается независимыми переменными <span class="m">(q<sub>i</sub>, <span class="dt">q</span><sub>i</sub>)</span>. В механике Гамильтона переходят к <b>каноническим переменным</b> — координатам <span class="m">q<sub>i</sub></span> и обобщённым импульсам <span class="m">p<sub>i</sub> = <span class="fr"><span class="n">∂L</span><span class="d">∂<span class="dt">q</span><sub>i</sub></span></span></span> с помощью <b>преобразования Лежандра</b>.</p>
<p>Полный дифференциал функции Лагранжа (с учётом <span class="m"><span class="fr"><span class="n">∂L</span><span class="d">∂q<sub>i</sub></span></span> = <span class="dt">p</span><sub>i</sub></span> и <span class="m"><span class="fr"><span class="n">∂L</span><span class="d">∂<span class="dt">q</span><sub>i</sub></span></span> = p<sub>i</sub></span>):</p>
<div class="fb">dL = ∑<span class="dt">p</span><sub>i</sub>dq<sub>i</sub> + ∑p<sub>i</sub>d<span class="dt">q</span><sub>i</sub> + <span class="fr"><span class="n">∂L</span><span class="d">∂t</span></span>dt</div>
<p>Переписывая <span class="m">∑p<sub>i</sub>d<span class="dt">q</span><sub>i</sub> = d(∑p<sub>i</sub><span class="dt">q</span><sub>i</sub>) − ∑<span class="dt">q</span><sub>i</sub>dp<sub>i</sub></span>, вводим <b>функцию Гамильтона (гамильтониан)</b>:</p>
<div class="fb">H(p, q, t) = <span class="opb"><span class="hi">s</span><span class="sy">∑</span><span class="lo">i=1</span></span> p<sub>i</sub><span class="dt">q</span><sub>i</sub> − L</div>
<p>где все <span class="m"><span class="dt">q</span><sub>i</sub></span> выражены через <span class="m">(p, q, t)</span>. Дифференциал функции Гамильтона:</p>
<div class="fb">dH = −∑<span class="dt">p</span><sub>i</sub>dq<sub>i</sub> + ∑<span class="dt">q</span><sub>i</sub>dp<sub>i</sub> − <span class="fr"><span class="n">∂L</span><span class="d">∂t</span></span>dt</div>

<h4>2. Канонические уравнения Гамильтона</h4>
<p>Сравнивая коэффициенты при независимых дифференциалах <span class="m">dp<sub>i</sub>, dq<sub>i</sub>, dt</span>, получаем систему <span class="m">2s</span> симметричных уравнений первого порядка — <b>уравнения Гамильтона</b>:</p>
<div class="fb"><span class="dt">q</span><sub>i</sub> = <span class="fr"><span class="n">∂H</span><span class="d">∂p<sub>i</sub></span></span>, &nbsp; <span class="dt">p</span><sub>i</sub> = −<span class="fr"><span class="n">∂H</span><span class="d">∂q<sub>i</sub></span></span> &nbsp; (i = 1,…,s)</div>
<p>и дополнительное тождество: <span class="m"><big>(</big><span class="fr"><span class="n">∂H</span><span class="d">∂t</span></span><big>)</big><sub>p,q</sub> = −<big>(</big><span class="fr"><span class="n">∂L</span><span class="d">∂t</span></span><big>)</big><sub>q,<span class="dt">q</span></sub></span>.</p>

<h4>3. Следствия и свойства</h4>
<ul>
  <li><b>Полная производная H по времени:</b>
    <div class="fb"><span class="fr"><span class="n">dH</span><span class="d">dt</span></span> = <span class="fr"><span class="n">∂H</span><span class="d">∂t</span></span> + ∑<big>(</big><span class="fr"><span class="n">∂H</span><span class="d">∂q<sub>i</sub></span></span><span class="dt">q</span><sub>i</sub> + <span class="fr"><span class="n">∂H</span><span class="d">∂p<sub>i</sub></span></span><span class="dt">p</span><sub>i</sub><big>)</big> = <span class="fr"><span class="n">∂H</span><span class="d">∂t</span></span></div>
    Если <span class="m">H</span> не зависит явно от <span class="m">t</span>, то <span class="m">H = E = const</span> (для склерономных систем <span class="m">H = T + U</span>).
  </li>
  <li><b>Циклическая координата:</b> если <span class="m">q<sub>k</sub></span> не входит в <span class="m">H</span>, то <span class="m"><span class="dt">p</span><sub>k</sub> = −<span class="fr"><span class="n">∂H</span><span class="d">∂q<sub>k</sub></span></span> = 0 ⇒ p<sub>k</sub> = const</span>.</li>
  <li><b>Скобки Пуассона:</b> для любой величины <span class="m">f(p, q, t)</span> имеем <span class="m"><span class="fr"><span class="n">df</span><span class="d">dt</span></span> = <span class="fr"><span class="n">∂f</span><span class="d">∂t</span></span> + {H, f}</span>, где:
    <div class="fb">{H, f} = ∑<sub>i</sub><big>(</big><span class="fr"><span class="n">∂H</span><span class="d">∂p<sub>i</sub></span></span><span class="fr"><span class="n">∂f</span><span class="d">∂q<sub>i</sub></span></span> − <span class="fr"><span class="n">∂H</span><span class="d">∂q<sub>i</sub></span></span><span class="fr"><span class="n">∂f</span><span class="d">∂p<sub>i</sub></span></span><big>)</big></div>
  </li>
  <li>Уравнения Гамильтона лежат в основе статистической физики (теорема Лиувилля) и квантовой механики.</li>
</ul>`
  },
  {
    id: "t18",
    num: 18,
    variants: [11],
    title: "Канонические уравнения. Функция Рауса",
    short: "Частичное преобразование Лежандра, уравнения Рауса, исключение циклических координат",
    body: `
<h4>1. Назначение и определение функции Рауса</h4>
<p>Иногда удобно выполнить преобразование Лежандра не по всем, а только по <b>части</b> координат — особенно когда система имеет циклические координаты. Пусть координаты разделены на две группы: <span class="m">q = (q<sub>1</sub>,…,q<sub>m</sub>)</span> (по ним переходим к импульсам <span class="m">p</span>) и <span class="m">ξ = (ξ<sub>1</sub>,…,ξ<sub>k</sub>)</span> (оставляем скорости <span class="m"><span class="dt">ξ</span></span>), где <span class="m">m + k = s</span>.</p>
<p><b>Функция Рауса</b> <span class="m">R(q, p, ξ, <span class="dt">ξ</span>, t)</span> определяется частичным преобразованием Лежандра:</p>
<div class="fb">R(q, p, ξ, <span class="dt">ξ</span>, t) = <span class="opb"><span class="hi">m</span><span class="sy">∑</span><span class="lo">i=1</span></span> p<sub>i</sub><span class="dt">q</span><sub>i</sub> − L</div>
<p>(В некоторых учебниках определяют с противоположным знаком <span class="m">R* = L − ∑p<sub>i</sub><span class="dt">q</span><sub>i</sub></span>; здесь приведён стандарт Ландау–Лифшица §41).</p>

<h4>2. Дифференциал и уравнения Рауса</h4>
<p>Вычисляем полный дифференциал функции Рауса, подставляя <span class="m">dL</span>:</p>
<div class="fb">dR = ∑<sub>i</sub>(<span class="dt">q</span><sub>i</sub>dp<sub>i</sub> − <span class="dt">p</span><sub>i</sub>dq<sub>i</sub>) − ∑<sub>j</sub><big>(</big><span class="fr"><span class="n">∂L</span><span class="d">∂ξ<sub>j</sub></span></span>dξ<sub>j</sub> + <span class="fr"><span class="n">∂L</span><span class="d">∂<span class="dt">ξ</span><sub>j</sub></span></span>d<span class="dt">ξ</span><sub>j</sub><big>)</big> − <span class="fr"><span class="n">∂L</span><span class="d">∂t</span></span>dt</div>
<p>Отсюда следует, что относительно <span class="m">(q, p)</span> функция <span class="m">R</span> играет роль <b>гамильтониана</b>, а относительно <span class="m">(ξ, <span class="dt">ξ</span>)</span> — роль <b>лагранжиана</b> (со знаком минус):</p>
<div class="fb"><span class="dt">q</span><sub>i</sub> = <span class="fr"><span class="n">∂R</span><span class="d">∂p<sub>i</sub></span></span>, &nbsp; <span class="dt">p</span><sub>i</sub> = −<span class="fr"><span class="n">∂R</span><span class="d">∂q<sub>i</sub></span></span> &nbsp; (i = 1,…,m)</div>
<div class="fb"><span class="fr"><span class="n">d</span><span class="d">dt</span></span><big>(</big><span class="fr"><span class="n">∂R</span><span class="d">∂<span class="dt">ξ</span><sub>j</sub></span></span><big>)</big> − <span class="fr"><span class="n">∂R</span><span class="d">∂ξ<sub>j</sub></span></span> = 0 &nbsp; (j = 1,…,k)</div>

<h4>3. Исключение циклических координат (метод Рауса)</h4>
<p>Если координаты <span class="m">q<sub>1</sub>,…,q<sub>m</sub></span> — <b>циклические</b> (не входят в <span class="m">L</span>, а значит и в <span class="m">R</span>), то соответствующие импульсы постоянны: <span class="m">p<sub>i</sub> = c<sub>i</sub> = const</span>. Тогда <span class="m">R = R(c, ξ, <span class="dt">ξ</span>, t)</span> зависит только от <span class="m">k = s − m</span> позиционных координат <span class="m">ξ</span>:</p>
<ul>
  <li>Число степеней свободы задачи понижается с <span class="m">s</span> до <span class="m">s − m</span>.</li>
  <li>Решив уравнения Лагранжа для <span class="m">ξ(t)</span> с эффективным лагранжианом <span class="m">−R</span>, циклические координаты находят простым интегрированием: <span class="m">q<sub>i</sub>(t) = ∫ <span class="fr"><span class="n">∂R</span><span class="d">∂c<sub>i</sub></span></span> dt</span>.</li>
</ul>
<p>Энергия через функцию Рауса: <span class="m">E = R − ∑<sub>j</sub> <span class="dt">ξ</span><sub>j</sub> <span class="fr"><span class="n">∂R</span><span class="d">∂<span class="dt">ξ</span><sub>j</sub></span></span></span>.</p>`
  },
  {
    id: "t19",
    num: 19,
    variants: [7, 15],
    title: "Теория операторов. Физические величины в классической и квантовой механике. Определение оператора",
    short: "Функции (число→число) vs операторы (функция→функция), волновая функция",
    body: `
<h4>1. Описание физических величин в классической физике</h4>
<p>В классической механике каждая физическая величина в данной точке пространства и в данный момент времени характеризуется <b>определённым числовым значением</b> (например, проекции скорости <span class="m">v<sub>x</sub>, v<sub>y</sub>, v<sub>z</sub></span>, координаты <span class="m">x, y, z</span>).</p>
<ul>
  <li>Физические величины описываются <b>функциями</b> координат и времени.</li>
  <li><b>Функция</b> — правило, по которому числу (или совокупности чисел) ставится в соответствие другое число.</li>
  <li>Задача классической механики — отыскание функциональных зависимостей между величинами.</li>
</ul>

<h4>2. Описание физических величин в квантовой механике</h4>
<p>В квантовой механике физические величины, вообще говоря, <b>не имеют определённых числовых значений</b> (например, нельзя задать координаты частицы как функции времени <span class="m"><span class="v">r</span>(t)</span>).</p>
<ul>
  <li>Можно говорить лишь о <b>вероятности</b> обнаружить частицу в той или иной области пространства и о <b>среднем значении</b> величины — они вычисляются с помощью <b>волновой функции</b> <span class="m">ψ</span>.</li>
  <li>При измерении данной величины в ансамбле большого числа идентичных независимых систем с одинаковой волновой функцией получаются, вообще говоря, различные числовые значения, а квантовая механика предсказывает вероятности их получения.</li>
  <li>Поэтому в квантовой механике физическая величина характеризуется не числом, а <b>оператором</b>: числовое значение может быть неопределённым, но сам оператор, представляющий величину, <b>вполне определён</b>.</li>
</ul>

<h4>3. Определение оператора</h4>
<p>Если функции связывают числа с числами, то <b>операторы связывают одни функции с другими функциями</b>.</p>
<p><b>Оператором</b> называется правило, с помощью которого каждой функции <span class="m">u</span> из некоторого множества функций сопоставляется функция <span class="m">v</span> из того же или другого множества функций. Операторы обозначают буквами со значком <span class="m">^</span> сверху (<span class="m"><span class="op">L</span>, <span class="op">A</span>, <span class="op">H</span></span>):</p>
<div class="fb"><span class="op">L</span> u = v</div>
<p><i>Пример из лекции:</i> если оператор <span class="m"><span class="op">L</span> = <span class="fr"><span class="n">d</span><span class="d">dx</span></span></span> означает дифференцирование, то <span class="m">v</span> будет производной от <span class="m">u</span>:</p>
<div class="fb"><span class="op">L</span> u = <span class="fr"><span class="n">du</span><span class="d">dx</span></span> = v</div>
<p><b>Основные квантовомеханические операторы:</b></p>
<ul>
  <li>Координата: <span class="m"><span class="op">x</span> = x·</span></li>
  <li>Импульс: <span class="m"><span class="op">p</span><sub>x</sub> = −iħ<span class="fr"><span class="n">∂</span><span class="d">∂x</span></span></span>, векторно <span class="m"><span class="op"><span class="v">p</span></span> = −iħ∇</span></li>
  <li>Кинетическая энергия: <span class="m"><span class="op">T</span> = −<span class="fr"><span class="n">ħ<sup>2</sup></span><span class="d">2m</span></span>Δ</span></li>
  <li>Гамильтониан: <span class="m"><span class="op">H</span> = −<span class="fr"><span class="n">ħ<sup>2</sup></span><span class="d">2m</span></span>Δ + U(<span class="v">r</span>, t)</span></li>
</ul>`
  },
  {
    id: "t20",
    num: 20,
    variants: [8, 14, 20],
    title: "Основные сведения из теории операторов. Определение оператора. Линейные операторы",
    short: "Линейность, сумма/произведение, коммутатор, собственные значения, эрмитовость",
    body: `
<h4>1. Определение оператора и линейного оператора</h4>
<p><b>Оператор</b> <span class="m"><span class="op">L</span></span> — правило, сопоставляющее функции <span class="m">u</span> функцию <span class="m">v = <span class="op">L</span>u</span>. В квантовой механике для выполнения <b>принципа суперпозиции состояний</b> применяются лишь <b>линейные операторы</b>. Оператор <span class="m"><span class="op">L</span></span> называется линейным, если для любых функций <span class="m">u<sub>1</sub>, u<sub>2</sub></span> и любых постоянных чисел <span class="m">a<sub>1</sub>, a<sub>2</sub></span>:</p>
<div class="fb"><span class="op">L</span>(a<sub>1</sub>u<sub>1</sub> + a<sub>2</sub>u<sub>2</sub>) = a<sub>1</sub><span class="op">L</span>u<sub>1</sub> + a<sub>2</sub><span class="op">L</span>u<sub>2</sub></div>

<h4>2. Сумма, произведение, коммутатор и антикоммутатор</h4>
<p>Для любых операторов <span class="m"><span class="op">L</span><sub>1</sub>, <span class="op">L</span><sub>2</sub></span> и любой функции <span class="m">u</span>:</p>
<div class="fb">(<span class="op">L</span><sub>1</sub> ± <span class="op">L</span><sub>2</sub>)u = <span class="op">L</span><sub>1</sub>u ± <span class="op">L</span><sub>2</sub>u, &nbsp; (<span class="op">L</span><sub>1</sub><span class="op">L</span><sub>2</sub>)u = <span class="op">L</span><sub>1</sub>(<span class="op">L</span><sub>2</sub>u)</div>
<p>Произведение операторов, вообще говоря, <b>некоммутативно</b>: <span class="m"><span class="op">L</span><sub>1</sub><span class="op">L</span><sub>2</sub> ≠ <span class="op">L</span><sub>2</sub><span class="op">L</span><sub>1</sub></span>.</p>
<p><i>Пример из лекции:</i> пусть <span class="m"><span class="op">L</span><sub>1</sub> = x</span> (умножение на <span class="m">x</span>), <span class="m"><span class="op">L</span><sub>2</sub> = <span class="fr"><span class="n">d</span><span class="d">dx</span></span></span>. Тогда:</p>
<div class="fb"><span class="op">L</span><sub>1</sub><span class="op">L</span><sub>2</sub>u = x<span class="fr"><span class="n">du</span><span class="d">dx</span></span>, &nbsp; <span class="op">L</span><sub>2</sub><span class="op">L</span><sub>1</sub>u = <span class="fr"><span class="n">d(xu)</span><span class="d">dx</span></span> = u + x<span class="fr"><span class="n">du</span><span class="d">dx</span></span></div>
<p>Операторы <b>коммутируют</b>, если <span class="m"><span class="op">L</span><sub>1</sub><span class="op">L</span><sub>2</sub> = <span class="op">L</span><sub>2</sub><span class="op">L</span><sub>1</sub></span>, и <b>антикоммутируют</b>, если <span class="m"><span class="op">L</span><sub>1</sub><span class="op">L</span><sub>2</sub> = −<span class="op">L</span><sub>2</sub><span class="op">L</span><sub>1</sub></span>. <b>Коммутатор</b> и <b>антикоммутатор</b>:</p>
<div class="fb">[<span class="op">L</span><sub>1</sub>, <span class="op">L</span><sub>2</sub>] = <span class="op">L</span><sub>1</sub><span class="op">L</span><sub>2</sub> − <span class="op">L</span><sub>2</sub><span class="op">L</span><sub>1</sub>, &nbsp; {<span class="op">L</span><sub>1</sub>, <span class="op">L</span><sub>2</sub>} = <span class="op">L</span><sub>1</sub><span class="op">L</span><sub>2</sub> + <span class="op">L</span><sub>2</sub><span class="op">L</span><sub>1</sub></div>

<h4>3. Собственные значения и собственные функции</h4>
<p>Если действие оператора <span class="m"><span class="op">L</span></span> на непрерывную, однозначную и конечную функцию <span class="m">u</span> сводится к умножению на число <span class="m">λ</span>:</p>
<div class="fb"><span class="op">L</span>u = λu</div>
<p>то <span class="m">u</span> — <b>собственная функция</b>, <span class="m">λ</span> — <b>собственное значение</b>. Совокупность всех <span class="m">λ</span> — <b>спектр</b> оператора (дискретный, непрерывный или смешанный). Если одному <span class="m">λ</span> отвечает несколько функций, значение называется <b>вырожденным</b>.</p>

<h4>4. Самосопряжённые (эрмитовы) операторы и их свойства</h4>
<p>Оператор <span class="m"><span class="op">L</span></span> называется <b>самосопряжённым (эрмитовым)</b>, если для любых <span class="m">u, v</span>:</p>
<div class="fb">∫ u* (<span class="op">L</span>v) dV = ∫ (<span class="op">L</span>u)* v dV</div>
<ul>
  <li><b>Действительность собственных значений:</b> полагая <span class="m">v = u</span> (где <span class="m"><span class="op">L</span>u = λu</span>), получаем <span class="m">(λ − λ*)∫|u|<sup>2</sup>dV = 0 ⇒ λ = λ*</span>.</li>
  <li><b>Ортогональность собственных функций (<span class="m">λ<sub>n</sub> ≠ λ<sub>m</sub></span>):</b> из <span class="m">(λ<sub>n</sub> − λ<sub>m</sub>)∫u<sub>m</sub>*u<sub>n</sub>dV = 0</span> следует <span class="m">∫u<sub>m</sub>*u<sub>n</sub>dV = 0</span>; с нормировкой <span class="m">∫u<sub>m</sub>*u<sub>n</sub>dV = δ<sub>mn</sub></span>.</li>
  <li><b>Произведение двух самосопряжённых операторов</b> <span class="m"><span class="op">L</span><sub>1</sub><span class="op">L</span><sub>2</sub></span> самосопряжено тогда и только тогда, когда они <b>коммутируют</b> (<span class="m">[<span class="op">L</span><sub>1</sub>, <span class="op">L</span><sub>2</sub>] = 0</span>).</li>
  <li><b>Полнота и разложение:</b> любая функция раскладывается в ряд <span class="m">u = ∑ a<sub>n</sub>u<sub>n</sub></span>, где <span class="m">a<sub>n</sub> = ∫ u<sub>n</sub>* u dV</span>.</li>
</ul>`
  }
];
