// Avisa Bing (e demais buscadores do IndexNow) sobre todas as URLs do sitemap.
// Uso, depois do deploy: npm run indexnow
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const KEY = "5b5c0a03223f4033de0b43cb0a9a4a2c";
const HOST = "www.brinderoz.com.br";
const urlList = [...readFileSync(join(ROOT, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: HTTP ${res.status} — ${urlList.length} URLs enviadas`);
if (!res.ok) { console.log(await res.text()); process.exit(1); }
