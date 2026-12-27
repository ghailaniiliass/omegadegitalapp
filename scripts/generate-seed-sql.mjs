/**
 * Generates the SQL seed for the Omega 3 Cabo menu from src/data/menu-seed.ts
 * (idempotent: uses ON CONFLICT upserts). Run: node scripts/generate-seed-sql.mjs
 */
import { MENU_SEED, RESTAURANT_SETTINGS_SEED } from "../src/data/menu-seed.ts";

const q = (v) => (v === null || v === undefined ? "NULL" : "'" + String(v).replace(/'/g, "''") + "'");
const b = (v) => (v ? "true" : "false");
const num = (v) => (v === null || v === undefined ? "NULL" : String(v));

const statements = [];

// Categories
for (const cat of MENU_SEED) {
  statements.push(`INSERT INTO categories (slug, display_order, is_active) VALUES (${q(cat.slug)}, ${cat.display_order}, true)
ON CONFLICT (slug) DO UPDATE SET display_order = EXCLUDED.display_order;`);
  for (const [lang, tr] of Object.entries(cat.translations)) {
    statements.push(`INSERT INTO category_translations (category_id, language_code, name, description)
SELECT id, ${q(lang)}, ${q(tr.name)}, ${q(tr.description)} FROM categories WHERE slug = ${q(cat.slug)}
ON CONFLICT (category_id, language_code) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description;`);
  }
}

// Products + translations
for (const cat of MENU_SEED) {
  cat.products.forEach((p, i) => {
    statements.push(`INSERT INTO products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
SELECT id, ${q(p.slug)}, ${num(p.price)}, ${q(p.price_unit)}, ${b(p.price_verified)}, ${q(p.image)}, 'ai_generated', ${i + 1}, true FROM categories WHERE slug = ${q(cat.slug)}
ON CONFLICT (slug) DO UPDATE SET category_id = EXCLUDED.category_id, price = EXCLUDED.price, price_unit = EXCLUDED.price_unit, price_verified = EXCLUDED.price_verified, image = EXCLUDED.image, display_order = EXCLUDED.display_order;`);
    for (const [lang, tr] of Object.entries(p.translations)) {
      statements.push(`INSERT INTO product_translations (product_id, language_code, name, ingredients, description)
SELECT id, ${q(lang)}, ${q(tr.name)}, ${q(tr.ingredients ?? null)}, ${q(tr.description ?? null)} FROM products WHERE slug = ${q(p.slug)}
ON CONFLICT (product_id, language_code) DO UPDATE SET name = EXCLUDED.name, ingredients = EXCLUDED.ingredients, description = EXCLUDED.description;`);
    }
  });
}

// Restaurant settings (insert-if-missing so admin edits are preserved)
for (const s of RESTAURANT_SETTINGS_SEED) {
  statements.push(`INSERT INTO restaurant_settings (setting_key, setting_value) VALUES (${q(s.setting_key)}, ${q(s.setting_value)})
ON CONFLICT (setting_key) DO NOTHING;`);
}

const sql = statements.join("\n\n") + "\n";
console.log(`-- Generated ${statements.length} statements`);
process.stdout.write(sql);
