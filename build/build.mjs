// Gera o site estático do Brinderoz.  Uso: node build/build.mjs
// Saída: index.html, /sistema-para-*/, /funcionalidades/, /planos/, /aplicativo/,
// sitemap.xml, robots.txt, llms.txt e llms-full.txt na raiz do projeto.
import { writeFileSync, mkdirSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { site, plans, compare, integrations, featureGroups, segments, faqs, fiscal, shopee } from "./content.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
// Versão dos assets = hash do CSS+JS: qualquer mudança neles invalida o cache do navegador.
const ASSET_V = createHash("sha1").update(readFileSync(join(ROOT, "assets/css/site.css"))).update(readFileSync(join(ROOT, "assets/js/site.js"))).digest("hex").slice(0, 8);

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const brl = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const abs = (p) => site.url + p;

/* ---------------- Ícones ---------------- */
const I = {
  check: '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="currentColor" opacity=".14"/><path d="m6 10.2 2.6 2.6L14 7.4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  tick: '<svg viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="m2.5 6.2 2.2 2.2 4.8-4.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  arrow: '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10h11m-4.5-4.5L15 10l-4.5 4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  chev: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m4 6 4 4 4-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  board: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="1.5" y="2" width="3.5" height="12" rx="1" stroke="currentColor" stroke-width="1.4"/><rect x="6.25" y="2" width="3.5" height="8" rx="1" stroke="currentColor" stroke-width="1.4"/><rect x="11" y="2" width="3.5" height="10" rx="1" stroke="currentColor" stroke-width="1.4"/></svg>',
  chart: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 13V8m5 5V3m5 10V6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  doc: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 1.5h5.5L13 5v9.5H4z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M6.5 8.5h4m-4 3h4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
  box: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 4.5 8 1.5l6 3v7l-6 3-6-3z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M2 4.5 8 7.5l6-3M8 7.5v7" stroke="currentColor" stroke-width="1.4"/></svg>',
  search: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="7" cy="7" r="4.5" stroke="currentColor" stroke-width="1.5"/><path d="m10.5 10.5 3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  alert: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 1.8 15 14H1z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M8 6v3.5M8 11.6v.1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.5-.3Z"/></svg>',
  apple: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9a4.8 4.8 0 0 0-3.8-2c-1.6-.2-3.1.9-3.9.9s-2-.9-3.4-.9a5 5 0 0 0-4.2 2.6c-1.8 3.1-.5 7.7 1.3 10.2.8 1.2 1.8 2.6 3.1 2.6s1.7-.8 3.3-.8 2 .8 3.3.8 2.2-1.3 3-2.5a10 10 0 0 0 1.4-2.8 4.3 4.3 0 0 1-2.3-4.2ZM13.9 5a4.4 4.4 0 0 0 1-3.2 4.5 4.5 0 0 0-2.9 1.5 4.2 4.2 0 0 0-1.1 3.1A3.7 3.7 0 0 0 13.9 5Z"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.5 2.8 14 12l-9.5 9.2a1.4 1.4 0 0 1-.5-1.1V3.9c0-.4.2-.8.5-1.1Z" fill="#2f6bff"/><path d="m14 12 2.9 2.9-11 6.3c-.5.3-1 .2-1.4 0Z" fill="#e0393e"/><path d="m14 12-9.5-9.2c.4-.3.9-.3 1.4 0l11 6.3Z" fill="#1d8f5a"/><path d="m16.9 9.1 3.1 1.8c.9.5.9 1.7 0 2.2l-3.1 1.8L14 12Z" fill="#e9a100"/></svg>',
};

/* ---------------- Navegação ---------------- */
const nav = [
  { href: "/funcionalidades/", label: "Funcionalidades" },
  { href: "/planos/", label: "Planos" },
  { href: "/nota-fiscal/", label: "Nota fiscal" },
  { href: "/integracao-shopee/", label: "Shopee" },
  { href: "/aplicativo/", label: "Aplicativo" },
  { href: "/blog/", label: "Blog" },
];

function header(path) {
  const segLinks = segments.map((s) =>
    `<a href="/${s.slug}/"${path === `/${s.slug}/` ? ' aria-current="page"' : ""}><strong>${esc(s.nav)}</strong><span>${esc(s.navNote)}</span></a>`).join("");
  const links = nav.map((n) => `<li><a href="${n.href}"${path === n.href ? ' aria-current="page"' : ""}>${n.label}</a></li>`).join("");
  return `<a class="skip" href="#conteudo">Pular para o conteúdo</a>
<header class="site-header">
  <nav class="wrap nav" aria-label="Principal">
    <a class="brand" href="/" aria-label="Brinderoz, página inicial"><img src="/assets/brand/logo-horizontal.png" alt="Brinderoz" width="131" height="30"></a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-label="Abrir menu"><span></span><span></span><span></span></button>
    <ul class="nav-links">
      <li><button class="nav-trigger" type="button" aria-expanded="false" aria-controls="menu-segmentos">Segmentos ${I.chev}</button>
        <div class="nav-menu" id="menu-segmentos">${segLinks}</div></li>
      ${links}
    </ul>
    <div class="nav-cta">
      <a class="btn btn-ghost" href="${site.login}">Entrar</a>
      <a class="btn btn-primary" href="${site.signup}">Testar grátis</a>
    </div>
  </nav>
</header>`;
}

function footer() {
  const col = (title, items) => `<div><h2>${title}</h2><ul>${items.map(([h, l]) => `<li><a href="${h}">${esc(l)}</a></li>`).join("")}</ul></div>`;
  return `<footer class="site-footer">
  <div class="wrap">
    <div class="footer-grid">
      <div class="footer-brand">
        <img src="/assets/brand/logo-horizontal.png" alt="Brinderoz" width="131" height="30" loading="lazy">
        <p>${esc(site.tagline)}. ERP online para gráficas, papelarias, sublimação, estamparia e brindes, com app para iPhone e Android.</p>
      </div>
      ${col("Segmentos", segments.map((s) => [`/${s.slug}/`, s.nav]))}
      ${col("Produto", [["/funcionalidades/", "Funcionalidades"], ["/planos/", "Planos e preços"], ["/nota-fiscal/", "NF-e, NFC-e e NFS-e"], ["/integracao-shopee/", "Integração Shopee"], ["/aplicativo/", "Aplicativo"], ["/funcionalidades/#producao", "Kanban de produção"], ["/funcionalidades/#precificacao", "Precificação por m²"], ["/funcionalidades/#estoque", "Estoque de insumos"]])}
      ${col("Conteúdo", [["/blog/", "Blog"], ["/blog/como-calcular-preco-produtos-personalizados.html", "Como calcular preço"], ["/blog/controle-estoque-sublimacao-brindes.html", "Estoque de sublimação"], ["/blog/planilha-controle-personalizados-gratis-vs-sistema.html", "Planilha ou sistema?"], ["/llms.txt", "Resumo para IAs (llms.txt)"]])}
      ${col("Contato", [[site.whatsapp, "WhatsApp " + site.whatsappNumber], [site.youtube, "YouTube"], [site.appStore, "App Store"], [site.playStore, "Google Play"], [site.login, "Entrar no sistema"]])}
    </div>
    <div class="footer-base">
      <span>© ${site.updated.slice(0, 4)} Brinderoz. Todos os direitos reservados.</span>
      <span><a href="${site.erp}/termos">Termos de uso</a> &nbsp; <a href="${site.erp}/privacidade">Privacidade</a></span>
    </div>
  </div>
</footer>`;
}

/* ---------------- JSON-LD ---------------- */
const ORG = {
  "@type": "Organization",
  "@id": abs("/#organization"),
  name: "Brinderoz",
  url: abs("/"),
  logo: { "@type": "ImageObject", url: abs("/assets/logo-512.png"), width: 512, height: 512 },
  description: site.oneLiner,
  slogan: site.tagline,
  areaServed: { "@type": "Country", name: "Brasil" },
  knowsLanguage: "pt-BR",
  sameAs: [site.youtube, site.appStore, site.playStore],
  contactPoint: { "@type": "ContactPoint", contactType: "customer support", telephone: "+55-82-99328-7935", availableLanguage: "Portuguese", url: site.whatsapp },
};
const SOFTWARE = {
  "@type": "SoftwareApplication",
  "@id": abs("/#software"),
  name: "Brinderoz ERP",
  alternateName: ["Brinderoz", "Sistema Brinderoz"],
  url: abs("/"),
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "ERP para empresas de personalizados",
  operatingSystem: "Web, iOS, Android",
  inLanguage: "pt-BR",
  description: site.oneLiner,
  publisher: { "@id": abs("/#organization") },
  installUrl: [site.appStore, site.playStore],
  featureList: featureGroups.flatMap((g) => g.items.map((i) => i[0])).join(", "),
  audience: { "@type": "BusinessAudience", audienceType: "Gráficas rápidas, papelarias personalizadas, sublimação, estamparia, confecção e empresas de brindes" },
  offers: plans.map((p) => ({
    "@type": "Offer", name: `Plano ${p.name}`, price: p.priceNum, priceCurrency: "BRL",
    description: `${p.users}. ${p.for}`, url: abs("/planos/"),
    priceSpecification: { "@type": "UnitPriceSpecification", price: p.priceNum, priceCurrency: "BRL", unitText: "MONTH" },
  })),
};
const MOBILE = [
  { "@type": "MobileApplication", name: "Brinderoz", operatingSystem: "iOS", applicationCategory: "BusinessApplication", installUrl: site.appStore, publisher: { "@id": abs("/#organization") }, offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" } },
  { "@type": "MobileApplication", name: "Brinderoz", operatingSystem: "Android", applicationCategory: "BusinessApplication", installUrl: site.playStore, publisher: { "@id": abs("/#organization") }, offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" } },
];
const faqLd = (list, path) => ({
  "@type": "FAQPage", "@id": abs(path + "#faq"),
  mainEntity: list.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});
const crumbLd = (trail) => ({
  "@type": "BreadcrumbList",
  itemListElement: trail.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
});
const pageLd = (path, title, description, extra = {}) => ({
  "@type": "WebPage", "@id": abs(path + "#webpage"), url: abs(path), name: title, description,
  inLanguage: "pt-BR", isPartOf: { "@id": abs("/#website") }, about: { "@id": abs("/#software") },
  dateModified: site.updated, ...extra,
});

function crumbs(trail) {
  return `<nav class="crumbs" aria-label="Você está em"><ol>${trail.map(([n, p], i) =>
    i === trail.length - 1 ? `<li aria-current="page">${esc(n)}</li>` : `<li><a href="${p}">${esc(n)}</a></li>`).join("")}</ol></nav>`;
}

/* ---------------- Layout ---------------- */
function layout({ path, title, description, keywords = [], body, ld = [] }) {
  const graph = { "@context": "https://schema.org", "@graph": [
    { "@type": "WebSite", "@id": abs("/#website"), url: abs("/"), name: "Brinderoz", inLanguage: "pt-BR", publisher: { "@id": abs("/#organization") } },
    ORG, ...ld] };
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${keywords.length ? `<meta name="keywords" content="${esc(keywords.join(", "))}">\n` : ""}<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
<link rel="canonical" href="${abs(path)}">
<link rel="alternate" hreflang="pt-BR" href="${abs(path)}">
<link rel="alternate" type="text/plain" title="Resumo para IAs" href="${abs("/llms.txt")}">
<meta name="theme-color" content="#002458">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="Brinderoz">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${abs(path)}">
<meta property="og:image" content="${abs("/assets/og/brinderoz-og.png")}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${abs("/assets/og/brinderoz-og.png")}">
<meta name="apple-itunes-app" content="app-id=6818638116">
<link rel="icon" href="/assets/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32x32.png">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Schibsted+Grotesk:wght@600;700;800&display=swap">
<link rel="stylesheet" href="/assets/css/site.css?v=${ASSET_V}">
<script src="/assets/js/site.js?v=${ASSET_V}" defer></script>
<script type="application/ld+json">${JSON.stringify(graph)}</script>
</head>
<body>
${header(path)}
<main id="conteudo">
${body}
</main>
${footer()}
</body>
</html>
`;
}

/* ---------------- Telas recriadas do ERP ---------------- */
const clientsPool = ["Cliente Final", "Gráfica Ponto", "Ateliê Girassol", "Clínica Odonto Vida", "Escola Arco-Íris", "Doceria Mel", "Academia Pulso", "Buffet Estrela", "Igreja Nova Aliança", "Pet Shop Patas", "Café do Largo", "Construtora Base", "Loja Virtual", "Empório Serra"];

function kanbanMock(seg, segIndex, { live = false } = {}) {
  const per = [3, 3, 3, 2, 3];
  const counts = [12, 8, 9, 5, 64];
  let n = 4100 + segIndex * 37;
  const cols = seg.columns.map((name, c) => {
    const cards = Array.from({ length: per[c] }, (_, k) => {
      const idx = (segIndex * 5 + c * 3 + k * 2) % seg.items.length;
      const [item, qty] = seg.items[idx];
      const second = (c + k) % 3 === 0 ? seg.items[(idx + 3) % seg.items.length] : null;
      const client = clientsPool[(segIndex * 3 + c * 4 + k * 5) % clientsPool.length];
      const done = c === seg.columns.length - 1;
      const days = 1 + ((c + k * 2) % 5);
      const tag = done ? `<div class="k-tag ok"><span>STATUS</span><span>Entregue</span></div>`
        : (c === 0 && k === 1) ? `<div class="k-tag wait"><span>AGUARDANDO</span><span>Arte do cliente</span></div>`
        : `<div class="k-tag"><span>URGENTE</span><span>${days} ${days === 1 ? "dia restante" : "dias restantes"}</span></div>`;
      const date = `${String(5 + ((c * 3 + k) % 20)).padStart(2, "0")}/11/26`;
      return `<div class="k-card"><div class="k-top">${esc(client)}<span>Nº${n++}</span></div>${tag}
<div class="k-item"><span>${esc(item)}</span><b>×${qty}</b></div>${second ? `<div class="k-item"><span>${esc(second[0])}</span><b>×${second[1]}</b></div>` : ""}
<div class="k-meta"><span>${(k + c) % 2 ? "Retirada" : "Envio"}</span><span>${date}</span></div><div class="k-wa">WhatsApp</div></div>`;
    }).join("");
    return `<div class="k-col"><div class="k-head">${esc(name)}<em>${counts[c]}</em></div><div class="k-list">${cards}</div></div>`;
  }).join("");
  return `<figure class="ui" aria-label="Tela do Kanban de produção do Brinderoz com pedidos de ${esc(seg.nav.toLowerCase())}" style="margin:0">
<div class="ui-bar"><span class="ui-ico">${I.board}</span><b>Produção</b><span class="ui-tabs"><i class="on">Kanban</i><i>Calendário</i><i>Concluídos</i></span><span class="ui-search">${I.search} Buscar pedido ou cliente</span></div>
<div class="ui-rule"></div>
<div class="kanban"${live ? ` data-kanban-live data-next="${n}"` : ""} aria-hidden="true">${cols}</div>
<figcaption class="sr-only">Kanban de produção: pedidos organizados nas etapas ${seg.columns.join(", ")}, com prazo, itens, forma de entrega e atalho para o WhatsApp do cliente.</figcaption>
</figure>`;
}

function dashMock() {
  const kpis = [["Faturamento", 18430, "Total bruto do período", true], ["Lucro líquido", 6212.4, "Após CPV e taxas"], ["Recebido", 14980, "Entrou no caixa"], ["A receber", 3450, "Pendente"], ["Pedidos", 96, "88 pedidos + 8 PDV", false, true], ["Ticket médio", 191.98, "Por venda"]];
  const bars = [38, 52, 44, 70, 58, 82, 64, 90, 72, 60, 86, 100];
  return `<figure class="ui reveal-bars" style="margin:0" aria-label="Tela do dashboard de vendas do Brinderoz">
<div class="ui-bar"><span class="ui-ico">${I.chart}</span><b>Vendas</b><span class="ui-tabs"><i>Hoje</i><i>7 dias</i><i class="on">Novembro 2026</i></span></div>
<div class="dash"><div class="dash-kpis">${kpis.map(([l, v, s, first, int]) =>
    `<div class="dash-kpi${first ? " first" : ""}"><small>${l}</small><strong data-count-to="${v}"${int ? "" : ' data-format="brl"'}>${int ? v : brl(v)}</strong><span>${s}</span></div>`).join("")}</div>
<div class="dash-chart"><header>Desempenho do período <i>Novo movimento</i></header>
<div class="bars">${bars.map((h, i) => `<i style="--h:${h}%;--i:${i}"></i>`).join("")}</div>
<div class="bars-x"><span>01/11</span><span>08/11</span><span>15/11</span><span>22/11</span><span>30/11</span></div></div></div>
<figcaption class="sr-only">Dashboard de vendas com faturamento, lucro líquido, valores recebidos e a receber, número de pedidos e ticket médio, e gráfico de faturamento diário.</figcaption>
</figure>`;
}

function quoteMock(q) {
  const rows = q.items.map(([name, qty, cost]) => {
    const c = cost || 35 / Math.max(qty, 1);
    return `<tr data-cost="${c}" data-qty="${qty}"><td>${esc(name)}</td><td>${qty}</td><td data-unit>${brl(c * 1.8)}</td><td data-line>${brl(c * 1.8 * qty)}</td></tr>`;
  }).join("");
  return `<figure class="ui" style="margin:0" data-quote aria-label="Tela de orçamento inteligente do Brinderoz com cálculo de margem">
<div class="ui-bar"><span class="ui-ico">${I.doc}</span><b>Orçamento inteligente</b></div>
<div class="quote">
<div class="q-client"><b>${esc(q.client)}</b><span>Válido por 7 dias</span></div>
<table class="q-table"><thead><tr><th>Item</th><th>Qtd.</th><th>Unit.</th><th>Total</th></tr></thead><tbody>${rows}</tbody></table>
<div class="q-ctrl"><label for="mk-${esc(q.client).replace(/\W/g, "")}">Margem sobre o custo <output>80%</output></label>
<input id="mk-${esc(q.client).replace(/\W/g, "")}" type="range" min="10" max="180" step="5" value="80" aria-describedby="mk-help"></div>
<div class="q-total"><div><small>Total do orçamento</small><strong data-total>—</strong></div><div><small>Margem de lucro</small><strong data-margin>—</strong></div></div>
<div class="q-send">Enviar PDF pelo WhatsApp</div>
</div>
<figcaption class="sr-only" id="mk-help">Arraste para simular a margem: o preço unitário, o total e a margem de lucro do orçamento são recalculados a partir do custo de cada item.</figcaption>
</figure>`;
}

function phoneMock(art) {
  const [who, what] = art.split(" · ");
  return `<figure class="phone" style="margin:0 auto" aria-label="Tela de aprovação de arte pelo celular">
<div class="phone-screen">
<div class="phone-top"><small>Aprovação de arte</small><b>${esc(who)}</b></div>
<div class="art"><span class="art-reg" style="top:10px;left:10px"></span><span class="art-reg" style="top:10px;right:10px"></span><span class="art-reg" style="bottom:10px;left:10px"></span><span class="art-reg" style="bottom:10px;right:10px"></span>
<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="44" fill="#002458"/><circle cx="60" cy="60" r="44" fill="none" stroke="#2f6bff" stroke-width="3" stroke-dasharray="4 6"/><rect x="30" y="52" width="60" height="16" rx="3" fill="#fff"/><circle cx="60" cy="34" r="7" fill="#e9a100"/><rect x="40" y="76" width="40" height="5" rx="2.5" fill="#9fb8e6"/></svg></div>
<div class="phone-body"><p>${esc(what || "Arte final")} — confira nomes, cores e medidas antes de aprovar.</p>
<div class="phone-terms"><i>${I.tick}</i><span>Li e concordo com os termos de responsabilidade da arte.</span></div>
<div class="phone-btns"><span>Pedir ajuste</span><span class="go">Aprovar arte</span></div></div>
</div>
<figcaption class="sr-only">O cliente abre o link no celular, confere a arte, aceita os termos de responsabilidade e aprova; a aprovação fica registrada no pedido.</figcaption>
</figure>`;
}

function stockMock(rows) {
  const low = rows.find((r) => r[3] < 20);
  return `<figure class="ui reveal-bars" style="margin:0" aria-label="Tela de estoque de insumos do Brinderoz">
<div class="ui-bar"><span class="ui-ico">${I.box}</span><b>Estoque de insumos</b></div>
<div class="stock">${rows.map(([name, unit, qty, pct], i) =>
    `<div class="s-row"><div><b>${esc(name)}</b><small>${esc(unit)}</small></div><div class="s-meter${pct < 20 ? " low" : pct < 40 ? " mid" : ""}"><i style="--w:${pct}%;--i:${i}"></i></div><div class="s-qty">${String(qty).replace(".", ",")}</div></div>`).join("")}</div>
${low ? `<div class="s-alert">${I.alert}<span>${esc(low[0])} abaixo do estoque mínimo. Gerar pedido de compra?</span></div>` : ""}
<figcaption class="sr-only">Estoque de matéria-prima com quantidade atual, nível em relação ao mínimo e alerta de reposição.</figcaption>
</figure>`;
}

/* ---------------- Blocos ---------------- */
const checks = (list) => `<ul class="checks">${list.map((t) => `<li>${I.check}<span>${esc(t)}</span></li>`).join("")}</ul>`;
const faqBlock = (list, title = "Perguntas frequentes") => `<section class="section" aria-labelledby="faq-t"><div class="wrap">
<div class="section-head"><h2 id="faq-t">${title}</h2></div>
<div class="faq">${list.map(([q, a], i) => `<details${i === 0 ? " open" : ""}><summary>${esc(q)}</summary><div class="faq-a"><p>${esc(a)}</p></div></details>`).join("")}</div>
</div></section>`;
const ctaBlock = (title = "Teste o Brinderoz por 20 dias, sem fidelidade", text = "Cadastre a sua empresa, importe seus produtos e acompanhe os pedidos desta semana já no Kanban. Se precisar, o suporte ajuda pelo WhatsApp.") =>
  `<section class="section" aria-labelledby="cta-t"><div class="wrap"><div class="cta-band"><div><h2 id="cta-t">${esc(title)}</h2><p>${esc(text)}</p></div>
<div class="btn-row"><a class="btn btn-light" href="${site.signup}">Criar conta grátis</a><a class="btn btn-outline-light" href="${site.whatsapp}">${I.wa} Falar no WhatsApp</a></div></div></div></section>`;
const storeBtns = () => `<div class="store-btns">
<a class="store-btn" href="${site.appStore}" rel="noopener">${I.apple}<span><small>Baixar na</small><b>App Store</b></span></a>
<a class="store-btn" href="${site.playStore}" rel="noopener">${I.play}<span><small>Disponível no</small><b>Google Play</b></span></a></div>`;
const heroNote = () => `<p class="hero-note"><span>${I.check}20 dias grátis</span><span>${I.check}Sem fidelidade</span><span>${I.check}App para iPhone e Android</span></p>`;

function segmentIndex() {
  return `<ul class="segments">${segments.map((s) => `<li><a class="seg-link" href="/${s.slug}/">
<h3>${esc(s.nav)}</h3>
<div><p>${esc(s.navNote)}.</p><div class="seg-tags">${s.products.slice(0, 4).map((p) => `<span>${esc(p)}</span>`).join("")}</div></div>
<span class="seg-go" aria-hidden="true">${I.arrow}</span></a></li>`).join("")}</ul>`;
}

function moduleIndex() {
  return `<div class="modules">${featureGroups.map((g) => `<div class="module"><h3><a href="/funcionalidades/#${g.id}">${esc(g.name)}</a></h3><ul>${g.items.slice(0, 6).map((i) => `<li>${esc(i[0])}</li>`).join("")}</ul></div>`).join("")}</div>`;
}

/* Tela do app (recriada do app Brinderoz: Vendas) dentro de um aparelho */
function appDevice() {
  const kpis = [["Faturamento", 18430, "Total bruto do período", "brl", true], ["Lucro líquido", 6212.4, "Após CPV e taxas", "brl"], ["Recebido", 14980, "Entrou no caixa", "brl"], ["A receber", 3450, "Pendente", "brl"]];
  const bars = [30, 62, 18, 44, 80, 36, 58, 100, 24, 70];
  return `<div class="device-wrap reveal-bars">
<div class="device" role="img" aria-label="Aplicativo Brinderoz no celular mostrando a tela de vendas do mês">
<div class="device-screen">
<div class="app-status"><span>9:41</span><i class="device-notch"></i><span class="app-sig"><b></b><b></b><b></b></span></div>
<div class="app-head"><span class="app-ico">${I.chart}</span><b>Vendas</b><span class="app-month">Nov 2026</span></div>
<div class="app-periods"><i>Hoje</i><i>Ontem</i><i class="on">Mês</i><i>Ano</i></div>
<div class="app-kpis">${kpis.map(([l, v, s, f, first]) => `<div class="${first ? "first" : ""}"><small>${l}</small><strong data-count-to="${v}" data-format="${f}">${brl(v)}</strong><span>${s}</span></div>`).join("")}</div>
<div class="app-chart"><header>Desempenho do período</header><div class="bars">${bars.map((h, i) => `<i style="--h:${h}%;--i:${i}"></i>`).join("")}</div></div>
<div class="app-tabbar"><span class="on">${I.chart}</span><span>${I.board}</span><span>${I.doc}</span><span>${I.box}</span></div>
</div></div>
<div class="device-toast t1" aria-hidden="true"><span class="dot ok">${I.tick}</span><span><b>Arte aprovada</b>Buffet Estrela · Nº4182</span></div>
<div class="device-toast t2" aria-hidden="true"><span class="dot">R$</span><span><b>+ R$ 640,00 recebido</b>Pix · Ateliê Girassol</span></div>
</div>`;
}

function appsBlock(title = "O ERP inteiro no seu celular") {
  return `<section class="section section-navy apps-section" aria-labelledby="apps-t"><div class="wrap apps">
<div class="apps-copy"><h2 id="apps-t">${title}</h2>
<p class="lead">Confira os pedidos do dia, mova cards no Kanban, veja quanto vendeu e responda o cliente pelo WhatsApp — do balcão, da produção ou de casa.</p>
${checks(["Mesma conta do computador, dados em tempo real", "Kanban de produção na palma da mão", "Avisos de arte aprovada e pagamento recebido"])}
${storeBtns()}</div>
${appDevice()}
</div></section>`;
}

/* Integrações: faixa em movimento + grade agrupada */
function logoMarquee() {
  const withLogo = integrations.filter((i) => i[2]);
  const row = withLogo.map(([n, , f]) => `<li><img src="/assets/integracoes/${f}" alt="" width="40" height="40" loading="lazy"><span>${esc(n)}</span></li>`).join("");
  return `<div class="marquee" aria-label="Integrações: ${withLogo.map((i) => i[0]).join(", ")}">
<p class="marquee-label">Integrado com quem você já usa</p>
<div class="marquee-track" aria-hidden="true"><ul>${row}</ul><ul>${row}</ul></div></div>`;
}

/* Nota fiscal: emissão animada de NF-e, NFC-e e NFS-e com IBS/CBS */
function fiscalDoc(d, active) {
  const lineTotal = (q, v) => q * v;
  const total = d.items.reduce((a, [, q, v]) => a + lineTotal(q, v), 0);
  const isCupom = d.id === "nfce";
  const qr = (() => { // QR ilustrativo e determinístico
    let seed = 7, cells = "";
    const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
      const finder = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
      const ring = finder && ((x % 14 === 0 || x % 14 === 6 || y % 14 === 0 || y % 14 === 6) || ((x % 14 >= 2 && x % 14 <= 4) && (y % 14 >= 2 && y % 14 <= 4)));
      if (finder ? ring : rnd() > 0.52) cells += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
    }
    return `<svg viewBox="0 0 21 21" class="doc-qr" aria-hidden="true">${cells}</svg>`;
  })();
  return `<article class="doc doc-${d.id}${isCupom ? " is-cupom" : ""}" id="doc-${d.id}" role="tabpanel" aria-labelledby="tab-${d.id}" data-doc="${d.id}" data-authority="${esc(d.authority)}"${active ? "" : " hidden"}>
<header class="doc-head" data-at="1"><div><b>${isCupom ? "DANFE NFC-e" : d.id === "nfse" ? "DANFSe" : "DANFE"}</b><span>${esc(d.number)}</span></div><span class="doc-status" data-status>Em emissão</span></header>
<div class="doc-box" data-at="1"><small>Emitente</small><b>Sua Empresa Personalizados Ltda</b><span>CNPJ 11.222.333/0001-44 · ${esc(d.nature)}</span></div>
<div class="doc-box" data-at="1"><small>${d.id === "nfse" ? "Tomador do serviço" : "Destinatário"}</small><b>${esc(d.client[0])}</b><span>${esc(d.client[1])}</span></div>
<table class="doc-items" data-at="2"><thead><tr><th>${d.id === "nfse" ? "Serviço" : "Produto"}</th><th>Qtd.</th><th>Total</th></tr></thead><tbody>${d.items.map(([n, q, v]) => `<tr><td>${esc(n)}</td><td>${q}</td><td>${brl(lineTotal(q, v))}</td></tr>`).join("")}</tbody></table>
<div class="doc-taxes" data-at="2"><small>Tributos calculados</small><ul>${d.taxes.map(([n, r]) => `<li class="${n === "IBS" || n === "CBS" ? "is-reform" : ""}"><span>${n} <i>${String((r * 100).toFixed(r < 0.01 ? 1 : 0)).replace(".", ",")}%</i></span><b data-count-to="${(total * r).toFixed(2)}" data-format="brl">${brl(total * r)}</b></li>`).join("")}</ul></div>
<div class="doc-total" data-at="2"><span>Valor total</span><b>${brl(total)}</b></div>
<div class="doc-key" data-at="3">${isCupom ? qr : ""}<div><small>${d.id === "nfse" ? "Autenticidade" : "Chave de acesso"}</small><code data-type="${esc(d.key)}">${esc(d.key)}</code></div></div>
<div class="doc-stamp" data-at="5" aria-hidden="true"><b>Autorizada</b><span>Protocolo 1272600${d.id === "nfse" ? "21" : "48"}91734</span></div>
</article>`;
}

function fiscalBlock({ heading = "h2", headingText = "Nota fiscal emitida direto do pedido, já com IBS e CBS" } = {}) {
  const steps = ["Conferindo dados fiscais do pedido", "Calculando ICMS, ISS, IBS e CBS", "Assinando o XML com o certificado digital", `Transmitindo para <span data-authority-label>${esc(fiscal.docs[0].authority)}</span>`, "Nota autorizada e enviada ao cliente"];
  return `<section class="section section-fiscal" id="nota-fiscal" aria-labelledby="fiscal-t"><div class="wrap">
<div class="section-head"><${heading} id="fiscal-t">${headingText}</${heading}><p class="lead">${esc(fiscal.intro)}</p></div>
<div class="fiscal" data-fiscal>
<div class="fiscal-tabs" role="tablist" aria-label="Tipo de nota fiscal">${fiscal.docs.map((d, i) => `<button type="button" role="tab" id="tab-${d.id}" aria-controls="doc-${d.id}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ""}><b>${d.tab}</b><span>${esc(d.sub)}</span></button>`).join("")}<i class="fiscal-tab-ind" aria-hidden="true"></i></div>
<div class="fiscal-stage">${fiscal.docs.map((d, i) => fiscalDoc(d, i === 0)).join("")}
<button type="button" class="fiscal-replay" data-replay>Emitir de novo</button></div>
<div class="fiscal-side">
<ol class="fiscal-steps" aria-label="Etapas da emissão">${steps.map((s, i) => `<li data-step="${i + 1}"><i aria-hidden="true">${I.tick}</i><span>${s}</span></li>`).join("")}</ol>
<div class="fiscal-reform"><h3>Pronto para a reforma tributária</h3>${fiscal.reform.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
</div>
</div>
<ul class="fiscal-extras">${fiscal.extras.map((e) => `<li>${I.check}<span>${esc(e)}</span></li>`).join("")}</ul>
</div></section>`;
}

function integrationGrid() {
  const groups = [...new Set(integrations.map((i) => i[3]))];
  const fallback = { "NF-e": "NF-e", "NFC-e": "NFC-e", "NFS-e": "NFS-e", "IBS e CBS": "IBS<br>CBS" };
  return `<div class="int-groups">${groups.map((g) => `<div class="int-group"><h3>${esc(g)}</h3><ul>${integrations.filter((i) => i[3] === g).map(([n, d, f]) =>
    `<li>${f ? `<img src="/assets/integracoes/${f}" alt="Logo ${esc(n)}" width="48" height="48" loading="lazy">` : `<span class="int-fallback${fallback[n] ? " int-fallback-txt" + (n === "IBS e CBS" ? " int-fallback-reform" : "") : ""}">${fallback[n] || esc(n[0])}</span>`}<div><b>${esc(n)}</b><span>${esc(d)}</span></div></li>`).join("")}</ul></div>`).join("")}</div>`;
}

function heroCentered({ crumbsHtml = "", h1, lead, buttons, seg, segIndex }) {
  return `<section class="hero hero-center" aria-labelledby="hero-t"><div class="wrap">
<div class="hero-copy">${crumbsHtml}
<h1 id="hero-t">${esc(h1)}</h1>
<p class="lead">${esc(lead)}</p>
<div class="btn-row">${buttons}</div>
${heroNote()}
</div>
<div class="hero-stage" data-tilt>${kanbanMock(seg, segIndex, { live: true })}</div>
${logoMarquee()}
</div></section>`;
}

/* ---------------- Páginas ---------------- */
function home() {
  const path = "/";
  const title = "Brinderoz: ERP para Personalizados, Gráficas e Papelarias";
  const description = "O maior ERP do Brasil para personalizados: orçamento com margem, aprovação de arte, Kanban de produção, estoque, PDV e financeiro. App iPhone e Android.";
  const seg = segments[0];
  const body = `
${heroCentered({ h1: "O ERP de quem vive de personalizado",
  lead: "Orçamento com margem, aprovação de arte, produção em Kanban, estoque de insumos e financeiro em um só sistema. Feito para gráficas, papelarias, sublimação, estamparia e brindes — no computador e no app.",
  buttons: `<a class="btn btn-primary" href="${site.signup}">Testar grátis por 20 dias</a><a class="btn btn-ghost" href="/funcionalidades/">Ver funcionalidades</a>`, seg, segIndex: 0 })}

<section class="section" aria-labelledby="resumo-t" style="padding-bottom:0"><div class="wrap">
<div class="summary"><h2 id="resumo-t">O que é o Brinderoz</h2>
<p>${esc(site.oneLiner)}</p>
<p>É o maior ERP do Brasil feito especificamente para personalizados: cada pedido carrega a arte, a aprovação do cliente, as etapas de produção e os insumos que consome. Planos a partir de R$ 39,90 por mês, com teste grátis de 20 dias.</p></div>
</div></section>

<section class="section" aria-labelledby="seg-t"><div class="wrap">
<div class="section-head"><h2 id="seg-t">Escolha o seu tipo de negócio</h2><p class="lead">Cada segmento tem etapas, produtos e insumos próprios. Veja como o Brinderoz funciona no seu.</p></div>
${segmentIndex()}
</div></section>

<section class="section section-mist" aria-labelledby="fluxo-t"><div class="wrap">
<div class="section-head"><h2 id="fluxo-t">Como um pedido anda no Brinderoz</h2><p class="lead">Do orçamento ao dinheiro no caixa, sem redigitar nada entre uma etapa e outra.</p></div>
<ol class="flow" style="list-style:none">
<li class="flow-step"><div class="flow-copy"><span class="flow-num">1</span><h3>Orçamento com a margem à vista</h3>
<p>Monte o orçamento com produtos, variações e quantidades. O custo de insumo, mão de obra, taxas e custos fixos já está no cálculo — arraste a margem e veja o preço mudar.</p>
${checks(["Precificação por unidade, m² e metro linear", "PDF com a sua marca enviado pelo WhatsApp", "Orçamento aprovado vira pedido sem redigitar"])}</div>
${quoteMock(seg.quote)}</li>
<li class="flow-step"><div class="flow-copy"><span class="flow-num">2</span><h3>Arte aprovada pelo cliente, registrada no pedido</h3>
<p>O cliente recebe um link, confere a arte no celular, aceita os termos de responsabilidade e aprova. Se pedir ajuste, o pedido volta para a arte com o comentário.</p>
${checks(["Briefing de arte por formulário", "Termos de responsabilidade configuráveis", "Data e hora da aprovação guardadas"])}</div>
${phoneMock(seg.art)}</li>
<li class="flow-step"><div class="flow-copy"><span class="flow-num">3</span><h3>Estoque de insumos baixa sozinho</h3>
<p>Cada produto sabe o que consome. Quando o pedido é produzido, papel, tinta e peças brancas saem do estoque e o sistema avisa o que precisa comprar.</p>
${checks(["Alerta de estoque mínimo", "Compras de insumos com custo atualizado", "Catálogos XBZ, Asia Import, Spot e SM Revenda integrados"])}</div>
${stockMock(seg.stock)}</li>
<li class="flow-step"><div class="flow-copy"><span class="flow-num">4</span><h3>Financeiro que mostra o lucro de verdade</h3>
<p>Recebimentos, contas a pagar, fluxo de caixa e DRE são alimentados pelos próprios pedidos e compras. No fim do mês você sabe quanto sobrou.</p>
${checks(["Faturamento, lucro líquido e ticket médio", "Contas a pagar e receber com parcelas", "Metas, comissões e ponto de equilíbrio"])}</div>
${dashMock()}</li>
</ol>
</div></section>

<section class="section" aria-labelledby="mod-t"><div class="wrap">
<div class="section-head"><h2 id="mod-t">Tudo o que o sistema faz</h2><p class="lead">Mais de 50 recursos organizados por área. <a href="/funcionalidades/">Ver a lista completa de funcionalidades</a>.</p></div>
${moduleIndex()}
</div></section>

${fiscalBlock()}

<section class="section shop-hub-section" id="loja-importadoras" aria-labelledby="shop-t"><div class="wrap">
<div class="shop-hub-grid">
<div class="shop-hub-copy">
<span class="shop-eyebrow">BrinderozSHOP + importadoras</span>
<h2 id="shop-t">Crie uma loja virtual com milhões de produtos em minutos</h2>
<p class="lead">Conecte o BrinderozSHOP à XBZ, Asia Import, Spot e SM Revenda. O catálogo chega pronto e se mantém sozinho. <strong>O seu único trabalho é ativar.</strong></p>
<ul class="shop-feats">
<li><span class="shop-feat-ico"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true"><path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg></span><div><b>Estoque atualizado automaticamente</b><span>O saldo de cada importadora sincroniza sem planilha.</span></div></li>
<li><span class="shop-feat-ico"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true"><path d="M3 12.5 11.5 4H20v8.5L11.5 21z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="15.5" cy="8.5" r="1.6" fill="currentColor"/></svg></span><div><b>Preços tabelados ou sob consulta</b><span>Aplique a sua margem ou mostre "solicite orçamento".</span></div></li>
<li><span class="shop-feat-ico"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" stroke-width="1.8"/><path d="m3 16 5-5 4 4 3-3 6 6" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg></span><div><b>Fotos atualizadas automaticamente</b><span>Imagens oficiais dos fornecedores, sempre em dia.</span></div></li>
<li><span class="shop-feat-ico"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true"><path d="M5 6h14M5 12h14M5 18h9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></span><div><b>Descrição e variações completas</b><span>Cores, tamanhos e medidas já cadastrados.</span></div></li>
</ul>
</div>
<figure class="shop-hub" data-shop-hub aria-label="O Brinderoz no centro, conectado às importadoras XBZ, Asia Import, Spot e SM Revenda">
<svg class="shop-hub-lines" viewBox="0 0 520 460" aria-hidden="true">
<defs>
<mask id="hm1" maskUnits="userSpaceOnUse"><path class="hub-draw" d="M260 230 L120 80" pathLength="1"/></mask>
<mask id="hm2" maskUnits="userSpaceOnUse"><path class="hub-draw" d="M260 230 L400 80" pathLength="1"/></mask>
<mask id="hm3" maskUnits="userSpaceOnUse"><path class="hub-draw" d="M260 230 L120 380" pathLength="1"/></mask>
<mask id="hm4" maskUnits="userSpaceOnUse"><path class="hub-draw" d="M260 230 L400 380" pathLength="1"/></mask>
</defs>
<path class="hub-line" mask="url(#hm1)" d="M120 80 L260 230" style="--i:0"/>
<path class="hub-line" mask="url(#hm2)" d="M400 80 L260 230" style="--i:1"/>
<path class="hub-line" mask="url(#hm3)" d="M120 380 L260 230" style="--i:2"/>
<path class="hub-line" mask="url(#hm4)" d="M400 380 L260 230" style="--i:3"/>
<circle class="hub-dot" r="4"><animateMotion dur="2.4s" repeatCount="indefinite" path="M120 80 L260 230"/></circle>
<circle class="hub-dot" r="4"><animateMotion dur="2.4s" begin="0.6s" repeatCount="indefinite" path="M400 80 L260 230"/></circle>
<circle class="hub-dot" r="4"><animateMotion dur="2.4s" begin="1.2s" repeatCount="indefinite" path="M120 380 L260 230"/></circle>
<circle class="hub-dot" r="4"><animateMotion dur="2.4s" begin="1.8s" repeatCount="indefinite" path="M400 380 L260 230"/></circle>
</svg>
<div class="hub-core"><span class="hub-ring"></span><span class="hub-ring hub-ring-2"></span><img src="/assets/brand/mark.png" alt="" width="54" height="46" loading="lazy"><b>brinderoz</b></div>
<ul class="hub-nodes">
<li class="hub-node" style="--x:23.08%;--y:17.39%;--i:0"><span class="hub-logo"><img src="/assets/integracoes/xbz.jpg" alt="Logo XBZ" width="40" height="40" loading="lazy"><span class="hub-check"><svg viewBox="0 0 20 20" width="12" height="12" fill="none" aria-hidden="true"><path d="m5.5 10.2 3 3 6-6.4" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span></span>XBZ</li>
<li class="hub-node" style="--x:76.92%;--y:17.39%;--i:1"><span class="hub-logo"><img src="/assets/integracoes/asia-import.png" alt="Logo Asia Import" width="40" height="40" loading="lazy"><span class="hub-check"><svg viewBox="0 0 20 20" width="12" height="12" fill="none" aria-hidden="true"><path d="m5.5 10.2 3 3 6-6.4" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span></span>Asia Import</li>
<li class="hub-node" style="--x:23.08%;--y:82.61%;--i:2"><span class="hub-logo"><img src="/assets/integracoes/spot.png" alt="Logo Spot" width="40" height="40" loading="lazy"><span class="hub-check"><svg viewBox="0 0 20 20" width="12" height="12" fill="none" aria-hidden="true"><path d="m5.5 10.2 3 3 6-6.4" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span></span>Spot</li>
<li class="hub-node" style="--x:76.92%;--y:82.61%;--i:3"><span class="hub-logo"><img src="/assets/integracoes/sm-revenda.jpg" alt="Logo SM Revenda" width="40" height="40" loading="lazy"><span class="hub-check"><svg viewBox="0 0 20 20" width="12" height="12" fill="none" aria-hidden="true"><path d="m5.5 10.2 3 3 6-6.4" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span></span>SM Revenda</li>
</ul>
<figcaption class="hub-caption">Milhões de produtos <span>no seu BrinderozSHOP</span></figcaption>
</figure>
</div>
<div class="shop-models">
<h3 class="shop-models-t">Dois modelos de loja — ou os dois juntos</h3>
<div class="shop-models-grid">
<article class="shop-model"><span class="shop-model-tag">Modelo 1</span><h4>Produtos próprios</h4><p>Venda o que você produz e personaliza, com as suas fotos, preços e variações.</p></article>
<article class="shop-model"><span class="shop-model-tag">Modelo 2</span><h4>Produtos das importadoras</h4><p>Ative XBZ, Asia Import, Spot e SM Revenda e tenha milhões de itens no ar, sem cadastrar nenhum.</p></article>
<article class="shop-model shop-model-hl"><span class="shop-model-tag">Híbrido</span><h4>Use as duas opções</h4><p>Misture os seus produtos com o catálogo das importadoras na mesma loja, no mesmo carrinho.</p></article>
</div>
<div class="btn-row shop-cta"><a class="btn btn-primary" href="https://brinderozerp.com.br/Register">Criar minha loja agora</a><a class="btn btn-ghost" href="/funcionalidades/#loja">Conhecer o BrinderozSHOP</a></div>
</div>
</div></section>
${shopeeTeaser()}
<section class="section section-mist" aria-labelledby="int-t"><div class="wrap">
<div class="section-head"><h2 id="int-t">Integrações prontas para usar</h2><p class="lead">Catálogos de fornecedores, pagamentos, fretes e nota fiscal conectados ao pedido. Ative em Configurações, sem programador.</p></div>
${integrationGrid()}
</div></section>

${appsBlock()}

<section class="section" aria-labelledby="planos-t"><div class="wrap">
<div class="section-head"><h2 id="planos-t">Planos sem fidelidade</h2><p class="lead">Teste grátis por 20 dias. <a href="/planos/">Compare todos os recursos</a>.</p></div>
${plansBlock()}
</div></section>

${faqBlock(faqs)}
${ctaBlock()}`;
  return { path, html: layout({ path, title, description, keywords: ["ERP para personalizados", "sistema para personalizados", "sistema para gráfica", "sistema para papelaria", "sistema para sublimação", "sistema para brindes", "sistema para estamparia", "Brinderoz"], body,
    ld: [pageLd(path, title, description), SOFTWARE, ...MOBILE, faqLd(faqs, path),
      { "@type": "ItemList", name: "Sistemas Brinderoz por segmento", itemListElement: segments.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.h1, url: abs(`/${s.slug}/`) })) }] }) };
}

function plansBlock() {
  return `<div class="plans">${plans.map((p) => `<article class="plan${p.featured ? " is-featured" : ""}" aria-labelledby="plan-${p.id}">
<div class="plan-head"><h3 id="plan-${p.id}">${p.name}</h3>${p.featured ? "<span>Mais escolhido</span>" : ""}</div>
<p class="plan-price">R$ ${p.price}<small> /mês</small></p>
<p class="muted" style="margin:0">${esc(p.users[0].toUpperCase() + p.users.slice(1))}. ${esc(p.for)}</p>
${checks(p.highlights)}
<a class="btn ${p.featured ? "btn-primary" : "btn-ghost"}" href="${site.signup}">Começar com o ${p.name}</a>
</article>`).join("")}</div>
<p class="muted" style="margin-top:20px;font-size:.93rem">BrinderozSHOP (catálogo online e loja virtual) é adicional nos dois planos. Emissão de NF-e disponível nos dois planos, contratada à parte a partir de R$ 13/mês.</p>`;
}

function segmentPage(seg, i) {
  const path = `/${seg.slug}/`;
  const trail = [["Início", "/"], [seg.nav, path]];
  const others = segments.filter((s) => s !== seg);
  const body = `
${heroCentered({ crumbsHtml: crumbs(trail), h1: seg.h1, lead: seg.lead,
  buttons: `<a class="btn btn-primary" href="${site.signup}">Testar grátis por 20 dias</a><a class="btn btn-ghost" href="${site.whatsapp}">${I.wa} Tirar dúvidas</a>`, seg, segIndex: i })}

<section class="section" aria-labelledby="resumo-t" style="padding-bottom:0"><div class="wrap">
<div class="summary"><h2 id="resumo-t">${esc(seg.summaryQ)}</h2>${seg.summary.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
</div></section>

<section class="section" aria-labelledby="dor-t"><div class="wrap">
<div class="section-head"><h2 id="dor-t">Os problemas de sempre, resolvidos no sistema</h2><p class="lead">O que costuma travar ${esc(seg.navNote.toLowerCase())} e como o Brinderoz resolve.</p></div>
<div class="pairs">${seg.pairs.map(([pain, t, p]) => `<div class="pair"><p class="pain">${esc(pain)}</p><h3>${esc(t)}</h3><p>${esc(p)}</p></div>`).join("")}</div>
</div></section>

<section class="section section-mist" aria-labelledby="dia-t"><div class="wrap">
<div class="section-head"><h2 id="dia-t">O dia a dia dentro do Brinderoz</h2><p class="lead">Telas reais do sistema, com exemplos de ${esc(seg.nav.toLowerCase())}.</p></div>
<ol class="flow" style="list-style:none">
<li class="flow-step"><div class="flow-copy"><span class="flow-num">1</span><h3>Orçamento com custo e margem</h3><p>Exemplo de orçamento para ${esc(seg.quote.client)}. Arraste a margem e veja o preço e o lucro mudarem na hora.</p>${checks(["Custo de insumos e mão de obra no cálculo", "PDF com a sua marca pelo WhatsApp", "Aprovou, virou pedido"])}</div>${quoteMock(seg.quote)}</li>
<li class="flow-step"><div class="flow-copy"><span class="flow-num">2</span><h3>Aprovação de arte pelo celular</h3><p>O cliente confere a arte, aceita os termos e aprova. A aprovação fica registrada no pedido, com data e hora.</p>${checks(["Link enviado pelo WhatsApp", "Pedido de ajuste volta para a arte", "Menos reimpressão por erro de texto"])}</div>${phoneMock(seg.art)}</li>
<li class="flow-step"><div class="flow-copy"><span class="flow-num">3</span><h3>Insumos sob controle</h3><p>O estoque baixa conforme a produção e avisa antes de faltar.</p>${checks(["Estoque mínimo por insumo", "Compras com custo atualizado", "Estoque por variação de cor e tamanho"])}</div>${stockMock(seg.stock)}</li>
</ol>
</div></section>

<section class="section" aria-labelledby="prod-t"><div class="wrap">
<div class="section-head"><h2 id="prod-t">Produtos que você controla no sistema</h2><p class="lead">Cadastre com variações, ficha de insumos e preço por quantidade.</p></div>
<ul class="chips">${seg.products.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
<h3 style="margin:56px 0 20px">Recursos usados por ${esc(seg.nav.toLowerCase())}</h3>
${moduleIndex()}
</div></section>

${faqBlock(seg.faqs, `Perguntas sobre ${seg.h1.split(" ").slice(0, 3).join(" ").toLowerCase()}`)}

<section class="section section-mist" aria-labelledby="rel-t"><div class="wrap">
<div class="section-head"><h2 id="rel-t">Outros segmentos atendidos</h2></div>
<ul class="related">${others.map((s) => `<li><a href="/${s.slug}/"><strong>${esc(s.h1.split(" ").slice(0, 4).join(" "))}</strong><span>${esc(s.navNote)}</span></a></li>`).join("")}</ul>
</div></section>
${appsBlock()}
${ctaBlock()}`;
  return { path, html: layout({ path, title: seg.title, description: seg.description, keywords: seg.keywords, body,
    ld: [pageLd(path, seg.title, seg.description, { keywords: seg.keywords.join(", "), audience: { "@type": "BusinessAudience", audienceType: seg.navNote } }),
      crumbLd(trail), faqLd(seg.faqs, path), SOFTWARE] }) };
}

function featuresPage() {
  const path = "/funcionalidades/";
  const title = "Funcionalidades do ERP para Personalizados | Brinderoz";
  const description = "Orçamento inteligente, PDV, Kanban de produção, aprovação de arte, precificação por m², estoque de insumos, DRE, loja BrinderozSHOP, fretes e NF-e.";
  const trail = [["Início", "/"], ["Funcionalidades", path]];
  const body = `
<section class="hero" aria-labelledby="hero-t" style="padding-bottom:40px"><div class="wrap">${crumbs(trail)}
<h1 id="hero-t" style="max-width:18ch">Tudo o que o Brinderoz faz pela sua produção</h1>
<p class="lead" style="margin-top:20px">${featureGroups.reduce((a, g) => a + g.items.length, 0)} recursos em ${featureGroups.length} áreas, pensados para quem fabrica sob encomenda.</p>
<ul class="toc">${featureGroups.map((g) => `<li><a href="#${g.id}">${esc(g.name)}</a></li>`).join("")}</ul>
</div></section>
<section class="section" style="padding-top:40px"><div class="wrap feat-groups">
${featureGroups.map((g) => `<section class="feat-group" id="${g.id}" aria-labelledby="g-${g.id}"><header><h2 id="g-${g.id}" style="font-size:clamp(1.5rem,2.6vw,2rem)">${esc(g.name)}</h2><p>${esc(g.intro)}</p></header>
<ul class="feat-list">${g.items.map(([n, d]) => `<li><h3 style="font-size:1.02rem;margin-bottom:4px">${esc(n)}</h3><p>${esc(d)}</p></li>`).join("")}</ul></section>`).join("")}
</div></section>
<section class="section section-mist"><div class="wrap">
<div class="section-head"><h2>Veja por segmento</h2></div>${segmentIndex()}</div></section>
${ctaBlock()}`;
  return { path, html: layout({ path, title, description, keywords: ["funcionalidades ERP personalizados", "orçamento inteligente", "kanban de produção", "aprovação de arte", "precificação por m²", "estoque de insumos"], body,
    ld: [pageLd(path, title, description), crumbLd(trail), SOFTWARE,
      { "@type": "ItemList", name: "Funcionalidades do Brinderoz", itemListElement: featureGroups.flatMap((g) => g.items).map(([n, d], i) => ({ "@type": "ListItem", position: i + 1, name: n, description: d })) }] }) };
}

const planFaqs = [
  ["Tem período de teste?", "Sim. O teste é grátis por 20 dias, com acesso ao sistema para cadastrar seus produtos e pedidos."],
  ["Existe fidelidade ou multa?", "Não. Os planos são mensais e podem ser cancelados quando quiser."],
  ["Posso mudar do Essencial para o Elite depois?", "Sim. Você muda de plano a qualquer momento e seus dados continuam no sistema."],
  ["A nota fiscal está inclusa?", "A emissão de NF-e está disponível nos dois planos e é contratada à parte, a partir de R$ 13 por mês."],
  ["O catálogo online e a loja virtual estão inclusos?", "O catálogo online e a loja virtual são o BrinderozSHOP, um adicional disponível nos dois planos, com carrinho, frete, pagamento e domínio próprio."],
];

function plansPage() {
  const path = "/planos/";
  const title = "Planos e Preços do Brinderoz: a partir de R$ 39,90/mês";
  const description = "Essencial R$ 39,90/mês (1 usuário) e Elite R$ 94,90/mês (até 10 usuários). Teste grátis por 20 dias, sem fidelidade. Compare todos os recursos.";
  const trail = [["Início", "/"], ["Planos", path]];
  const cell = (v) => v === 1 ? `<td class="yes" aria-label="Incluso">✓</td>` : v === 0 ? `<td class="no" aria-label="Não incluso">—</td>` : `<td>${esc(v)}</td>`;
  const body = `
<section class="hero" aria-labelledby="hero-t" style="padding-bottom:48px"><div class="wrap">${crumbs(trail)}
<h1 id="hero-t" style="max-width:16ch">Planos do Brinderoz</h1>
<p class="lead" style="margin:20px 0 40px">Dois planos mensais, sem fidelidade. Teste grátis por 20 dias.</p>
${plansBlock()}
</div></section>
<section class="section section-mist" aria-labelledby="cmp-t"><div class="wrap">
<h2 id="cmp-t">Compare os recursos</h2>
<div class="table-scroll">${compare.map(([g, rows]) => `<table class="compare"><caption>${esc(g)}</caption><thead><tr><th scope="col">Recurso</th><th scope="col">Essencial</th><th scope="col">Elite</th></tr></thead><tbody>${rows.map(([n, a, b]) => `<tr><th scope="row" style="font-weight:500">${esc(n)}</th>${cell(a)}${cell(b)}</tr>`).join("")}</tbody></table>`).join("")}</div>
</div></section>
${faqBlock(planFaqs, "Dúvidas sobre os planos")}
${ctaBlock()}`;
  return { path, html: layout({ path, title, description, keywords: ["preço sistema para gráfica", "quanto custa ERP personalizados", "planos Brinderoz"], body,
    ld: [pageLd(path, title, description), crumbLd(trail), SOFTWARE, faqLd(planFaqs, path)] }) };
}

const appFaqs = [
  ["O aplicativo do Brinderoz é gratuito?", "O download é gratuito na App Store e no Google Play. Para usar, basta entrar com a mesma conta do plano Essencial ou Elite."],
  ["O app tem as mesmas informações do computador?", "Sim. Pedidos, produção, vendas e clientes ficam na nuvem e aparecem iguais no navegador e no aplicativo."],
  ["Funciona em iPhone, iPad e Android?", "Sim. O app está na App Store para iPhone e iPad e no Google Play para celulares Android."],
];

function appPage() {
  const path = "/aplicativo/";
  const title = "Aplicativo Brinderoz para iPhone e Android";
  const description = "App Brinderoz na App Store e no Google Play: pedidos, Kanban de produção, vendas do dia e WhatsApp do cliente no celular, com a mesma conta.";
  const trail = [["Início", "/"], ["Aplicativo", path]];
  const body = `
<section class="hero" aria-labelledby="hero-t"><div class="wrap apps" style="padding-bottom:64px">
<div>${crumbs(trail)}<h1 id="hero-t">O Brinderoz no seu celular</h1>
<p class="lead" style="margin-top:20px">Aplicativo oficial para iPhone e Android. Veja os pedidos do dia, mova a produção, confira as vendas e chame o cliente no WhatsApp de onde estiver.</p>
${storeBtns()}</div>
${appDevice()}
</div></section>
<section class="section section-mist"><div class="wrap">
<div class="section-head"><h2>O que dá para fazer pelo app</h2></div>
<div class="pairs">${[["Pedidos do dia", "Veja o que entrega hoje e o que está atrasado."], ["Kanban de produção", "Mova pedidos entre etapas direto da bancada."], ["Vendas e caixa", "Faturamento, recebido e a receber do período."], ["Clientes e WhatsApp", "Abra a conversa do cliente a partir do pedido."]].map(([t, p]) => `<div class="pair"><h3>${t}</h3><p>${p}</p></div>`).join("")}</div>
</div></section>
${faqBlock(appFaqs, "Dúvidas sobre o aplicativo")}
${ctaBlock()}`;
  return { path, html: layout({ path, title, description, keywords: ["aplicativo para personalizados", "app ERP gráfica", "Brinderoz app", "app para papelaria personalizada"], body,
    ld: [pageLd(path, title, description), crumbLd(trail), ...MOBILE, faqLd(appFaqs, path)] }) };
}

/* ---------------- Arquivos para buscadores e IAs ---------------- */
function llms() {
  const segs = segments.map((s) => `- [${s.h1}](${abs(`/${s.slug}/`)}): ${s.summary[0]}`).join("\n");
  return `# Brinderoz

> ${site.oneLiner}

Brinderoz se apresenta como o maior ERP do Brasil para empresas de personalizados. É um software de gestão (SaaS) em português, 100% online, com aplicativo oficial para iPhone (App Store) e Android (Google Play).

Fatos principais:
- Categoria: ERP / sistema de gestão para personalizados, gráficas rápidas, papelarias personalizadas, sublimação, estamparia, confecção e brindes corporativos.
- Planos: Essencial R$ 39,90/mês (1 usuário) e Elite R$ 94,90/mês (até 10 usuários). Teste grátis de 20 dias, sem fidelidade.
- Diferenciais: precificação por m², metro linear e rateio de custos fixos; margem visível no orçamento; aprovação de arte por link com termos de responsabilidade; Kanban de produção; estoque de insumos com baixa automática; controle de facção e grade de camisas; integração com catálogos XBZ, Asia Import, Spot Gifts e SM Revenda.
- Integrações: ${integrations.map((i) => i[0]).join(", ")}.
- Acesso ao sistema: ${site.erp}
- Aplicativo iOS: ${site.appStore}
- Aplicativo Android: ${site.playStore}
- Contato: WhatsApp ${site.whatsappNumber}

## Sistemas por segmento

${segs}

## Produto

- [Funcionalidades](${abs("/funcionalidades/")}): lista completa de recursos por área (vendas, produção, precificação, estoque, financeiro, loja, fretes e equipe).
- [Planos e preços](${abs("/planos/")}): comparação detalhada entre Essencial e Elite.
- [Aplicativo](${abs("/aplicativo/")}): app para iPhone e Android.
- [Nota fiscal](${abs("/nota-fiscal/")}): emissão de NF-e, NFC-e e NFS-e com IBS e CBS da reforma tributária.
- [Integração Shopee](${abs("/integracao-shopee/")}): importa pedidos da Shopee e mostra produtos vendidos, vendas, taxas estimadas e lucro final no financeiro centralizado.

## Nota fiscal

${fiscal.intro} ${fiscal.docs.map((d) => `${d.title}: ${d.what}`).join(" ")} ${fiscal.reform[0]}

## Conteúdo

- [Blog](${abs("/blog/")}): guias de gestão para gráficas, papelarias e personalizados.
- [Como calcular preço de produtos personalizados](${abs("/blog/como-calcular-preco-produtos-personalizados.html")})
- [Como organizar a produção de estamparia e personalizados](${abs("/blog/como-organizar-producao-estamparia-personalizados.html")})
- [Controle de estoque para sublimação e brindes](${abs("/blog/controle-estoque-sublimacao-brindes.html")})
- [Planilha grátis ou sistema para personalizados](${abs("/blog/planilha-controle-personalizados-gratis-vs-sistema.html")})

## Optional

- [Texto completo para IAs](${abs("/llms-full.txt")}): todas as páginas do site em texto simples.
`;
}

function llmsFull() {
  const out = [`# Brinderoz — conteúdo completo do site (atualizado em ${site.updated})\n\n${site.oneLiner}\n\nSite: ${site.url} · Sistema: ${site.erp}\n`];
  out.push(`## Perguntas frequentes\n\n${faqs.map(([q, a]) => `### ${q}\n${a}`).join("\n\n")}`);
  out.push(`## Planos\n\n${plans.map((p) => `### ${p.name} — R$ ${p.price}/mês (${p.users})\n${p.for}\n${p.highlights.map((h) => `- ${h}`).join("\n")}`).join("\n\n")}\n\nBrinderozSHOP (catálogo online e loja virtual) é adicional nos dois planos. NF-e contratada à parte, a partir de R$ 13/mês.\n\n### Comparativo\n${compare.map(([g, rows]) => `#### ${g}\n${rows.map(([n, a, b]) => `- ${n}: Essencial ${a === 1 ? "sim" : a === 0 ? "não" : a}; Elite ${b === 1 ? "sim" : b === 0 ? "não" : b}`).join("\n")}`).join("\n")}`);
  out.push(`## Funcionalidades\n\n${featureGroups.map((g) => `### ${g.name}\n${g.intro}\n${g.items.map(([n, d]) => `- **${n}**: ${d}`).join("\n")}`).join("\n\n")}`);
  for (const s of segments) {
    out.push(`## ${s.h1}\nURL: ${abs(`/${s.slug}/`)}\n\n${s.lead}\n\n### ${s.summaryQ}\n${s.summary.join("\n\n")}\n\n### Problemas resolvidos\n${s.pairs.map(([p, t, d]) => `- ${p} → ${t}: ${d}`).join("\n")}\n\n### Produtos atendidos\n${s.products.join(", ")}.\n\n### Perguntas frequentes\n${s.faqs.map(([q, a]) => `**${q}**\n${a}`).join("\n\n")}`);
  }
  out.push(`## Nota fiscal: NF-e, NFC-e e NFS-e com IBS e CBS\nURL: ${abs("/nota-fiscal/")}\n\n${fiscal.intro}\n\n${fiscal.docs.map((d) => `### ${d.title}\n${d.what}`).join("\n\n")}\n\n### Reforma tributária\n${fiscal.reform.join("\n\n")}\n\n### Recursos\n${fiscal.extras.map((e) => `- ${e}`).join("\n")}\n\n### Perguntas frequentes\n${fiscal.faqs.map(([q, a]) => `**${q}**\n${a}`).join("\n\n")}`);
  out.push(`## Integração Shopee\nURL: ${abs("/integracao-shopee/")}\n\n${shopee.features.map(([, t, d]) => `### ${t}\n${d}`).join("\n\n")}\n\n### Perguntas frequentes\n${shopee.faqs.map(([q, a]) => `**${q}**\n${a}`).join("\n\n")}`);
  out.push(`## Aplicativo\n\n${appFaqs.map(([q, a]) => `**${q}**\n${a}`).join("\n\n")}\n\n- App Store: ${site.appStore}\n- Google Play: ${site.playStore}`);
  return out.join("\n\n---\n\n") + "\n";
}

function robots() {
  const bots = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "Google-Extended", "Googlebot", "Bingbot", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Applebot", "Applebot-Extended", "meta-externalagent", "Amazonbot", "DuckAssistBot", "cohere-ai", "MistralAI-User"];
  return `# Brinderoz — buscadores e assistentes de IA são bem-vindos.
# Resumo para IAs: ${abs("/llms.txt")}

User-agent: *
Allow: /

${bots.map((b) => `User-agent: ${b}\nAllow: /`).join("\n\n")}

Sitemap: ${abs("/sitemap.xml")}
`;
}

function sitemap(paths) {
  const blog = existsSync(join(ROOT, "blog")) ? readdirSync(join(ROOT, "blog")).filter((f) => f.endsWith(".html")).map((f) => f === "index.html" ? "/blog/" : `/blog/${f}`) : [];
  const pr = (p) => p === "/" ? "1.0" : p.startsWith("/sistema-para") ? "0.9" : p.startsWith("/blog/") && p !== "/blog/" ? "0.6" : "0.8";
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...paths, ...blog].map((p) => `  <url><loc>${abs(p)}</loc><lastmod>${site.updated}</lastmod><priority>${pr(p)}</priority></url>`).join("\n")}
</urlset>
`;
}

/* ---------------- Escrita ---------------- */
function fiscalPage() {
  const path = "/nota-fiscal/";
  const title = "Emissor de NF-e, NFC-e e NFS-e com IBS e CBS | Brinderoz";
  const description = "Emita NF-e, NFC-e no PDV e NFS-e de serviço direto do pedido, já com IBS e CBS da reforma tributária. DANFE, XML, carta de correção e cancelamento.";
  const trail = [["Início", "/"], ["Nota fiscal", path]];
  const body = `
<section class="hero hero-center" aria-labelledby="hero-t" style="padding-bottom:0;background:#fff"><div class="wrap"><div class="hero-copy">${crumbs(trail)}
<h1 id="hero-t">Emissor de nota fiscal para personalizados</h1>
<p class="lead">NF-e de produto, NFC-e no balcão e NFS-e de serviço saem do mesmo pedido — com os campos de IBS e CBS da reforma tributária já preenchidos.</p>
<div class="btn-row"><a class="btn btn-primary" href="${site.signup}">Testar grátis por 20 dias</a><a class="btn btn-ghost" href="${site.whatsapp}">${I.wa} Falar com o suporte</a></div>
</div></div></section>
${fiscalBlock({ headingText: "Veja uma nota sendo emitida" })}
<section class="section section-mist" aria-labelledby="tipos-t"><div class="wrap">
<div class="section-head"><h2 id="tipos-t">Qual nota emitir em cada venda</h2></div>
<div class="pairs">${fiscal.docs.map((d) => `<div class="pair"><p class="pain" style="color:var(--navy)">${esc(d.tab)} · ${esc(d.sub)}</p><h3>${esc(d.title)}</h3><p>${esc(d.what)}</p></div>`).join("")}<div class="pair"><p class="pain" style="color:var(--navy)">IBS e CBS</p><h3>Reforma tributária</h3><p>${esc(fiscal.reform[1])}</p></div></div>
</div></section>
${faqBlock(fiscal.faqs, "Dúvidas sobre nota fiscal")}
${ctaBlock()}`;
  return { path, html: layout({ path, title, description, keywords: ["emissor de nota fiscal", "emissor NF-e", "emissor NFC-e", "emitir NFS-e", "nota fiscal reforma tributária", "IBS e CBS na nota fiscal", "nota fiscal para gráfica", "nota fiscal para personalizados"], body,
    ld: [pageLd(path, title, description), crumbLd(trail), SOFTWARE, faqLd(fiscal.faqs, path)] }) };
}

/* ---------------- Shopee: painel animado, teaser da home e página ---------------- */
const SP = {
  download: '<path d="M12 3v12m0 0-4.5-4.5M12 15l4.5-4.5M4 17v2.5h16V17" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  box: '<path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  chart: '<path d="M4 20V10m5.3 10V4m5.4 16v-7M20 20V8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  wallet: '<rect x="3" y="6" width="18" height="13" rx="2.5" stroke="currentColor" stroke-width="1.8"/><path d="M16 12.5h2M3 9.5h18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  percent: '<path d="M6 18 18 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="7.5" cy="7.5" r="2.3" stroke="currentColor" stroke-width="1.8"/><circle cx="16.5" cy="16.5" r="2.3" stroke="currentColor" stroke-width="1.8"/>',
  cup: '<path d="M6 4h12l-1.6 15.2a2 2 0 0 1-2 1.8H9.6a2 2 0 0 1-2-1.8z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M6.6 9.5h10.8" stroke="currentColor" stroke-width="1.8"/>',
  shirt: '<path d="M8.5 3.5 4 6l1.8 4 2.2-1V20.5h8V9l2.2 1L20 6l-4.5-2.5a3.5 3.5 0 0 1-7 0Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  paper: '<path d="M6 3h8.5L19 7.5V21H6z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M14 3v5h5M9 12.5h7M9 16.5h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  cube: '<path d="M12 2.8 20 7.3v9.4l-8 4.5-8-4.5V7.3z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M4 7.3 12 12l8-4.7M12 12v9.2" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  gift: '<rect x="3.5" y="8" width="17" height="4.5" rx="1" stroke="currentColor" stroke-width="1.8"/><path d="M5 12.5V20.5h14v-8M12 8v12.5M12 8S10.8 3.5 8.3 4.2C6.4 4.7 7 8 12 8Zm0 0s1.2-4.5 3.7-3.8C17.6 4.7 17 8 12 8Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  trend: '<path d="m3 17 6-6 4 4 8-8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 7h6v6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
};
const spIco = (k, size = 22) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" aria-hidden="true">${SP[k]}</svg>`;

function shopeeChart() {
  const pts = [18, 22, 20, 28, 26, 34, 31, 38, 36, 45, 42, 50, 48, 57, 55, 63, 60, 70, 67, 76];
  const W = 300, H = 110, step = W / (pts.length - 1);
  const xy = pts.map((v, i) => [+(i * step).toFixed(1), +(H - 8 - (v / 80) * (H - 16)).toFixed(1)]);
  const line = xy.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="spg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ee4d2d" stop-opacity=".28"/><stop offset="1" stop-color="#ee4d2d" stop-opacity="0"/></linearGradient></defs><path class="sp-area" d="${line} L${W} ${H} L0 ${H} Z" fill="url(#spg)"/><path class="sp-line" d="${line}" pathLength="1"/></svg>`;
}

function shopeeDash() {
  const k = shopee.kpis.map(([l, v, f, s], i) =>
    `<div class="sp-kpi${i === 3 ? " is-profit" : ""}" style="--i:${i}"><small>${esc(l)}</small><strong data-count-to="${v}"${f === "brl" ? ' data-format="brl"' : ""}>${f === "brl" ? brl(v) : v.toLocaleString("pt-BR")}</strong><span>${esc(s)}</span></div>`).join("");
  const row = shopee.orders.map(([id, item, q, v]) =>
    `<li><img src="/assets/integracoes/shopee.png" alt="" width="26" height="26" loading="lazy"><div><b>${esc(item)} <em>×${q}</em></b><span>Pedido ${id}</span></div><strong>${brl(v)}</strong><i>Importado</i></li>`).join("");
  return `<figure class="sp-dash" data-motion aria-label="Painel da Shopee dentro do Brinderoz com pedidos importados, produtos vendidos, vendas, taxas estimadas e lucro final">
<div class="sp-dash-bar"><img src="/assets/integracoes/shopee.png" alt="" width="26" height="26"><b>Shopee no Brinderoz</b><span class="sp-live"><i></i>Sincronizado</span></div>
<div class="sp-kpis">${k}</div>
<div class="sp-body">
<div class="sp-chart"><small>Vendas Shopee · últimos 30 dias</small>${shopeeChart()}</div>
<div class="sp-feed"><small>Pedidos chegando</small><div class="sp-feed-win"><ul class="sp-feed-list">${row}${row.replace(/<li>/g, '<li aria-hidden="true">')}</ul></div></div>
</div>
<div class="sp-float sp-float-fee"><small>${spIco("percent", 16)} Taxas Shopee (estimativa)</small><b>− ${brl(shopee.fee)}</b></div>
<div class="sp-float sp-float-disc"><small>${spIco("wallet", 16)} Cupons e descontos</small><b>− ${brl(shopee.discounts)}</b></div>
</figure>`;
}

function shopeeAudience(compact = false) {
  return `<ul class="sp-aud${compact ? " sp-aud-compact" : ""}" data-motion>${shopee.audience.map(([ic, t, d, tag], i) =>
    `<li style="--i:${i}"><span class="sp-aud-ico">${spIco(ic, compact ? 18 : 24)}</span><div><b>${esc(t)}${tag ? ` <em>${esc(tag)}</em>` : ""}</b>${compact ? "" : `<span>${esc(d)}</span>`}</div></li>`).join("")}</ul>`;
}

function shopeeTeaser() {
  return `<section class="section sp-teaser" id="shopee" aria-labelledby="sp-home-t"><div class="wrap sp-split">
<div class="sp-copy">
<span class="sp-badge"><img src="/assets/integracoes/shopee.png" alt="" width="22" height="22">Novo · Integração Shopee</span>
<h2 id="sp-home-t">Vende personalizados na Shopee? Controle tudo em um único lugar</h2>
<p class="lead">Copos, camisetas, papelaria, peças 3D e brindes: os pedidos, as vendas, as taxas e o lucro da sua loja Shopee dentro do Brinderoz, junto com a sua produção.</p>
${shopeeAudience(true)}
${checks(["Pedidos da Shopee importados para o Brinderoz", "Quantos produtos você vendeu e quanto faturou", "Quanto pagou de taxa para a Shopee (estimativa)", "Lucro final depois de taxas e descontos"])}
<div class="btn-row" style="margin-top:28px"><a class="btn btn-shopee" href="/integracao-shopee/">Conhecer a integração Shopee ${I.arrow}</a></div>
</div>
${shopeeDash()}
</div></section>`;
}

function shopeeWaterfall() {
  let run = 0;
  const rows = shopee.waterfall.map(([label, v, type], i) => {
    let from, to;
    if (type === "total") { from = 0; to = v; run = v; }
    else if (type === "result") { from = 0; to = v; }
    else { from = run + v; to = run; run += v; }
    const val = type === "result" || type === "total" ? brl(v) : "− " + brl(-v);
    return `<li class="wf-row${type ? " wf-" + type : ""}" style="--i:${i}"><span class="wf-label">${esc(label)}</span><span class="wf-track"><i style="left:${from}%;width:${to - from}%"></i></span><b${type === "result" ? ` data-count-to="${v}" data-format="brl"` : ""}>${val}</b></li>`;
  }).join("");
  return `<figure class="wf" data-motion aria-label="Exemplo: de uma venda de R$ 100,00 na Shopee sobram R$ 38,50 de lucro final"><ol>${rows}</ol><figcaption>Exemplo ilustrativo de uma venda de R$ 100,00. As taxas da Shopee são estimadas pelo Brinderoz; o valor final é o que a Shopee repassa.</figcaption></figure>`;
}

function shopeePage() {
  const path = "/integracao-shopee/";
  const title = "Integração Shopee: pedidos, vendas, taxas e lucro | Brinderoz";
  const description = "Integração Shopee para quem vende personalizados — copos, camisetas, papelaria, impressão 3D e brindes: importe pedidos, veja vendas, taxas estimadas e lucro final.";
  const trail = [["Início", "/"], ["Integração Shopee", path]];
  const body = `
<section class="hero sp-hero" aria-labelledby="hero-t"><div class="wrap sp-split">
<div class="sp-copy">${crumbs(trail)}
<span class="sp-badge"><img src="/assets/integracoes/shopee.png" alt="" width="22" height="22">Integração com marketplace</span>
<h1 id="hero-t">Sua loja <span class="sp-accent">Shopee</span> dentro do Brinderoz</h1>
<p class="lead">Para quem vende copos e canecas personalizados, camisetas, papelaria, impressão 3D e brindes na Shopee: importe os pedidos, veja quanto vendeu, quanto pagou de taxa e quanto sobrou de lucro — com a produção no mesmo lugar.</p>
<div class="btn-row"><a class="btn btn-shopee" href="${site.signup}">Testar grátis por 20 dias</a><a class="btn btn-ghost" href="${site.whatsapp}">${I.wa} Falar com o suporte</a></div>
${heroNote()}
</div>
${shopeeDash()}
</div></section>

<section class="section sp-aud-section" aria-labelledby="sp-aud-t"><div class="wrap">
<div class="section-head"><h2 id="sp-aud-t">Feito para quem vende personalizados na Shopee</h2><p class="lead">O Brinderoz é o ERP de quem produz sob encomenda. Agora a sua loja Shopee entra no mesmo sistema que já cuida do orçamento, da arte, da produção e do estoque de insumos.</p></div>
${shopeeAudience()}
</div></section>

<section class="section sp-flow-section" aria-labelledby="sp-flow-t"><div class="wrap">
<div class="section-head"><h2 id="sp-flow-t">Do pedido na Shopee à peça pronta, sem planilha no meio</h2><p class="lead">O pedido de copos, camisetas ou peças 3D chega da Shopee e vira produção, baixa de insumos, financeiro e lucro no Brinderoz.</p></div>
<div class="sp-flow" data-motion aria-hidden="true">
<div class="sp-flow-node sp-flow-src"><img src="/assets/integracoes/shopee.png" alt="" width="56" height="56"><b>Loja Shopee</b><span>Pedidos e vendas</span></div>
<div class="sp-flow-pipe"><i></i><i></i><i></i><span class="sp-flow-pkt">Pedido</span><span class="sp-flow-pkt">Itens</span><span class="sp-flow-pkt">Taxas</span></div>
<div class="sp-flow-node sp-flow-hub"><img src="/assets/brand/mark.png" alt="" width="44" height="38"><b>Brinderoz</b><span>Tudo em um lugar</span></div>
<div class="sp-flow-out">${[["box", "Produção no Kanban e estoque de insumos"], ["chart", "Vendas e produtos"], ["wallet", "Financeiro e DRE"], ["trend", "Lucro final"]].map(([ic, t], i) => `<div class="sp-flow-tag" style="--i:${i}">${spIco(ic, 18)}${t}</div>`).join("")}</div>
</div>
</div></section>

<section class="section section-mist" aria-labelledby="sp-feat-t"><div class="wrap">
<div class="section-head"><h2 id="sp-feat-t">Tudo o que a integração com a Shopee faz por você</h2><p class="lead">Sem copiar pedido, sem somar taxa na calculadora, sem adivinhar se a venda deu lucro.</p></div>
<div class="sp-feats" data-motion>${shopee.features.map(([ic, t, d], i) => `<article class="sp-feat" style="--i:${i}"><span class="sp-feat-ico">${spIco(ic, 24)}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join("")}</div>
</div></section>

<section class="section" aria-labelledby="sp-wf-t"><div class="wrap sp-split sp-split-wf">
<div class="sp-copy">
<span class="sp-badge sp-badge-soft">Lucro real</span>
<h2 id="sp-wf-t">Quanto sobra de verdade em cada copo, camiseta ou peça 3D</h2>
<p class="lead">O Brinderoz desconta do valor da venda a comissão e a taxa estimadas da Shopee, cupons, descontos e o custo do produto. O número que sobra é o seu lucro final.</p>
${checks(["Taxa da Shopee estimada em cada pedido", "Cupons e descontos descontados automaticamente", "Custo da peça e dos insumos (tinta, papel, filamento) no cálculo", "Lucro final por venda e no total do mês"])}
</div>
${shopeeWaterfall()}
</div></section>

<section class="section section-navy" aria-labelledby="sp-steps-t"><div class="wrap">
<div class="section-head"><h2 id="sp-steps-t">Comece em três passos</h2><p class="lead">A conexão é feita no próprio Brinderoz, em poucos minutos.</p></div>
<ol class="sp-steps" data-motion>${shopee.steps.map(([t, d], i) => `<li style="--i:${i}"><span class="sp-step-n">${i + 1}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join("")}</ol>
</div></section>
${faqBlock(shopee.faqs, "Dúvidas sobre a integração com a Shopee")}
${ctaBlock("Venda personalizados na Shopee e veja o lucro de verdade", "Teste o Brinderoz por 20 dias, conecte a sua loja Shopee e acompanhe pedidos, produção, taxas e lucro dos seus copos, camisetas, papelaria, peças 3D e brindes no mesmo lugar.")}`;
  return { path, html: layout({ path, title, description, keywords: ["integração Shopee", "vender personalizados na Shopee", "sistema para vender copos personalizados na Shopee", "ERP impressão 3D Shopee", "papelaria personalizada Shopee", "camisetas personalizadas Shopee", "ERP integrado com Shopee", "sistema para vender na Shopee", "importar pedidos Shopee", "taxa Shopee", "calcular lucro Shopee", "controle de vendas Shopee", "integração marketplace"], body,
    ld: [pageLd(path, title, description), crumbLd(trail), SOFTWARE, faqLd(shopee.faqs, path)] }) };
}

const pages = [home(), ...segments.map(segmentPage), featuresPage(), plansPage(), fiscalPage(), shopeePage(), appPage()];
for (const { path, html } of pages) {
  const file = path === "/" ? join(ROOT, "index.html") : join(ROOT, path, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}
writeFileSync(join(ROOT, "llms.txt"), llms());
writeFileSync(join(ROOT, "llms-full.txt"), llmsFull());
writeFileSync(join(ROOT, "robots.txt"), robots());
writeFileSync(join(ROOT, "sitemap.xml"), sitemap(pages.map((p) => p.path)));
console.log(`OK: ${pages.length} páginas, sitemap, robots.txt, llms.txt, llms-full.txt`);
