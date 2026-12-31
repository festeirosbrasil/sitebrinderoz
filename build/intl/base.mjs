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
  const k = path === "/" ? "home" : chaves.find((c) => base[c].br === path);
  return k ? versoes(k) : null;
}
