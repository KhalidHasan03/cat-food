-- ============================================================
-- Meadow & Paw — initial schema
-- Run this in the Supabase SQL editor (or `supabase db push`).
-- ============================================================

create extension if not exists "pgcrypto";

-- Admins table: maps a Supabase Auth user id to the owner account.
-- Insert your own account after you create it:
--   insert into public.admins (user_id, email)
--   select id, email from auth.users where email = 'you@example.com';
create table if not exists public.admins (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  email      text not null unique,
  created_at timestamptz not null default now()
);

-- ------------------- categories -------------------
create table if not exists public.categories (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  slug        text not null unique,
  description text,
  image_url   text,
  created_at  timestamptz not null default now()
);

-- ------------------- products -------------------
create table if not exists public.products (
  id               uuid primary key default gen_random_uuid(),
  name             text not null,
  slug             text not null unique,
  description      text,
  price            numeric(10,2) not null check (price >= 0),
  compare_at_price numeric(10,2) check (compare_at_price >= 0),
  category_id      uuid references public.categories (id) on delete set null,
  images           text[] not null default '{}',
  stock            integer not null default 0 check (stock >= 0),
  is_active        boolean not null default true,
  tags             text[] not null default '{}',
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

create index if not exists products_slug_idx on public.products (slug);
create index if not exists products_category_idx on public.products (category_id);

-- ------------------- orders -------------------
create table if not exists public.orders (
  id             uuid primary key default gen_random_uuid(),
  order_number   text not null unique,
  customer_name  text not null,
  phone          text not null,
  email          text,
  address        text not null,
  city           text not null,
  notes          text,
  subtotal       numeric(10,2) not null default 0,
  delivery_fee   numeric(10,2) not null default 0,
  total          numeric(10,2) not null default 0,
  status         text not null default 'pending'
                 check (status in ('pending','confirmed','shipped','delivered','cancelled')),
  payment_method text not null default 'cod',
  created_at     timestamptz not null default now()
);

create index if not exists orders_created_idx on public.orders (created_at desc);
create index if not exists orders_status_idx on public.orders (status);

-- ------------------- order_items -------------------
create table if not exists public.order_items (
  id           uuid primary key default gen_random_uuid(),
  order_id     uuid not null references public.orders (id) on delete cascade,
  product_id   uuid references public.products (id) on delete set null,
  product_name text not null,
  unit_price   numeric(10,2) not null,
  quantity     integer not null check (quantity > 0),
  line_total   numeric(10,2) not null
);

create index if not exists order_items_order_idx on public.order_items (order_id);

-- ============================================================
-- Row Level Security
-- ============================================================
alter table public.admins enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

-- Helper: is this request from an admin?
create or replace function public.is_admin()
returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.admins where user_id = auth.uid()
  )
$$;

-- ---------- admins ----------
create policy "admins select own" on public.admins
  for select using (user_id = auth.uid());

create policy "admins admin manage" on public.admins
  for all using (public.is_admin()) with check (public.is_admin());

-- ---------- categories ----------
create policy "categories public read" on public.categories
  for select using (true);

create policy "categories admin write" on public.categories
  for all using (public.is_admin()) with check (public.is_admin());

-- ---------- products ----------
create policy "products public read active" on public.products
  for select using (is_active = true);

create policy "products admin read all" on public.products
  for select using (public.is_admin());

create policy "products admin write" on public.products
  for insert with check (public.is_admin());

create policy "products admin update" on public.products
  for update using (public.is_admin()) with check (public.is_admin());

create policy "products admin delete" on public.products
  for delete using (public.is_admin());

-- ---------- orders (no public select; service role inserts bypass RLS) ----------
create policy "orders admin read" on public.orders
  for select using (public.is_admin());

create policy "orders admin update" on public.orders
  for update using (public.is_admin()) with check (public.is_admin());

-- ---------- order_items ----------
create policy "order_items admin read" on public.order_items
  for select using (public.is_admin());

-- ============================================================
-- Storage: product-images bucket
-- ============================================================
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do update set public = true;

create policy "product-images public read"
  on storage.objects for select
  using (bucket_id = 'product-images');

create policy "product-images admin write"
  on storage.objects for insert
  with check (
    bucket_id = 'product-images'
    and public.is_admin()
  );

create policy "product-images admin update"
  on storage.objects for update
  using (bucket_id = 'product-images' and public.is_admin());

create policy "product-images admin delete"
  on storage.objects for delete
  using (bucket_id = 'product-images' and public.is_admin());