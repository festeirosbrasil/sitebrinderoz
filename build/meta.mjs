// Meta Pixel do Brinderoz. O mesmo ID vale para o site e o cadastro do ERP.
export const META_PIXEL_ID = "1052093949991945";

/** Código base oficial, que só carrega depois do aceite no aviso de cookies.
    autoConfig desligado: só os eventos de assets/js/medicao.js são enviados. */
export const metaHead = `<script>
window.brzPixel=function(){if(window.fbq){fbq('consent','grant');return}
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('set','autoConfig',false,'${META_PIXEL_ID}');
fbq('init','${META_PIXEL_ID}');
fbq('track','PageView')};
try{if(JSON.parse(localStorage.getItem('brz_cookies')).v==='sim')brzPixel()}catch(e){}
</script>`;

// [texto, link da política, recusar, aceitar, reabrir o aviso]
const TEXTOS = {
  "pt-BR": ["Usamos cookies para medir nossos anúncios.", "Política de privacidade", "Recusar", "Aceitar", "Preferências de cookies"],
  "pt-PT": ["Usamos cookies para medir os nossos anúncios.", "Política de privacidade", "Recusar", "Aceitar", "Preferências de cookies"],
  en: ["We use cookies to measure our ads.", "Privacy policy (in Portuguese)", "Decline", "Accept", "Cookie preferences"],
  es: ["Usamos cookies para medir nuestros anuncios.", "Política de privacidad (en portugués)", "Rechazar", "Aceptar", "Preferencias de cookies"],
  fr: ["Nous utilisons des cookies pour mesurer nos publicités.", "Confidentialité (en portugais)", "Refuser", "Accepter", "Préférences de cookies"],
  de: ["Wir verwenden Cookies, um unsere Anzeigen zu messen.", "Datenschutz (auf Portugiesisch)", "Ablehnen", "Akzeptieren", "Cookie-Einstellungen"],
  it: ["Usiamo i cookie per misurare i nostri annunci.", "Privacy (in portoghese)", "Rifiuta", "Accetta", "Preferenze cookie"],
};
const textos = (lang) => TEXTOS[lang] || TEXTOS[lang.split("-")[0]] || TEXTOS["pt-BR"];

export const avisoCookies = (lang, erp) => {
  const [texto, politica, nao, sim] = textos(lang);
  return `<section class="aviso-cookies" data-cookies data-nosnippet aria-label="Cookies" hidden>
<p>${texto} <a href="${erp}/privacidade">${politica}</a></p>
<div><button type="button" data-cookies-escolha="nao">${nao}</button><button type="button" data-cookies-escolha="sim">${sim}</button></div>
</section>`;
};
export const linkCookies = (lang) => `<button type="button" data-cookies-abrir>${textos(lang)[4]}</button>`;
