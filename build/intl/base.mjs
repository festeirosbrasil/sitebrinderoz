// Páginas internacionais: o que é igual em todos os idiomas (números das telas de exemplo e ligação entre páginas).
// Os textos ficam em en.mjs, es.mjs, fr.mjs, de.mjs, it.mjs e pt.mjs.
import en from "./en.mjs";
import es from "./es.mjs";
import fr from "./fr.mjs";
import de from "./de.mjs";
import it from "./it.mjs";
import pt from "./pt.mjs";

export const idiomas = [en, es, fr, de, it, pt];
export const updated = "2026-12-31";

// Segmento -> página equivalente em português do Brasil, ícone e números de exemplo.
export const base = {
  print: { br: "/sistema-para-grafica/", ico: "printer", items: [2, 500, 1000, 6, 1, 250], quote: [[8, 12], [4, 3], [3, 15]], stock: [[64, 40], [22, 14], [800, 70], [1.2, 18]] },
  shirts: { br: "/sistema-para-estamparia/", ico: "shirt", items: [60, 120, 200, 25, 40, 50], quote: [[60, 4.2], [60, 1.6], [60, 0.9]], stock: [[38, 30], [9, 9], [45, 38], [2.5, 50]] },
  sublimation: { br: "/sistema-para-sublimacao/", ico: "cup", items: [24, 6, 30, 15, 8, 10], quote: [[40, 1.9], [40, 0.35], [40, 0.6]], stock: [[96, 48], [300, 60], [80, 11], [25, 31]] },
  laser: { br: "/sistema-para-gravacao-a-laser/", ico: "laser", items: [40, 12, 100, 3, 200, 15], quote: [[60, 7.5], [60, 1.4], [60, 1.1]], stock: [[24, 55], [3, 14], [72, 60], [310, 72]] },
  print3d: { br: "/sistema-para-impressao-3d/", ico: "cube", items: [80, 2, 5, 12, 20, 6], quote: [[80, 0.7], [80, 0.25], [80, 0.4]], stock: [[6, 44], [1, 10], [3, 35], [2, 50]] },
  promo: { br: "/sistema-para-brindes/", ico: "bag", items: [500, 150, 200, 40, 80, 300], quote: [[150, 5.4], [150, 0.9], [150, 0.8]], stock: [[420, 70], [60, 22], [180, 45], [30, 15]] },
};
export const chaves = Object.keys(base);

export const caminho = (l, k) => (k === "home" ? `/${l.dir}/` : l.segs[k] ? `/${l.dir}/${l.segs[k].slug}/` : null);
const brDe = (k) => (k === "home" ? "/" : base[k].br);

// [hreflang, caminho] de todas as versões de uma mesma página
export function versoes(k) {
  const v = [["pt-BR", brDe(k)], ...idiomas.map((l) => [l.lang, caminho(l, k)]).filter(([, p]) => p)];
  return [...v, ["x-default", caminho(en, k)]];
}
export function versoesDoBr(path) {
  const k = chaveDoBr(path);
  return k ? versoes(k) : null;
}

const GLOBO = '<svg class="lang-globo" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="10" cy="10" r="7.25"/><path d="M2.75 10h14.5M10 2.75c2 2 3 4.4 3 7.25s-1 5.25-3 7.25c-2-2-3-4.4-3-7.25s1-5.25 3-7.25Z"/></svg>';

// Troca de idioma no topo. Leva à mesma página no outro idioma ou, se ela não existir, ao início dele.
export function menuIdiomas({ k, atual, rotulo, chev }) {
  const itens = [["pt-BR", "Português (Brasil)", k ? brDe(k) : "/"], ...idiomas.map((l) => [l.lang, l.nome, (k && caminho(l, k)) || caminho(l, "home")])];
  return `<div class="nav-lang"><button class="nav-trigger" type="button" aria-expanded="false" aria-controls="menu-idioma" aria-label="${rotulo}: ${itens.find(([l]) => l === atual)[1]}">${GLOBO}<span>${atual.slice(0, 2).toUpperCase()}</span>${chev}</button>
      <div class="nav-menu" id="menu-idioma">${itens.map(([l, nome, href]) => `<a href="${href}" lang="${l}" hreflang="${l}"${l === atual ? ' aria-current="true"' : ""}>${nome}</a>`).join("")}</div></div>`;
}
export const chaveDoBr = (path) => (path === "/" ? "home" : chaves.find((c) => base[c].br === path));
