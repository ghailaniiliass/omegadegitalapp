/**
 * Creates (or resets) the administrator account via the Supabase Auth admin API.
 *
 * Usage (run locally, where supabase.co is reachable):
 *   ADMIN_EMAIL=admin@omega3cabo.ma ADMIN_PASSWORD='...' SUPABASE_SECRET_KEY=sb_secret_... npm run create:admin
 *
 * Requires NEXT_PUBLIC_SUPABASE_URL + SUPABASE_SECRET_KEY in the environment.
 */
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
const email = process.env.ADMIN_EMAIL || "admin@omega3cabo.ma";
const password = process.env.ADMIN_PASSWORD;

if (!url || !key) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SECRET_KEY environment variables.");
  process.exit(1);
}
if (!password || password.length < 8) {
  console.error("Set ADMIN_PASSWORD to a strong password (min. 8 characters).");
  process.exit(1);
}

const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });

async function main() {
  // Try to create the user; if it already exists, find and update its password.
  const { data: created, error: createError } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { name: "Administrator" },
  });

  let userId;
  if (createError) {
    const { data: list } = await supabase.auth.admin.listUsers({ page: 1, perPage: 200 });
    const existing = list?.users?.find((u) => u.email?.toLowerCase() === email.toLowerCase());
    if (!existing) {
      console.error("Could not create or find the admin user:", createError.message);
      process.exit(1);
    }
    userId = existing.id;
    const { error: updateError } = await supabase.auth.admin.updateUserById(userId, { password, email_confirm: true });
    if (updateError) {
      console.error("Could not update the admin password:", updateError.message);
      process.exit(1);
    }
    console.log("Existing admin user password updated.");
  } else {
    userId = created.user.id;
    console.log("Admin user created.");
  }

  const { error: profileError } = await supabase
    .from("admin_profiles")
    .upsert({ id: userId, name: "Administrator", preferred_language: "fr" }, { onConflict: "id" });
  if (profileError) {
    console.error("Could not upsert admin profile:", profileError.message);
    process.exit(1);
  }

  console.log(`\nAdministrator ready:\n  email:    ${email}\n  password: (the ADMIN_PASSWORD you provided)\n  id:       ${userId}`);
}

await main();
