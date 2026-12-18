-- NAQSH — schema + RLS (Supabase, free tier)
create extension if not exists "pgcrypto";

create table if not exists products (
  id          uuid primary key default gen_random_uuid(),
  code        text unique not null,              -- NQ-1001
  category    text not null check (category in ('calligraphy','relief','floral','scenes')),
  title_ar    text,
  title_en    text,
  description_ar text,
  description_en text,
  image_path  text not null,                     -- img/nq-1001.jpg
  sizes       jsonb default '[]'::jsonb,         -- ["30x40","50x70"]
  price       numeric(10,2),                     -- never shown publicly (no prices rule)
  active      boolean not null default true,
  sort_order  int not null default 100,
  created_at  timestamptz not null default now()
);

create table if not exists orders (
  id          uuid primary key default gen_random_uuid(),
  order_no    text unique not null default 'NQ-' || lpad((floor(random()*9000)+1000)::text, 4, '0'),
  customer_name  text not null,
  phone       text not null,
  governorate text not null,
  address     text not null,
  notes       text,
  status      text not null default 'new' check (status in ('new','confirmed','in_production','shipped','delivered','cancelled')),
  lang        text default 'ar',
  created_at  timestamptz not null default now()
);

create table if not exists order_items (
  id          uuid primary key default gen_random_uuid(),
  order_id    uuid not null references orders(id) on delete cascade,
  product_code text not null,
  qty         int not null check (qty between 1 and 99),
  size_note   text
);

create index if not exists orders_created_idx on orders (created_at desc);
create index if not exists order_items_order_idx on order_items (order_id);

alter table products    enable row level security;
alter table orders      enable row level security;
alter table order_items enable row level security;

-- public catalogue: read active products only
drop policy if exists products_public_read on products;
create policy products_public_read on products
  for select to anon, authenticated using (active = true);

-- admin (any signed-in user) can manage products
drop policy if exists products_admin_write on products;
create policy products_admin_write on products
  for all to authenticated using (true) with check (true);

-- visitors may create an order, never read one
drop policy if exists orders_public_insert on orders;
create policy orders_public_insert on orders
  for insert to anon, authenticated with check (
    length(customer_name) between 2 and 120
    and phone ~ '^01[0125][0-9]{8}$'
    and length(address) >= 5
  );

drop policy if exists order_items_public_insert on order_items;
create policy order_items_public_insert on order_items
  for insert to anon, authenticated with check (
    qty between 1 and 99
    and exists (select 1 from orders o where o.id = order_id)
  );

-- admin reads and updates orders
drop policy if exists orders_admin_all on orders;
create policy orders_admin_all on orders
  for all to authenticated using (true) with check (true);

drop policy if exists order_items_admin_all on order_items;
create policy order_items_admin_all on order_items
  for all to authenticated using (true) with check (true);

-- no delete for anon anywhere; anon has no select on orders/order_items
