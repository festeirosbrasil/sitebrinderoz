// Gera o site estático do Brinderoz.  Uso: node build/build.mjs
// Saída: index.html, /sistema-para-*/, /funcionalidades/, /planos/, /aplicativo/,
// /loja-virtual/, /integracoes/, /blog/ (textos em build/blog/),
// sitemap.xml, robots.txt, llms.txt e llms-full.txt na raiz do projeto.
import { writeFileSync, mkdirSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { chaveDoBr, menuIdiomas, versoesDoBr } from "./intl/base.mjs";
import { paginasIntl } from "./intl/render.mjs";
import { avisoCookies, linkCookies, metaHead } from "./meta.mjs";
import { site, plans, compare, integrations, featureGroups, highlights, segments, faqs, fiscal, shopee } from "./content.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
// Versão dos assets = hash do CSS+JS: qualquer mudança neles invalida o cache do navegador.
const ASSET_V = createHash("sha1").update(readFileSync(join(ROOT, "assets/css/site.css"))).update(readFileSync(join(ROOT, "assets/js/site.js"))).update(readFileSync(join(ROOT, "assets/js/medicao.js"))).digest("hex").slice(0, 8);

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

/* ---------------- Marca ---------------- */
// O nome segue sempre a cor do símbolo: corpo em currentColor, ponta em --tip.
const LOGO = readFileSync(join(ROOT, "assets/brand/logo-azul.svg"), "utf8");
const SIMBOLO = readFileSync(join(ROOT, "assets/brand/simbolo-azul.svg"), "utf8");
const inlineMark = (svg, cls) => svg.trim()
  .replace(/<title>.*?<\/title>/, "").replace(' role="img" aria-label="Brinderoz"', ` class="${cls}" aria-hidden="true"`)
  .replace('fill="#A9CBFF"', 'class="tip"').replace(/fill="#2C6BFF"/g, 'fill="currentColor"');
const logo = (cls = "") => inlineMark(LOGO, `logo ${cls}`.trim());
const simbolo = (cls = "") => inlineMark(SIMBOLO, `simbolo ${cls}`.trim());
// A ponta descolada do símbolo, usada como canto dos painéis da marca.
const PEEL = '<svg class="peel" viewBox="0 0 100 100" aria-hidden="true"><path d="M100 0C44 0 0 44 0 100h100z"/></svg>';

/* ---------------- Navegação ---------------- */
const CHAT = "https://brinderozchat.com.br";
const AJUDA = "https://ajuda.brinderoz.com";
const produto = [
  ["/funcionalidades/", "Funcionalidades", "Tudo o que o sistema faz, por área"],
  ["/loja-virtual/", "Loja virtual", "BrinderozSHOP com produtos próprios e de importadoras"],
  ["/nota-fiscal/", "Nota fiscal", "NF-e, NFC-e, NFS-e e DF-e"],
  ["/integracoes/", "Integrações", "Fornecedores, pagamentos, fretes e marketplaces"],
  ["/integracao-shopee/", "Shopee", "Pedidos, taxas e lucro no mesmo lugar"],
  ["/#link-na-bio", "Link na bio", "Sua página para o Instagram"],
  ["/aplicativo/", "Aplicativo", "iPhone e Android com a mesma conta"],
];

function header(path) {
  const cur = (h) => (path === h ? ' aria-current="page"' : "");
  const item = ([h, t, d]) => `<a href="${h}"${cur(h)}><strong>${esc(t)}</strong><span>${esc(d)}</span></a>`;
  const drop = (id, label, items) => `<li><button class="nav-trigger" type="button" aria-expanded="false" aria-controls="${id}">${label} ${I.chev}</button>
        <div class="nav-menu" id="${id}">${items.map(item).join("")}</div></li>`;
  return `<a class="skip" href="#conteudo">Pular para o conteúdo</a>
<header class="site-header">
  <nav class="wrap nav" aria-label="Principal">
    <a class="brand" href="/" aria-label="Brinderoz, página inicial">${logo()}</a>
    ${menuIdiomas({ k: chaveDoBr(path), atual: "pt-BR", rotulo: "Idioma", chev: I.chev })}
    <button class="nav-toggle" type="button" aria-expanded="false" aria-label="Abrir menu"><span></span><span></span><span></span></button>
    <ul class="nav-links">
      ${drop("menu-produto", "Produto", produto)}
      ${drop("menu-segmentos", "Segmentos", [...segments.map((s) => [`/${s.slug}/`, s.nav, s.navNote]), ["/#outros-negocios", "Outros negócios", "Bordado, convites, embalagens e mais"]])}
      <li><a href="/planos/"${cur("/planos/")}>Planos</a></li>
      <li><a href="/blog/"${path.startsWith("/blog/") ? ' aria-current="page"' : ""}>Blog</a></li>
      <li><a href="${AJUDA}">Ajuda</a></li>
    </ul>
    <div class="nav-cta">
      <a class="btn btn-quiet" href="${site.login}">Entrar</a>
      <a class="btn btn-primary" href="${site.signup}">Criar conta grátis</a>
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
        <a href="/" aria-label="Brinderoz, página inicial">${logo()}</a>
        <p>ERP, loja virtual e atendimento para quem trabalha com personalizados.</p>
        ${storeBtns()}
      </div>
      ${col("Produto", [...produto.map(([h, t]) => [h, t]), ["/planos/", "Planos e preços"], [CHAT, "BrinderozCHAT"]])}
      ${col("Segmentos", segments.map((s) => [`/${s.slug}/`, s.nav]))}
      ${col("Conteúdo", [["/blog/", "Blog"], [AJUDA, "Central de ajuda"], [site.youtube, "YouTube"], ["/llms.txt", "Resumo para IAs"]])}
      ${col("Contato", [[site.whatsapp, "WhatsApp"], [site.login, "Entrar no sistema"], ["/criar-conta/", "Criar conta grátis"]])}
    </div>
    <div class="footer-base">
      <span>© 2027 Brinderoz. Todos os direitos reservados.</span>
      <span class="footer-legal"><a href="${site.erp}/termos">Termos de uso</a><a href="${site.erp}/privacidade">Privacidade</a>${linkCookies("pt-BR")}</span>
    </div>
  </div>
</footer>
<div class="cta-dock" data-dock><a class="btn btn-primary" href="${site.signup}">Criar conta grátis</a><a class="btn btn-ghost dock-wa" href="${site.whatsapp}" aria-label="Falar no WhatsApp">${I.wa}</a></div>
${avisoCookies("pt-BR", site.erp)}`;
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
  audience: { "@type": "BusinessAudience", audienceType: "Gráficas rápidas, papelarias personalizadas, sublimação, estamparia, confecção, gravação a laser, impressão 3D e empresas de brindes" },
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
function layout({ path, title, description, keywords = [], body, ld = [], type = "website" }) {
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
${(versoesDoBr(path) || [["pt-BR", path]]).map(([l, p]) => `<link rel="alternate" hreflang="${l}" href="${abs(p)}">`).join("\n")}
<link rel="alternate" type="text/plain" title="Resumo para IAs" href="${abs("/llms.txt")}">
<meta name="theme-color" content="#ffffff">
<meta property="og:type" content="${type}">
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
      const date = `${String(5 + ((c * 3 + k) % 20)).padStart(2, "0")}/01/27`;
      return `<div class="k-card"><div class="k-top"><b class="k-nome">${esc(client)}</b><span>Nº${n++}</span></div>${tag}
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
<div class="ui-bar"><span class="ui-ico">${I.chart}</span><b>Vendas</b><span class="ui-tabs"><i>Hoje</i><i>7 dias</i><i class="on">Este mês</i></span></div>
<div class="dash"><div class="dash-kpis">${kpis.map(([l, v, s, first, int]) =>
    `<div class="dash-kpi${first ? " first" : ""}"><small>${l}</small><strong data-count-to="${v}"${int ? "" : ' data-format="brl"'}>${int ? v : brl(v)}</strong><span>${s}</span></div>`).join("")}</div>
<div class="dash-chart"><header>Desempenho do período <i>Novo movimento</i></header>
<div class="bars">${bars.map((h, i) => `<i style="--h:${h}%;--i:${i}"></i>`).join("")}</div>
<div class="bars-x"><span>Dia 1</span><span>Dia 8</span><span>Dia 15</span><span>Dia 22</span><span>Dia 30</span></div></div></div>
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
<div class="phone-body"><p>${esc(what || "Arte final")}: confira nomes, cores e medidas antes de aprovar.</p>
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
<div class="faq-g"><div class="faq-lado"><h2 id="faq-t">${title}</h2><p>Não achou a sua dúvida? Fale com uma pessoa da nossa equipe.</p><a class="btn btn-ghost" href="${site.whatsapp}">${I.wa} Perguntar no WhatsApp</a></div>
<div class="faq">${list.map(([q, a], i) => `<details${i === 0 ? " open" : ""}><summary>${esc(q)}</summary><div class="faq-a"><p>${esc(a)}</p></div></details>`).join("")}</div>
</div></div></section>`;
const ctaBlock = (title = "Teste o Brinderoz grátis por 20 dias", text = "Crie a sua conta, cadastre os produtos e acompanhe os pedidos desta semana no Kanban. Se precisar, o suporte ajuda pelo WhatsApp.") =>
  `<section class="section section-cta" aria-labelledby="cta-t"><div class="wrap"><div class="cta-band">${PEEL}<div class="cta-copy"><h2 id="cta-t">${esc(title)}</h2><p>${esc(text)}</p>
<div class="btn-row"><a class="btn btn-light" href="${site.signup}">Criar conta grátis</a><a class="btn btn-outline-light" href="${site.whatsapp}">${I.wa} Falar no WhatsApp</a></div></div>
<img class="cta-mascote" src="/assets/brand/mascote-branco.webp" alt="" width="520" height="520" loading="lazy"></div></div></section>`;
const storeBtns = () => `<div class="store-btns">
<a class="store-btn" href="${site.appStore}" rel="noopener">${I.apple}<span><small>Baixar na</small><b>App Store</b></span></a>
<a class="store-btn" href="${site.playStore}" rel="noopener">${I.play}<span><small>Disponível no</small><b>Google Play</b></span></a></div>`;
const heroNote = () => `<p class="hero-note"><span>${I.check}Sem cartão</span><span>${I.check}Sem agendar demonstração</span><span>${I.check}Sem fidelidade</span></p>`;

const segIcon = { "sistema-para-personalizados": "gift", "sistema-para-papelaria": "paper", "sistema-para-grafica": "printer", "sistema-para-sublimacao": "cup", "sistema-para-brindes": "bag", "sistema-para-estamparia": "shirt", "sistema-para-gravacao-a-laser": "laser", "sistema-para-impressao-3d": "cube" };
function segmentIndex(list = segments) {
  return `<ul class="segments">${list.map((s, i) => `<li style="--i:${i}"><a class="seg-link" href="/${s.slug}/"><span class="seg-ico">${spIco(segIcon[s.slug] || "gift", 26)}</span>
<span class="seg-txt"><b>${esc(s.nav)}</b><span>${s.products.slice(0, 3).map(esc).join(", ")}</span></span>
<span class="seg-go" aria-hidden="true">${I.arrow}</span></a></li>`).join("")}</ul>`;
}

function moduleIndex() {
  return `<div class="modules">${featureGroups.map((g) => `<div class="module"><h3><a href="/funcionalidades/#${g.id}">${esc(g.name)}</a></h3><ul>${g.items.slice(0, 6).map((i) => `<li>${esc(i[0])}</li>`).join("")}</ul></div>`).join("")}</div>`;
}

/* Telas do app (recriadas do app Brinderoz) dentro de um aparelho */
function appVendas() {
  const kpis = [["Faturamento", 18430, "Total bruto", "brl", true], ["Lucro líquido", 6212.4, "Após custos", "brl"], ["Recebido", 14980, "No caixa", "brl"], ["A receber", 3450, "Pendente", "brl"]];
  const bars = [30, 62, 18, 44, 80, 36, 58, 100, 24, 70];
  return `<div class="app-head"><span class="app-ico">${I.chart}</span><b>Vendas</b><span class="app-month">Este mês</span></div>
<div class="app-periods"><i>Hoje</i><i>Ontem</i><i class="on">Mês</i><i>Ano</i></div>
<div class="app-kpis">${kpis.map(([l, v, s, f, first]) => `<div class="${first ? "first" : ""}"><small>${l}</small><strong data-count-to="${v}" data-format="${f}">${brl(v)}</strong><span>${s}</span></div>`).join("")}</div>
<div class="app-chart"><header>Desempenho do período</header><div class="bars">${bars.map((h, i) => `<i style="--h:${h}%;--i:${i}"></i>`).join("")}</div></div>`;
}
function appProducao() {
  const rows = [["Buffet Estrela", "Copo long drink", 120, "Hoje", "late"], ["Escola Arco-Íris", "Camiseta uniforme", 45, "Amanhã", "wait"], ["Doceria Mel", "Kit festa safári", 30, "2 dias", ""], ["Academia Pulso", "Squeeze 750ml", 80, "3 dias", ""]];
  return `<div class="app-head"><span class="app-ico">${I.board}</span><b>Produção</b><span class="app-month">4 pedidos</span></div>
<div class="app-periods"><i>Arte</i><i class="on">Produzindo</i><i>Pronto</i></div>
<div class="app-orders">${rows.map(([c, p, q, d, t], i) => `<div class="app-order" style="--i:${i}"><div><b>${esc(c)}</b><i class="${t}">${d}</i></div><span>${esc(p)} ×${q}</span><em><u style="--w:${[82, 60, 45, 25][i]}%"></u></em></div>`).join("")}</div>`;
}
function appDevice(tela = "vendas", toasts = true) {
  const on = tela === "vendas" ? 0 : 1;
  return `<div class="device-wrap reveal-bars">
<div class="device" role="img" aria-label="Aplicativo Brinderoz no celular, ${on ? "com os pedidos em produção" : "com as vendas do mês"}">
<div class="device-screen">
<div class="app-status"><span>9:41</span><i class="device-notch"></i><span class="app-sig"><b></b><b></b><b></b></span></div>
${on ? appProducao() : appVendas()}
<div class="app-tabbar">${[I.chart, I.board, I.doc, I.box].map((ic, i) => `<span${i === on ? ' class="on"' : ""}>${ic}</span>`).join("")}</div>
</div></div>
${toasts ? `<div class="device-toast t1" aria-hidden="true"><span class="dot ok">${I.tick}</span><span><b>Arte aprovada</b>Buffet Estrela, nº 4182</span></div>
<div class="device-toast t2" aria-hidden="true"><span class="dot">R$</span><span><b>R$ 640,00 recebido</b>Pix, Ateliê Girassol</span></div>` : ""}
</div>`;
}

function appsBlock(title = "O sistema inteiro no seu celular") {
  return `<section class="section section-blue apps-section" aria-labelledby="apps-t"><div class="wrap apps">
<div class="apps-copy"><h2 id="apps-t">${title}</h2>
<p class="lead">Veja os pedidos do dia, mova a produção e confira as vendas, do balcão ou de casa.</p>
${checks(["Mesma conta do computador", "Produção na palma da mão", "Aviso de arte aprovada e de pagamento recebido"])}
${storeBtns()}</div>
${appDevice("producao", false)}
</div></section>`;
}

/* Ecossistema: ERP, SHOP e CHAT, cada um com uma cor da marca */
function ecosystem() {
  const erp = [["Orçamento aprovado", 100], ["Arte aprovada", 100], ["Em produção", 62]];
  const shop = [["cup", "Caneca", "R$ 42,90"], ["shirt", "Camiseta", "R$ 59,90"], ["bag", "Ecobag", "R$ 24,90"]];
  const chat = [["in", "Oi! Meu pedido já ficou pronto?"], ["out", "Oi, Ana! Suas 50 canecas estão em produção e ficam prontas amanhã."], ["in", "Perfeito, obrigada!"]];
  const card = (cls, nome, t, d, vis, href, cta, note, i) => `<article class="eco eco-${cls}" data-motion style="--i:${i}">${PEEL}
<h3><span class="eco-nome">Brinderoz<b>${nome}</b></span>${esc(t)}</h3><p>${esc(d)}</p>
<div class="eco-vis" aria-hidden="true">${vis}</div>
<div class="eco-foot"><a class="eco-link" href="${href}">${esc(cta)} ${I.arrow}</a><small>${esc(note)}</small></div></article>`;
  return `<section class="section" aria-labelledby="eco-t"><div class="wrap">
<div class="section-head"><h2 id="eco-t">ERP, loja virtual e WhatsApp trabalhando juntos</h2><p class="lead">O pedido entra pela loja, pelo balcão ou pela conversa e segue no mesmo sistema até a entrega.</p></div>
<div class="ecos">
${card("erp", "ERP", "Gestão do pedido", "Orçamento, arte, produção, estoque, financeiro e nota fiscal.", `<div class="ev-order"><b>Pedido 4182</b><ul>${erp.map(([n, p], i) => `<li style="--i:${i};--w:${p}%"><span>${n}</span><i></i></li>`).join("")}</ul></div>`, "/funcionalidades/", "Ver funcionalidades", "A partir de R$ " + plans[0].price + " por mês", 0)}
${card("shop", "SHOP", "Loja virtual pronta", "Seus produtos e os das importadoras em um link, com frete e pagamento.", `<ul class="ev-shop">${shop.map(([ic, n, p], i) => `<li style="--i:${i}"><span>${spIco(ic, 34)}</span><b>${n}</b><em>${p}</em></li>`).join("")}</ul>`, "/loja-virtual/", "Conhecer a loja", "Inclusa a partir do Plus", 1)}
${card("chat", "CHAT", "Atendimento no WhatsApp", "Um agente de IA responde o cliente e consulta o pedido no ERP.", `<ul class="ev-chat">${chat.map(([k, m], i) => `<li class="${k}" style="--i:${i}">${m}</li>`).join("")}</ul>`, CHAT, "Conhecer o chat", "Assinatura separada", 2)}
</div></div></section>`;
}

/* Passo a passo em abas: sem JS, tudo aparece empilhado */
function tour(id, steps) {
  return `<div class="tour" data-tour>
<div class="tour-tabs" role="tablist" aria-label="Etapas do pedido">${steps.map((s, i) => `<button type="button" role="tab" id="${id}-t${i}" aria-controls="${id}-p${i}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ""}><b>${esc(s.tab)}</b><span>${esc(s.h)}</span><i></i></button>`).join("")}</div>
<div class="tour-panels">${steps.map((s, i) => `<div class="tour-panel${i === 0 ? " is-on" : ""}" role="tabpanel" id="${id}-p${i}" aria-labelledby="${id}-t${i}">
<div class="tour-copy"><h3>${esc(s.h)}</h3><p>${esc(s.p)}</p>${checks(s.list)}</div>
<div class="tour-mock">${s.mock}</div></div>`).join("")}</div></div>`;
}

/* Processo de arte: o que o cliente abre em cada link */
function linkPhone(top, sub, inner, label) {
  return `<figure class="phone lp" style="margin:0 auto" aria-label="${esc(label)}"><div class="phone-screen"><div class="phone-top"><small>${esc(sub)}</small><b>${esc(top)}</b></div><div class="lp-body" aria-hidden="true">${inner}</div></div></figure>`;
}
function arteBlock() {
  const pedir = `<div class="lp-f"><small>Como você quer a arte?</small><p>Tema safári, com o nome do Theo e o número 2 em destaque.</p></div>
<div class="lp-f"><small>Cores da arte</small><div class="lp-cores"><i style="background:#2c6bff"></i><i style="background:#16834f"></i><i style="background:#e9a100"></i><i class="mais">+</i></div></div>
<div class="lp-f"><small>Referências</small><div class="lp-anexos"><span>${spIco("spark", 20)}</span><span>${spIco("gift", 20)}</span><em><b></b><b></b><b></b><b></b><b></b>0:18</em></div></div>
<div class="lp-btn">Enviar pedido de arte</div>`;
  const nomes = `<div class="lp-tab"><span>Nome</span><span>Tam.</span><span>Nº</span></div>${[["Ana Clara", "P", "10"], ["João Pedro", "M", "7"], ["Marina", "G", "22"], ["Rafael", "GG", "5"]].map(([n, t, k], i) => `<div class="lp-tab lp-row" style="--i:${i}"><b>${n}</b><b>${t}</b><b>${k}</b></div>`).join("")}
<div class="lp-imp">Importar planilha</div><div class="lp-btn">Conferir e enviar</div>`;
  const aprovar = `<div class="lp-modelos"><i class="on">Modelo 1</i><i>Modelo 2</i></div><div class="lp-arte"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" fill="#002458"/><circle cx="60" cy="60" r="44" fill="none" stroke="#a9cbff" stroke-width="2" stroke-dasharray="3 5"/><text x="60" y="60" text-anchor="middle" fill="#fff" font-size="25" font-weight="700" font-family="Poppins">Theo</text><text x="60" y="80" text-anchor="middle" fill="#a9cbff" font-size="13" font-weight="600" font-family="Poppins">2 anos</text></svg></div>
<div class="phone-terms"><i>${I.tick}</i><span>Conferi nomes, cores e medidas.</span></div><div class="phone-btns"><span>Pedir ajuste</span><span class="go">Aprovar arte</span></div>`;
  const acomp = `<ol class="lp-linha">${[["Pedido recebido", "02/01", 1], ["Arte aprovada", "03/01", 1], ["Em produção", "Agora", 2], ["Pronto para envio", "", 0], ["Enviado", "", 0]].map(([n, d, s], i) => `<li class="${["", "ok", "on"][s]}" style="--i:${i}"><i>${s === 1 ? I.tick : ""}</i><b>${n}</b><span>${d}</span></li>`).join("")}</ol><div class="lp-f"><small>Itens do pedido</small><p>30 canecas, tema safári</p></div>`;
  const passos = [
    { tab: "Pedir a arte", h: "O cliente conta como quer a arte", p: "Envie um link e receba tudo organizado no pedido, sem garimpar foto e áudio na conversa.", list: ["Descrição, cores, fontes e local da aplicação", "Fotos de referência e áudio", "O cliente pode voltar e corrigir"], mock: linkPhone("Buffet Estrela", "Solicitação de arte", pedir, "Cliente descrevendo a arte por um link") },
    { tab: "Receber os nomes", h: "O cliente preenche a lista de nomes", p: "Nome, tamanho e número de cada peça chegam prontos para a produção.", list: ["Digita na hora ou importa Excel e CSV", "Aviso de nomes repetidos ou linhas sem número", "O cliente confere a escrita antes de enviar"], mock: linkPhone("Uniforme do time", "Lista de nomes", nomes, "Cliente preenchendo a lista de nomes por um link") },
    { tab: "Aprovar a arte", h: "O cliente aprova antes de produzir", p: "O cliente escolhe o modelo, aprova ou pede ajuste. A resposta fica registrada no pedido.", list: ["Aprovação separada por produto", "Mais de um modelo para escolher", "Termos de responsabilidade aceitos"], mock: linkPhone("Theo 2 anos", "Aprovação de arte", aprovar, "Cliente aprovando a arte pelo celular") },
    { tab: "Acompanhar o pedido", h: "O cliente vê em que etapa está", p: "Quando você move o pedido na produção, a página do cliente mostra a nova etapa.", list: ["Menos mensagens de “já ficou pronto?”", "Itens, etapas e datas na mesma página", "Página com a marca da sua empresa"], mock: linkPhone("Pedido 4182", "Acompanhe o seu pedido", acomp, "Cliente acompanhando as etapas do pedido") },
  ];
  return `<section class="section arte-sec" id="processo-de-arte" aria-labelledby="arte-t"><div class="wrap">
<div class="section-head"><h2 id="arte-t">Arte, nomes e pedido resolvidos por link</h2><p class="lead">Você envia o link pelo WhatsApp. O cliente responde pelo celular, sem criar conta, e tudo volta para o pedido.</p></div>
<div class="tour-v">${tour("arte", passos)}</div>
<div class="btn-row center-row"><a class="btn btn-primary" href="${site.signup}">Testar com um pedido meu</a></div>
</div></section>`;
}

/* Integrações: o que entra e o que sai do pedido */
function intFlow() {
  const g = (nome) => integrations.filter((i) => i[3] === nome);
  const links = { "Nota fiscal": ["/nota-fiscal/", "Ver nota fiscal"], Marketplaces: ["/integracao-shopee/", "Ver integração Shopee"], Atendimento: [CHAT, "Conhecer o BrinderozChat"] };
  const card = ([nome, titulo, texto], i) => `<li class="intf-card" style="--i:${i}"><h3>${esc(titulo)}</h3><p>${esc(texto)}</p><div class="intf-logos">${g(nome).filter((x) => x[2] || /^N/.test(x[0])).map(([n, , f]) => f ? `<img src="/assets/integracoes/${f}" alt="${esc(n)}" title="${esc(n)}" width="76" height="76" loading="lazy">` : `<b>${esc(n)}</b>`).join("")}</div>${links[nome] ? `<a class="flow-mais" href="${links[nome][0]}">${links[nome][1]} ${I.arrow}</a>` : ""}</li>`;
  const entra = [["Fornecedores de brindes", "Catálogos de brindes", "Produto, foto e preço do fornecedor entram direto no orçamento."], ["Marketplaces", "Marketplaces", "As vendas de fora caem na mesma fila de produção."], ["Atendimento", "WhatsApp com IA", "O agente responde o cliente e consulta o pedido."]];
  const sai = [["Pagamentos", "Pagamentos", "Pix, cartão e boleto na loja, no link ou no balcão."], ["Fretes", "Fretes", "Cotação e etiqueta de envio sem sair do sistema."], ["Nota fiscal", "Nota fiscal", "Emitida do pedido, com os campos de IBS e CBS."]];
  return `<div class="intf" data-motion><div class="intf-col is-in-col"><h3 class="intf-t">Chega no pedido</h3><ul>${entra.map(card).join("")}</ul></div>
<div class="intf-hub" aria-hidden="true"><span>${simbolo()}</span><b>Pedido no Brinderoz</b></div>
<div class="intf-col is-out-col"><h3 class="intf-t">Sai do pedido</h3><ul>${sai.map(card).join("")}</ul></div></div>`;
}

/* Segmentos: convite para quem não está na lista */
function outrosNegocios() {
  return `<div class="outros" id="outros-negocios"><div><h3>Seu negócio não está na lista?</h3><p>Também atende quem trabalha com:</p><ul>${["Bordado", "Serigrafia", "DTF e transfer", "Comunicação visual", "Convites", "Embalagens", "Adesivos", "Lembrancinhas", "Troféus e placas", "e o que mais você personalizar"].map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div><a class="btn btn-primary" href="${site.whatsapp}">${I.wa} Contar o que eu produzo</a></div>`;
}

/* Link na bio */
function bioBlock() {
  const redes = ['<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.6"/><path d="M16.6 7.4v.1"/>', '<path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5M14 4c.3 2.6 2 4.2 4.5 4.4"/>', '<rect x="3.5" y="6" width="17" height="12" rx="4"/><path d="m10.5 9.5 4 2.5-4 2.5z"/>'];
  return `<section class="section bio-sec" id="link-na-bio" aria-labelledby="bio-t"><div class="wrap bio-g">
<div class="bio-copy"><h2 id="bio-t">O link da bio do seu Instagram, com a sua marca</h2>
<p class="lead">Loja, WhatsApp, orçamento e redes sociais em uma página só, no endereço da sua empresa.</p>
<p class="bio-end"><b>sua-marca</b>.personalizar.me</p>
${checks(["Botões para loja, WhatsApp e o que você quiser", "Produto em destaque e banners em carrossel", "Suas cores, fontes, foto e capa", "QR Code para a embalagem e o balcão"])}
<div class="btn-row"><a class="btn btn-primary" href="${site.signup}">Criar minha página</a></div><small>Incluso a partir do plano Plus.</small></div>
<div class="bio-palco" data-passo="0" data-passos="3" aria-hidden="true"><div class="phone bio-cel"><div class="phone-screen"><div class="bio-capa"></div><div class="bio-foto">${spIco("gift", 38)}</div><b class="bio-nome">Ateliê Girassol</b><p>Personalizados para festas e presentes</p>
<div class="bio-redes">${redes.map((p) => `<i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg></i>`).join("")}</div>
<div class="bio-prod"><span>${spIco("cup", 34)}</span><div><small>Em destaque</small><b>Kit caneca + caixa</b><em>R$ 54,90</em></div></div>
<ul><li>Ver a loja</li><li>Pedir orçamento</li><li>Chamar no WhatsApp</li></ul></div></div>
<div class="bio-qr"><svg viewBox="0 0 21 21">${(() => { let s = 11, o = ""; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280; for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) { const c = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13), a = x % 14, d = y % 14; if (c ? a === 0 || a === 6 || d === 0 || d === 6 || (a > 1 && a < 5 && d > 1 && d < 5) : r() > .52) o += `<rect x="${x}" y="${y}" width="1.04" height="1.04"/>`; } return o; })()}</svg><b>QR Code pronto</b></div></div>
</div></section>`;
}

/* Teste grátis */
function testeBlock() {
  return `<div class="teste" data-motion><div class="teste-n"><strong>20</strong><span>dias grátis<br>de verdade</span></div>
<div class="teste-c"><h3>É só cadastrar e usar</h3><p>Você entra no sistema na hora e testa com os seus produtos e pedidos, no seu ritmo.</p>
<ul>${["Sem cartão de crédito", "Sem agendar demonstração", "Sem contrato de fidelidade"].map((t) => `<li>${I.check}<span>${t}</span></li>`).join("")}</ul></div>
<a class="btn btn-light" href="${site.signup}">Começar agora</a></div>`;
}

/* Ordem de serviço por produto */
function osMock() {
  const g = [["P", 8], ["M", 14], ["G", 12], ["GG", 6]];
  return `<figure class="ui os" style="margin:0" aria-label="Ordem de serviço por produto no Brinderoz"><div class="ui-bar"><span class="ui-ico">${I.doc}</span><b>O.S. do pedido 4182</b><span class="os-et">Impressão</span></div>
<div class="os-b"><div class="os-prod"><span>${spIco("shirt", 44)}</span><div><b>Camiseta poliéster branca</b><small>Escola Arco-Íris, entrega 08/01/27</small></div><strong>40 un.</strong></div>
<div class="os-g">${g.map(([t, q]) => `<div><small>${t}</small><b>${q}</b></div>`).join("")}</div>
<dl><div><dt>Aplicação</dt><dd>Frente, 28 x 35 cm</dd></div><div><dt>Lista de nomes</dt><dd>40 nomes conferidos</dd></div><div><dt>Observação</dt><dd>Separar por turma</dd></div></dl>
<ol class="os-l"><li class="ok">Arte aprovada</li><li class="on">Impressão</li><li>Prensa</li><li>Pronto</li></ol></div></figure>`;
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

function fiscalBlock({ heading = "h2", headingText = "Nota fiscal emitida direto do pedido, já com IBS e CBS", dfeLink = true } = {}) {
  const steps = ["Conferindo dados fiscais do pedido", "Calculando ICMS, ISS, IBS e CBS", "Assinando o XML com o certificado digital", `Transmitindo para <span data-authority-label>${esc(fiscal.docs[0].authority)}</span>`, "Nota autorizada e enviada ao cliente"];
  return `<section class="section section-fiscal" id="nota-fiscal" aria-labelledby="fiscal-t"><div class="wrap">
<div class="section-head"><${heading} id="fiscal-t">${headingText}</${heading}><p class="lead">${esc(fiscal.intro)}</p></div>
<div class="fiscal" data-fiscal>
<div class="fiscal-tabs" role="tablist" aria-label="Tipo de nota fiscal">${fiscal.docs.map((d, i) => `<button type="button" role="tab" id="tab-${d.id}" aria-controls="doc-${d.id}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ""}><b>${d.tab}</b><span>${esc(d.sub)}</span></button>`).join("")}<i class="fiscal-tab-ind" aria-hidden="true"></i></div>
<div class="fiscal-stage">${fiscal.docs.map((d, i) => fiscalDoc(d, i === 0)).join("")}
<button type="button" class="fiscal-replay" data-replay>Emitir de novo</button><small class="fiscal-ex">Exemplo ilustrativo</small></div>
<div class="fiscal-side">
<ol class="fiscal-steps" aria-label="Etapas da emissão">${steps.map((s, i) => `<li data-step="${i + 1}"><i aria-hidden="true">${I.tick}</i><span>${s}</span></li>`).join("")}</ol>
<div class="fiscal-reform"><h3>Pronto para a reforma tributária</h3>${fiscal.reform.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
</div>
</div>
<ul class="fiscal-extras">${fiscal.extras.map((e) => `<li>${I.check}<span>${esc(e)}</span></li>`).join("")}</ul>
${dfeLink ? `<p style="margin:24px 0 0"><a href="/nota-fiscal/#dfe">Saiba mais sobre o DF-e</a></p>` : ""}
</div></section>`;
}

function integrationGrid() {
  const groups = [...new Set(integrations.map((i) => i[3]))];
  const fallback = { "NF-e": "NF-e", "NFC-e": "NFC-e", "NFS-e": "NFS-e", "DF-e": "DF-e", "IBS e CBS": "IBS<br>CBS" };
  return `<div class="int-groups">${groups.map((g) => `<div class="int-group"><h3>${esc(g)}</h3><ul>${integrations.filter((i) => i[3] === g).map(([n, d, f]) =>
    `<li>${f ? `<img src="/assets/integracoes/${f}" alt="Logo ${esc(n)}" width="48" height="48" loading="lazy">` : `<span class="int-fallback${fallback[n] ? " int-fallback-txt" + (n === "IBS e CBS" ? " int-fallback-reform" : "") : ""}">${fallback[n] || esc(n[0])}</span>`}<div><b>${esc(n)}</b><span>${esc(d)}</span></div></li>`).join("")}</ul></div>`).join("")}</div>`;
}

/* Topo da página inicial, com o mascote */
function heroMascote() {
  const cab = (h1, lead) => `<div class="tp-copy"><h1 id="hero-t">${h1}</h1><p class="lead">${esc(lead)}</p>
<div class="btn-row"><a class="btn btn-primary" href="${site.signup}">Testar grátis por 20 dias</a><a class="btn btn-ghost" href="${site.whatsapp}">${I.wa} Falar no WhatsApp</a></div>${heroNote()}</div>`;

  const avisos = [["tick", "Orçamento aprovado", "R$ 640,00"], ["tick", "40 nomes conferidos", "Escola Arco-Íris"], ["box", "Filamento azul acabando", "Repor estoque"], ["tick", "Nota fiscal emitida", "NF-e 482"]];
  return `<section class="tp tp4" aria-labelledby="hero-t"><div class="wrap tp4-g">${cab("Seu negócio de personalizados sob controle", "Orçamento, arte, produção, estoque e nota fiscal em um só sistema, do pedido à entrega.")}
<div class="tp4-palco" data-passo="0" data-passos="4" aria-hidden="true"><img src="/assets/brand/mascote-branco.webp" alt="" width="720" height="720" fetchpriority="high">${avisos.map(([ic, t, d]) => `<div class="tp4-av"><i>${I[ic]}</i><span><b>${t}</b>${d}</span></div>`).join("")}</div></div>${PEEL}</section>`;
}

/* Você move o pedido e o celular do cliente acompanha */
function cenaPedido() {
  const etapas = ["Arte", "Produção", "Pronto", "Enviado"];
  return `<section class="section sec-cena" aria-labelledby="cena-t"><div class="wrap">
<div class="section-head"><h2 id="cena-t">Você produz, o cliente acompanha cada etapa</h2><p class="lead">Mova o pedido na produção e a página do cliente mostra a nova etapa, com a marca da sua empresa.</p></div>
<div class="tp1-cena" data-passo="0" data-passos="4" aria-hidden="true">
<div class="tp1-painel"><header><span>${I.board}</span><b>Sua produção</b></header><div class="tp1-cols">${etapas.map((e, i) => `<div><h3>${e}</h3><p class="fan"></p>${i !== 1 ? `<p class="fan b"></p>` : ""}</div>`).join("")}<article class="tp1-card"><span>${spIco("cup", 30)}</span><b>30 canecas</b><small>Ana Souza</small><i>Entrega 08/01</i></article></div></div>
<div class="tp1-fio"><i></i></div>
<div class="phone tp1-cel"><div class="phone-screen"><div class="phone-top"><small>Pedido 4182</small><b class="tp1-status"><span>Arte aprovada</span><span>Em produção</span><span>Pronto para envio</span><span>A caminho</span></b></div><ol class="tp1-linha">${["Arte aprovada", "Em produção", "Pronto para envio", "Enviado"].map((e) => `<li><i>${I.tick}</i>${e}</li>`).join("")}</ol><div class="tp1-item"><span>${spIco("cup", 26)}</span><div><b>30 canecas</b><small>Tema safári</small></div></div></div></div>
</div>
</div></section>`;
}

function heroCentered({ crumbsHtml = "", h1, h1Html, lead, buttons, seg, segIndex }) {
  return `<section class="hero hero-center" aria-labelledby="hero-t"><div class="wrap">
<div class="hero-copy">${crumbsHtml}
<h1 id="hero-t"${h1Html ? ' class="hero-home-t"' : ""}>${h1Html || esc(h1)}</h1>
<p class="lead">${esc(lead)}</p>
<div class="btn-row">${buttons}</div>
${heroNote()}
</div>
<div class="hero-stage" data-tilt><div class="stage-bg">${PEEL}</div>${kanbanMock(seg, segIndex, { live: true })}${appDevice("vendas")}</div>
${logoMarquee()}
</div></section>`;
}

/* ---------------- Páginas ---------------- */
function home() {
  const path = "/";
  const title = "Brinderoz: ERP para Personalizados, Gráficas e Papelarias";
  const description = "Sistema para personalizados: orçamento com margem, aprovação de arte, Kanban de produção, estoque, loja virtual, nota fiscal e app para iPhone e Android.";
  const seg = segments[0];
  const body = `
${heroMascote()}

${cenaPedido()}

${ecosystem()}

<section class="section section-mist" aria-labelledby="fluxo-t"><div class="wrap">
<div class="section-head"><h2 id="fluxo-t">Como um pedido anda no Brinderoz</h2><p class="lead">Do orçamento ao dinheiro no caixa, sem redigitar nada entre uma etapa e outra.</p></div>
${tour("fluxo", [
  { tab: "Orçamento", h: "Orçamento com a margem à vista", p: "O custo de insumo, mão de obra e taxas já entra no cálculo. Arraste a margem e veja o preço mudar.", list: ["Preço por unidade, faixa, m² e metro linear", "PDF com a sua marca e Pix pelo WhatsApp", "Aprovou, virou pedido"], mock: quoteMock(seg.quote) },
  { tab: "Produção", h: "Ordem de serviço por produto", p: "A equipe vê o que produzir, a quantidade por tamanho, a medida e a observação de cada item.", list: ["Kanban com as etapas da sua oficina", "Prazo e prioridade em cada pedido", "Etapas para terceiros acompanhadas no sistema"], mock: osMock() },
  { tab: "Estoque", h: "Insumos que baixam sozinhos", p: "Cada produto sabe o que consome. Ao produzir, papel, tinta e peças saem do estoque.", list: ["Alerta de estoque mínimo", "Compras com importação da nota do fornecedor", "Catálogos de importadoras integrados"], mock: stockMock(seg.stock) },
  { tab: "Lucro", h: "Financeiro que mostra o lucro", p: "Contas, fluxo de caixa e DRE são alimentados pelos próprios pedidos. No fim do mês você sabe quanto sobrou.", list: ["Lucro líquido por pedido", "Contas a pagar e a receber", "Metas e ponto de equilíbrio"], mock: dashMock() },
])}
<div class="btn-row center-row"><a class="btn btn-primary" href="${site.signup}">Testar grátis por 20 dias</a><a class="btn btn-ghost" href="/funcionalidades/">Ver todas as funcionalidades</a></div>
</div></section>

${arteBlock()}

<section class="section section-navy" aria-labelledby="int-t"><div class="wrap">
<div class="section-head"><h2 id="int-t">Integrações que trabalham no seu pedido</h2><p class="lead">Fornecedores, marketplaces, pagamentos, fretes e nota fiscal no mesmo lugar.</p></div>
${intFlow()}
<div class="btn-row center-row"><a class="btn btn-light" href="/integracoes/">Ver todas as integrações</a></div>
</div></section>

<section class="section" aria-labelledby="seg-t"><div class="wrap">
<div class="section-head"><h2 id="seg-t">Escolha o seu tipo de negócio</h2><p class="lead">Se você produz sob encomenda, o Brinderoz se adapta às suas etapas, produtos e insumos.</p></div>
${segmentIndex()}
${outrosNegocios()}
</div></section>

${bioBlock()}

<section class="section section-flush" aria-labelledby="mais-t"><div class="wrap">
<div class="section-head"><h2 id="mais-t">Mais recursos para o dia a dia</h2></div>
<ul class="extras">${highlights.map(([g, t, d, ic], i) => `<li style="--i:${i}"><a href="/funcionalidades/#${g}"><span>${spIco(ic, 26)}</span><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></a></li>`).join("")}</ul>
</div></section>

${appsBlock()}

<section class="section" id="planos" aria-labelledby="planos-t"><div class="wrap">
<div class="section-head"><h2 id="planos-t">Planos mensais, sem fidelidade</h2><p class="lead">De R$ ${plans[0].price} a R$ ${plans.at(-1).price} por mês. Teste grátis por 20 dias.</p></div>
${testeBlock()}
${plansBlock()}
<div class="btn-row center-row"><a class="btn btn-ghost" href="/planos/#comparar">Comparar recursos lado a lado</a></div>
</div></section>

${faqBlock(faqs)}
${ctaBlock()}`;
  return { path, html: layout({ path, title, description, keywords: ["ERP para personalizados", "sistema para personalizados", "sistema para gráfica", "sistema para papelaria", "sistema para sublimação", "sistema para brindes", "sistema para estamparia", "Brinderoz"], body,
    ld: [pageLd(path, title, description), SOFTWARE, ...MOBILE, faqLd(faqs, path),
      { "@type": "ItemList", name: "Sistemas Brinderoz por segmento", itemListElement: segments.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.h1, url: abs(`/${s.slug}/`) })) }] }) };
}

const planNote = "Loja virtual BrinderozSHOP e nota fiscal inclusas a partir do plano Plus. Shopee e Mercado Livre a partir do Crescimento.";

const setaVoltar = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6"/></svg>`;

function plansBlock() {
  return `<div class="plans">${plans.map((p) => `<article class="plan${p.featured ? " is-featured" : ""}" aria-labelledby="plan-${p.id}">
<div class="plan-head"><h3 id="plan-${p.id}">${p.name}</h3>${p.featured ? "<span>Recomendado</span>" : ""}</div>
<p class="plan-price">R$ ${p.price}<small> /mês</small></p>
<p class="muted plan-for">${esc(p.for)}</p>
<dl class="plan-limits">
<div><dt>Usuários</dt><dd>${p.userCount}</dd></div>
<div><dt>Produtos</dt><dd>${p.products.toLocaleString("pt-BR")}</dd></div>
<div><dt>Notas/mês</dt><dd>${p.invoices ? p.invoices.toLocaleString("pt-BR") : "—"}</dd></div>
</dl>
<details class="plan-more" open><summary>O que inclui</summary>${checks(p.highlights)}</details>
<a class="btn ${p.featured ? "btn-primary" : "btn-ghost"}" href="${site.signup}" data-plano-id="${p.id}" data-plano-nome="${esc(p.name)}" data-plano-valor="${p.priceNum}">Testar o ${p.name}</a>
</article>`).join("")}</div>
<p class="muted" style="margin-top:24px;font-size:.93rem">${esc(planNote)}</p>`;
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
<div class="section-head"><h2 id="dor-t">Os problemas de sempre, resolvidos no sistema</h2><p class="lead">O que costuma travar ${esc(seg.navNote[0].toLowerCase() + seg.navNote.slice(1))} e como o Brinderoz resolve.</p></div>
<div class="pairs">${seg.pairs.map(([pain, t, p]) => `<div class="pair"><p class="pain">${esc(pain)}</p><h3>${esc(t)}</h3><p>${esc(p)}</p></div>`).join("")}</div>
</div></section>

<section class="section section-mist" aria-labelledby="dia-t"><div class="wrap">
<div class="section-head"><h2 id="dia-t">O dia a dia dentro do Brinderoz</h2><p class="lead">Telas do sistema com exemplos de ${esc(seg.nav.toLowerCase())}.</p></div>
${tour("dia", [
  { tab: "Orçamento", h: "Orçamento com custo e margem", p: `Exemplo de orçamento para ${seg.quote.client}. Arraste a margem e veja o preço e o lucro mudarem na hora.`, list: ["Custo de insumos e mão de obra no cálculo", "PDF com a sua marca pelo WhatsApp", "Aprovou, virou pedido"], mock: quoteMock(seg.quote) },
  { tab: "Arte", h: "Aprovação de arte pelo celular", p: "O cliente confere a arte, aceita os termos e aprova. A aprovação fica registrada no pedido, com data e hora.", list: ["Aprovação separada para cada produto", "Lista de nomes preenchida pelo cliente", "Pedido de ajuste volta para a arte"], mock: phoneMock(seg.art) },
  { tab: "Insumos", h: "Insumos sob controle", p: "O estoque baixa conforme a produção e avisa antes de faltar.", list: ["Estoque mínimo por insumo", "Compras com importação da nota do fornecedor", "Estoque por variação de cor e tamanho"], mock: stockMock(seg.stock) },
])}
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
${segmentIndex(others)}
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
  const description = "Orçamento inteligente, PDV, Kanban de produção, aprovação de arte, precificação por m², estoque de insumos, DRE, loja BrinderozSHOP, Shopee e NF-e.";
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
  ["Posso mudar de plano depois?", "Sim. Você pode subir de plano quando precisar e seus dados continuam no sistema."],
  ["A nota fiscal está inclusa?", "Sim, a partir do plano Plus. A quantidade de notas por mês varia conforme o plano, de 20 no Plus a 2.000 no Enterprise 2."],
  ["O catálogo online e a loja virtual estão inclusos?", "Sim. O BrinderozSHOP está incluso a partir do plano Plus, com carrinho, frete, pagamento e domínio próprio."],
  ["Qual plano tem integração com Shopee e Mercado Livre?", "As integrações com Shopee e Mercado Livre estão inclusas a partir do plano Crescimento."],
];

function plansPage() {
  const path = "/planos/";
  const title = `Planos e Preços do Brinderoz: a partir de R$ ${plans[0].price}/mês`;
  const description = `${plans.length} planos de R$ ${plans[0].price} a R$ ${plans.at(-1).price} por mês, com loja virtual e nota fiscal a partir do Plus. Teste grátis por 20 dias, sem fidelidade.`;
  const trail = [["Início", "/"], ["Planos", path]];
  const icones = { Limites: "chart", Vendas: "bag", "Loja virtual": "cube", Produtos: "cup", Financeiro: "wallet", "Produção": "printer", Entrega: "box", "Equipe e divulgação": "users", "Integrações": "spark" };
  const cell = (v, i) => {
    const f = plans[i].featured ? " is-featured" : "";
    return v === 1 ? `<td role="cell" class="yes${f}" aria-label="Incluso">✓</td>` : v === 0 ? `<td role="cell" class="no${f}" aria-label="Não incluso">–</td>` : `<td role="cell" class="val${f}">${esc(v)}</td>`;
  };
  const compareRows = compare.map(([g, rows]) => `<tbody role="rowgroup"><tr role="row" class="cmp-area"><th role="rowheader" scope="colgroup" colspan="${plans.length + 1}"><button type="button" aria-expanded="true"><i>${spIco(icones[g] || "spark", 24)}</i><b>${esc(g)}</b><small>${rows.length} ${rows.length === 1 ? "item" : "itens"}</small></button></th></tr>${rows.map(([n, vals, grupo], i) =>
    `${grupo && grupo !== rows[i - 1]?.[2] ? `<tr role="row" class="cmp-group"><th role="rowheader" scope="colgroup" colspan="${plans.length + 1}">${esc(grupo)}</th></tr>` : ""}<tr role="row" class="cmp-linha"><th role="rowheader" scope="row">${esc(n)}</th>${vals.map(cell).join("")}</tr>`).join("")}</tbody>`).join("");
  const body = `
<section class="hero" aria-labelledby="hero-t" style="padding-bottom:48px"><div class="wrap"><a class="voltar" href="/#planos" data-voltar>${setaVoltar}Voltar</a>
<h1 id="hero-t" style="max-width:16ch">Planos do Brinderoz</h1>
<p class="lead" style="margin:20px 0 40px">Escolha o plano do tamanho da sua operação. Mensal, sem fidelidade e com teste grátis por 20 dias.</p>
${testeBlock()}
<div id="todos-os-planos">${plansBlock()}</div>
</div></section>
<section class="section section-mist" id="comparar" aria-labelledby="cmp-t"><div class="wrap">
<div class="cmp-topo"><h2 id="cmp-t">Compare os planos</h2><a class="voltar" href="/#planos" data-voltar>${setaVoltar}Voltar</a></div>
<div class="cmp-acoes"><div class="cmp-escolha">${[2, 3, 4].map((v, k) => `<label><span>Plano ${k + 1}</span><select data-cmp-pick>${plans.map((p, i) => `<option value="${i}"${i === v ? " selected" : ""}>${esc(p.name)}</option>`).join("")}</select></label>`).join("")}</div>
<button type="button" class="cmp-dif" role="switch" aria-checked="false" data-cmp-dif><i></i>Só as diferenças</button><button type="button" class="cmp-tudo" data-cmp-tudo>Abrir tudo</button></div>
<div class="cmp-wrap"><table class="compare" role="table" aria-labelledby="cmp-t" style="--n:${plans.length}"><thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Recurso</th>${plans.map((p) => `<th scope="col" role="columnheader"${p.featured ? ' class="is-featured"' : ""}>${esc(p.name)}<small>R$ ${p.price}<span>/mês</span></small></th>`).join("")}</tr></thead>${compareRows}</table></div>
<div class="btn-row center-row"><a class="btn btn-primary" href="${site.signup}">Testar grátis por 20 dias</a><a class="btn btn-ghost" href="#todos-os-planos">Ver preços dos planos</a></div>
</div></section>
${faqBlock(planFaqs, "Dúvidas sobre os planos")}
${ctaBlock()}`;
  return { path, html: layout({ path, title, description, keywords: ["preço sistema para gráfica", "quanto custa ERP personalizados", "planos Brinderoz"], body,
    ld: [pageLd(path, title, description), crumbLd(trail), SOFTWARE, faqLd(planFaqs, path)] }) };
}

/** Página de entrada para quem procura "criar conta" no Google; o cadastro em si fica no ERP. */
function contaPage() {
  const path = "/criar-conta/";
  const title = "Criar conta grátis no Brinderoz: 20 dias de teste";
  const description = "Crie sua conta no Brinderoz e teste por 20 dias grátis, sem cartão e sem agendar demonstração. Para gráficas, papelarias, sublimação e brindes.";
  const trail = [["Início", "/"], ["Criar conta", path]];
  const passos = [
    ["Crie o seu acesso", "Informe e-mail e senha e confirme o código que chega no seu e-mail."],
    ["Conte sobre a empresa", "Preencha os dados do seu negócio para o sistema ficar com a sua cara."],
    ["Faça o primeiro pedido", "Cadastre um produto, monte o orçamento e acompanhe a produção."],
  ];
  const duvidas = [
    ["O teste é grátis de verdade?", "Sim. São 20 dias grátis, sem cadastrar cartão e sem agendar demonstração."],
    ["O que acontece quando os 20 dias terminam?", "Você escolhe um plano para continuar usando e segue na mesma conta, com o que já cadastrou. Nada é cobrado automaticamente."],
    ["Já tenho conta. Por onde entro?", "Use o botão Entrar, no topo do site, ou o aplicativo para iPhone e Android com o mesmo e-mail e senha."],
  ];
  const body = `<section class="hero hero-plain" aria-labelledby="hero-t"><div class="wrap">${crumbs(trail)}
<h1 id="hero-t">Crie sua conta grátis</h1>
<p class="lead">Teste o Brinderoz por 20 dias com os seus produtos e pedidos.</p>
<div class="btn-row"><a class="btn btn-primary" href="${site.signup}">Criar conta grátis</a><a class="btn btn-ghost" href="${site.login}">Já tenho conta</a></div>
${heroNote()}</div></section>
<section class="section section-mist" aria-labelledby="passos-t"><div class="wrap"><h2 id="passos-t">Comece em três passos</h2>
<ol class="conta-passos">${passos.map(([t, d], i) => `<li><b aria-hidden="true">${i + 1}</b><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join("")}</ol>
<p class="conta-planos">Depois do teste, os planos começam em R$ ${plans[0].price} por mês. <a href="/planos/">Ver planos e preços</a></p></div></section>
${faqBlock(duvidas, "Dúvidas sobre o teste")}
${ctaBlock("Seu próximo pedido já pode entrar no sistema")}`;
  return { path, html: layout({ path, title, description, keywords: ["criar conta Brinderoz", "Brinderoz teste grátis", "cadastro Brinderoz"], body,
    ld: [pageLd(path, title, description), crumbLd(trail), faqLd(duvidas, path)] }) };
}

const appFaqs = [
  ["O aplicativo do Brinderoz é gratuito?", "O download é gratuito na App Store e no Google Play. Para usar, basta entrar com a mesma conta do seu plano."],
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
- Planos: ${plans.map((p) => `${p.name} R$ ${p.price}/mês (${p.users})`).join(", ")}. ${planNote} Teste grátis de 20 dias, sem fidelidade.
- Diferenciais: precificação por m², metro linear e rateio de custos fixos; margem visível no orçamento; aprovação de arte por produto com termos de responsabilidade; lista de nomes preenchida pelo cliente; acompanhamento do pedido por link; controle de retrabalhos; DF-e com notas recebidas de fornecedores; Kanban de produção; estoque de insumos com baixa automática; controle de facção e grade de camisas; integração com catálogos XBZ, Asia Import, Spot Gifts, SM Revenda e Brinde Leve.
- Integrações: ${integrations.map((i) => i[0]).join(", ")}.
- Acesso ao sistema: ${site.erp}
- Aplicativo iOS: ${site.appStore}
- Aplicativo Android: ${site.playStore}
- Contato: WhatsApp ${site.whatsappNumber}

## Sistemas por segmento

${segs}

## Produto

- [Funcionalidades](${abs("/funcionalidades/")}): lista completa de recursos por área (vendas, produção, precificação, estoque, financeiro, loja, fretes e equipe).
- [Planos e preços](${abs("/planos/")}): comparação detalhada entre os planos.
- [Criar conta grátis](${abs("/criar-conta/")}): teste de 20 dias, sem cartão e sem agendar demonstração.
- [Aplicativo](${abs("/aplicativo/")}): app para iPhone e Android.
- [Nota fiscal](${abs("/nota-fiscal/")}): emissão de NF-e, NFC-e e NFS-e com IBS e CBS da reforma tributária, DF-e com notas recebidas de fornecedores e envio para o contador.
- [Loja virtual](${abs("/loja-virtual/")}): BrinderozSHOP, loja ligada aos produtos, preços e estoque do ERP, com catálogos de importadoras.
- [Integrações](${abs("/integracoes/")}): fornecedores, pagamentos, fretes, marketplaces, nota fiscal e atendimento.
- [Integração Shopee](${abs("/integracao-shopee/")}): importa pedidos da Shopee e mostra produtos vendidos, vendas, taxas e lucro final no financeiro centralizado.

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
  const out = [`# Brinderoz, conteúdo completo do site (atualizado em ${site.updated})\n\n${site.oneLiner}\n\nSite: ${site.url} · Sistema: ${site.erp}\n`];
  out.push(`## Perguntas frequentes\n\n${faqs.map(([q, a]) => `### ${q}\n${a}`).join("\n\n")}`);
  out.push(`## Planos\n\n${plans.map((p) => `### ${p.name} — R$ ${p.price}/mês (${p.users})\n${p.for}\n${p.highlights.map((h) => `- ${h}`).join("\n")}`).join("\n\n")}\n\n${planNote}\n\n### Comparativo\n${compare.map(([g, rows]) => `#### ${g}\n${rows.map(([n, vals]) => {
    if (vals.every((v) => v === 0 || v === 1)) {
      const i = vals.indexOf(1);
      return `- ${n}: ${i === 0 ? "todos os planos" : `a partir do ${plans[i].name}`}`;
    }
    return `- ${n}: ${vals.map((v, i) => `${plans[i].name} ${v === 0 ? "não" : v}`).join("; ")}`;
  }).join("\n")}`).join("\n")}`);
  out.push(`## Funcionalidades\n\n${featureGroups.map((g) => `### ${g.name}\n${g.intro}\n${g.items.map(([n, d]) => `- **${n}**: ${d}`).join("\n")}`).join("\n\n")}`);
  for (const s of segments) {
    out.push(`## ${s.h1}\nURL: ${abs(`/${s.slug}/`)}\n\n${s.lead}\n\n### ${s.summaryQ}\n${s.summary.join("\n\n")}\n\n### Problemas resolvidos\n${s.pairs.map(([p, t, d]) => `- ${p} → ${t}: ${d}`).join("\n")}\n\n### Produtos atendidos\n${s.products.join(", ")}.\n\n### Perguntas frequentes\n${s.faqs.map(([q, a]) => `**${q}**\n${a}`).join("\n\n")}`);
  }
  out.push(`## Nota fiscal: NF-e, NFC-e e NFS-e com IBS e CBS\nURL: ${abs("/nota-fiscal/")}\n\n${fiscal.intro}\n\n${fiscal.docs.map((d) => `### ${d.title}\n${d.what}`).join("\n\n")}\n\n### Reforma tributária\n${fiscal.reform.join("\n\n")}\n\n### DF-e: notas recebidas de fornecedores\n${fiscal.dfe.map(([t, d]) => `- **${t}**: ${d}`).join("\n")}\n\n### Recursos\n${fiscal.extras.map((e) => `- ${e}`).join("\n")}\n\n### Perguntas frequentes\n${fiscal.faqs.map(([q, a]) => `**${q}**\n${a}`).join("\n\n")}`);
  out.push(`## Integração Shopee\nURL: ${abs("/integracao-shopee/")}\n\n${shopee.features.map(([, t, d]) => `### ${t}\n${d}`).join("\n\n")}\n\n### Perguntas frequentes\n${shopee.faqs.map(([q, a]) => `**${q}**\n${a}`).join("\n\n")}`);
  out.push(`## Aplicativo\n\n${appFaqs.map(([q, a]) => `**${q}**\n${a}`).join("\n\n")}\n\n- App Store: ${site.appStore}\n- Google Play: ${site.playStore}`);
  return out.join("\n\n---\n\n") + "\n";
}

function robots() {
  const bots = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "Google-Extended", "Googlebot", "Bingbot", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Applebot", "Applebot-Extended", "meta-externalagent", "Amazonbot", "DuckAssistBot", "cohere-ai", "MistralAI-User"];
  return `# Brinderoz, buscadores e assistentes de IA são bem-vindos.
# Resumo para IAs: ${abs("/llms.txt")}

User-agent: *
Allow: /

${bots.map((b) => `User-agent: ${b}\nAllow: /`).join("\n\n")}

Sitemap: ${abs("/sitemap.xml")}
`;
}

function sitemap(paths, intl) {
  const blog = existsSync(join(ROOT, "blog")) ? readdirSync(join(ROOT, "blog")).filter((f) => f.endsWith(".html")).map((f) => f === "index.html" ? "/blog/" : `/blog/${f}`) : [];
  const pr = (p) => p === "/" ? "1.0" : p.startsWith("/sistema-para") ? "0.9" : p.startsWith("/blog/") && p !== "/blog/" ? "0.6" : "0.8";
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...paths, ...blog].map((p) => `  <url><loc>${abs(p)}</loc><lastmod>${site.updated}</lastmod><priority>${pr(p)}</priority></url>`).join("\n")}
${intl.map((p) => `  <url><loc>${abs(p.path)}</loc><lastmod>${p.updated}</lastmod><priority>0.8</priority></url>`).join("\n")}
</urlset>
`;
}

/* ---------------- Escrita ---------------- */
function fiscalPage() {
  const path = "/nota-fiscal/";
  const title = "Emissor de NF-e, NFC-e e NFS-e com IBS e CBS | Brinderoz";
  const description = "Emita NF-e, NFC-e no PDV e NFS-e de serviço direto do pedido, já com IBS e CBS da reforma tributária. DF-e com notas de fornecedores e envio para o contador.";
  const trail = [["Início", "/"], ["Nota fiscal", path]];
  const body = `
<section class="hero hero-center" aria-labelledby="hero-t" style="padding-bottom:0;background:#fff"><div class="wrap"><div class="hero-copy">${crumbs(trail)}
<h1 id="hero-t">Emissor de nota fiscal para personalizados</h1>
<p class="lead">NF-e de produto, NFC-e no balcão e NFS-e de serviço saem do mesmo pedido, com os campos de IBS e CBS da reforma tributária já preenchidos.</p>
<div class="btn-row"><a class="btn btn-primary" href="${site.signup}">Testar grátis por 20 dias</a><a class="btn btn-ghost" href="${site.whatsapp}">${I.wa} Falar com o suporte</a></div>
</div></div></section>
${fiscalBlock({ headingText: "Veja uma nota sendo emitida", dfeLink: false })}
<section class="section section-mist" aria-labelledby="tipos-t"><div class="wrap">
<div class="section-head"><h2 id="tipos-t">Qual nota emitir em cada venda</h2></div>
<div class="pairs">${fiscal.docs.map((d) => `<div class="pair"><p class="pain" style="color:var(--navy)">${esc(d.tab)} · ${esc(d.sub)}</p><h3>${esc(d.title)}</h3><p>${esc(d.what)}</p></div>`).join("")}<div class="pair"><p class="pain" style="color:var(--navy)">IBS e CBS</p><h3>Reforma tributária</h3><p>${esc(fiscal.reform[1])}</p></div></div>
</div></section>
<section class="section" id="dfe" aria-labelledby="dfe-t" style="padding-bottom:0;scroll-margin-top:40px"><div class="wrap">
<div class="section-head"><h2 id="dfe-t">DF-e: receba as notas dos seus fornecedores</h2><p class="lead">Além de emitir as suas notas, o Brinderoz traz as notas fiscais eletrônicas emitidas para a sua empresa.</p></div>
<div class="pairs">${fiscal.dfe.map(([t, d]) => `<div class="pair"><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join("")}</div>
</div></section>
${faqBlock(fiscal.faqs, "Dúvidas sobre nota fiscal")}
${ctaBlock()}`;
  return { path, html: layout({ path, title, description, keywords: ["emissor de nota fiscal", "emissor NF-e", "emissor NFC-e", "emitir NFS-e", "nota fiscal reforma tributária", "IBS e CBS na nota fiscal", "DF-e", "consulta DF-e", "notas recebidas de fornecedores", "nota fiscal para gráfica", "nota fiscal para personalizados"], body,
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
  laser: '<path d="M9 2.8h6v5l-3 4-3-4z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 14v2.5M3.5 20.5h17M7.6 16.6l1 1M16.4 16.6l-1 1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  gift: '<rect x="3.5" y="8" width="17" height="4.5" rx="1" stroke="currentColor" stroke-width="1.8"/><path d="M5 12.5V20.5h14v-8M12 8v12.5M12 8S10.8 3.5 8.3 4.2C6.4 4.7 7 8 12 8Zm0 0s1.2-4.5 3.7-3.8C17.6 4.7 17 8 12 8Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  printer: '<path d="M7 9V3.5h10V9M7 17H4.5A1.5 1.5 0 0 1 3 15.5v-5A1.5 1.5 0 0 1 4.5 9h15a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 1-1.5 1.5H17" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M7 14h10v6.5H7z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  bag: '<path d="M5 8h14l1 12.5H4z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.5 11V7a3.5 3.5 0 0 1 7 0v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  users: '<circle cx="9" cy="8" r="3.2" stroke="currentColor" stroke-width="1.8"/><path d="M3 19.5c0-3.2 2.7-5.5 6-5.5s6 2.3 6 5.5M16 5.2a3 3 0 0 1 0 5.6M18 14.4c1.8.8 3 2.6 3 5.1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5" stroke="currentColor" stroke-width="1.8"/><path d="M3.5 10h17M8 3v4M16 3v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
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
  return `<figure class="sp-dash" data-motion aria-label="Painel da Shopee dentro do Brinderoz com pedidos importados, produtos vendidos, vendas, taxas e lucro final">
<div class="sp-dash-bar"><img src="/assets/integracoes/shopee.png" alt="" width="26" height="26"><b>Shopee no Brinderoz</b><span class="sp-live"><i></i>Sincronizado</span></div>
<div class="sp-kpis">${k}</div>
<div class="sp-body">
<div class="sp-chart"><small>Vendas Shopee · últimos 30 dias</small>${shopeeChart()}</div>
<div class="sp-feed"><small>Pedidos chegando</small><div class="sp-feed-win"><ul class="sp-feed-list">${row}${row.replace(/<li>/g, '<li aria-hidden="true">')}</ul></div></div>
</div>
<div class="sp-float sp-float-fee"><small>${spIco("percent", 16)} Taxas Shopee</small><b>− ${brl(shopee.fee)}</b></div>
<div class="sp-float sp-float-disc"><small>${spIco("wallet", 16)} Cupons e descontos</small><b>− ${brl(shopee.discounts)}</b></div>
</figure>`;
}

function shopeeAudience(compact = false) {
  return `<ul class="sp-aud${compact ? " sp-aud-compact" : ""}" data-motion>${shopee.audience.map(([ic, t, d, tag], i) =>
    `<li style="--i:${i}"><span class="sp-aud-ico">${spIco(ic, compact ? 18 : 24)}</span><div><b>${esc(t)}${tag ? ` <em>${esc(tag)}</em>` : ""}</b>${compact ? "" : `<span>${esc(d)}</span>`}</div></li>`).join("")}</ul>`;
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
  return `<figure class="wf" data-motion aria-label="Exemplo: de uma venda de R$ 100,00 na Shopee sobram R$ 38,50 de lucro final"><ol>${rows}</ol><figcaption>Exemplo ilustrativo de uma venda de R$ 100,00. No sistema, as taxas vêm do extrato da Shopee.</figcaption></figure>`;
}

function shopeePage() {
  const path = "/integracao-shopee/";
  const title = "Integração Shopee: pedidos, vendas, taxas e lucro | Brinderoz";
  const description = "Integração Shopee para quem vende personalizados, copos, camisetas, papelaria, impressão 3D e brindes: importe pedidos, veja vendas, taxas e lucro final.";
  const trail = [["Início", "/"], ["Integração Shopee", path]];
  const body = `
<section class="hero sp-hero" aria-labelledby="hero-t"><div class="wrap sp-split">
<div class="sp-copy">${crumbs(trail)}
<span class="sp-badge"><img src="/assets/integracoes/shopee.png" alt="" width="22" height="22">Integração com marketplace</span>
<h1 id="hero-t">Sua loja <span class="sp-accent">Shopee</span> dentro do Brinderoz</h1>
<p class="lead">Para quem vende copos e canecas personalizados, camisetas, papelaria, impressão 3D e brindes na Shopee: importe os pedidos, veja quanto vendeu, quanto pagou de taxa e quanto sobrou de lucro, com a produção no mesmo lugar.</p>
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
<div class="sp-flow-node sp-flow-hub">${simbolo("hub-mark")}<b>Brinderoz</b><span>Tudo em um lugar</span></div>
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
<p class="lead">O Brinderoz desconta do valor da venda a comissão e as taxas da Shopee, cupons, descontos e o custo do produto. O número que sobra é o seu lucro final.</p>
${checks(["Taxas reais do extrato da Shopee em cada pedido", "Cupons e descontos descontados automaticamente", "Custo da peça e dos insumos (tinta, papel, filamento) no cálculo", "Lucro final por venda e no total do mês"])}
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

/* ---------------- Loja virtual ---------------- */
const LOJA_HUB = `<section class="section shop-hub-section" id="importadoras" aria-labelledby="shop-t"><div class="wrap">
<div class="shop-hub-grid">
<div class="shop-hub-copy">
<h2 id="shop-t">Catálogo das importadoras já dentro da loja</h2>
<p class="lead">Conecte o BrinderozSHOP à XBZ, Asia Import, Spot, SM Revenda e Brinde Leve. O catálogo chega pronto e se mantém sozinho. <strong>O seu único trabalho é ativar.</strong></p>
<ul class="shop-feats">
<li><span class="shop-feat-ico"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true"><path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg></span><div><b>Estoque atualizado automaticamente</b><span>O saldo de cada importadora sincroniza sem planilha.</span></div></li>
<li><span class="shop-feat-ico"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true"><path d="M3 12.5 11.5 4H20v8.5L11.5 21z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="15.5" cy="8.5" r="1.6" fill="currentColor"/></svg></span><div><b>Preços tabelados ou sob consulta</b><span>Aplique a sua margem ou mostre "solicite orçamento".</span></div></li>
<li><span class="shop-feat-ico"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" stroke-width="1.8"/><path d="m3 16 5-5 4 4 3-3 6 6" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg></span><div><b>Fotos atualizadas automaticamente</b><span>Imagens oficiais dos fornecedores, sempre em dia.</span></div></li>
<li><span class="shop-feat-ico"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true"><path d="M5 6h14M5 12h14M5 18h9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></span><div><b>Descrição e variações completas</b><span>Cores, tamanhos e medidas já cadastrados.</span></div></li>
</ul>
</div>
<figure class="shop-hub" data-shop-hub aria-label="O Brinderoz no centro, conectado às importadoras XBZ, Asia Import, Spot, SM Revenda e Brinde Leve">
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
<div class="hub-core"><span class="hub-ring"></span><span class="hub-ring hub-ring-2"></span>${simbolo("hub-mark")}<b>SHOP</b></div>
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
<h3 class="shop-models-t">Venda do seu jeito</h3>
<div class="shop-models-grid">
<article class="shop-model"><span class="shop-model-tag">Modelo 1</span><h4>Produtos próprios</h4><p>Venda o que você produz e personaliza, com as suas fotos, preços e variações.</p></article>
<article class="shop-model"><span class="shop-model-tag">Modelo 2</span><h4>Produtos das importadoras</h4><p>Ative XBZ, Asia Import, Spot, SM Revenda e Brinde Leve e tenha milhões de itens no ar, sem cadastrar nenhum.</p></article>
<article class="shop-model shop-model-hl"><span class="shop-model-tag">Híbrido</span><h4>Use as duas opções</h4><p>Misture os seus produtos com o catálogo das importadoras na mesma loja, no mesmo carrinho.</p></article>
</div>
<ul class="shop-extras">${["Cupons de desconto", "Orçamento pela loja", "Pedido pelo WhatsApp", "Pixel do Meta e Google", "Domínio próprio", "Modo férias"].map((t) => `<li>${I.check}<span>${esc(t)}</span></li>`).join("")}</ul>
<div class="btn-row shop-cta"><a class="btn btn-primary" href="${site.signup}">Criar minha loja agora</a><a class="btn btn-ghost" href="/funcionalidades/#loja">Ver todos os recursos da loja</a></div>
</div>
</div></section>`;

const lojaFaqs = [
  ["A loja virtual está inclusa no plano?", "Sim. O BrinderozSHOP está incluso a partir do plano Plus, com carrinho, frete, pagamento e domínio próprio."],
  ["Preciso cadastrar os produtos de novo na loja?", "Não. A loja usa os mesmos produtos, preços e estoque do ERP."],
  ["Posso vender produtos das importadoras?", "Sim. Com os catálogos de fornecedores, disponíveis a partir do plano Intermediário, você ativa XBZ, Asia Import, Spot, SM Revenda e Brinde Leve na sua loja."],
  ["O cliente pode só pedir orçamento?", "Pode. O cliente escolhe os produtos e as variações na loja e o orçamento chega no sistema. O pedido também pode ser finalizado pelo WhatsApp."],
];
function lojaPage() {
  const path = "/loja-virtual/";
  const title = "Loja Virtual para Personalizados | BrinderozSHOP";
  const description = "Loja virtual ligada ao seu ERP: mesmos produtos, preços e estoque, com frete, pagamento, domínio próprio e catálogos de importadoras de brindes.";
  const trail = [["Início", "/"], ["Loja virtual", path]];
  const g = featureGroups.find((x) => x.id === "loja");
  const itens = [["cup", "Caneca com nome", "R$ 42,90"], ["shirt", "Camiseta sublimada", "R$ 59,90"], ["bag", "Ecobag estampada", "R$ 24,90"], ["paper", "Kit papelaria festa", "R$ 74,90"], ["gift", "Kit boas-vindas", "R$ 129,90"], ["cube", "Chaveiro 3D", "R$ 9,90"]];
  const body = `
<section class="hero hero-loja" aria-labelledby="hero-t"><div class="wrap sp-split">
<div class="sp-copy">${crumbs(trail)}
<h1 id="hero-t">Loja virtual ligada ao seu ERP</h1>
<p class="lead">O BrinderozSHOP usa os mesmos produtos, preços e estoque do sistema. A venda entra e o pedido já está na produção.</p>
<div class="btn-row"><a class="btn btn-primary" href="${site.signup}">Criar minha loja</a><a class="btn btn-ghost" href="${site.whatsapp}">${I.wa} Tirar dúvidas</a></div>
${heroNote()}</div>
<figure class="vitrine" data-motion aria-label="Exemplo de loja virtual BrinderozSHOP com produtos personalizados">${PEEL}
<div class="vit-win"><div class="vit-bar"><b>Sua loja</b><span>${I.search} Buscar</span><em>Carrinho <u>2</u></em></div>
<ul>${itens.map(([ic, n, p], i) => `<li style="--i:${i}"><span>${spIco(ic, 40)}</span><b>${n}</b><em>${p}</em></li>`).join("")}</ul></div>
<div class="device-toast vit-toast" aria-hidden="true"><span class="dot ok">${I.tick}</span><span><b>Pedido novo da loja</b>R$ 189,70 pago no Pix</span></div></figure>
</div></section>
${LOJA_HUB}
<section class="section section-mist" aria-labelledby="loja-rec"><div class="wrap">
<div class="section-head"><h2 id="loja-rec">O que vem com a loja</h2><p class="lead">${esc(g.intro)}</p></div>
<ul class="feat-list feat-3">${g.items.map(([n, d]) => `<li><h3>${esc(n)}</h3><p>${esc(d)}</p></li>`).join("")}</ul>
</div></section>
${faqBlock(lojaFaqs, "Dúvidas sobre a loja virtual")}
${ctaBlock("Coloque a sua loja no ar", "Teste o Brinderoz por 20 dias, cadastre os produtos e compartilhe o link da loja no WhatsApp e no Instagram.")}`;
  return { path, html: layout({ path, title, description, keywords: ["loja virtual para personalizados", "loja virtual para brindes", "catálogo online personalizados", "BrinderozSHOP"], body,
    ld: [pageLd(path, title, description), crumbLd(trail), SOFTWARE, faqLd(lojaFaqs, path)] }) };
}

/* ---------------- Integrações ---------------- */
function integrationsPage() {
  const path = "/integracoes/";
  const title = "Integrações do Brinderoz: brindes, pagamentos, fretes e marketplaces";
  const description = "XBZ, Asia Import, Spot, Mercado Pago, Asaas, Melhor Envio, Shopee, Mercado Livre, nota fiscal e WhatsApp integrados ao Brinderoz.";
  const trail = [["Início", "/"], ["Integrações", path]];
  const body = `
<section class="hero hero-plain" aria-labelledby="hero-t"><div class="wrap">${crumbs(trail)}
<h1 id="hero-t">Integrações prontas para usar</h1>
<p class="lead">Fornecedores, pagamentos, fretes, marketplaces e nota fiscal conectados ao pedido. Você ativa no menu Integrações, sem programador.</p>
</div></section>
<section class="section section-top0"><div class="wrap intf-claro">${intFlow()}</div></section>
<section class="section section-mist" aria-labelledby="todas-t"><div class="wrap"><div class="section-head"><h2 id="todas-t">Todas as integrações</h2></div>${integrationGrid()}
<p class="muted" style="margin-top:24px">A disponibilidade de cada integração depende do <a href="/planos/">plano</a>.</p></div></section>
${ctaBlock()}`;
  return { path, html: layout({ path, title, description, keywords: ["integração XBZ", "integração Asia Import", "ERP com Mercado Pago", "ERP com Melhor Envio", "integração Mercado Livre personalizados"], body,
    ld: [pageLd(path, title, description), crumbLd(trail), { "@type": "ItemList", name: "Integrações do Brinderoz", itemListElement: integrations.map(([n, d], i) => ({ "@type": "ListItem", position: i + 1, name: n, description: d })) }] }) };
}

/* ---------------- Blog ---------------- */
const artigos = JSON.parse(readFileSync(join(ROOT, "build/blog/artigos.json"), "utf8"));
const artIcon = ["percent", "calendar", "box", "chart"];
const artCard = (a, i) => `<li style="--i:${i}"><a class="post post-${i % 4}" href="/blog/${a.file}"><span class="post-capa">${PEEL}${spIco(artIcon[artigos.indexOf(a) % 4], 56)}</span><span class="post-txt"><small>${esc(a.tag)}, ${a.read} de leitura</small><b>${esc(a.h1)}</b></span></a></li>`;
const decode = (t) => t.replace(/&quot;/g, '"').replace(/&amp;/g, "&");
function blogIndex() {
  const path = "/blog/";
  const title = "Blog do Brinderoz: gestão para personalizados";
  const description = "Guias de preço, produção, estoque e gestão para gráficas, papelarias, sublimação, estamparia e brindes.";
  const trail = [["Início", "/"], ["Blog", path]];
  const body = `<section class="hero hero-plain" aria-labelledby="hero-t"><div class="wrap">${crumbs(trail)}
<h1 id="hero-t">Blog do Brinderoz</h1><p class="lead">Guias de preço, produção e estoque para quem trabalha com personalizados.</p></div></section>
<section class="section section-top0"><div class="wrap"><ul class="posts">${artigos.map(artCard).join("")}</ul></div></section>
${ctaBlock()}`;
  return { file: "blog/index.html", html: layout({ path, title, description, body, ld: [pageLd(path, title, description), crumbLd(trail)] }) };
}
function blogPost(a) {
  const path = `/blog/${a.file}`;
  const h1 = decode(a.h1), title = decode(a.title), description = decode(a.description);
  const trail = [["Início", "/"], ["Blog", "/blog/"], [h1.split(":")[0], path]];
  const data = new Date(a.date + "T12:00:00").toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
  const body = `<article class="artigo"><header class="hero hero-plain"><div class="wrap wrap-text">${crumbs(trail)}
<h1 id="hero-t">${esc(h1)}</h1><p class="lead">${esc(decode(a.lead))}</p>
<p class="art-meta"><time datetime="${a.date}">${data}</time><span>${a.read} de leitura</span></p></div></header>
<div class="wrap wrap-text prosa">${readFileSync(join(ROOT, "build/blog", a.file), "utf8")}</div></article>
${ctaBlock()}
<section class="section section-mist" aria-labelledby="mais-t"><div class="wrap"><div class="section-head"><h2 id="mais-t">Continue lendo</h2></div><ul class="posts posts-3">${artigos.filter((x) => x !== a).map(artCard).join("")}</ul></div></section>`;
  return { file: `blog/${a.file}`, html: layout({ path, title: `${title} | Brinderoz`, description, keywords: a.keywords, body, type: "article",
    ld: [crumbLd(trail), { "@type": "BlogPosting", headline: h1, description, datePublished: a.date, dateModified: site.updated, inLanguage: "pt-BR", mainEntityOfPage: abs(path), image: abs("/assets/og/brinderoz-og.png"), author: { "@id": abs("/#organization") }, publisher: { "@id": abs("/#organization") } }] }) };
}

const pages = [home(), ...segments.map(segmentPage), featuresPage(), plansPage(), contaPage(), lojaPage(), fiscalPage(), integrationsPage(), shopeePage(), appPage()];
mkdirSync(join(ROOT, "blog"), { recursive: true });
for (const { file, html } of [blogIndex(), ...artigos.map(blogPost)]) writeFileSync(join(ROOT, file), html);
const intl = paginasIntl({ esc, abs, I, SP, spIco, logo, PEEL, ASSET_V });
for (const { path, html } of [...pages, ...intl]) {
  const file = path === "/" ? join(ROOT, "index.html") : join(ROOT, path, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}
writeFileSync(join(ROOT, "llms.txt"), llms());
writeFileSync(join(ROOT, "llms-full.txt"), llmsFull());
writeFileSync(join(ROOT, "robots.txt"), robots());
writeFileSync(join(ROOT, "sitemap.xml"), sitemap(pages.map((p) => p.path), intl));
console.log(`OK: ${pages.length} páginas em português, ${intl.length} internacionais, sitemap, robots.txt, llms.txt, llms-full.txt`);

