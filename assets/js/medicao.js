/* Medição: aviso de cookies, origem da visita (UTM) e eventos do Meta Pixel.
   Sem aceite nada vai para a Meta. O PageView sai do código base, no <head>. */
(function () {
  "use strict";
  var CHAVE = "brz_origem";
  var CAMPANHA = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "gclid"];
  var ERP = "brinderozerp.com.br";
  var ESCOLHA = "brz_cookies";

  function json(area, chave) { try { return JSON.parse(window[area].getItem(chave)); } catch (e) { return null; } }
  function gravar(area, chave, valor) {
    try { if (valor) window[area].setItem(chave, JSON.stringify(valor)); else window[area].removeItem(chave); } catch (e) { /* navegação privada */ }
  }
  var escolha = json("localStorage", ESCOLHA);
  if (!escolha || (escolha.v !== "sim" && escolha.v !== "nao")) escolha = null;

  /* ---------- Origem ----------
     p = primeira visita, nunca muda. u = última visita com campanha; visita sem campanha não apaga.
     Só fica guardada entre visitas com aceite; sem ele, vale enquanto a aba estiver aberta. */
  function referrer() {
    try {
      var r = new URL(document.referrer);
      return /(^|\.)(brinderoz\.com(\.br)?|brinderozerp\.com\.br)$/.test(r.hostname) ? "" : r.origin + r.pathname;
    } catch (e) { return ""; }
  }
  var params = new URLSearchParams(location.search);
  var toque = { pagina: location.hostname + location.pathname, em: new Date().toISOString() };
  var temCampanha = false;
  CAMPANHA.forEach(function (c) { var v = params.get(c); if (v) { toque[c] = v.slice(0, 500); temCampanha = true; } });
  if (referrer()) toque.referrer = referrer().slice(0, 300);
  var origem = json("localStorage", CHAVE) || json("sessionStorage", CHAVE) || {};
  if (!origem.p) origem.p = toque;
  if (temCampanha) origem.u = toque;
  function guardarOrigem() {
    if (escolha && escolha.v === "nao") [origem.p, origem.u].forEach(function (t) { if (t) { delete t.fbclid; delete t.gclid; } });
    var aceitou = Boolean(escolha && escolha.v === "sim");
    gravar("localStorage", CHAVE, aceitou ? origem : null);
    gravar("sessionStorage", CHAVE, aceitou ? null : origem);
  }
  guardarOrigem();

  /* O cadastro fica em outro domínio: a origem vai junto no link. */
  function levarOrigem(link, plano) {
    var url = new URL(link.href);
    var campanha = origem.u || origem.p;
    CAMPANHA.forEach(function (c) { url.searchParams.delete(c); if (campanha[c]) url.searchParams.set(c, campanha[c]); });
    var pacote = { p: origem.p, u: origem.u };
    if (escolha) pacote.c = escolha;
    if (plano) pacote.plano = plano;
    url.searchParams.set(CHAVE, JSON.stringify(pacote));
    link.href = url.toString();
  }

  /* ---------- Eventos ---------- */
  function enviar(evento, dados) { if (escolha && escolha.v === "sim" && typeof window.fbq === "function") window.fbq("track", evento, dados); }

  function posicao(el) {
    if (el.closest(".site-header")) return "topo";
    if (el.closest(".cta-dock")) return "barra_fixa_celular";
    if (el.closest(".site-footer")) return "rodape";
    if (el.closest(".plan")) return "cartao_do_plano";
    if (el.closest(".cta-band")) return "chamada_final";
    if (el.closest(".hero")) return "abertura";
    var secao = el.closest("section");
    return (secao && (secao.id || secao.getAttribute("aria-labelledby"))) || "conteudo";
  }

  var planos = document.querySelectorAll("[data-plano-id]");
  var viuPlanos = false;
  function verPlanos() {
    if (viuPlanos || typeof window.fbq !== "function" || location.pathname !== "/planos/" || !planos.length) return;
    viuPlanos = true;
    enviar("ViewContent", {
      content_name: "Planos do Brinderoz",
      content_category: "Planos",
      content_type: "product",
      content_ids: Array.prototype.map.call(planos, function (el) { return el.getAttribute("data-plano-id"); })
    });
  }
  verPlanos();

  /* ---------- Aviso de cookies ---------- */
  var aviso = document.querySelector("[data-cookies]");
  function escolher(v) {
    escolha = { v: v, em: new Date().toISOString() };
    gravar("localStorage", ESCOLHA, escolha);
    guardarOrigem();
    aviso.hidden = true;
    if (v === "sim") { window.brzPixel(); verPlanos(); return; }
    if (window.fbq) window.fbq("consent", "revoke");
    ["_fbp", "_fbc"].forEach(function (c) {
      ["", ";domain=." + location.hostname.replace(/^www\./, "")].forEach(function (d) { document.cookie = c + "=;path=/;max-age=0" + d; });
    });
  }
  if (aviso) {
    aviso.hidden = Boolean(escolha);
    aviso.addEventListener("click", function (e) {
      var b = e.target.closest("[data-cookies-escolha]");
      if (b) escolher(b.getAttribute("data-cookies-escolha"));
    });
    document.querySelectorAll("[data-cookies-abrir]").forEach(function (b) {
      b.addEventListener("click", function () { aviso.hidden = false; aviso.querySelector("button").focus(); });
    });
  }

  document.addEventListener("click", function (e) {
    var link = e.target.closest && e.target.closest("a[href]");
    if (!link) return;
    var url;
    try { url = new URL(link.href); } catch (err) { return; }
    var dados = { source_page: location.pathname, button_location: posicao(link) };

    if (/(^|\.)(wa\.me|whatsapp\.com)$/.test(url.hostname)) { enviar("Contact", dados); return; }
    if (url.hostname !== ERP) return;

    var plano = link.getAttribute("data-plano-nome");
    var cadastro = /^\/register\/?$/i.test(url.pathname);
    if (cadastro || /^\/login\/?$/i.test(url.pathname)) levarOrigem(link, plano);
    if (!cadastro) return;
    dados.currency = "BRL";
    if (plano) {
      dados.plan_name = plano;
      dados.value = Number(link.getAttribute("data-plano-valor"));
      dados.content_ids = [link.getAttribute("data-plano-id")];
      dados.content_type = "product";
    }
    enviar("InitiateCheckout", dados);
  }, true);
})();
