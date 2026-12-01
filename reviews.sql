create table if not exists public.customer_reviews (
  id uuid primary key default gen_random_uuid(),
  name text check (name is null or char_length(name) between 1 and 60),
  rating smallint not null check (rating between 1 and 5),
  review text not null check (char_length(trim(review)) between 8 and 500),
  approved boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.customer_reviews enable row level security;
alter table public.customer_reviews alter column approved set default true;
update public.customer_reviews set approved = true where approved = false;

drop policy if exists "Anyone can read approved reviews"
  on public.customer_reviews;
create policy "Anyone can read approved reviews"
  on public.customer_reviews
  for select
  to anon, authenticated
  using (approved = true);

drop policy if exists "Anyone can submit a pending review"
  on public.customer_reviews;
drop policy if exists "Anyone can submit a review"
  on public.customer_reviews;
create policy "Anyone can submit a review"
  on public.customer_reviews
  for insert
  to anon, authenticated
  with check (approved = true);

revoke all on public.customer_reviews from public;
grant select, insert on public.customer_reviews to anon, authenticated;
