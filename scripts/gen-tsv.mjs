import { MENU_SEED, RESTAURANT_SETTINGS_SEED } from "../src/data/menu-seed.ts";
const esc = (s) => (s ?? "").replace(/\t/g, " ").replace(/\n/g, " ");
const out = [];
out.push("===CATEGORIES===");
for (const c of MENU_SEED) {
  const t = c.translations;
  out.push([c.slug, c.display_order, esc(t.fr.name), esc(t.fr.description), esc(t.es.name), esc(t.es.description), esc(t.en.name), esc(t.en.description), esc(t.ar.name), esc(t.ar.description)].join("\t"));
}
out.push("===PRODUCTS===");
for (const c of MENU_SEED) for (const p of c.products) {
  out.push([c.slug, p.slug, p.price ?? "", p.price_unit, p.price_verified ? "1" : "0", p.image].join("\t"));
}
out.push("===PTRANS===");
for (const c of MENU_SEED) for (const p of c.products) for (const [lang, tr] of Object.entries(p.translations)) {
  out.push([p.slug, lang, esc(tr.name), esc(tr.ingredients), esc(tr.description)].join("\t"));
}
out.push("===SETTINGS===");
for (const s of RESTAURANT_SETTINGS_SEED) out.push([s.setting_key, esc(s.setting_value)].join("\t"));
process.stdout.write(out.join("\n"));
