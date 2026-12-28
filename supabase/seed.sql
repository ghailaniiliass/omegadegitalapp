-- ═════════════════════════════════════════════════════════════════════════
-- OMEGA 3 CABO — menu seed (9 categories, 85 products, 340 product translations)
-- Source of truth: src/data/menu-seed.ts · Original Spanish names preserved.
-- Unverified prices are flagged (price_verified = false) and must be confirmed by an admin.
-- No ingredient lists are invented (left empty until verified).
-- ═════════════════════════════════════════════════════════════════════════

begin;

-- ── Categories ────────────────────────────────────────────────────────────
insert into categories (slug, display_order, is_active) values ('ensaladas', 1, true)
  on conflict (slug) do update set display_order = excluded.display_order;
insert into categories (slug, display_order, is_active) values ('entrantes', 2, true)
  on conflict (slug) do update set display_order = excluded.display_order;
insert into categories (slug, display_order, is_active) values ('pescado-en-kg', 3, true)
  on conflict (slug) do update set display_order = excluded.display_order;
insert into categories (slug, display_order, is_active) values ('filetes', 4, true)
  on conflict (slug) do update set display_order = excluded.display_order;
insert into categories (slug, display_order, is_active) values ('cazuelas-tajin', 5, true)
  on conflict (slug) do update set display_order = excluded.display_order;
insert into categories (slug, display_order, is_active) values ('atun-rojo', 6, true)
  on conflict (slug) do update set display_order = excluded.display_order;
insert into categories (slug, display_order, is_active) values ('pastas', 7, true)
  on conflict (slug) do update set display_order = excluded.display_order;
insert into categories (slug, display_order, is_active) values ('carne', 8, true)
  on conflict (slug) do update set display_order = excluded.display_order;
insert into categories (slug, display_order, is_active) values ('bebidas', 9, true)
  on conflict (slug) do update set display_order = excluded.display_order;

-- ── Category translations ─────────────────────────────────────────────────
insert into category_translations (category_id, language_code, name, description)
  select id, 'fr', 'Salades', 'Salades fraîcheur méditerranéennes' from categories where slug = 'ensaladas'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'es', 'Ensaladas', 'Ensaladas frescas mediterráneas' from categories where slug = 'ensaladas'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'en', 'Salads', 'Fresh Mediterranean salads' from categories where slug = 'ensaladas'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'ar', 'السلطات', 'سلطات متوسطية طازجة' from categories where slug = 'ensaladas'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'fr', 'Entrées', 'Délices de la mer à partager' from categories where slug = 'entrantes'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'es', 'Entrantes', 'Delicias del mar para compartir' from categories where slug = 'entrantes'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'en', 'Starters', 'Delights from the sea to share' from categories where slug = 'entrantes'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'ar', 'المقبلات', 'مقبلات البحر للمشاركة' from categories where slug = 'entrantes'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'fr', 'Poisson au kilo', 'Poissons et fruits de mer frais — prix au kilogramme' from categories where slug = 'pescado-en-kg'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'es', 'Pescado en kg', 'Pescados y mariscos frescos — precio por kilogramo' from categories where slug = 'pescado-en-kg'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'en', 'Fish by the kilo', 'Fresh fish & seafood — priced per kilogram' from categories where slug = 'pescado-en-kg'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'ar', 'السمك بالكيلو', 'أسماك ومأكولات بحرية طازجة — السعر بالكيلوغرام' from categories where slug = 'pescado-en-kg'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'fr', 'Filets', 'Filets de poisson préparés à la minute' from categories where slug = 'filetes'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'es', 'Filetes', 'Filetes de pescado preparados al momento' from categories where slug = 'filetes'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'en', 'Fillets', 'Fish fillets freshly prepared' from categories where slug = 'filetes'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'ar', 'فيليه', 'فيليه السمك الطازج' from categories where slug = 'filetes'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'fr', 'Casseroles / Tajine', 'Spécialités mijotées à la marocaine' from categories where slug = 'cazuelas-tajin'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'es', 'Cazuelas / Tajín', 'Especialidades estofadas a la marroquí' from categories where slug = 'cazuelas-tajin'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'en', 'Casseroles / Tajine', 'Slow-cooked Moroccan specialties' from categories where slug = 'cazuelas-tajin'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'ar', 'الطواجن والقذائر', 'تخصصات مطبوخة على الطريقة المغربية' from categories where slug = 'cazuelas-tajin'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'fr', 'Spécialités de thon rouge', 'L''excellence du thon rouge' from categories where slug = 'atun-rojo'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'es', 'Especialidad de atún rojo', 'La excelencia del atún rojo' from categories where slug = 'atun-rojo'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'en', 'Red tuna specialties', 'The finest bluefin tuna' from categories where slug = 'atun-rojo'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'ar', 'تخصصات التونة الحمراء', 'أرقى أطباق التونة الحمراء' from categories where slug = 'atun-rojo'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'fr', 'Pâtes', 'Pâtes fraîches méditerranéennes' from categories where slug = 'pastas'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'es', 'Pastas', 'Pastas frescas mediterráneas' from categories where slug = 'pastas'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'en', 'Pasta', 'Fresh Mediterranean pasta' from categories where slug = 'pastas'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'ar', 'المعكرونة', 'معكرونة متوسطية طازجة' from categories where slug = 'pastas'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'fr', 'Viandes', 'Viandes grillées d''exception' from categories where slug = 'carne'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'es', 'Carne', 'Carnes a la brasa de primera calidad' from categories where slug = 'carne'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'en', 'Meat', 'Exceptional grilled meats' from categories where slug = 'carne'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'ar', 'اللحوم', 'لحوم مشوية فاخرة' from categories where slug = 'carne'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'fr', 'Boissons', 'Boissons rafraîchissantes' from categories where slug = 'bebidas'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'es', 'Bebidas', 'Bebidas refrescantes' from categories where slug = 'bebidas'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'en', 'Drinks', 'Refreshing drinks' from categories where slug = 'bebidas'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;
insert into category_translations (category_id, language_code, name, description)
  select id, 'ar', 'المشروبات', 'مشروبات منعشة' from categories where slug = 'bebidas'
  on conflict (category_id, language_code) do update set name = excluded.name, description = excluded.description;

-- ── Products ──────────────────────────────────────────────────────────────
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'ensalada-mixta-verde', 45, 'DH', true, 'seed/products/ensalada-mixta-verde.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'ensaladas'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'ensalada-queso-cabra', 65, 'DH', true, 'seed/products/ensalada-queso-cabra.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'ensaladas'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'ensalada-ventresca-atun', 70, 'DH', true, 'seed/products/ensalada-ventresca-atun.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'ensaladas'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'ensaladilla-rusa', 50, 'DH', true, 'seed/products/ensaladilla-rusa.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'ensaladas'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'aguacate-gambas', 65, 'DH', true, 'seed/products/aguacate-gambas.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'ensaladas'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'salpicon-marisco', 70, 'DH', true, 'seed/products/salpicon-marisco.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'ensaladas'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'ensalada-pulpo', 50, 'DH', true, 'seed/products/ensalada-pulpo.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'ensaladas'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'ensalada-burrata', 80, 'DH', true, 'seed/products/ensalada-burrata.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'ensaladas'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'pastel-cabracho', 65, 'DH', true, 'seed/products/pastel-cabracho.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'entrantes'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'pulpo-brasa-gallega', 85, 'DH', true, 'seed/products/pulpo-brasa-gallega.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'entrantes'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'langostinos-empanados', 100, 'DH', true, 'seed/products/langostinos-empanados.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'entrantes'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'almejas-marinadas', 75, 'DH', true, 'seed/products/almejas-marinadas.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'entrantes'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'concha-fina', 60, 'DH', true, 'seed/products/concha-fina.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'entrantes'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'croquetas-caseras', 40, 'DH', true, 'seed/products/croquetas-caseras.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'entrantes'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'croquetas-choco', 50, 'DH', true, 'seed/products/croquetas-choco.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'entrantes'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'gambas-plancha', 120, 'DH', false, 'seed/products/gambas-plancha.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'entrantes'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'calamares-fritos', 100, 'DH', true, 'seed/products/calamares-fritos.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'entrantes'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'calamares-rellenos', 120, 'DH', true, 'seed/products/calamares-rellenos.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'entrantes'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'puntillas-frita', 100, 'DH', true, 'seed/products/puntillas-frita.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'entrantes'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'brochetas-pez-espada', 90, 'DH', true, 'seed/products/brochetas-pez-espada.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'entrantes'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'brochetas-omega-3', 100, 'DH', true, 'seed/products/brochetas-omega-3.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'entrantes'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'brochetas-rape', 120, 'DH', true, 'seed/products/brochetas-rape.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'entrantes'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'salmonete', 70, 'DH', true, 'seed/products/salmonete.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'entrantes'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'dorada', 350, 'DH/kg', true, 'seed/products/dorada.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'pescado-en-kg'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'besugo', 400, 'DH/kg', true, 'seed/products/besugo.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'pescado-en-kg'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'pargo', 350, 'DH/kg', false, 'seed/products/pargo.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'pescado-en-kg'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'san-pedro', 300, 'DH/kg', true, 'seed/products/san-pedro.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'pescado-en-kg'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'lenguado', 250, 'DH/kg', true, 'seed/products/lenguado.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'pescado-en-kg'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'robalo', NULL, 'DH/kg', false, 'seed/products/robalo.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'pescado-en-kg'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'mero', 500, 'DH/kg', false, 'seed/products/mero.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'pescado-en-kg'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'rape', 300, 'DH/kg', true, 'seed/products/rape.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'pescado-en-kg'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'rodaballo', 350, 'DH/kg', true, 'seed/products/rodaballo.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'pescado-en-kg'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'langosta', 600, 'DH/kg', true, 'seed/products/langosta.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'pescado-en-kg'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'gambas-rojas-royal', 1600, 'DH/kg', false, 'seed/products/gambas-rojas-royal.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'pescado-en-kg'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'cigala', 800, 'DH/kg', true, 'seed/products/cigala.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'pescado-en-kg'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'langostinos', 500, 'DH/kg', true, 'seed/products/langostinos.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'pescado-en-kg'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'filete-pez-espada', 100, 'DH', false, 'seed/products/filete-pez-espada.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'filetes'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'filete-lenguado', 90, 'DH', true, 'seed/products/filete-lenguado.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'filetes'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'filete-atun-rojo', 90, 'DH', true, 'seed/products/filete-atun-rojo.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'filetes'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'kefta-atun-filete', 100, 'DH', true, 'seed/products/kefta-atun-filete.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'filetes'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'filete-rape', 130, 'DH', true, 'seed/products/filete-rape.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'filetes'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'filete-salmon', 130, 'DH', true, 'seed/products/filete-salmon.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'filetes'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'filete-san-pedro', 130, 'DH', true, 'seed/products/filete-san-pedro.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'filetes'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'filete-mero', 150, 'DH', true, 'seed/products/filete-mero.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'filetes'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'pilpil', 100, 'DH', true, 'seed/products/pilpil.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'cazuelas-tajin'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'pulpo-tomate-ajillo', 90, 'DH', true, 'seed/products/pulpo-tomate-ajillo.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'cazuelas-tajin'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'rape-salsa', 150, 'DH', false, 'seed/products/rape-salsa.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'cazuelas-tajin'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'huevas-pescado', 90, 'DH', true, 'seed/products/huevas-pescado.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'cazuelas-tajin'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'calamares-salsa-picante', 100, 'DH', true, 'seed/products/calamares-salsa-picante.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'cazuelas-tajin'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'regamonte-mixto', 100, 'DH', true, 'seed/products/regamonte-mixto.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'cazuelas-tajin'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'royal-rape-mero', 160, 'DH', true, 'seed/products/royal-rape-mero.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'cazuelas-tajin'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'espada-salsa', 100, 'DH', true, 'seed/products/espada-salsa.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'cazuelas-tajin'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'mero-cazuela', 150, 'DH', true, 'seed/products/mero-cazuela.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'cazuelas-tajin'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'taquitos-atun', 100, 'DH', true, 'seed/products/taquitos-atun.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'cazuelas-tajin'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'langostinos-cazuela', 160, 'DH', true, 'seed/products/langostinos-cazuela.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'cazuelas-tajin'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'angula-ajillo', 400, 'DH', true, 'seed/products/angula-ajillo.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'cazuelas-tajin'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'kefta-atun-cazuela', 100, 'DH', true, 'seed/products/kefta-atun-cazuela.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'cazuelas-tajin'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'higado-rape', 100, 'DH', true, 'seed/products/higado-rape.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'cazuelas-tajin'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'albondigas-atun-tomate', 100, 'DH', false, 'seed/products/albondigas-atun-tomate.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'atun-rojo'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'brochetas-atun-brasa', 100, 'DH', false, 'seed/products/brochetas-atun-brasa.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'atun-rojo'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'ventresca-rellena', 120, 'DH', true, 'seed/products/ventresca-rellena.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'atun-rojo'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'tataki-atun', 120, 'DH', true, 'seed/products/tataki-atun.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'atun-rojo'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'carpaccio-atun', 100, 'DH', true, 'seed/products/carpaccio-atun.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'atun-rojo'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'mojama-atun', 100, 'DH', true, 'seed/products/mojama-atun.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'atun-rojo'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'tagliatelle-bolognesa-atun', 95, 'DH', true, 'seed/products/tagliatelle-bolognesa-atun.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'pastas'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'tagliatelle-marinera', 95, 'DH', true, 'seed/products/tagliatelle-marinera.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'pastas'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'tagliatelle-norvege-salmon', 100, 'DH', true, 'seed/products/tagliatelle-norvege-salmon.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'pastas'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'solomillo-brasa-salsa', 160, 'DH', true, 'seed/products/solomillo-brasa-salsa.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'carne'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'entrecot', 140, 'DH', true, 'seed/products/entrecot.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'carne'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'chuletas-cordero', 120, 'DH', true, 'seed/products/chuletas-cordero.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'carne'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'citron', 25, 'DH', true, 'seed/products/citron.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'bebidas'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'orange', 25, 'DH', true, 'seed/products/orange.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'bebidas'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'sangria', 25, 'DH', true, 'seed/products/sangria.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'bebidas'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'ananas', 40, 'DH', true, 'seed/products/ananas.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'bebidas'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'mango', 35, 'DH', true, 'seed/products/mango.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'bebidas'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'sidi-ali-15l', 15, 'DH', true, 'seed/products/sidi-ali-15l.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'bebidas'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'sidi-ali-50cl', 10, 'DH', true, 'seed/products/sidi-ali-50cl.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'bebidas'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'sidi-ali-75v', 20, 'DH', true, 'seed/products/sidi-ali-75v.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'bebidas'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'sidi-ali-50v', 10, 'DH', false, 'seed/products/sidi-ali-50v.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'bebidas'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'sidi-ali-33v', 10, 'DH', true, 'seed/products/sidi-ali-33v.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'bebidas'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'oulmes-1l', 15, 'DH', false, 'seed/products/oulmes-1l.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'bebidas'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'oulmes-75v', 20, 'DH', false, 'seed/products/oulmes-75v.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'bebidas'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'oulmes-33v', 10, 'DH', true, 'seed/products/oulmes-33v.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'bebidas'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'coca-cola', 15, 'DH', true, 'seed/products/coca-cola.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'bebidas'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;
insert into products (category_id, slug, price, price_unit, price_verified, image, image_source, display_order, is_available)
  select id, 'cafe', 15, 'DH', true, 'seed/products/cafe.jpg', 'ai_generated',
    (select coalesce(max(display_order),0)+1 from products where category_id = categories.id), true
  from categories where slug = 'bebidas'
  on conflict (slug) do update set category_id = excluded.category_id, price = excluded.price, price_unit = excluded.price_unit,
    price_verified = excluded.price_verified, image = excluded.image;

-- ── Product translations ──────────────────────────────────────────────────
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Salade mixte verte', NULL, NULL from products where slug = 'ensalada-mixta-verde'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Ensalada mixta - verde', NULL, NULL from products where slug = 'ensalada-mixta-verde'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Mixed green salad', NULL, NULL from products where slug = 'ensalada-mixta-verde'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'سلطة خضراء مشكلة', NULL, NULL from products where slug = 'ensalada-mixta-verde'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Salade de chèvre', NULL, NULL from products where slug = 'ensalada-queso-cabra'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Ensalada de queso de cabra', NULL, NULL from products where slug = 'ensalada-queso-cabra'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Goat cheese salad', NULL, NULL from products where slug = 'ensalada-queso-cabra'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'سلطة جبن الماعز', NULL, NULL from products where slug = 'ensalada-queso-cabra'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Salade de ventrèche de thon', NULL, NULL from products where slug = 'ensalada-ventresca-atun'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Ensalada de ventresca de atún', NULL, NULL from products where slug = 'ensalada-ventresca-atun'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Tuna belly salad', NULL, NULL from products where slug = 'ensalada-ventresca-atun'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'سلطة بطن التونة', NULL, NULL from products where slug = 'ensalada-ventresca-atun'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Salade russe', NULL, NULL from products where slug = 'ensaladilla-rusa'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Ensaladilla rusa', NULL, NULL from products where slug = 'ensaladilla-rusa'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Russian salad', NULL, NULL from products where slug = 'ensaladilla-rusa'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'السلطة الروسية', NULL, NULL from products where slug = 'ensaladilla-rusa'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Avocat aux crevettes', NULL, NULL from products where slug = 'aguacate-gambas'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Aguacate con gambas', NULL, NULL from products where slug = 'aguacate-gambas'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Avocado with prawns', NULL, NULL from products where slug = 'aguacate-gambas'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'أفوكادو بالجمبري', NULL, NULL from products where slug = 'aguacate-gambas'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Salpicon de fruits de mer', NULL, NULL from products where slug = 'salpicon-marisco'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Salpicón de marisco', NULL, NULL from products where slug = 'salpicon-marisco'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Seafood salpicón', NULL, NULL from products where slug = 'salpicon-marisco'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'سلطة المأكولات البحرية', NULL, NULL from products where slug = 'salpicon-marisco'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Salade de poulpe', NULL, NULL from products where slug = 'ensalada-pulpo'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Ensalada de pulpo', NULL, NULL from products where slug = 'ensalada-pulpo'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Octopus salad', NULL, NULL from products where slug = 'ensalada-pulpo'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'سلطة الأخطبوط', NULL, NULL from products where slug = 'ensalada-pulpo'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Salade de burrata', NULL, NULL from products where slug = 'ensalada-burrata'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Ensalada de burrata', NULL, NULL from products where slug = 'ensalada-burrata'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Burrata salad', NULL, NULL from products where slug = 'ensalada-burrata'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'سلطة البوراتا', NULL, NULL from products where slug = 'ensalada-burrata'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Pastel de rascasse', NULL, NULL from products where slug = 'pastel-cabracho'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Pastel de cabracho', NULL, NULL from products where slug = 'pastel-cabracho'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Scorpionfish cake', NULL, NULL from products where slug = 'pastel-cabracho'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'كعكة السمك العقرب', NULL, NULL from products where slug = 'pastel-cabracho'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Poulpe à la braise / à la galicienne', NULL, NULL from products where slug = 'pulpo-brasa-gallega'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Pulpo - a la brasa / alla Gallega', NULL, NULL from products where slug = 'pulpo-brasa-gallega'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Grilled octopus / Galician style', NULL, NULL from products where slug = 'pulpo-brasa-gallega'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'أخطبوط مشوي على الطريقة الغاليكية', NULL, NULL from products where slug = 'pulpo-brasa-gallega'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Langoustines panées', NULL, NULL from products where slug = 'langostinos-empanados'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Langostinos empañados', NULL, NULL from products where slug = 'langostinos-empanados'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Breaded langoustines', NULL, NULL from products where slug = 'langostinos-empanados'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'لانغوستين مقرمشة بالبقسماط', NULL, NULL from products where slug = 'langostinos-empanados'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Palourdes marinées', NULL, NULL from products where slug = 'almejas-marinadas'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Almejas marinadas', NULL, NULL from products where slug = 'almejas-marinadas'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Marinated clams', NULL, NULL from products where slug = 'almejas-marinadas'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'المحار المتبل', NULL, NULL from products where slug = 'almejas-marinadas'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Coquilles fines', NULL, NULL from products where slug = 'concha-fina'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Concha fina', NULL, NULL from products where slug = 'concha-fina'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Fine shell clams', NULL, NULL from products where slug = 'concha-fina'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'المحار الناعم', NULL, NULL from products where slug = 'concha-fina'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Croquettes maison', NULL, NULL from products where slug = 'croquetas-caseras'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Croquetas caseras', NULL, NULL from products where slug = 'croquetas-caseras'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Homemade croquettes', NULL, NULL from products where slug = 'croquetas-caseras'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'كروكيت محلي', NULL, NULL from products where slug = 'croquetas-caseras'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Croquettes de seiche', NULL, NULL from products where slug = 'croquetas-choco'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Croquetas de choco', NULL, NULL from products where slug = 'croquetas-choco'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Cuttlefish croquettes', NULL, NULL from products where slug = 'croquetas-choco'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'كروكيت الحبار', NULL, NULL from products where slug = 'croquetas-choco'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Crevettes à la plancha', NULL, NULL from products where slug = 'gambas-plancha'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Gambas a la plancha', NULL, NULL from products where slug = 'gambas-plancha'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Griddled prawns', NULL, NULL from products where slug = 'gambas-plancha'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'جمبري على الصاج', NULL, NULL from products where slug = 'gambas-plancha'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Calmars frits', NULL, NULL from products where slug = 'calamares-fritos'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Calamares fritos', NULL, NULL from products where slug = 'calamares-fritos'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Fried calamari', NULL, NULL from products where slug = 'calamares-fritos'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'كاليماري مقلي', NULL, NULL from products where slug = 'calamares-fritos'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Calmars farcis', NULL, NULL from products where slug = 'calamares-rellenos'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Calamares rellenos', NULL, NULL from products where slug = 'calamares-rellenos'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Stuffed calamari', NULL, NULL from products where slug = 'calamares-rellenos'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'كاليماري محشي', NULL, NULL from products where slug = 'calamares-rellenos'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Puntillas frites', NULL, NULL from products where slug = 'puntillas-frita'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Puntillas frita', NULL, NULL from products where slug = 'puntillas-frita'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Fried baby squid', NULL, NULL from products where slug = 'puntillas-frita'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'صغير الحبار المقلي', NULL, NULL from products where slug = 'puntillas-frita'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Brochettes d''espadon', NULL, NULL from products where slug = 'brochetas-pez-espada'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Brochetas de pez espada', NULL, NULL from products where slug = 'brochetas-pez-espada'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Swordfish skewers', NULL, NULL from products where slug = 'brochetas-pez-espada'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'سيخ سمك أبو سيف', NULL, NULL from products where slug = 'brochetas-pez-espada'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Brochettes omega-3', NULL, NULL from products where slug = 'brochetas-omega-3'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Brochetas omega-3', NULL, NULL from products where slug = 'brochetas-omega-3'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Omega-3 skewers', NULL, NULL from products where slug = 'brochetas-omega-3'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'سيخ أوميغا 3', NULL, NULL from products where slug = 'brochetas-omega-3'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Brochettes de baudroie', NULL, NULL from products where slug = 'brochetas-rape'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Brochetas de rape', NULL, NULL from products where slug = 'brochetas-rape'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Monkfish skewers', NULL, NULL from products where slug = 'brochetas-rape'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'سيخ سمك الضفدع', NULL, NULL from products where slug = 'brochetas-rape'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Rouget', NULL, NULL from products where slug = 'salmonete'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Salmonete', NULL, NULL from products where slug = 'salmonete'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Red mullet', NULL, NULL from products where slug = 'salmonete'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'الروغيت الأحمر', NULL, NULL from products where slug = 'salmonete'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Daurade', NULL, 'Prix indiqué au kilogramme.' from products where slug = 'dorada'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Dorada', NULL, 'Precio por kilogramo.' from products where slug = 'dorada'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Sea bream', NULL, 'Price per kilogram.' from products where slug = 'dorada'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'الدوراد', NULL, 'السعر لكل كيلوغرام.' from products where slug = 'dorada'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Besugo', NULL, 'Prix indiqué au kilogramme.' from products where slug = 'besugo'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Besugo', NULL, 'Precio por kilogramo.' from products where slug = 'besugo'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Red seabream', NULL, 'Price per kilogram.' from products where slug = 'besugo'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'البسوغو', NULL, 'السعر لكل كيلوغرام.' from products where slug = 'besugo'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Pargo', NULL, 'Prix indiqué au kilogramme.' from products where slug = 'pargo'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Pargo', NULL, 'Precio por kilogramo.' from products where slug = 'pargo'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Red snapper', NULL, 'Price per kilogram.' from products where slug = 'pargo'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'البارغو', NULL, 'السعر لكل كيلوغرام.' from products where slug = 'pargo'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Saint-Pierre', NULL, 'Prix indiqué au kilogramme.' from products where slug = 'san-pedro'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'San Pedro', NULL, 'Precio por kilogramo.' from products where slug = 'san-pedro'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'John Dory', NULL, 'Price per kilogram.' from products where slug = 'san-pedro'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'سمك سان بيير', NULL, 'السعر لكل كيلوغرام.' from products where slug = 'san-pedro'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Sole', NULL, 'Prix indiqué au kilogramme.' from products where slug = 'lenguado'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Lenguado', NULL, 'Precio por kilogramo.' from products where slug = 'lenguado'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Sole', NULL, 'Price per kilogram.' from products where slug = 'lenguado'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'السمك المفلطح', NULL, 'السعر لكل كيلوغرام.' from products where slug = 'lenguado'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Bar (Róbalo)', NULL, 'Prix indiqué au kilogramme.' from products where slug = 'robalo'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Róbalo', NULL, 'Precio por kilogramo.' from products where slug = 'robalo'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Sea bass', NULL, 'Price per kilogram.' from products where slug = 'robalo'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'القاروص', NULL, 'السعر لكل كيلوغرام.' from products where slug = 'robalo'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Mérou', NULL, 'Prix indiqué au kilogramme.' from products where slug = 'mero'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Mero', NULL, 'Precio por kilogramo.' from products where slug = 'mero'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Grouper', NULL, 'Price per kilogram.' from products where slug = 'mero'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'الهامور', NULL, 'السعر لكل كيلوغرام.' from products where slug = 'mero'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Baudroie', NULL, 'Prix indiqué au kilogramme.' from products where slug = 'rape'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Rape', NULL, 'Precio por kilogramo.' from products where slug = 'rape'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Monkfish', NULL, 'Price per kilogram.' from products where slug = 'rape'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'سمك الضفدع', NULL, 'السعر لكل كيلوغرام.' from products where slug = 'rape'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Turbot', NULL, 'Prix indiqué au kilogramme.' from products where slug = 'rodaballo'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Rodaballo', NULL, 'Precio por kilogramo.' from products where slug = 'rodaballo'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Turbot', NULL, 'Price per kilogram.' from products where slug = 'rodaballo'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'التربوت', NULL, 'السعر لكل كيلوغرام.' from products where slug = 'rodaballo'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Langouste', NULL, 'Prix indiqué au kilogramme.' from products where slug = 'langosta'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Langosta', NULL, 'Precio por kilogramo.' from products where slug = 'langosta'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Lobster', NULL, 'Price per kilogram.' from products where slug = 'langosta'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'الكركند', NULL, 'السعر لكل كيلوغرام.' from products where slug = 'langosta'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Crevettes rouges royales', NULL, 'Prix indiqué au kilogramme.' from products where slug = 'gambas-rojas-royal'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Gambas rojas - royal', NULL, 'Precio por kilogramo.' from products where slug = 'gambas-rojas-royal'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Royal red prawns', NULL, 'Price per kilogram.' from products where slug = 'gambas-rojas-royal'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'جمبري أحمر ملكي', NULL, 'السعر لكل كيلوغرام.' from products where slug = 'gambas-rojas-royal'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Cigale de mer', NULL, 'Prix indiqué au kilogramme.' from products where slug = 'cigala'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Cigala', NULL, 'Precio por kilogramo.' from products where slug = 'cigala'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Norway lobster', NULL, 'Price per kilogram.' from products where slug = 'cigala'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'سيغالا', NULL, 'السعر لكل كيلوغرام.' from products where slug = 'cigala'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Langoustines', NULL, 'Prix indiqué au kilogramme.' from products where slug = 'langostinos'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Langostinos', NULL, 'Precio por kilogramo.' from products where slug = 'langostinos'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Langoustines', NULL, 'Price per kilogram.' from products where slug = 'langostinos'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'لانغوستين', NULL, 'السعر لكل كيلوغرام.' from products where slug = 'langostinos'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Filet d''espadon', NULL, NULL from products where slug = 'filete-pez-espada'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Pez Espada', NULL, NULL from products where slug = 'filete-pez-espada'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Swordfish fillet', NULL, NULL from products where slug = 'filete-pez-espada'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'فيليه أبو سيف', NULL, NULL from products where slug = 'filete-pez-espada'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Filet de sole', NULL, NULL from products where slug = 'filete-lenguado'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Lenguado', NULL, NULL from products where slug = 'filete-lenguado'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Sole fillet', NULL, NULL from products where slug = 'filete-lenguado'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'فيليه السمك المفلطح', NULL, NULL from products where slug = 'filete-lenguado'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Filet de thon rouge', NULL, NULL from products where slug = 'filete-atun-rojo'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Atún rojo', NULL, NULL from products where slug = 'filete-atun-rojo'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Bluefin tuna fillet', NULL, NULL from products where slug = 'filete-atun-rojo'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'فيليه التونة الحمراء', NULL, NULL from products where slug = 'filete-atun-rojo'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Kefta de thon', NULL, NULL from products where slug = 'kefta-atun-filete'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Kefta de atún', NULL, NULL from products where slug = 'kefta-atun-filete'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Tuna kefta', NULL, NULL from products where slug = 'kefta-atun-filete'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'كفتة التونة', NULL, NULL from products where slug = 'kefta-atun-filete'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Filet de baudroie', NULL, NULL from products where slug = 'filete-rape'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Rape', NULL, NULL from products where slug = 'filete-rape'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Monkfish fillet', NULL, NULL from products where slug = 'filete-rape'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'فيليه سمك الضفدع', NULL, NULL from products where slug = 'filete-rape'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Filet de saumon', NULL, NULL from products where slug = 'filete-salmon'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Salmón', NULL, NULL from products where slug = 'filete-salmon'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Salmon fillet', NULL, NULL from products where slug = 'filete-salmon'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'فيليه السلمون', NULL, NULL from products where slug = 'filete-salmon'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Filet de Saint-Pierre', NULL, NULL from products where slug = 'filete-san-pedro'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'San Pedro', NULL, NULL from products where slug = 'filete-san-pedro'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'John Dory fillet', NULL, NULL from products where slug = 'filete-san-pedro'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'فيليه سان بيير', NULL, NULL from products where slug = 'filete-san-pedro'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Filet de mérou', NULL, NULL from products where slug = 'filete-mero'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Mero', NULL, NULL from products where slug = 'filete-mero'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Grouper fillet', NULL, NULL from products where slug = 'filete-mero'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'فيليه الهامور', NULL, NULL from products where slug = 'filete-mero'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Pil-pil', NULL, NULL from products where slug = 'pilpil'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Pilpil', NULL, NULL from products where slug = 'pilpil'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Pil-pil', NULL, NULL from products where slug = 'pilpil'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'بيل بيل', NULL, NULL from products where slug = 'pilpil'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Poulpe à la tomate / à l''ail', NULL, NULL from products where slug = 'pulpo-tomate-ajillo'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Pulpo con tomate / al ajillo', NULL, NULL from products where slug = 'pulpo-tomate-ajillo'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Octopus with tomato / garlic', NULL, NULL from products where slug = 'pulpo-tomate-ajillo'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'أخطبوط بالطماطم / بالثوم', NULL, NULL from products where slug = 'pulpo-tomate-ajillo'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Baudroie en sauce', NULL, NULL from products where slug = 'rape-salsa'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Rape en salsa', NULL, NULL from products where slug = 'rape-salsa'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Monkfish in sauce', NULL, NULL from products where slug = 'rape-salsa'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'سمك الضفدع بالصلصة', NULL, NULL from products where slug = 'rape-salsa'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Œufs de poisson', NULL, NULL from products where slug = 'huevas-pescado'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Huevas de pescado', NULL, NULL from products where slug = 'huevas-pescado'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Fish roe', NULL, NULL from products where slug = 'huevas-pescado'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'بيوض السمك', NULL, NULL from products where slug = 'huevas-pescado'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Calmars sauce piquante', NULL, NULL from products where slug = 'calamares-salsa-picante'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Calamares salsa picante', NULL, NULL from products where slug = 'calamares-salsa-picante'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Calamari in spicy sauce', NULL, NULL from products where slug = 'calamares-salsa-picante'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'كاليماري بصلصة حارة', NULL, NULL from products where slug = 'calamares-salsa-picante'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Regamonte mixte', NULL, NULL from products where slug = 'regamonte-mixto'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Regamonte Mixto', NULL, NULL from products where slug = 'regamonte-mixto'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Regamonte mix', NULL, NULL from products where slug = 'regamonte-mixto'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'ريغامونتي مشكل', NULL, NULL from products where slug = 'regamonte-mixto'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Royal — baudroie et mérou', NULL, NULL from products where slug = 'royal-rape-mero'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Royal - Rape y Mero', NULL, NULL from products where slug = 'royal-rape-mero'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Royal — monkfish & grouper', NULL, NULL from products where slug = 'royal-rape-mero'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'رويال — سمك الضفدع والهامور', NULL, NULL from products where slug = 'royal-rape-mero'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Espadon en sauce', NULL, NULL from products where slug = 'espada-salsa'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Espada salsa', NULL, NULL from products where slug = 'espada-salsa'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Swordfish in sauce', NULL, NULL from products where slug = 'espada-salsa'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'أبو سيف بالصلصة', NULL, NULL from products where slug = 'espada-salsa'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Mérou en casserole', NULL, NULL from products where slug = 'mero-cazuela'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Mero', NULL, NULL from products where slug = 'mero-cazuela'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Grouper casserole', NULL, NULL from products where slug = 'mero-cazuela'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'الهامور بالقذايرة', NULL, NULL from products where slug = 'mero-cazuela'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Taquitos de thon sautés', NULL, NULL from products where slug = 'taquitos-atun'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Taquitos de atún salteados', NULL, NULL from products where slug = 'taquitos-atun'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Sautéed tuna bites', NULL, NULL from products where slug = 'taquitos-atun'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'مكعبات التونة المقلية', NULL, NULL from products where slug = 'taquitos-atun'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Langoustines', NULL, NULL from products where slug = 'langostinos-cazuela'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Langostinos', NULL, NULL from products where slug = 'langostinos-cazuela'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Langoustines', NULL, NULL from products where slug = 'langostinos-cazuela'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'لانغوستين', NULL, NULL from products where slug = 'langostinos-cazuela'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Angula à l''ail', NULL, NULL from products where slug = 'angula-ajillo'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Angula al ajillo', NULL, NULL from products where slug = 'angula-ajillo'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Baby eels with garlic', NULL, NULL from products where slug = 'angula-ajillo'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'صغار ثعبان البحر بالثوم', NULL, NULL from products where slug = 'angula-ajillo'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Kefta de thon', NULL, NULL from products where slug = 'kefta-atun-cazuela'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Kefta de atún', NULL, NULL from products where slug = 'kefta-atun-cazuela'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Tuna kefta', NULL, NULL from products where slug = 'kefta-atun-cazuela'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'كفتة التونة', NULL, NULL from products where slug = 'kefta-atun-cazuela'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Foie de baudroie', NULL, NULL from products where slug = 'higado-rape'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Hígado de rape', NULL, NULL from products where slug = 'higado-rape'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Monkfish liver', NULL, NULL from products where slug = 'higado-rape'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'كبد سمك الضفدع', NULL, NULL from products where slug = 'higado-rape'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Boulettes de thon à la tomate', NULL, NULL from products where slug = 'albondigas-atun-tomate'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Albóndigas de atún con tomate', NULL, NULL from products where slug = 'albondigas-atun-tomate'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Tuna meatballs in tomato sauce', NULL, NULL from products where slug = 'albondigas-atun-tomate'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'كرات التونة بالطماطم', NULL, NULL from products where slug = 'albondigas-atun-tomate'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Brochettes de thon à la braise', NULL, NULL from products where slug = 'brochetas-atun-brasa'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Brochetas de atún a la brasa', NULL, NULL from products where slug = 'brochetas-atun-brasa'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Grilled tuna skewers', NULL, NULL from products where slug = 'brochetas-atun-brasa'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'سيخ التونة المشوية', NULL, NULL from products where slug = 'brochetas-atun-brasa'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Ventrèche de thon farcie', NULL, NULL from products where slug = 'ventresca-rellena'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Ventresca de atún rellena', NULL, NULL from products where slug = 'ventresca-rellena'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Stuffed tuna belly', NULL, NULL from products where slug = 'ventresca-rellena'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'بطن التونة المحشية', NULL, NULL from products where slug = 'ventresca-rellena'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Tataki de thon', NULL, NULL from products where slug = 'tataki-atun'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Tataki de atún', NULL, NULL from products where slug = 'tataki-atun'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Tuna tataki', NULL, NULL from products where slug = 'tataki-atun'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'تاتاكي التونة', NULL, NULL from products where slug = 'tataki-atun'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Carpaccio de thon', NULL, NULL from products where slug = 'carpaccio-atun'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Carpaccio de atún', NULL, NULL from products where slug = 'carpaccio-atun'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Tuna carpaccio', NULL, NULL from products where slug = 'carpaccio-atun'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'كارباتشيو التونة', NULL, NULL from products where slug = 'carpaccio-atun'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Mojama de thon maison', NULL, NULL from products where slug = 'mojama-atun'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Mojama de atún / Casera', NULL, NULL from products where slug = 'mojama-atun'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Homemade tuna mojama', NULL, NULL from products where slug = 'mojama-atun'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'الموجاما البيتية', NULL, NULL from products where slug = 'mojama-atun'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Tagliatelle bolognaise au thon', NULL, NULL from products where slug = 'tagliatelle-bolognesa-atun'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Tagliatelle Bolognesa de atún', NULL, NULL from products where slug = 'tagliatelle-bolognesa-atun'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Tuna bolognese tagliatelle', NULL, NULL from products where slug = 'tagliatelle-bolognesa-atun'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'تاليياتيلي بولونيز بالتونة', NULL, NULL from products where slug = 'tagliatelle-bolognesa-atun'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Tagliatelle à la marinera', NULL, NULL from products where slug = 'tagliatelle-marinera'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Tagliatelle a la marinera', NULL, NULL from products where slug = 'tagliatelle-marinera'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Seafood tagliatelle', NULL, NULL from products where slug = 'tagliatelle-marinera'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'تاليياتيلي بالمأكولات البحرية', NULL, NULL from products where slug = 'tagliatelle-marinera'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Tagliatelle norvégienne au saumon', NULL, NULL from products where slug = 'tagliatelle-norvege-salmon'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Tagliatelle norvege con Salmón', NULL, NULL from products where slug = 'tagliatelle-norvege-salmon'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Norwegian salmon tagliatelle', NULL, NULL from products where slug = 'tagliatelle-norvege-salmon'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'تاليياتيلي نرويجية بالسلمون', NULL, NULL from products where slug = 'tagliatelle-norvege-salmon'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Solomillo grillé en sauce', NULL, NULL from products where slug = 'solomillo-brasa-salsa'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Solomillo a la brasa en salsa', NULL, NULL from products where slug = 'solomillo-brasa-salsa'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Grilled sirloin in sauce', NULL, NULL from products where slug = 'solomillo-brasa-salsa'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'لحم سولوميلو مشوي بالصلصة', NULL, NULL from products where slug = 'solomillo-brasa-salsa'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Entrecôte', NULL, NULL from products where slug = 'entrecot'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Entrecot', NULL, NULL from products where slug = 'entrecot'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Entrecôte', NULL, NULL from products where slug = 'entrecot'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'أنتريكوت', NULL, NULL from products where slug = 'entrecot'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Côtelettes d''agneau', NULL, NULL from products where slug = 'chuletas-cordero'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Chuletas de cordero', NULL, NULL from products where slug = 'chuletas-cordero'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Lamb chops', NULL, NULL from products where slug = 'chuletas-cordero'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'ريش الضأن', NULL, NULL from products where slug = 'chuletas-cordero'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Citron', NULL, NULL from products where slug = 'citron'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Citron', NULL, NULL from products where slug = 'citron'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Lemon', NULL, NULL from products where slug = 'citron'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'ليمون', NULL, NULL from products where slug = 'citron'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Orange', NULL, NULL from products where slug = 'orange'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Orange', NULL, NULL from products where slug = 'orange'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Orange', NULL, NULL from products where slug = 'orange'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'برتقال', NULL, NULL from products where slug = 'orange'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Sangria', NULL, NULL from products where slug = 'sangria'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Sangria', NULL, NULL from products where slug = 'sangria'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Sangria', NULL, NULL from products where slug = 'sangria'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'سانغريا', NULL, NULL from products where slug = 'sangria'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Ananas', NULL, NULL from products where slug = 'ananas'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Ananas', NULL, NULL from products where slug = 'ananas'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Pineapple', NULL, NULL from products where slug = 'ananas'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'أناناس', NULL, NULL from products where slug = 'ananas'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Mangue', NULL, NULL from products where slug = 'mango'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Mango', NULL, NULL from products where slug = 'mango'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Mango', NULL, NULL from products where slug = 'mango'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'مانجو', NULL, NULL from products where slug = 'mango'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Sidi Ali 1,5 L', NULL, NULL from products where slug = 'sidi-ali-15l'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Sidi Ali 1.5 L', NULL, NULL from products where slug = 'sidi-ali-15l'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Sidi Ali 1.5 L', NULL, NULL from products where slug = 'sidi-ali-15l'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'سيدي علي 1.5 ل', NULL, NULL from products where slug = 'sidi-ali-15l'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Sidi Ali 50 cl', NULL, NULL from products where slug = 'sidi-ali-50cl'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Sidi Ali 50 cl', NULL, NULL from products where slug = 'sidi-ali-50cl'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Sidi Ali 50 cl', NULL, NULL from products where slug = 'sidi-ali-50cl'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'سيدي علي 50 سل', NULL, NULL from products where slug = 'sidi-ali-50cl'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Sidi Ali 75V', NULL, NULL from products where slug = 'sidi-ali-75v'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Sidi Ali 75V', NULL, NULL from products where slug = 'sidi-ali-75v'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Sidi Ali 75V', NULL, NULL from products where slug = 'sidi-ali-75v'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'سيدي علي 75V', NULL, NULL from products where slug = 'sidi-ali-75v'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Sidi Ali 50V', NULL, NULL from products where slug = 'sidi-ali-50v'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Sidi Ali 50V', NULL, NULL from products where slug = 'sidi-ali-50v'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Sidi Ali 50V', NULL, NULL from products where slug = 'sidi-ali-50v'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'سيدي علي 50V', NULL, NULL from products where slug = 'sidi-ali-50v'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Sidi Ali 33V', NULL, NULL from products where slug = 'sidi-ali-33v'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Sidi Ali 33V', NULL, NULL from products where slug = 'sidi-ali-33v'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Sidi Ali 33V', NULL, NULL from products where slug = 'sidi-ali-33v'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'سيدي علي 33V', NULL, NULL from products where slug = 'sidi-ali-33v'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Oulmes 1 L', NULL, NULL from products where slug = 'oulmes-1l'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Oulmes 1 L', NULL, NULL from products where slug = 'oulmes-1l'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Oulmes 1 L', NULL, NULL from products where slug = 'oulmes-1l'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'أولمس 1 ل', NULL, NULL from products where slug = 'oulmes-1l'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Oulmes 75V', NULL, NULL from products where slug = 'oulmes-75v'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Oulmes 75V', NULL, NULL from products where slug = 'oulmes-75v'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Oulmes 75V', NULL, NULL from products where slug = 'oulmes-75v'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'أولمس 75V', NULL, NULL from products where slug = 'oulmes-75v'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Oulmes 33V', NULL, NULL from products where slug = 'oulmes-33v'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Oulmes 33V', NULL, NULL from products where slug = 'oulmes-33v'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Oulmes 33V', NULL, NULL from products where slug = 'oulmes-33v'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'أولمس 33V', NULL, NULL from products where slug = 'oulmes-33v'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Coca-Cola', NULL, NULL from products where slug = 'coca-cola'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Coca-Cola', NULL, NULL from products where slug = 'coca-cola'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Coca-Cola', NULL, NULL from products where slug = 'coca-cola'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'كوكا كولا', NULL, NULL from products where slug = 'coca-cola'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'fr', 'Café', NULL, NULL from products where slug = 'cafe'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'es', 'Café', NULL, NULL from products where slug = 'cafe'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'en', 'Coffee', NULL, NULL from products where slug = 'cafe'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;
insert into product_translations (product_id, language_code, name, ingredients, description)
  select id, 'ar', 'قهوة', NULL, NULL from products where slug = 'cafe'
  on conflict (product_id, language_code) do update set name = excluded.name, ingredients = excluded.ingredients, description = excluded.description;

-- ── Restaurant settings (insert-if-missing) ───────────────────────────────
insert into restaurant_settings (setting_key, setting_value) values ('restaurant_name', 'Omega 3 Cabo')
  on conflict (setting_key) do nothing;
insert into restaurant_settings (setting_key, setting_value) values ('restaurant_tagline', 'Cabo Negro · Maroc')
  on conflict (setting_key) do nothing;
insert into restaurant_settings (setting_key, setting_value) values ('welcome_message_fr', 'Bienvenue chez Omega 3 Cabo')
  on conflict (setting_key) do nothing;
insert into restaurant_settings (setting_key, setting_value) values ('welcome_message_es', 'Bienvenidos a Omega 3 Cabo')
  on conflict (setting_key) do nothing;
insert into restaurant_settings (setting_key, setting_value) values ('welcome_message_en', 'Welcome to Omega 3 Cabo')
  on conflict (setting_key) do nothing;
insert into restaurant_settings (setting_key, setting_value) values ('welcome_message_ar', 'أهلاً بكم في أوميغا 3 كابو')
  on conflict (setting_key) do nothing;
insert into restaurant_settings (setting_key, setting_value) values ('description_fr', 'Restaurant de fruits de mer et cuisine méditerranéenne à Cabo Negro. Poissons frais, saveurs authentiques.')
  on conflict (setting_key) do nothing;
insert into restaurant_settings (setting_key, setting_value) values ('description_es', 'Restaurante de mariscos y cocina mediterránea en Cabo Negro. Pescados frescos, sabores auténticos.')
  on conflict (setting_key) do nothing;
insert into restaurant_settings (setting_key, setting_value) values ('description_en', 'Seafood restaurant and Mediterranean cuisine in Cabo Negro. Fresh fish, authentic flavours.')
  on conflict (setting_key) do nothing;
insert into restaurant_settings (setting_key, setting_value) values ('description_ar', 'مطعم مأكولات بحرية ومطبخ متوسطي في كابو نيغرو. سمك طازج ونكهات أصيلة.')
  on conflict (setting_key) do nothing;
insert into restaurant_settings (setting_key, setting_value) values ('contact_phone', NULL)
  on conflict (setting_key) do nothing;
insert into restaurant_settings (setting_key, setting_value) values ('contact_address', 'Cabo Negro, Tanger-Tétouan-Al Hoceïma, Maroc')
  on conflict (setting_key) do nothing;
insert into restaurant_settings (setting_key, setting_value) values ('logo_storage_path', 'brand/logo-ivory.png')
  on conflict (setting_key) do nothing;
insert into restaurant_settings (setting_key, setting_value) values ('default_language', 'fr')
  on conflict (setting_key) do nothing;

commit;
