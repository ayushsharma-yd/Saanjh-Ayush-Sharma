-- ============================================================
-- SAANJH — Database schema, security policies, and seed data
-- Run this ENTIRE file once in Supabase Studio → SQL Editor.
-- It is safe to re-run: it drops and recreates everything.
-- ============================================================

-- ---------- Clean slate (safe to re-run) ----------
drop table if exists public.order_items cascade;
drop table if exists public.orders cascade;
drop table if exists public.cart_items cascade;
drop table if exists public.products cascade;

-- ---------- Products (public catalogue) ----------
create table public.products (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  category    text not null,
  description text,
  price       numeric(10,2) not null,
  image_url   text,
  fabric      text,
  color       text,
  in_stock    boolean not null default true,
  created_at  timestamptz not null default now()
);

-- ---------- Cart (one row per product, per user) ----------
create table public.cart_items (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  quantity   int not null default 1 check (quantity > 0),
  created_at timestamptz not null default now(),
  unique (user_id, product_id)
);

-- ---------- Orders ----------
create table public.orders (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users(id) on delete cascade,
  full_name   text not null,
  address     text not null,
  city        text not null,
  postal_code text not null,
  phone       text not null,
  total       numeric(10,2) not null,
  status      text not null default 'Confirmed',
  created_at  timestamptz not null default now()
);

-- ---------- Order line items (price snapshot at purchase) ----------
create table public.order_items (
  id         uuid primary key default gen_random_uuid(),
  order_id   uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  name       text not null,
  price      numeric(10,2) not null,
  quantity   int not null,
  image_url  text
);

-- ============================================================
-- Row Level Security
-- ============================================================
alter table public.products    enable row level security;
alter table public.cart_items  enable row level security;
alter table public.orders      enable row level security;
alter table public.order_items enable row level security;

-- Products: anyone (even logged-out) may read the catalogue.
create policy "Products are viewable by everyone"
  on public.products for select
  using (true);

-- Cart: a user may only see and change their own cart rows.
create policy "Users manage their own cart"
  on public.cart_items for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Orders: a user may only see and create their own orders.
create policy "Users read their own orders"
  on public.orders for select
  using (auth.uid() = user_id);

create policy "Users create their own orders"
  on public.orders for insert
  with check (auth.uid() = user_id);

-- Order items: tied to an order the user owns.
create policy "Users read their own order items"
  on public.order_items for select
  using (exists (
    select 1 from public.orders o
    where o.id = order_id and o.user_id = auth.uid()
  ));

create policy "Users create items on their own orders"
  on public.order_items for insert
  with check (exists (
    select 1 from public.orders o
    where o.id = order_id and o.user_id = auth.uid()
  ));

-- ============================================================
-- Seed catalogue
-- ============================================================
insert into public.products (name, category, description, price, image_url, fabric, color) values
('Indigo Banarasi Silk Saree', 'Sarees',
 'A handwoven Banarasi silk saree with antique-gold zari motifs running through a deep indigo field. Comes with an unstitched blouse piece.',
 24500, 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=900&q=80', 'Pure Banarasi Silk', 'Indigo'),

('Ivory Chikankari Anarkali', 'Anarkalis',
 'Floor-length ivory Anarkali in soft georgette with hand-done Lucknowi chikankari threadwork across the bodice and hem.',
 18900, 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=900&q=80', 'Georgette', 'Ivory'),

('Crimson Velvet Bridal Lehenga', 'Lehengas',
 'A regal crimson lehenga in plush velvet with dense gold dabka and sequin embroidery. Includes blouse and net dupatta.',
 86000, 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=900&q=80', 'Velvet', 'Crimson'),

('Emerald Raw Silk Sherwani', 'Sherwanis',
 'A tailored emerald sherwani in raw silk with self-tone thread embroidery, paired with a contrast churidar and stole.',
 42000, 'https://images.unsplash.com/photo-1622342932369-bd7e3e29c0e8?w=900&q=80', 'Raw Silk', 'Emerald'),

('Blush Pink Organza Saree', 'Sarees',
 'A featherlight blush organza saree with a delicate scalloped border and scattered floral embroidery. Effortless for day functions.',
 16700, 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=900&q=80', 'Organza', 'Blush Pink'),

('Mustard Bandhani Kurta Set', 'Kurta Sets',
 'A breezy mustard cotton kurta with traditional Bandhani tie-dye, paired with pants and a mulmul dupatta.',
 7900, 'https://images.unsplash.com/photo-1610189000060-9e5a3d8df04e?w=900&q=80', 'Cotton', 'Mustard'),

('Midnight Blue Sequin Gown', 'Gowns',
 'A floor-sweeping midnight-blue gown with all-over micro-sequin work and a fitted waist. Reception-ready glamour.',
 38500, 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=900&q=80', 'Net', 'Midnight Blue'),

('Teal Kanjivaram Silk Saree', 'Sarees',
 'A classic Kanjivaram in peacock teal with a contrast maroon border and temple-motif pallu in pure zari.',
 31200, 'https://images.unsplash.com/photo-1612722432474-b971cdcea546?w=900&q=80', 'Kanjivaram Silk', 'Teal'),

('Wine Floral Sharara Set', 'Kurta Sets',
 'A wine-toned sharara set with mirror and thread floral work, finished with a lightly embellished dupatta.',
 13400, 'https://images.unsplash.com/photo-1583391265740-9d2b8e3cb3a0?w=900&q=80', 'Georgette', 'Wine'),

('Champagne Gold Net Lehenga', 'Lehengas',
 'A shimmering champagne-gold lehenga in embroidered net, light enough to dance in through the whole sangeet.',
 54000, 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=900&q=80', 'Net', 'Champagne Gold'),

('Ivory & Gold Linen Kurta', 'Sherwanis',
 'A understated ivory linen kurta with a gold-trimmed placket and matching pyjama — quiet luxury for the haldi.',
 9800, 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=900&q=80', 'Linen', 'Ivory'),

('Rust Tussar Silk Saree', 'Sarees',
 'An earthy rust Tussar silk saree with a hand-painted Madhubani border. Textured, artisanal, one-of-a-kind.',
 21900, 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=900&q=80', 'Tussar Silk', 'Rust');
