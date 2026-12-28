-- ═══════════════════════════════════════════════════════════════════════════
-- OMEGA 3 CABO — initial schema
-- Categories, translations, products, translations, settings, admin profiles,
-- Row Level Security, realtime publication and image storage.
-- ═══════════════════════════════════════════════════════════════════════════

-- ── Administrator profiles (linked to Supabase Auth users) ──────────────────
create table if not exists public.admin_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null default '',
  preferred_language text not null default 'fr',
  created_at timestamptz not null default now()
);

-- ── Categories ──────────────────────────────────────────────────────────────
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  image text,
  display_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.category_translations (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories(id) on delete cascade,
  language_code text not null check (language_code in ('fr','es','en','ar')),
  name text not null,
  description text,
  unique (category_id, language_code)
);

-- ── Products ────────────────────────────────────────────────────────────────
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories(id) on delete cascade,
  slug text not null unique,
  price numeric(10,2),
  price_unit text not null default 'DH' check (price_unit in ('DH','DH/kg')),
  price_verified boolean not null default true,
  image text,
  image_source text not null default 'none' check (image_source in ('ai_generated','restaurant','none')),
  display_order integer not null default 0,
  is_available boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.product_translations (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  language_code text not null check (language_code in ('fr','es','en','ar')),
  name text not null,
  ingredients text,
  description text,
  unique (product_id, language_code)
);

-- ── Restaurant settings (key / value) ───────────────────────────────────────
create table if not exists public.restaurant_settings (
  id uuid primary key default gen_random_uuid(),
  setting_key text not null unique,
  setting_value text,
  updated_at timestamptz not null default now()
);

-- ── Indexes ─────────────────────────────────────────────────────────────────
create index if not exists idx_categories_order on public.categories (display_order);
create index if not exists idx_products_category on public.products (category_id);
create index if not exists idx_products_order on public.products (display_order);
create index if not exists idx_products_available on public.products (is_available);
create index if not exists idx_category_translations_lang on public.category_translations (language_code);
create index if not exists idx_product_translations_lang on public.product_translations (language_code);

-- ── updated_at trigger ──────────────────────────────────────────────────────
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists products_updated_at on public.products;
create trigger products_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

-- ── Admin check helper ──────────────────────────────────────────────────────
create or replace function public.is_admin()
returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admin_profiles where id = auth.uid());
$$;

-- ── Row Level Security ──────────────────────────────────────────────────────
alter table public.admin_profiles enable row level security;
alter table public.categories enable row level security;
alter table public.category_translations enable row level security;
alter table public.products enable row level security;
alter table public.product_translations enable row level security;
alter table public.restaurant_settings enable row level security;

-- public read for menu content
do $$
begin
  if not exists (select 1 from pg_policies where tablename='categories' and policyname='Public can read categories') then
    create policy "Public can read categories" on public.categories
      for select to anon, authenticated using (true);
  end if;
  if not exists (select 1 from pg_policies where tablename='category_translations' and policyname='Public can read category translations') then
    create policy "Public can read category translations" on public.category_translations
      for select to anon, authenticated using (true);
  end if;
  if not exists (select 1 from pg_policies where tablename='products' and policyname='Public can read products') then
    create policy "Public can read products" on public.products
      for select to anon, authenticated using (true);
  end if;
  if not exists (select 1 from pg_policies where tablename='product_translations' and policyname='Public can read product translations') then
    create policy "Public can read product translations" on public.product_translations
      for select to anon, authenticated using (true);
  end if;
  if not exists (select 1 from pg_policies where tablename='restaurant_settings' and policyname='Public can read settings') then
    create policy "Public can read settings" on public.restaurant_settings
      for select to anon, authenticated using (true);
  end if;

  -- admin write access
  if not exists (select 1 from pg_policies where tablename='categories' and policyname='Admins manage categories') then
    create policy "Admins manage categories" on public.categories
      for all to authenticated using (public.is_admin()) with check (public.is_admin());
  end if;
  if not exists (select 1 from pg_policies where tablename='category_translations' and policyname='Admins manage category translations') then
    create policy "Admins manage category translations" on public.category_translations
      for all to authenticated using (public.is_admin()) with check (public.is_admin());
  end if;
  if not exists (select 1 from pg_policies where tablename='products' and policyname='Admins manage products') then
    create policy "Admins manage products" on public.products
      for all to authenticated using (public.is_admin()) with check (public.is_admin());
  end if;
  if not exists (select 1 from pg_policies where tablename='product_translations' and policyname='Admins manage product translations') then
    create policy "Admins manage product translations" on public.product_translations
      for all to authenticated using (public.is_admin()) with check (public.is_admin());
  end if;
  if not exists (select 1 from pg_policies where tablename='restaurant_settings' and policyname='Admins manage settings') then
    create policy "Admins manage settings" on public.restaurant_settings
      for all to authenticated using (public.is_admin()) with check (public.is_admin());
  end if;

  -- admin profiles: users manage their own profile; admins can read others
  if not exists (select 1 from pg_policies where tablename='admin_profiles' and policyname='Users read own profile') then
    create policy "Users read own profile" on public.admin_profiles
      for select to authenticated using (id = auth.uid() or public.is_admin());
  end if;
  if not exists (select 1 from pg_policies where tablename='admin_profiles' and policyname='Users insert own profile') then
    create policy "Users insert own profile" on public.admin_profiles
      for insert to authenticated with check (id = auth.uid());
  end if;
  if not exists (select 1 from pg_policies where tablename='admin_profiles' and policyname='Users update own profile') then
    create policy "Users update own profile" on public.admin_profiles
      for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
  end if;
end
$$;

-- ── Realtime ────────────────────────────────────────────────────────────────
do $$
begin
  alter publication supabase_realtime add table public.products;
exception when duplicate_object then null; end $$;
do $$
begin
  alter publication supabase_realtime add table public.product_translations;
exception when duplicate_object then null; end $$;
do $$
begin
  alter publication supabase_realtime add table public.categories;
exception when duplicate_object then null; end $$;
do $$
begin
  alter publication supabase_realtime add table public.category_translations;
exception when duplicate_object then null; end $$;
do $$
begin
  alter publication supabase_realtime add table public.restaurant_settings;
exception when duplicate_object then null; end $$;

-- ── Storage bucket + policies ───────────────────────────────────────────────
insert into storage.buckets (id, name, public)
values ('menu-images', 'menu-images', true)
on conflict (id) do nothing;

do $$
begin
  if not exists (select 1 from pg_policies where schemaname='storage' and tablename='objects' and policyname='Admins upload menu images') then
    create policy "Admins upload menu images" on storage.objects
      for insert to authenticated with check (bucket_id = 'menu-images' and public.is_admin());
  end if;
  if not exists (select 1 from pg_policies where schemaname='storage' and tablename='objects' and policyname='Admins update menu images') then
    create policy "Admins update menu images" on storage.objects
      for update to authenticated using (bucket_id = 'menu-images' and public.is_admin());
  end if;
  if not exists (select 1 from pg_policies where schemaname='storage' and tablename='objects' and policyname='Admins delete menu images') then
    create policy "Admins delete menu images" on storage.objects
      for delete to authenticated using (bucket_id = 'menu-images' and public.is_admin());
  end if;
end
$$;
