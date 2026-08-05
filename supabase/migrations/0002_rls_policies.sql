-- Enable RLS
alter table public.profiles enable row level security;
alter table public.farms enable row level security;
alter table public.advisory_requests enable row level security;
alter table public.advisory_responses enable row level security;
alter table public.advisory_images enable row level security;
alter table public.weather_cache enable row level security;
alter table public.notifications enable row level security;
alter table public.crop_master enable row level security;
alter table public.market_price_cache enable row level security;

-- PROFILES: user can only read/update/insert their own row
create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id);
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id);
create policy "profiles_insert_own" on public.profiles
  for insert with check (auth.uid() = id);

-- FARMS: full CRUD restricted to owner
create policy "farms_select_own" on public.farms
  for select using (auth.uid() = user_id);
create policy "farms_insert_own" on public.farms
  for insert with check (auth.uid() = user_id);
create policy "farms_update_own" on public.farms
  for update using (auth.uid() = user_id);
create policy "farms_delete_own" on public.farms
  for delete using (auth.uid() = user_id);

-- ADVISORY REQUESTS: owner only
create policy "advisory_requests_select_own" on public.advisory_requests
  for select using (auth.uid() = user_id);
create policy "advisory_requests_insert_own" on public.advisory_requests
  for insert with check (auth.uid() = user_id);

-- ADVISORY RESPONSES: owner only, read-only from client (backend writes via service role)
create policy "advisory_responses_select_own" on public.advisory_responses
  for select using (auth.uid() = user_id);

-- ADVISORY IMAGES: owner only
create policy "advisory_images_select_own" on public.advisory_images
  for select using (auth.uid() = user_id);
create policy "advisory_images_insert_own" on public.advisory_images
  for insert with check (auth.uid() = user_id);

-- WEATHER CACHE: readable only via owning farm
create policy "weather_cache_select_own" on public.weather_cache
  for select using (
    exists (select 1 from public.farms f where f.id = farm_id and f.user_id = auth.uid())
  );

-- NOTIFICATIONS: owner only, owner can mark read
create policy "notifications_select_own" on public.notifications
  for select using (auth.uid() = user_id);
create policy "notifications_update_own" on public.notifications
  for update using (auth.uid() = user_id);

-- CROP MASTER: public read, no client writes
create policy "crop_master_public_read" on public.crop_master
  for select using (true);

-- MARKET PRICE CACHE: public read, no client writes
create policy "market_price_public_read" on public.market_price_cache
  for select using (true);
