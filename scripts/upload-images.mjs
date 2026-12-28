/**
 * Uploads the bundled product images and brand assets to Supabase Storage
 * (bucket "menu-images") so the app serves them from Storage instead of the
 * local fallback copies.
 *
 * Usage (run locally, where supabase.co is reachable):
 *   SUPABASE_SECRET_KEY=sb_secret_... npm run upload:images
 *
 * Requires NEXT_PUBLIC_SUPABASE_URL in the environment (or .env.local).
 */
import { createClient } from "@supabase/supabase-js";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SECRET_KEY environment variables.");
  process.exit(1);
}

const supabase = createClient(url, key, { auth: { persistSession: false } });
const BUCKET = "menu-images";

async function upload(localPath, storagePath, contentType) {
  const body = readFileSync(localPath);
  const { error } = await supabase.storage.from(BUCKET).upload(storagePath, body, {
    contentType,
    upsert: true,
  });
  if (error) throw new Error(`Failed ${storagePath}: ${error.message}`);
  console.log("✓", storagePath);
}

const productsDir = join(process.cwd(), "public/images/products");
let count = 0;
if (existsSync(productsDir)) {
  for (const file of readdirSync(productsDir).filter((f) => f.endsWith(".jpg"))) {
    await upload(join(productsDir, file), `seed/products/${file}`, "image/jpeg");
    count++;
  }
}

const brandDir = join(process.cwd(), "public/images/brand");
if (existsSync(brandDir)) {
  for (const file of readdirSync(brandDir).filter((f) => f.endsWith(".png"))) {
    await upload(join(brandDir, file), `brand/${file}`, "image/png");
    count++;
  }
}

console.log(`Done — ${count} files uploaded to bucket "${BUCKET}".`);
