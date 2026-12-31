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

const TEXTOS = {
  "pt-BR": ["Cookies de marketing", "Se você aceitar, a Meta recebe suas visitas e, no cadastro, seu e-mail e telefone codificados. Assim sabemos quais anúncios funcionam. Se recusar, tudo funciona igual.", "Política de privacidade", "Recusar", "Aceitar", "Preferências de cookies"],
  "pt-PT": ["Cookies de marketing", "Se aceitar, a Meta recebe as suas visitas e, no registo, o seu e-mail e telefone codificados. Assim sabemos que anúncios funcionam. Se recusar, tudo funciona da mesma forma.", "Política de privacidade", "Recusar", "Aceitar", "Preferências de cookies"],
  en: ["Marketing cookies", "If you accept, Meta receives your visits and, when you sign up, your email and phone in hashed form. That tells us which ads work. If you decline, everything works the same.", "Privacy policy (in Portuguese)", "Decline", "Accept", "Cookie preferences"],
  es: ["Cookies de marketing", "Si aceptas, Meta recibe tus visitas y, al registrarte, tu correo y teléfono cifrados con hash. Así sabemos qué anuncios funcionan. Si rechazas, todo funciona igual.", "Política de privacidad (en portugués)", "Rechazar", "Aceptar", "Preferencias de cookies"],
  fr: ["Cookies marketing", "Si vous acceptez, Meta reçoit vos visites et, à l'inscription, votre e-mail et votre téléphone sous forme hachée. Nous savons ainsi quelles publicités fonctionnent. Si vous refusez, tout fonctionne de la même façon.", "Politique de confidentialité (en portugais)", "Refuser", "Accepter", "Préférences de cookies"],
  de: ["Marketing-Cookies", "Wenn Sie zustimmen, erhält Meta Ihre Besuche und bei der Registrierung Ihre E-Mail-Adresse und Telefonnummer in gehashter Form. So sehen wir, welche Anzeigen wirken. Wenn Sie ablehnen, funktioniert alles genauso.", "Datenschutz (auf Portugiesisch)", "Ablehnen", "Akzeptieren", "Cookie-Einstellungen"],
  it: ["Cookie di marketing", "Se accetti, Meta riceve le tue visite e, alla registrazione, la tua e-mail e il tuo telefono in forma cifrata con hash. Così sappiamo quali annunci funzionano. Se rifiuti, tutto funziona allo stesso modo.", "Informativa sulla privacy (in portoghese)", "Rifiuta", "Accetta", "Preferenze cookie"],
};
const textos = (lang) => TEXTOS[lang] || TEXTOS[lang.split("-")[0]] || TEXTOS["pt-BR"];

export const avisoCookies = (lang, erp) => {
  const [titulo, texto, politica, nao, sim] = textos(lang);
  return `<section class="aviso-cookies" data-cookies data-nosnippet aria-labelledby="cookies-t" hidden>
<h2 id="cookies-t">${titulo}</h2>
<p>${texto} <a href="${erp}/privacidade">${politica}</a></p>
<div><button type="button" data-cookies-escolha="nao">${nao}</button><button type="button" data-cookies-escolha="sim">${sim}</button></div>
</section>`;
};
export const linkCookies = (lang) => `<button type="button" data-cookies-abrir>${textos(lang)[5]}</button>`;
