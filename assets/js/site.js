/* Brinderoz — interações do site. Todo o conteúdo já está no HTML;
   este arquivo só adiciona movimento e interatividade. */
(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.add("js");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Páginas internacionais informam idioma, moeda e textos no <html>; sem isso, vale o pt-BR.
  var lang = doc.lang || "pt-BR";
  var txt = function (k, padrao) { return doc.getAttribute("data-" + k) || padrao; };
  var brl = new Intl.NumberFormat(lang, { style: "currency", currency: txt("moeda", "BRL") });

  /* ---------- Cabeçalho ---------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    var toggle = header.querySelector(".nav-toggle");
    if (toggle) toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      header.classList.toggle("menu-open", open);
      doc.classList.toggle("no-scroll", open);
      toggle.setAttribute("aria-label", open ? txt("fechar", "Fechar menu") : txt("abrir", "Abrir menu"));
    });

    header.querySelectorAll(".nav-trigger").forEach(function (btn) {
      var menu = document.getElementById(btn.getAttribute("aria-controls"));
      if (!menu) return;
      var li = btn.parentElement;
      var set = function (open) {
        btn.setAttribute("aria-expanded", String(open));
        menu.classList.toggle("is-open", open);
      };
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        set(btn.getAttribute("aria-expanded") !== "true");
      });
      if (window.matchMedia("(hover: hover) and (min-width: 961px)").matches) {
        var t;
        li.addEventListener("mouseenter", function () { clearTimeout(t); set(true); });
        li.addEventListener("mouseleave", function () { t = setTimeout(function () { set(false); }, 140); });
      }
      document.addEventListener("click", function (e) { if (!li.contains(e.target)) set(false); });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") { set(false); btn.focus(); }
      });
    });
  }

  /* ---------- Revelação única de gráficos e números ---------- */
  function countUp(el) {
    var to = parseFloat(el.getAttribute("data-count-to"));
    var isMoney = el.getAttribute("data-format") === "brl";
    var fmt = function (v) { return isMoney ? brl.format(v) : Math.round(v).toLocaleString(lang); };
    if (reduced) { el.textContent = fmt(to); return; }
    var start = null, dur = 1100;
    var step = function (ts) {
      if (!start) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      var eased = 1 - Math.pow(1 - p, 4);
      el.textContent = fmt(to * eased);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  var revealIO = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add("is-in");
      en.target.querySelectorAll("[data-count-to]").forEach(countUp);
      revealIO.unobserve(en.target);
    });
  }, { threshold: 0.35 }) : null;

  document.querySelectorAll(".hero-stage").forEach(function (el) {
    requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add("is-in"); var d = el.querySelector(".device-wrap"); if (d) d.classList.add("is-in"); }); });
  });
  document.querySelectorAll(".reveal-bars").forEach(function (el) {
    if (revealIO) revealIO.observe(el); else el.classList.add("is-in");
  });
  document.querySelectorAll("[data-shop-hub], [data-motion]").forEach(function (el) {
    if (revealIO && !reduced) revealIO.observe(el); else el.classList.add("is-in");
  });

  /* ---------- Sistema do hero: começa inclinado e endireita com a rolagem ---------- */
  var tiltEl = document.querySelector("[data-tilt]");
  if (tiltEl && !reduced && window.matchMedia("(min-width: 641px)").matches) {
    var tiltUi = tiltEl.querySelector(".ui");
    var ticking = false;
    var applyTilt = function () {
      ticking = false;
      var r = tiltEl.getBoundingClientRect();
      var vh = window.innerHeight;
      var p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.75)));
      tiltUi.style.setProperty("--tilt", (16 * (1 - p)).toFixed(2) + "deg");
      tiltUi.style.setProperty("--tilt-s", (0.94 + 0.06 * p).toFixed(3));
    };
    applyTilt();
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(applyTilt); }
    }, { passive: true });
    window.addEventListener("resize", applyTilt);
  }

  /* ---------- Entrada suave dos blocos ---------- */
  var soft = document.querySelectorAll(".section-head, .segments > li, .news > li, .plans > .plan, .pair, .posts > li, .int-group, .faq, .cta-band, .shop-model, .shop-hub-copy, .tour, .apps-copy, .feat-list > li, .summary");
  if (!reduced && "IntersectionObserver" in window) {
    var softIO = new IntersectionObserver(function (entries) {
      var n = 0;
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.style.setProperty("--d", Math.min(n++, 6) * 70 + "ms");
        en.target.classList.add("on");
        softIO.unobserve(en.target);
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -6% 0px" });
    soft.forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.classList.add("rise");
      softIO.observe(el);
    });
  }

  /* ---------- Passo a passo em abas ---------- */
  document.querySelectorAll("[data-tour]").forEach(function (root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll("[role=tab]"));
    var panels = Array.prototype.slice.call(root.querySelectorAll(".tour-panel"));
    var cur = 0, auto = !reduced, timer = null, seen = false;
    root.classList.add("is-live");
    var show = function (i, focus) {
      cur = i;
      tabs.forEach(function (t, k) {
        t.setAttribute("aria-selected", String(k === i));
        t.tabIndex = k === i ? 0 : -1;
        panels[k].classList.toggle("is-on", k === i);
      });
      if (focus) tabs[i].focus();
      var bars = panels[i].querySelector(".reveal-bars");
      if (bars) { bars.classList.add("is-in"); bars.querySelectorAll("[data-count-to]").forEach(countUp); }
    };
    var plan = function () {
      clearTimeout(timer);
      root.classList.toggle("is-auto", auto && seen);
      if (auto && seen) timer = setTimeout(function () { show((cur + 1) % tabs.length); plan(); }, 6500);
    };
    var stop = function () { auto = false; plan(); };
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { stop(); show(i); });
      t.addEventListener("keydown", function (e) {
        var k = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
        if (!k) return;
        e.preventDefault(); stop(); show((i + k + tabs.length) % tabs.length, true);
      });
    });
    root.querySelector(".tour-panels").addEventListener("pointerdown", stop);
    root.addEventListener("focusin", function (e) { if (e.target.matches("input")) stop(); });
    show(0);
    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { seen = en[0].isIntersecting; plan(); }, { threshold: 0.3 }).observe(root);
  });

  var chegada = location.hash;

  /* Chegada por âncora: as imagens que carregam no caminho mudam a altura, então confere o ponto final */
  var alvo = chegada.length > 1 && document.getElementById(chegada.slice(1));
  var tipoNav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
  if (alvo && (!tipoNav || tipoNav.type === "navigate")) {
    var mexeu = false, ultimo = -1, vezes = 0, certo = 0;
    ["wheel", "touchstart", "keydown", "pointerdown"].forEach(function (n) { addEventListener(n, function () { mexeu = true; }, { passive: true, once: true }); });
    var confere = setInterval(function () {
      if (mexeu || ++vezes > 20) return clearInterval(confere);
      var y = Math.round(scrollY);
      if (y !== ultimo) { ultimo = y; return; }
      var margem = parseFloat(getComputedStyle(alvo).scrollMarginTop) || 0;
      if (Math.abs(alvo.getBoundingClientRect().top - margem) > 4) { certo = 0; alvo.scrollIntoView({ behavior: "instant", block: "start" }); } else if (++certo > 3) clearInterval(confere);
    }, 250);
  }

  /* ---------- Planos no celular: lista recolhida e tabela de um plano por vez ---------- */
  if (window.matchMedia("(max-width: 760px)").matches) {
    document.querySelectorAll(".plans .plan").forEach(function (p) {
      var h = p.querySelector(".plan-head h3");
      var b = document.createElement("button");
      b.type = "button";
      b.className = "plan-abre";
      b.setAttribute("aria-labelledby", h.id);
      var set = function (open) { p.classList.toggle("is-fechado", !open); b.setAttribute("aria-expanded", String(open)); };
      b.addEventListener("click", function () { set(p.classList.contains("is-fechado")); });
      p.prepend(b);
      set(p.classList.contains("is-featured"));
    });
  }
  /* Voltar: retorna ao ponto exato de onde a pessoa veio dentro do site */
  document.querySelectorAll("[data-voltar]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      var veio = document.referrer && new URL(document.referrer);
      if (e.ctrlKey || e.metaKey || e.shiftKey || !veio || veio.origin !== location.origin || veio.pathname !== "/") return;
      e.preventDefault();
      location.hash === chegada && history.length > 1 ? history.back() : location.assign(a.href);
    });
  });
  /* ---------- Comparador de planos ---------- */
  var tabela = document.querySelector(".compare");
  if (tabela) {
    var picks = Array.prototype.slice.call(document.querySelectorAll("[data-cmp-pick]"));
    var dif = document.querySelector("[data-cmp-dif]");
    var tudo = document.querySelector("[data-cmp-tudo]");
    var grupos = Array.prototype.slice.call(tabela.tBodies);
    var telaMedia = window.matchMedia("(max-width: 1180px)"), telaPequena = window.matchMedia("(max-width: 760px)");
    var abre = function (tb, sim) { tb.classList.toggle("is-closed", !sim); tb.querySelector("button").setAttribute("aria-expanded", String(sim)); };
    var rotulo = function () { tudo.textContent = grupos.some(function (g) { return !g.hidden && g.classList.contains("is-closed"); }) ? "Abrir tudo" : "Fechar tudo"; };
    var pinta = function () {
      var qtd = telaPequena.matches ? 2 : telaMedia.matches ? 3 : 0;
      var usados = picks.slice(0, qtd);
      picks.forEach(function (s, i) { s.closest("label").hidden = i >= qtd; });
      var cols = usados.map(function (s) { return +s.value; });
      var ver = function (i) { return !qtd || cols.indexOf(i) >= 0; };
      tabela.style.setProperty("--n", qtd || 8);
      Array.prototype.forEach.call(tabela.tHead.rows[0].cells, function (c, i) { if (i) c.hidden = !ver(i - 1); });
      var so = dif.getAttribute("aria-checked") === "true";
      grupos.forEach(function (tb) {
        var total = 0, sub = null, subTem = false;
        Array.prototype.forEach.call(tb.rows, function (tr) {
          if (tr.classList.contains("cmp-group")) { if (sub) sub.hidden = !subTem; sub = tr; subTem = false; return; }
          if (!tr.classList.contains("cmp-linha")) return;
          var vals = [];
          for (var i = 1; i < tr.cells.length; i++) { tr.cells[i].hidden = !ver(i - 1); if (ver(i - 1)) vals.push(tr.cells[i].textContent); }
          tr.hidden = so && vals.every(function (v) { return v === vals[0]; });
          if (!tr.hidden) { total++; subTem = true; }
        });
        if (sub) sub.hidden = !subTem;
        tb.hidden = !total;
        tb.querySelector("small").textContent = total + (so ? (total === 1 ? " diferença" : " diferenças") : (total === 1 ? " item" : " itens"));
      });
      rotulo();
    };
    picks.forEach(function (s) {
      s.dataset.antes = s.value;
      s.addEventListener("change", function () {
        picks.forEach(function (o) { if (o !== s && o.value === s.value) { o.value = s.dataset.antes; } });
        var qtd = telaPequena.matches ? 2 : 3;
        var ord = picks.slice(0, qtd).map(function (o) { return +o.value; }).sort(function (a, b) { return a - b; });
        picks.forEach(function (o, i) { if (i < qtd) o.value = ord[i]; o.dataset.antes = o.value; });
        pinta();
      });
    });
    dif.addEventListener("click", function () {
      var on = dif.getAttribute("aria-checked") !== "true";
      dif.setAttribute("aria-checked", String(on));
      pinta();
      if (on) grupos.forEach(function (g) { abre(g, true); });
      rotulo();
    });
    tudo.addEventListener("click", function () {
      var abrir = tudo.textContent === "Abrir tudo";
      grupos.forEach(function (g) { abre(g, abrir); });
      rotulo();
    });
    grupos.forEach(function (tb, i) {
      tb.querySelector("button").addEventListener("click", function () { abre(tb, tb.classList.contains("is-closed")); rotulo(); });
      abre(tb, i < (telaPequena.matches ? 1 : 2));
    });
    var topo = function () { tabela.style.setProperty("--topo", document.querySelector(".site-header").offsetHeight + "px"); };
    topo();
    window.addEventListener("resize", topo);
    telaMedia.addEventListener("change", pinta);
    telaPequena.addEventListener("change", pinta);
    pinta();
  }

  /* ---------- Barra de ação no celular: some perto do topo e da chamada final ---------- */
  var dock = document.querySelector("[data-dock]");
  if (dock && "IntersectionObserver" in window) {
    var perto = new Set();
    var dockIO = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) perto.add(e.target); else perto.delete(e.target); });
      dock.classList.toggle("is-on", perto.size === 0);
    });
    document.querySelectorAll(".hero .btn-row, .tp .btn-row, .hero-plain, .cta-band, .site-footer").forEach(function (el) { dockIO.observe(el); });
  }

  /* ---------- Simulador de margem do orçamento ---------- */
  document.querySelectorAll("[data-quote]").forEach(function (q) {
    var range = q.querySelector("input[type=range]");
    var out = q.querySelector("output");
    var rows = q.querySelectorAll("tr[data-cost]");
    var totalEl = q.querySelector("[data-total]");
    var marginEl = q.querySelector("[data-margin]");
    var update = function () {
      var mk = parseFloat(range.value) / 100;
      var total = 0, cost = 0;
      rows.forEach(function (r) {
        var c = parseFloat(r.getAttribute("data-cost"));
        var qty = parseFloat(r.getAttribute("data-qty"));
        var unit = c * (1 + mk);
        r.querySelector("[data-unit]").textContent = brl.format(unit);
        r.querySelector("[data-line]").textContent = brl.format(unit * qty);
        total += unit * qty; cost += c * qty;
      });
      var margin = total ? (total - cost) / total : 0;
      out.textContent = Math.round(mk * 100) + "%";
      totalEl.textContent = brl.format(total);
      marginEl.textContent = (margin * 100).toLocaleString(lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + "%";
      var box = marginEl.parentElement;
      box.classList.toggle("is-good", margin >= 0.3);
      box.classList.toggle("is-low", margin < 0.2);
    };
    range.addEventListener("input", update);
    update();
  });

  /* ---------- Nota fiscal: emissão animada ---------- */
  document.querySelectorAll("[data-fiscal]").forEach(function (root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll("[role=tab]"));
    var ind = root.querySelector(".fiscal-tab-ind");
    var steps = Array.prototype.slice.call(root.querySelectorAll("[data-step]"));
    var authLabel = root.querySelector("[data-authority-label]");
    var replay = root.querySelector("[data-replay]");
    var timers = [];
    var started = false;
    var current = root.querySelector(".doc:not([hidden])");

    var panelOf = function (t) { return document.getElementById(t.getAttribute("aria-controls")); };
    var moveInd = function (t) {
      if (!ind || !t) return;
      ind.style.width = t.offsetWidth + "px";
      ind.style.transform = "translateX(" + t.offsetLeft + "px)";
    };
    var clear = function () { timers.forEach(clearTimeout); timers = []; };
    var typeKey = function (doc) {
      var code = doc.querySelector("[data-type]");
      if (!code) return;
      var full = code.getAttribute("data-type");
      if (reduced) { code.textContent = full; return; }
      var i = 0;
      code.textContent = "";
      var step = function () {
        i += 2;
        code.textContent = full.slice(0, i);
        if (i < full.length) timers.push(setTimeout(step, 22));
      };
      step();
    };
    var setStage = function (doc, n) {
      doc.querySelectorAll("[data-at]").forEach(function (el) {
        el.classList.toggle("on", parseInt(el.getAttribute("data-at"), 10) <= n);
      });
      steps.forEach(function (li) {
        var s = parseInt(li.getAttribute("data-step"), 10);
        li.classList.toggle("done", s < n || (n >= 5 && s === 5));
        li.classList.toggle("active", s === n && n < 5);
      });
      var st = doc.querySelector("[data-status]");
      if (st) { st.textContent = n >= 5 ? "Autorizada" : "Em emissão"; st.classList.toggle("ok", n >= 5); }
      if (n === 2) doc.querySelectorAll("[data-count-to]").forEach(countUp);
      if (n === 3) typeKey(doc);
      if (n >= 5 && reduced) doc.querySelectorAll("[data-count-to]").forEach(countUp);
    };
    var run = function (doc) {
      clear();
      if (authLabel) authLabel.textContent = doc.getAttribute("data-authority");
      if (reduced) { setStage(doc, 5); typeKey(doc); return; }
      setStage(doc, 0);
      [1, 2, 3, 4, 5].forEach(function (n, i) {
        timers.push(setTimeout(function () { setStage(doc, n); }, 300 + i * (n === 4 ? 1000 : 850)));
      });
    };
    var select = function (t, focus) {
      tabs.forEach(function (x) {
        var on = x === t;
        x.setAttribute("aria-selected", String(on));
        x.tabIndex = on ? 0 : -1;
        panelOf(x).hidden = !on;
      });
      moveInd(t);
      current = panelOf(t);
      if (focus) t.focus();
      run(current);
    };

    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(t); });
      t.addEventListener("keydown", function (e) {
        var k = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!k) return;
        e.preventDefault();
        select(tabs[(i + k + tabs.length) % tabs.length], true);
      });
    });
    if (replay) replay.addEventListener("click", function () { run(current); });
    window.addEventListener("resize", function () {
      moveInd(root.querySelector("[role=tab][aria-selected=true]"));
    });
    moveInd(tabs[0]);
    if (!reduced) setStage(current, 0); else setStage(current, 5);

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en, obs) {
        if (en[0].isIntersecting && !started) { started = true; run(current); obs.disconnect(); }
      }, { threshold: 0.35 }).observe(root);
    } else { run(current); }
  });

  /* ---------- Cenas em passos (mascote e produção com celular) ---------- */
  document.querySelectorAll("[data-passos]").forEach(function (el) {
    var n = parseInt(el.getAttribute("data-passos"), 10), vis = true;
    if (reduced) { el.setAttribute("data-passo", n - 1); return; }
    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { vis = en[0].isIntersecting; }, { threshold: 0.2 }).observe(el);
    setInterval(function () {
      if (vis && !document.hidden) el.setAttribute("data-passo", (parseInt(el.getAttribute("data-passo"), 10) + 1) % n);
    }, 2600);
  });

  /* ---------- Kanban de produção em movimento ---------- */
  var board = document.querySelector("[data-kanban-live]");
  if (!board || reduced || !board.animate) return;

  var cols = Array.prototype.slice.call(board.querySelectorAll(".k-col"));
  var lists = cols.map(function (c) { return c.querySelector(".k-list"); });
  var badges = cols.map(function (c) { return c.querySelector(".k-head em"); });
  var last = lists.length - 1;
  var cursor = last - 1;
  var visible = false;
  var timer = null;
  var nextNum = parseInt(board.getAttribute("data-next") || "4200", 10);

  function bump(i, d) {
    var b = badges[i];
    if (b) b.textContent = String(Math.max(0, parseInt(b.textContent, 10) + d));
  }

  function flip(mutate) {
    var cards = Array.prototype.slice.call(board.querySelectorAll(".k-card"));
    var before = new Map();
    cards.forEach(function (c) { before.set(c, c.getBoundingClientRect()); });
    var moved = mutate();
    board.querySelectorAll(".k-card").forEach(function (c) {
      var a = before.get(c);
      if (!a) {
        c.animate([{ opacity: 0, transform: "translateY(-10px) scale(.96)" }, { opacity: 1, transform: "none" }],
          { duration: 420, easing: "cubic-bezier(.22,1,.36,1)" });
        return;
      }
      var b = c.getBoundingClientRect();
      var dx = a.left - b.left, dy = a.top - b.top;
      if (!dx && !dy) return;
      var lift = c === moved;
      c.animate([
        { transform: "translate(" + dx + "px," + dy + "px)" + (lift ? " rotate(-1.5deg) scale(1.03)" : "") },
        { transform: "none" }
      ], { duration: lift ? 640 : 460, easing: "cubic-bezier(.22,1,.36,1)" });
    });
  }

  function tick() {
    var from = lists[cursor], to = lists[cursor + 1];
    var card = from && from.querySelector(".k-card");
    if (card) {
      flip(function () {
        to.insertBefore(card, to.firstChild);
        bump(cursor, -1); bump(cursor + 1, 1);
        if (cursor + 1 === last) {
          var tag = card.querySelector(".k-tag");
          if (tag) { tag.className = "k-tag ok"; tag.innerHTML = "<span>" + txt("status", "STATUS") + "</span><span>" + txt("entregue", "Entregue") + "</span>"; }
          var extra = to.querySelectorAll(".k-card");
          if (extra.length > 3) extra[extra.length - 1].remove();
        }
        if (cursor === 0) {
          var src = lists[last].querySelector(".k-card:last-child") || card;
          var fresh = src.cloneNode(true);
          var num = fresh.querySelector(".k-top span");
          if (num) num.textContent = txt("no", "Nº") + (nextNum++);
          var t = fresh.querySelector(".k-tag");
          if (t) { t.className = "k-tag"; t.innerHTML = "<span>" + txt("urgente", "URGENTE") + "</span><span>" + txt("dias", "3 dias restantes") + "</span>"; }
          lists[0].appendChild(fresh);
          bump(0, 1);
        }
        card.classList.add("is-landing");
        setTimeout(function () { card.classList.remove("is-landing"); }, 900);
        return card;
      });
    }
    cursor = cursor - 1 < 0 ? last - 1 : cursor - 1;
  }

  function run() {
    clearInterval(timer);
    if (visible && !document.hidden) timer = setInterval(tick, 2300);
  }
  new IntersectionObserver(function (en) { visible = en[0].isIntersecting; run(); }, { threshold: 0.2 }).observe(board);
  document.addEventListener("visibilitychange", run);
})();
