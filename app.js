// Ультралёгкий маршрутизатор без фреймворков для Galaxy Watch 8
(function () {
  "use strict";

  var app = document.getElementById("app");
  var theoryMap = Object.create(null);
  var problemMap = Object.create(null);
  var variantMap = Object.create(null);

  // Индексация данных O(1)
  function initMaps() {
    var i, item;
    for (i = 0; i < window.THEORY_DATA.length; i++) {
      item = window.THEORY_DATA[i];
      theoryMap[item.id] = item;
    }
    for (i = 0; i < window.PROBLEMS_DATA.length; i++) {
      item = window.PROBLEMS_DATA[i];
      problemMap[item.id] = item;
    }
    for (i = 0; i < window.VARIANTS_DATA.length; i++) {
      item = window.VARIANTS_DATA[i];
      variantMap[String(item.num)] = item;
    }
  }

  // Настройка размера шрифта (сохраняется в localStorage)
  var fontSize = 14;
  try {
    var saved = parseInt(localStorage.getItem("tm_fs"), 10);
    if (saved >= 11 && saved <= 20) fontSize = saved;
  } catch (e) {}

  function applyFont() {
    document.documentElement.style.setProperty("--fs", fontSize + "px");
    try { localStorage.setItem("tm_fs", String(fontSize)); } catch (e) {}
  }

  function changeFont(delta) {
    var next = fontSize + delta;
    if (next < 11) next = 11;
    if (next > 20) next = 20;
    if (next !== fontSize) {
      fontSize = next;
      applyFont();
    }
  }

  function go(hash) {
    if (location.hash === hash) {
      render();
    } else {
      location.hash = hash;
    }
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stripTags(str) {
    return String(str).replace(/<[^>]+>/g, "");
  }

  function topbarHTML(title, backHash, showFont) {
    return (
      '<header class="topbar">' +
        '<button class="nav-btn" data-go="' + backHash + '" aria-label="Назад">← Назад</button>' +
        '<div class="top-title">' + esc(title) + '</div>' +
        (showFont
          ? '<div class="font-ctl">' +
              '<button class="mini-btn" data-fs="-1" aria-label="Уменьшить шрифт">A−</button>' +
              '<button class="mini-btn" data-fs="1" aria-label="Увеличить шрифт">A+</button>' +
            '</div>'
          : '<div style="width:4px"></div>') +
      '</header>'
    );
  }

  // 1. Главный экран: ровно 3 кнопки
  function renderHome() {
    app.innerHTML =
      '<section class="home">' +
        '<div class="home-title">Теоретическая механика</div>' +
        '<button class="big-btn" data-go="#theory">' +
          '<span>Теоретические вопросы</span>' +
          '<span class="badge">20</span>' +
        '</button>' +
        '<button class="big-btn" data-go="#problems">' +
          '<span>Задачи</span>' +
          '<span class="badge">20</span>' +
        '</button>' +
        '<button class="big-btn" data-go="#variants">' +
          '<span>Варианты</span>' +
          '<span class="badge">№1–20</span>' +
        '</button>' +
      '</section>';
  }

  // 2. Список теоретических вопросов
  function renderTheoryList(query) {
    var q = (query || "").trim().toLowerCase();
    var items = window.THEORY_DATA;
    var rows = [];
    for (var i = 0; i < items.length; i++) {
      var t = items[i];
      var titlePlain = stripTags(t.title).toLowerCase();
      var shortPlain = stripTags(t.short).toLowerCase();
      if (q && titlePlain.indexOf(q) === -1 && shortPlain.indexOf(q) === -1 && String(t.num) !== q) {
        continue;
      }
      rows.push(
        '<button class="item-btn" data-go="#t/' + t.id + '">' +
          '<span class="item-num">' + t.num + '</span>' +
          '<span class="item-txt">' +
            '<div class="item-title">' + t.title + '</div>' +
            '<div class="item-sub">Вар. ' + t.variants.join(", ") + '</div>' +
          '</span>' +
        '</button>'
      );
    }
    return rows.length ? rows.join("") : '<div class="empty">Ничего не найдено</div>';
  }

  function renderTheoryPage() {
    app.innerHTML =
      topbarHTML("Теория (20)", "#home", false) +
      '<div class="search-wrap">' +
        '<input class="search-input" id="searchBox" type="search" placeholder="Поиск вопроса..." autocomplete="off">' +
      '</div>' +
      '<div class="list" id="listBox">' + renderTheoryList("") + '</div>';

    var input = document.getElementById("searchBox");
    var box = document.getElementById("listBox");
    input.addEventListener("input", function () {
      box.innerHTML = renderTheoryList(input.value);
    });
  }

  // 3. Страница ответа на теоретический вопрос
  function renderTheoryDetail(id) {
    var t = theoryMap[id];
    if (!t) { go("#theory"); return; }
    app.innerHTML =
      topbarHTML("Вопрос №" + t.num, "#theory", true) +
      '<article class="content">' +
        '<div class="doc-head">' + t.title +
          '<div class="doc-meta">Встречается в вариантах: №' + t.variants.join(", №") + '</div>' +
        '</div>' +
        t.body +
        '<div class="footer-nav">' +
          '<button class="nav-btn" data-top="1">↑ Наверх</button>' +
          '<button class="nav-btn" data-go="#theory">К списку</button>' +
        '</div>' +
      '</article>';
  }

  // 4. Список задач
  function renderProblemsList(query) {
    var q = (query || "").trim().toLowerCase();
    var items = window.PROBLEMS_DATA;
    var rows = [];
    for (var i = 0; i < items.length; i++) {
      var p = items[i];
      var titlePlain = stripTags(p.title).toLowerCase();
      var shortPlain = stripTags(p.short).toLowerCase();
      if (q && titlePlain.indexOf(q) === -1 && shortPlain.indexOf(q) === -1 && String(p.num) !== q) {
        continue;
      }
      rows.push(
        '<button class="item-btn" data-go="#p/' + p.id + '">' +
          '<span class="item-num">' + p.num + '</span>' +
          '<span class="item-txt">' +
            '<div class="item-title">' + p.title + '</div>' +
            '<div class="item-sub">Вар. №' + p.variant + ' · ' + p.short + '</div>' +
          '</span>' +
        '</button>'
      );
    }
    return rows.length ? rows.join("") : '<div class="empty">Ничего не найдено</div>';
  }

  function renderProblemsPage() {
    app.innerHTML =
      topbarHTML("Задачи (20)", "#home", false) +
      '<div class="search-wrap">' +
        '<input class="search-input" id="searchBox" type="search" placeholder="Поиск задачи..." autocomplete="off">' +
      '</div>' +
      '<div class="list" id="listBox">' + renderProblemsList("") + '</div>';

    var input = document.getElementById("searchBox");
    var box = document.getElementById("listBox");
    input.addEventListener("input", function () {
      box.innerHTML = renderProblemsList(input.value);
    });
  }

  // 5. Страница решения задачи
  function renderProblemDetail(id) {
    var p = problemMap[id];
    if (!p) { go("#problems"); return; }
    app.innerHTML =
      topbarHTML("Задача №" + p.num, "#problems", true) +
      '<article class="content">' +
        '<div class="doc-head">' + p.title +
          '<div class="doc-meta">Вариант №' + p.variant + '</div>' +
        '</div>' +
        '<div class="stmt"><b>Условие:</b> ' + p.statement + '</div>' +
        p.solution +
        '<div class="footer-nav">' +
          '<button class="nav-btn" data-top="1">↑ Наверх</button>' +
          '<button class="nav-btn" data-go="#problems">К задачам</button>' +
        '</div>' +
      '</article>';
  }

  // 6. Список вариантов (удобная сетка №1–20 для круглого экрана часов)
  function renderVariantsPage() {
    var btns = [];
    for (var i = 0; i < window.VARIANTS_DATA.length; i++) {
      var v = window.VARIANTS_DATA[i];
      btns.push(
        '<button class="v-btn" data-go="#v/' + v.num + '">' +
          v.num + '<span>вар.</span>' +
        '</button>'
      );
    }
    app.innerHTML =
      topbarHTML("Варианты (1–20)", "#home", false) +
      '<div class="v-grid">' + btns.join("") + '</div>';
  }

  // 7. Страница конкретного варианта (Вопросы 1, 2 + Задача)
  function renderVariantDetail(numStr) {
    var v = variantMap[numStr];
    if (!v) { go("#variants"); return; }
    var q1 = theoryMap[v.theory[0]];
    var q2 = theoryMap[v.theory[1]];
    var pr = problemMap[v.problem];

    app.innerHTML =
      topbarHTML("Вариант №" + v.num, "#variants", true) +
      '<div class="jumps">' +
        '<button class="jump-btn" data-jump="vq1">Вопрос 1</button>' +
        '<button class="jump-btn" data-jump="vq2">Вопрос 2</button>' +
        '<button class="jump-btn" data-jump="vp">Задача</button>' +
      '</div>' +
      '<article class="content">' +
        '<section id="vq1" class="var-block">' +
          '<div class="sec-tag">Вопрос 1</div>' +
          '<div class="doc-head">' + q1.title + '</div>' +
          q1.body +
        '</section>' +
        '<section id="vq2" class="var-block">' +
          '<div class="sec-tag">Вопрос 2</div>' +
          '<div class="doc-head">' + q2.title + '</div>' +
          q2.body +
        '</section>' +
        '<section id="vp" class="var-block">' +
          '<div class="sec-tag">Задача (Вар. №' + v.num + ')</div>' +
          '<div class="doc-head">' + pr.title + '</div>' +
          '<div class="stmt"><b>Условие:</b> ' + pr.statement + '</div>' +
          pr.solution +
        '</section>' +
        '<div class="footer-nav">' +
          '<button class="nav-btn" data-top="1">↑ Наверх</button>' +
          '<button class="nav-btn" data-go="#variants">Все варианты</button>' +
        '</div>' +
      '</article>';
  }

  // Главный рендер по текущему hash
  function render() {
    var h = location.hash || "#home";
    window.scrollTo(0, 0);

    if (h === "#theory") {
      renderTheoryPage();
    } else if (h.indexOf("#t/") === 0) {
      renderTheoryDetail(h.slice(3));
    } else if (h === "#problems") {
      renderProblemsPage();
    } else if (h.indexOf("#p/") === 0) {
      renderProblemDetail(h.slice(3));
    } else if (h === "#variants") {
      renderVariantsPage();
    } else if (h.indexOf("#v/") === 0) {
      renderVariantDetail(h.slice(3));
    } else {
      renderHome();
    }
  }

  // Единый делегированный обработчик кликов (минимум слушателей = 0 лагов)
  app.addEventListener("click", function (e) {
    var el = e.target;
    while (el && el !== app) {
      if (el.hasAttribute("data-go")) {
        go(el.getAttribute("data-go"));
        return;
      }
      if (el.hasAttribute("data-fs")) {
        changeFont(parseInt(el.getAttribute("data-fs"), 10));
        return;
      }
      if (el.hasAttribute("data-top")) {
        window.scrollTo(0, 0);
        return;
      }
      if (el.hasAttribute("data-jump")) {
        var target = document.getElementById(el.getAttribute("data-jump"));
        if (target) target.scrollIntoView({ behavior: "auto", block: "start" });
        return;
      }
      el = el.parentNode;
    }
  });

  window.addEventListener("hashchange", render);

  initMaps();
  applyFont();
  render();
})();
