/* Medição: origem da visita (UTM) e eventos do Meta Pixel. O PageView sai do código base, no <head>.
   Nenhum dado pessoal é enviado. */
(function () {
  "use strict";
  var CHAVE = "brz_origem";
  var CAMPANHA = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "gclid"];
  var ERP = "brinderozerp.com.br";

  /* ---------- Origem ----------
     p = primeira visita, nunca muda. u = última visita com campanha; visita sem campanha não apaga. */
  function ler() { try { return JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch (e) { return {}; } }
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
  var origem = ler();
  if (!origem.p) origem.p = toque;
  if (temCampanha) origem.u = toque;
  try { localStorage.setItem(CHAVE, JSON.stringify(origem)); } catch (e) { /* navegação privada: vale só nesta página */ }

  /* O cadastro fica em outro domínio: a origem vai junto no link. */
  function levarOrigem(link, plano) {
    var url = new URL(link.href);
    var campanha = origem.u || origem.p;
    CAMPANHA.forEach(function (c) { if (campanha[c]) url.searchParams.set(c, campanha[c]); });
    var pacote = { p: origem.p, u: origem.u };
    if (plano) pacote.plano = plano;
    url.searchParams.set(CHAVE, JSON.stringify(pacote));
    link.href = url.toString();
  }

  /* ---------- Eventos ---------- */
  function enviar(evento, dados) { if (typeof window.fbq === "function") window.fbq("track", evento, dados); }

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
  if (location.pathname === "/planos/" && planos.length) {
    enviar("ViewContent", {
      content_name: "Planos do Brinderoz",
      content_category: "Planos",
      content_type: "product",
      content_ids: Array.prototype.map.call(planos, function (el) { return el.getAttribute("data-plano-id"); })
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
