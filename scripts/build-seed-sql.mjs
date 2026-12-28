/**
 * Reads /tmp/seed.tsv (produced by gen-tsv.mjs) and writes the canonical SQL seed
 * to supabase/seed.sql. Uses COPY ... FROM STDIN via a VALUES-style insert so it
 * is a single executable script.
 */
import fs from "node:fs";

const raw = fs.readFileSync("/tmp/seed.tsv", "utf8");
const lines = raw.split("\n");
let section = "";
const cats = [], prods = [], ptrs = [], settings = [];
for (const line of lines) {
  if (line.startsWith("===")) { section = line; continue; }
  if (!line.trim()) continue;
  if (section === "===CATEGORIES===") cats.push(line.split("\t"));
  else if (section === "===PRODUCTS===") prods.push(line.split("\t"));
  else if (section === "===PTRANS===") ptrs.push(line.split("\t"));
  else if (section === "===SETTINGS===") settings.push(line.split("\t"));
}

const q = (v) => (v === null || v === undefined || v === "" ? "NULL" : "'" + String(v).replace(/'/g, "''") + "'");

let s = `-- ═════════════════════════════════════════════════════════════════════════\n`;
s += `-- OMEGA 3 CABO — menu seed (9 categories, ${prods.length} products, ${ptrs.length} product translations)\n`;
s += `-- Source of truth: src/data/menu-seed.ts · Original Spanish names preserved.\n`;
s += `-- Unverified prices are flagged (price_verified = false) and must be confirmed by an admin.\n`;
s += `-- No ingredient lists are invented (left empty until verified).\n`;
s += `-- ═════════════════════════════════════════════════════════════════════════\n\n`;
s += `begin;\n\n`;

// Categories
s += `-- ── Categories ────────────────────────────────────────────────────────────\n`;
for (const [slug, ord, fr, frd, es, esd, en, end, ar, ard] of cats) {
  s += `insert into categories (slug, display_order, is_active) values (${q(slug)}, ${ord}, true)\n  on conflict (slug) do update set display_order = excluded.display_order;\n`;
}
s += `\n`;

// Category translations
s += `-- ── Category translations ─────────────────────────────────────────────────\n`;
for (const [slug, , fr, frd, es, esd, en, end, ar, ard] of cats) {
  for (const [lang, name, desc] of [["fr", fr, frd], ["es", es, esd], ["en", en, end], ["ar", ar, ard]]) {
    s += `insert into category_translations (category_id, language_code, name, description)\n  select id, ${q(lang)}, ${q(name)}, ${q(desc)} from categories where slug = ${q(slug)}\n  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;\n`;
  }
}
s += `\n`;

// Products
s += `-- ── Products ──────────────────────────────────────────────────────────────\n`;
for (const [cslug, slug, price, unit, verified, image] of prods) {
  s += `insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)\n  select id, ${q(slug)}, ${price ? Number(price) : "NULL"}, ${q(unit)}, ${verified === "1"}, ${q(image)}, 'ai_generated',\n    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true\n  from categories where slug = ${q(cslug)}\n  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,\n    price_verified = excluded.price_verified, image = excluded.image;\n`;
}
s += `\n`;

// Product translations
s += `-- ── Product translations ──────────────────────────────────────────────────\n`;
for (const [slug, lang, name, ing, desc] of ptrs) {
  s += `insert into product_translations (product_id, language_code, name, ingredients, description)\n  select id, ${q(lang)}, ${q(name)}, ${q(ing)}, ${q(desc)} from products where slug = ${q(slug)}\n  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;\n`;
}
s += `\n`;

// Settings
s += `-- ── Restaurant settings (insert-if-missing) ───────────────────────────────\n`;
for (const [key, value] of settings) {
  s += `insert into restaurant_settings (setting_key, setting_value) values (${q(key)}, ${q(value)})\n  on conflict (setting_key) do nothing;\n`;
}
s += `\ncommit;\n`;

fs.writeFileSync("supabase/seed.sql", s);
console.log(`wrote supabase/seed.sql (${s.length} bytes, ${prods.length} products, ${ptrs.length} translations)`);
