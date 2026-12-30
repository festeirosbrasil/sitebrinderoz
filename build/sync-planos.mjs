// Copia preços, limites e recursos dos planos do ERP para build/planos2027.mjs.
// Uso: node build/sync-planos.mjs [caminho do repositório do ERP]
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const erp = process.argv[2] || "D:/brinderoz2.0";
const { PLANOS_2027, AREAS_PLANOS_2027, PLANO_RECOMENDADO_2027, valorNoPlano2027 } =
  await import(pathToFileURL(join(erp, "src/lib/planos2027.js")).href);

const planos = PLANOS_2027.map((p) => ({
  id: p.id, name: p.label, price: p.preco, products: p.produtos, invoices: p.notas, users: p.usuarios,
  featured: p.id === PLANO_RECOMENDADO_2027,
}));
const areas = AREAS_PLANOS_2027.map(({ area, itens }) => [area, itens.map((item) => [
  item.nome,
  PLANOS_2027.map((p) => { const v = valorNoPlano2027(item, p); return v === true ? 1 : v === false ? 0 : v; }),
  ...(item.grupo ? [item.grupo] : []),
])]);

const out = `// Gerado por build/sync-planos.mjs a partir do ERP. Não edite à mão.
export const planosErp = ${JSON.stringify(planos, null, 2)};

export const compare = ${JSON.stringify(areas)};
`;
writeFileSync(join(dirname(fileURLToPath(import.meta.url)), "planos2027.mjs"), out);
console.log(`OK: ${planos.length} planos, ${areas.length} áreas`);
