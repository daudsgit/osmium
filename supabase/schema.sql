-- ============================================================
-- OSMIUM — Supabase schema
-- Run this in: Supabase Dashboard → SQL Editor → New query → Run
-- ============================================================

-- ---------- PRODUCTS ----------
create table if not exists public.products (
  id           uuid primary key default gen_random_uuid(),
  slug         text unique not null,
  name         text not null,
  price        integer not null,            -- PKR, whole rupees
  compare_at   integer,                     -- original price if on sale
  gender       text not null check (gender in ('Men','Women')),
  category     text not null check (category in ('Outerwear','Knitwear','Shirts','Pants')),
  colorway     text default '',
  description  text default '',
  sizes        text[] default '{}',
  image        text not null,               -- main image url
  hover_image  text,                        -- optional 2nd image
  drop         text default 'VOL. 04',
  sold_out     boolean default false,
  featured     boolean default false,       -- larger tile in catalogue
  stock        integer default 0,           -- 0 = made to order / ignore
  active       boolean default true,        -- hide without deleting
  sort         integer default 0,           -- manual ordering
  created_at   timestamptz default now()
);

create index if not exists products_active_idx on public.products (active);
create index if not exists products_gender_idx on public.products (gender);

-- ---------- ORDERS ----------
create table if not exists public.orders (
  id             uuid primary key default gen_random_uuid(),
  order_number   text unique not null,
  customer_name  text not null,
  phone          text not null,
  email          text,
  address        text not null,
  city           text not null,
  postal_code    text,
  notes          text,
  payment_method text not null default 'COD',
  items          jsonb not null,            -- [{slug,name,size,qty,price,image}]
  subtotal       integer not null,
  shipping       integer not null default 0,
  total          integer not null,
  status         text not null default 'pending'
                 check (status in ('pending','confirmed','shipped','delivered','cancelled')),
  created_at     timestamptz default now()
);

create index if not exists orders_status_idx on public.orders (status);
create index if not exists orders_created_idx on public.orders (created_at desc);

-- human-friendly order numbers: OSM-1001, OSM-1002, ...
create sequence if not exists public.order_seq start 1001;
create or replace function public.set_order_number()
returns trigger language plpgsql as $$
begin
  if new.order_number is null or new.order_number = '' then
    new.order_number := 'OSM-' || nextval('public.order_seq');
  end if;
  return new;
end $$;
drop trigger if exists trg_order_number on public.orders;
create trigger trg_order_number before insert on public.orders
  for each row execute function public.set_order_number();

-- ============================================================
-- ROW LEVEL SECURITY
-- Storefront uses the public anon key. Admin & order-writes go
-- through the server using the service_role key (bypasses RLS).
-- ============================================================
alter table public.products enable row level security;
alter table public.orders   enable row level security;

-- Anyone may READ active products
drop policy if exists "public read active products" on public.products;
create policy "public read active products" on public.products
  for select using (active = true);

-- Orders: no public read/write via anon key (server handles writes
-- with the service role). This keeps customer data private.

-- ============================================================
-- STORAGE — product images bucket (public read)
-- ============================================================
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "public read product images" on storage.objects;
create policy "public read product images" on storage.objects
  for select using (bucket_id = 'product-images');
