// Monta as páginas em outros idiomas com o mesmo visual do site em português.
import { site } from "../content.mjs";
import { avisoCookies, linkCookies, metaHead } from "../meta.mjs";
import { idiomas, base, chaves, caminho, versoes, updated, menuIdiomas } from "./base.mjs";

export function paginasIntl({ esc, abs, I, spIco, logo, PEEL, ASSET_V }) {
  const zap = (l) => `${site.whatsapp.split("?")[0]}?text=${encodeURIComponent(l.wa)}`;
  const checks = (list) => `<ul class="checks">${list.map((t) => `<li>${I.check}<span>${esc(t)}</span></li>`).join("")}</ul>`;

  function kit(l) {
    const u = l.ui;
    const money = (n) => n.toLocaleString(l.lang, { style: "currency", currency: l.currency });
    const dias = (n) => (n === 1 ? u.day : u.days.replace("{n}", n));
    const cta = (cls = "btn-primary", texto = u.cta) => `<a class="btn ${cls}" href="${zap(l)}">${I.wa} ${esc(texto)}</a>`;
    const note = `<p class="hero-note">${u.note.map((t) => `<span>${I.check}${esc(t)}</span>`).join("")}</p>`;
    const h = `/${l.dir}/`;

    const header = (k) => `<a class="skip" href="#conteudo">${esc(u.skip)}</a>
<header class="site-header">
  <nav class="wrap nav" aria-label="${esc(u.main)}">
    <a class="brand" href="${h}" aria-label="${esc(u.homeAria)}">${logo()}</a>
    ${menuIdiomas({ k, atual: l.lang, rotulo: esc(u.languages), chev: I.chev })}
    <button class="nav-toggle" type="button" aria-expanded="false" aria-label="${esc(u.open)}"><span></span><span></span><span></span></button>
    <ul class="nav-links">
      ${Object.keys(l.segs).length ? `<li><button class="nav-trigger" type="button" aria-expanded="false" aria-controls="menu-seg">${esc(u.trades)} ${I.chev}</button>
        <div class="nav-menu" id="menu-seg">${chaves.map((k) => `<a href="${caminho(l, k)}"><strong>${esc(l.segs[k].nav)}</strong><span>${esc(l.segs[k].note)}</span></a>`).join("")}</div></li>` : `<li><a href="${h}#trades">${esc(u.trades)}</a></li>`}
      <li><a href="${h}#features">${esc(u.features)}</a></li>
      <li><a href="${h}#faq">${esc(u.faq)}</a></li>
    </ul>
    <div class="nav-cta">${cta("btn-primary", u.ctaShort)}</div>
  </nav>
</header>`;

    const footer = (k) => {
      const col = (t, items) => `<div><h2>${esc(t)}</h2><ul>${items.join("")}</ul></div>`;
      const a = (href, t, extra = "") => `<li><a href="${href}"${extra}>${esc(t)}</a></li>`;
      const br = versoes(k)[0][1];
      return `<footer class="site-footer"><div class="wrap">
    <div class="footer-grid">
      <div class="footer-brand"><a href="${h}" aria-label="${esc(u.homeAria)}">${logo()}</a><p>${esc(u.footer)}</p></div>
      ${col(u.product, [a(`${h}#features`, u.features), a(`${h}#faq`, u.faq), a(site.youtube, "YouTube")])}
      ${Object.keys(l.segs).length ? col(u.trades, chaves.map((c) => a(caminho(l, c), l.segs[c].nav))) : ""}
      ${col(u.languages, [a(br, "Português (Brasil)", ' lang="pt-BR" hreflang="pt-BR"'), ...idiomas.map((x) => a(caminho(x, k) || caminho(x, "home"), x.nome, ` lang="${x.lang}" hreflang="${x.lang}"`))])}
      ${col(u.contact, [a(zap(l), "WhatsApp")])}
    </div>
    <div class="footer-base"><span>© 2027 Brinderoz. ${esc(u.rights)}</span>
      <span class="footer-legal">${[["termos", u.terms], ["privacidade", u.privacy]].map(([p, t]) => `<a href="${site.erp}/${p}" hreflang="pt-BR">${esc(t)}${u.inPt ? ` (${esc(u.inPt)})` : ""}</a>`).join("")}${linkCookies(l.lang)}</span></div>
  </div></footer>
<div class="cta-dock" data-dock>${cta()}</div>
${avisoCookies(l.lang, site.erp)}`;
    };

    const layout = ({ k, title, description, body, ld }) => {
      const path = caminho(l, k), url = abs(path);
      const vs = versoes(k);
      const graph = { "@context": "https://schema.org", "@graph": [
        { "@type": "Organization", "@id": abs("/#organization"), name: "Brinderoz", url: abs("/"), logo: abs("/assets/logo-512.png"), sameAs: [site.youtube] },
        { "@type": "SoftwareApplication", "@id": `${url}#software`, name: "Brinderoz", url: abs(h), applicationCategory: "BusinessApplication", operatingSystem: "Web", inLanguage: "pt-BR", description: l.home.description, publisher: { "@id": abs("/#organization") } },
        { "@type": "WebPage", "@id": `${url}#webpage`, url, name: title, description, inLanguage: l.lang, about: { "@id": `${url}#software` }, dateModified: updated },
        ...ld] };
      const attrs = { moeda: l.currency, abrir: u.open, fechar: u.close, status: u.status, entregue: u.delivered, no: "#", urgente: u.urgent, dias: dias(3) };
      return { path, updated, html: `<!doctype html>
<html lang="${l.lang}" ${Object.entries(attrs).map(([n, v]) => `data-${n}="${esc(v)}"`).join(" ")}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
<link rel="canonical" href="${url}">
${vs.map(([hl, p]) => `<link rel="alternate" hreflang="${hl}" href="${abs(p)}">`).join("\n")}
<meta name="theme-color" content="#ffffff">
<meta property="og:type" content="website">
<meta property="og:locale" content="${l.og}">
<meta property="og:site_name" content="Brinderoz">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${abs("/assets/logo-512.png")}">
<meta name="twitter:card" content="summary">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" type="image/png" sizes="96x96" href="/assets/icone/brinderoz-96.png">
<link rel="icon" type="image/png" sizes="192x192" href="/assets/icone/brinderoz-192.png">
<link rel="icon" type="image/svg+xml" href="/assets/icone/brinderoz.svg">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="/assets/css/site.css?v=${ASSET_V}">
${metaHead}
<script src="/assets/js/site.js?v=${ASSET_V}" defer></script>
<script src="/assets/js/medicao.js?v=${ASSET_V}" defer></script>
<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, "\\u003c")}</script>
</head>
<body>
${header(k)}
<main id="conteudo">
${body}
</main>
${footer(k)}
</body>
</html>
` };
    };

    /* Telas do sistema recriadas */
    const kanban = (s, b) => {
      let n = 4100;
      const counts = [12, 8, 9, 5, 64];
      const cols = s.cols.map((nome, c) => {
        const cards = [0, 1, 2].slice(0, c === 3 ? 2 : 3).map((j) => {
          const x = (c * 2 + j) % s.items.length, d = 1 + ((c + j * 2) % 5);
          const tag = c === 4 ? `<div class="k-tag ok"><span>${esc(u.status)}</span><span>${esc(u.delivered)}</span></div>`
            : c === 0 && j === 1 ? `<div class="k-tag wait"><span>${esc(u.waiting)}</span><span>${esc(u.art)}</span></div>`
            : `<div class="k-tag"><span>${esc(u.urgent)}</span><span>${esc(dias(d))}</span></div>`;
          const data = new Date(Date.UTC(2027, 0, 5 + ((c * 3 + j) % 20))).toLocaleDateString(l.lang, { day: "2-digit", month: "2-digit", timeZone: "UTC" });
          return `<div class="k-card"><div class="k-top"><b class="k-nome">${esc(u.clients[(c * 3 + j) % u.clients.length])}</b><span>#${n++}</span></div>${tag}
<div class="k-item"><span>${esc(s.items[x])}</span><b>×${b.items[x]}</b></div>
<div class="k-meta"><span>${esc((j + c) % 2 ? u.pickup : u.ship)}</span><span>${data}</span></div><div class="k-wa">${esc(u.msg)}</div></div>`;
        }).join("");
        return `<div class="k-col"><div class="k-head">${esc(nome)}<em>${counts[c]}</em></div><div class="k-list">${cards}</div></div>`;
      }).join("");
      return `<figure class="ui" aria-label="${esc(u.prod)}" style="margin:0"><div class="ui-bar"><span class="ui-ico">${I.board}</span><b>${esc(u.prod)}</b><span class="ui-tabs">${u.ktabs.map((t, i) => `<i${i ? "" : ' class="on"'}>${esc(t)}</i>`).join("")}</span><span class="ui-search">${I.search} ${esc(u.search)}</span></div>
<div class="ui-rule"></div><div class="kanban" data-kanban-live data-next="${n}" aria-hidden="true">${cols}</div></figure>`;
    };

    const aparelho = (s, b) => `<div class="device-wrap reveal-bars"><div class="device" role="img" aria-label="${esc(u.prod)}"><div class="device-screen">
<div class="app-status"><span>9:41</span><i class="device-notch"></i><span class="app-sig"><b></b><b></b><b></b></span></div>
<div class="app-head"><span class="app-ico">${I.board}</span><b>${esc(u.prod)}</b></div>
<div class="app-periods">${s.cols.slice(1, 4).map((c, i) => `<i${i === 1 ? ' class="on"' : ""}>${esc(c)}</i>`).join("")}</div>
<div class="app-orders">${[82, 60, 45, 25].map((w, i) => `<div class="app-order" style="--i:${i}"><div><b>${esc(u.clients[i])}</b><i class="${["late", "wait", "", ""][i]}">${esc(dias(i + 1))}</i></div><span>${esc(s.items[i])} ×${b.items[i]}</span><em><u style="--w:${w}%"></u></em></div>`).join("")}</div>
<div class="app-tabbar">${[I.chart, I.board, I.doc, I.box].map((ic, i) => `<span${i === 1 ? ' class="on"' : ""}>${ic}</span>`).join("")}</div></div></div></div>`;

    const quote = (q, nums) => `<figure class="ui" style="margin:0" data-quote aria-label="${esc(u.quote)}"><div class="ui-bar"><span class="ui-ico">${I.doc}</span><b>${esc(u.quote)}</b></div>
<div class="quote"><div class="q-client"><b>${esc(q[0])}</b><span>${esc(u.valid)}</span></div>
<table class="q-table"><thead><tr>${u.th.map((t) => `<th>${esc(t)}</th>`).join("")}</tr></thead><tbody>${nums.map(([qty, c], i) => `<tr data-cost="${c}" data-qty="${qty}"><td>${esc(q[i + 1])}</td><td>${qty}</td><td data-unit>${money(c * 1.8)}</td><td data-line>${money(c * 1.8 * qty)}</td></tr>`).join("")}</tbody></table>
<div class="q-ctrl"><label for="mk">${esc(u.markup)} <output>80%</output></label><input id="mk" type="range" min="10" max="180" step="5" value="80"></div>
<div class="q-total"><div><small>${esc(u.total)}</small><strong data-total>—</strong></div><div><small>${esc(u.profit)}</small><strong data-margin>—</strong></div></div>
<div class="q-send">${esc(u.send)}</div></div></figure>`;

    const phone = ([quem, que]) => `<figure class="phone" style="margin:0 auto" aria-label="${esc(u.approval)}"><div class="phone-screen">
<div class="phone-top"><small>${esc(u.approval)}</small><b>${esc(quem)}</b></div>
<div class="art"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="44" fill="#002458"/><circle cx="60" cy="60" r="44" fill="none" stroke="#2f6bff" stroke-width="3" stroke-dasharray="4 6"/><rect x="30" y="52" width="60" height="16" rx="3" fill="#fff"/><circle cx="60" cy="34" r="7" fill="#e9a100"/><rect x="40" y="76" width="40" height="5" rx="2.5" fill="#9fb8e6"/></svg></div>
<div class="phone-body"><p>${esc(que)}: ${esc(u.check)}</p><div class="phone-terms"><i>${I.tick}</i><span>${esc(u.agree)}</span></div>
<div class="phone-btns"><span>${esc(u.ask)}</span><span class="go">${esc(u.ok)}</span></div></div></div></figure>`;

    const stock = (rows, nums) => {
      const low = nums.findIndex(([, p]) => p < 20);
      return `<figure class="ui reveal-bars" style="margin:0" aria-label="${esc(u.stock)}"><div class="ui-bar"><span class="ui-ico">${I.box}</span><b>${esc(u.stock)}</b></div>
<div class="stock">${rows.map(([n, un], i) => `<div class="s-row"><div><b>${esc(n)}</b><small>${esc(un)}</small></div><div class="s-meter${nums[i][1] < 20 ? " low" : nums[i][1] < 40 ? " mid" : ""}"><i style="--w:${nums[i][1]}%;--i:${i}"></i></div><div class="s-qty">${nums[i][0].toLocaleString(l.lang)}</div></div>`).join("")}</div>
${low < 0 ? "" : `<div class="s-alert">${I.alert}<span>${esc(u.low.replace("{x}", rows[low][0]))}</span></div>`}</figure>`;
    };

    const dash = () => {
      const v = [18430, 6212.4, 14980, 3450, 96, 191.98];
      return `<figure class="ui reveal-bars" style="margin:0" aria-label="${esc(u.dash)}"><div class="ui-bar"><span class="ui-ico">${I.chart}</span><b>${esc(u.dash)}</b><span class="ui-tabs">${u.dtabs.map((t, i) => `<i${i === 2 ? ' class="on"' : ""}>${esc(t)}</i>`).join("")}</span></div>
<div class="dash"><div class="dash-kpis">${u.kpis.map(([t, s], i) => `<div class="dash-kpi${i ? "" : " first"}"><small>${esc(t)}</small><strong data-count-to="${v[i]}"${i === 4 ? "" : ' data-format="brl"'}>${i === 4 ? v[i] : money(v[i])}</strong><span>${esc(s)}</span></div>`).join("")}</div>
<div class="dash-chart"><header>${esc(u.perf)}</header><div class="bars">${[38, 52, 44, 70, 58, 82, 64, 90, 72, 60, 86, 100].map((x, i) => `<i style="--h:${x}%;--i:${i}"></i>`).join("")}</div></div></div></figure>`;
    };

    const tour = (passos) => `<div class="tour" data-tour><div class="tour-tabs" role="tablist" aria-label="${esc(u.features)}">${passos.map(([s], i) => `<button type="button" role="tab" id="t${i}" aria-controls="p${i}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ""}><b>${esc(s.tab)}</b><span>${esc(s.h)}</span><i></i></button>`).join("")}</div>
<div class="tour-panels">${passos.map(([s, mock], i) => `<div class="tour-panel${i ? "" : " is-on"}" role="tabpanel" id="p${i}" aria-labelledby="t${i}"><div class="tour-copy"><h3>${esc(s.h)}</h3><p>${esc(s.p)}</p>${checks(s.list)}</div><div class="tour-mock">${mock}</div></div>`).join("")}</div></div>
<p class="muted" style="margin-top:18px;font-size:.9rem">${esc(u.example)}</p>`;

    /* Blocos */
    const head = (id, t, p = "") => `<div class="section-head"><h2 id="${id}">${esc(t)}</h2>${p ? `<p class="lead">${esc(p)}</p>` : ""}</div>`;
    const segmentos = (lista) => `<ul class="segments">${lista.map((k, i) => `<li style="--i:${i}"><a class="seg-link" href="${caminho(l, k)}"><span class="seg-ico">${spIco(base[k].ico, 26)}</span><span class="seg-txt"><b>${esc(l.segs[k].nav)}</b><span>${esc(l.segs[k].note)}</span></span><span class="seg-go" aria-hidden="true">${I.arrow}</span></a></li>`).join("")}</ul>`;
    const modulos = () => `<div class="modules">${l.modules.map(([t, its]) => `<div class="module"><h3>${esc(t)}</h3><ul style="display:block;margin:10px 0 24px">${its.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}</div>`;
    const faq = (lista) => `<section class="section" id="faq" aria-labelledby="faq-t"><div class="wrap"><div class="faq-g"><div class="faq-lado"><h2 id="faq-t">${esc(l.seg.faqH)}</h2><p>${esc(l.seg.faqP)}</p><a class="btn btn-ghost" href="${zap(l)}">${I.wa} ${esc(u.talk)}</a></div>
<div class="faq">${lista.map(([q, a], i) => `<details${i ? "" : " open"}><summary>${esc(q)}</summary><div class="faq-a"><p>${esc(a)}</p></div></details>`).join("")}</div></div></div></section>`;
    const faqLd = (lista) => ({ "@type": "FAQPage", mainEntity: lista.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
    const ctaBand = () => `<section class="section section-cta" aria-labelledby="cta-t"><div class="wrap"><div class="cta-band">${PEEL}<div class="cta-copy"><h2 id="cta-t">${esc(l.seg.ctaH)}</h2><p>${esc(l.seg.ctaP)}</p><div class="btn-row">${cta("btn-light")}</div></div>
<img class="cta-mascote" src="/assets/brand/mascote-branco.webp" alt="" width="520" height="520" loading="lazy"></div></div></section>`;

    function home() {
      const t = l.home, ex = l.exemplo || l.segs.sublimation, b = base.sublimation;
      const icos = ["tick", "tick", "box", "tick"];
      const body = `<section class="tp tp4" aria-labelledby="hero-t"><div class="wrap tp4-g"><div class="tp-copy"><h1 id="hero-t">${esc(t.h1)}</h1><p class="lead">${esc(t.lead)}</p><div class="btn-row">${cta()}<a class="btn btn-ghost" href="#features">${esc(u.features)}</a></div>${note}</div>
<div class="tp4-palco" data-passo="0" data-passos="4" aria-hidden="true"><img src="/assets/brand/mascote-branco.webp" alt="" width="720" height="720" fetchpriority="high">${t.toasts.map(([a, d], i) => `<div class="tp4-av"><i>${I[icos[i]]}</i><span><b>${esc(a)}</b>${esc(d)}</span></div>`).join("")}</div></div>${PEEL}</section>

<section class="section sec-cena" aria-labelledby="cena-t"><div class="wrap">${head("cena-t", t.sceneH, t.sceneP)}
<div class="tp1-cena" data-passo="0" data-passos="4" aria-hidden="true">
<div class="tp1-painel"><header><span>${I.board}</span><b>${esc(t.board)}</b></header><div class="tp1-cols">${t.steps.map((e, i) => `<div><h3>${esc(e)}</h3><p class="fan"></p>${i !== 1 ? `<p class="fan b"></p>` : ""}</div>`).join("")}<article class="tp1-card"><span>${spIco("cup", 30)}</span><b>${esc(t.mugs)}</b><small>${esc(t.theme)}</small><i>${esc(t.due)}</i></article></div></div>
<div class="tp1-fio"><i></i></div>
<div class="phone tp1-cel"><div class="phone-screen"><div class="phone-top"><small>${esc(t.order)}</small><b class="tp1-status">${t.long.map((x) => `<span>${esc(x)}</span>`).join("")}</b></div><ol class="tp1-linha">${t.long.map((x) => `<li><i>${I.tick}</i>${esc(x)}</li>`).join("")}</ol><div class="tp1-item"><span>${spIco("cup", 26)}</span><div><b>${esc(t.mugs)}</b><small>${esc(t.theme)}</small></div></div></div></div></div></div></section>

<section class="section section-mist" aria-labelledby="fluxo-t"><div class="wrap">${head("fluxo-t", t.flowH, t.flowP)}
${tour([[l.tour.quote, quote(ex.quote, b.quote)], [l.tour.art, phone(ex.art)], [l.tour.stock, stock(ex.stock, b.stock)], [l.tour.profit, dash()]])}
<div class="btn-row center-row">${cta()}</div></div></section>

<section class="section" id="trades" aria-labelledby="seg-t"><div class="wrap">${head("seg-t", t.segH, t.segP)}
${l.setores ? `<ul class="chips">${l.setores.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : segmentos(chaves)}</div></section>

<section class="section section-mist" id="features" aria-labelledby="feat-t"><div class="wrap">${head("feat-t", t.featH)}${modulos()}</div></section>

<section class="section" aria-labelledby="st-t" style="padding-bottom:0"><div class="wrap"><div class="summary"><h2 id="st-t">${esc(t.statusH)}</h2>${t.statusP.map((p) => `<p>${esc(p)}</p>`).join("")}</div></div></section>
${faq(t.faqs)}
${ctaBand()}`;
      return layout({ k: "home", title: t.title, description: t.description, body, ld: [faqLd(t.faqs)] });
    }

    function segmento(k) {
      const s = l.segs[k], b = base[k], t = l.seg, path = caminho(l, k), faqs = [...s.faqs, t.langQ];
      const body = `<section class="hero hero-center" aria-labelledby="hero-t"><div class="wrap"><div class="hero-copy"><nav class="crumbs" aria-label="${esc(u.crumb)}"><ol><li><a href="${h}">${esc(u.home)}</a></li><li aria-current="page">${esc(s.nav)}</li></ol></nav>
<h1 id="hero-t">${esc(s.h1)}</h1><p class="lead">${esc(s.lead)}</p><div class="btn-row">${cta()}</div>${note}</div>
<div class="hero-stage" data-tilt><div class="stage-bg">${PEEL}</div>${kanban(s, b)}${aparelho(s, b)}</div></div></section>

<section class="section" aria-labelledby="sum-t" style="padding-bottom:0"><div class="wrap"><div class="summary"><h2 id="sum-t">${esc(s.q)}</h2>${s.summary.map((p) => `<p>${esc(p)}</p>`).join("")}</div></div></section>

<section class="section" aria-labelledby="dor-t"><div class="wrap">${head("dor-t", t.painH, t.painP)}
<div class="pairs">${s.pairs.map(([d, a, p]) => `<div class="pair"><p class="pain">${esc(d)}</p><h3>${esc(a)}</h3><p>${esc(p)}</p></div>`).join("")}</div></div></section>

<section class="section section-mist" aria-labelledby="dia-t"><div class="wrap">${head("dia-t", t.dayH, t.dayP)}
${tour([[l.tour.quote, quote(s.quote, b.quote)], [l.tour.art, phone(s.art)], [l.tour.stock, stock(s.stock, b.stock)]])}</div></section>

<section class="section" id="features" aria-labelledby="prod-t"><div class="wrap">${head("prod-t", t.prodH, t.prodP)}
<ul class="chips">${s.products.map((p) => `<li>${esc(p)}</li>`).join("")}</ul><div style="margin-top:48px">${modulos()}</div></div></section>
${faq(faqs)}
<section class="section section-mist" aria-labelledby="rel-t"><div class="wrap">${head("rel-t", t.otherH)}${segmentos(chaves.filter((c) => c !== k))}</div></section>
<div class="section-top0" style="height:clamp(48px,7vw,96px)"></div>
${ctaBand()}`;
      return layout({ k, title: s.title, description: s.description, body, ld: [faqLd(faqs), { "@type": "BreadcrumbList", itemListElement: [[u.home, h], [s.nav, path]].map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(p) })) }] });
    }
    return [home(), ...Object.keys(l.segs).map(segmento)];
  }
  return idiomas.flatMap(kit);
}
