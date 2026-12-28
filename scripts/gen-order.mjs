import { MENU_SEED } from "../src/data/menu-seed.ts";
let n = 0;
const rows = [];
for (const c of MENU_SEED) {
  for (const p of c.products) {
    n += 1;
    rows.push("('" + p.slug + "', " + n + ")");
  }
}
process.stdout.write(rows.join(","));
