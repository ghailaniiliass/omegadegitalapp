/**
 * Builds compact, executable SQL seed from /tmp/seed.tsv (multi-row VALUES),
 * split into chunk files under /tmp/seed-chunks/.
 */
import fs from "node:fs";

const raw = fs.readFileSync("/tmp/seed.tsv", "utf8");
const lines = raw.split("\n");
let section = "";
const cats = [], prods = [], ptrs = [], settings = [];
for (const line of lines) {
  if (line.startsWith("===")) { section = line; continue; }
  if (!line.trim()) continue;
  const cols = line.split("\t");
  if (section === "===CATEGORIES===") cats.push(cols);
  else if (section === "===PRODUCTS===") prods.push(cols);
  else if (section === "===PTRANS===") ptrs.push(cols);
  else if (section === "===SETTINGS===") settings.push(cols);
}

const q = (v) => (v === null || v === undefined || v === "" ? "NULL" : "'" + String(v).replace(/'/g, "''") + "'");

fs.rmSync("/tmp/seed-chunks", { recursive: true, force: true });
fs.mkdirSync("/tmp/seed-chunks", { recursive: true });

// ── Chunk 1: categories + category translations ─────────────────────────────
const catRows = cats.map((c) => "(" + q(c[0]) + ", " + c[1] + ", true)").join(",\n");
const catLangRows = [];
for (const c of cats) {
  const slug = c[0];
  const langs = [["fr", c[2], c[3]], ["es", c[4], c[5]], ["en", c[6], c[7]], ["ar", c[8], c[9]]];
  for (const [lang, name, desc] of langs) {
    catLangRows.push("(" + q(slug) + ", " + q(lang) + ", " + q(name) + ", " + q(desc) + ")");
  }
}
const c1 = [
  "begin;",
  "",
  "-- Categories",
  "insert into categories (slug, display_order, is_active) values",
  catRows,
  "  on conflict (slug) do update set display_order = excluded.display_order;",
  "",
  "-- Category translations",
  "insert into category_translations (category_id, language_code, name, description)",
  "select c.id, v.lang, v.name, v.descr from (values",
  catLangRows.join(",\n"),
  ") as v(slug, lang, name, descr)",
  "join categories c on c.slug = v.slug",
  "on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;",
  "",
  "commit;",
  "",
].join("\n");

// ── Chunk 2: products ───────────────────────────────────────────────────────
const prodRows = prods.map((p) => {
  const price = p[2] === "" ? "NULL" : Number(p[2]);
  return "(" + q(p[0]) + ", " + q(p[1]) + ", " + price + ", " + q(p[3]) + ", " + (p[4] === "1") + ", " + q(p[5]) + ", 'ai_generated', true)";
}).join(",\n");
const c2 = [
  "begin;",
  "",
  "-- Products",
  "insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, is_available)",
  "select c.id, v.slug, v.price, v.unit, v.verified, v.image, v.source, v.avail from (values",
  prodRows,
  ") as v(cslug, slug, price, unit, verified, image, source, avail)",
  "join categories c on c.slug = v.cslug",
  "on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,",
  "  price_verified = excluded.price_verified, image = excluded.image;",
  "",
  "commit;",
  "",
].join("\n");

// ── Chunk 3: product translations + settings ────────────────────────────────
const ptrRows = ptrs.map((r) => "(" + q(r[0]) + ", " + q(r[1]) + ", " + q(r[2]) + ", " + q(r[3]) + ", " + q(r[4]) + ")").join(",\n");
const setRows = settings.map((s) => "(" + q(s[0]) + ", " + q(s[1]) + ")").join(",\n");
const c3 = [
  "begin;",
  "",
  "-- Product translations",
  "insert into product_translations (product_id, language_code, name, ingredients, description)",
  "select p.id, v.lang, v.name, v.ingredients, v.description from (values",
  ptrRows,
  ") as v(slug, lang, name, ingredients, description)",
  "join products p on p.slug = v.slug",
  "on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;",
  "",
  "-- Settings",
  "insert into restaurant_settings (setting_key, setting_value) values",
  setRows,
  "on conflict (setting_key) do nothing;",
  "",
  "commit;",
  "",
].join("\n");

const chunks = [c1, c2, c3];
for (let i = 0; i < chunks.length; i++) {
  fs.writeFileSync("/tmp/seed-chunks/chunk-" + (i + 1) + ".sql", chunks[i]);
  console.log("chunk " + (i + 1) + ": " + chunks[i].length + " bytes");
}
