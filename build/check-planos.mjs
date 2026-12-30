// Confere se o site gerado usa os planos atuais. Uso: node build/check-planos.mjs
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { plans, compare, segments, integrations, featureGroups, highlights } from "./content.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => readFileSync(join(root, f), "utf8");

assert.equal(plans.length, 8);
assert.equal(plans[0].price, 49);
assert.equal(plans.find((p) => p.id === "enterprise").price, 399);
assert.equal(plans.filter((p) => p.featured).length, 1);
assert.ok(!plans.some((p) => p.id === "start"));

for (const [, rows] of compare) for (const [n, v] of rows) assert.equal(v.length, plans.length, n);

const home = read("index.html");
const planos = read("planos/index.html");
const integ = read("integracoes/index.html");
// A home destaca três planos; a página de planos traz todos.
for (const [html, lista] of [[home, plans.filter((p) => ["basico", "plus", "crescimento"].includes(p.id))], [planos, plans]]) {
  for (const p of lista) {
    assert.ok(html.includes(`id="plan-${p.id}">${p.name}<`), p.name);
    assert.ok(html.includes(`R$ ${p.price}<small>`), String(p.price));
  }
}
assert.match(home, /<h1 id="hero-t">Seu negócio de personalizados/);
assert.equal((planos.match(/<table class="compare">/g) || []).length, 1);
assert.equal((planos.match(/<th scope="col"/g) || []).length, plans.length + 1);

const pages = ["index.html", "planos/index.html", "funcionalidades/index.html", "aplicativo/index.html",
  "nota-fiscal/index.html", "integracao-shopee/index.html", "loja-virtual/index.html", "integracoes/index.html", "llms.txt", "llms-full.txt",
  ...segments.map((s) => `${s.slug}/index.html`),
  ...readdirSync(join(root, "blog")).filter((f) => f.endsWith(".html")).map((f) => `blog/${f}`)];
for (const f of pages) {
  if (!existsSync(join(root, f))) continue;
  const t = read(f);
  assert.doesNotMatch(t, /Essencial|Elite|39,90|94,90|R\$ 13 por mês|R\$ 13\/mês|dois planos|undefined/, f);
  assert.doesNotMatch(t, /Banco Inter|\bCora\b|Sicredi|Novembro 2026|taxas estimadas|\(estimativa\)/, f);
}

for (const [n, , logo] of integrations) {
  assert.ok(integ.includes(`<b>${n}</b>`), n);
  if (logo) assert.ok(existsSync(join(root, "assets/integracoes", logo)), logo);
}
for (const n of ["Pagar.me", "Brinde Leve", "BrinderozChat", "Mercado Livre"]) assert.ok(integrations.some((i) => i[0] === n), n);
const feats = read("funcionalidades/index.html");
for (const n of ["Retrabalhos", "Link Bio", "Acompanhamento do pedido", "DF-e: notas recebidas de fornecedores", "Lista de nomes pelo cliente"]) assert.ok(feats.includes(n), n);
assert.ok(read("nota-fiscal/index.html").includes('id="dfe"'));
assert.equal(integrations.find((i) => i[0] === "Mercado Livre")[2], "mercado-livre.png");
for (const [g] of highlights) assert.ok(featureGroups.some((x) => x.id === g), g);
// Marca nova: nada da logo antiga nem das fontes antigas nas páginas.
for (const f of pages.filter((f) => f.endsWith(".html"))) {
  const t = read(f);
  assert.doesNotMatch(t, /logo-horizontal\.png|mark\.png|Schibsted|family=Inter|cdn\.tailwindcss/, f);
  assert.ok(t.includes("family=Poppins") && t.includes('class="logo"'), f);
}
console.log(`OK: ${plans.length} planos conferidos em ${pages.length} arquivos`);
