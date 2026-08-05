-- =========================================================
-- EXTENSIONS
-- =========================================================
create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

-- =========================================================
-- ENUM TYPES
-- =========================================================
create type advisory_type as enum (
  'crop_selection', 'soil_fertilizer', 'pest_disease', 'irrigation_weather', 'market_price'
);

create type advisory_status as enum ('pending', 'completed', 'failed');

create type season_type as enum ('kharif', 'rabi', 'zaid');

create type notification_severity as enum ('info', 'warning', 'critical');

-- =========================================================
-- PROFILES (extends Supabase auth.users)
-- =========================================================
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  phone text,
  preferred_language text not null default 'en',
  state text,
  district text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- =========================================================
-- FARMS
-- =========================================================
create table public.farms (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  farm_name text not null,
  state text not null,
  district text not null,
  village text,
  latitude double precision,
  longitude double precision,
  land_size_acres numeric(10,2) not null check (land_size_acres > 0),
  soil_type text not null,
  irrigation_type text not null,
  current_season season_type not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_farms_user_id on public.farms(user_id);

-- =========================================================
-- CROP MASTER (seed/reference data, publicly readable)
-- =========================================================
create table public.crop_master (
  id uuid primary key default uuid_generate_v4(),
  crop_name text not null unique,
  category text not null,
  typical_season season_type,
  created_at timestamptz not null default now()
);

-- =========================================================
-- ADVISORY REQUESTS
-- =========================================================
create table public.advisory_requests (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  farm_id uuid not null references public.farms(id) on delete cascade,
  advisory_type advisory_type not null,
  request_payload jsonb not null,
  status advisory_status not null default 'pending',
  created_at timestamptz not null default now()
);

create index idx_advisory_requests_user_id on public.advisory_requests(user_id);
create index idx_advisory_requests_farm_id on public.advisory_requests(farm_id);

-- =========================================================
-- ADVISORY RESPONSES
-- =========================================================
create table public.advisory_responses (
  id uuid primary key default uuid_generate_v4(),
  request_id uuid not null references public.advisory_requests(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  advisory_type advisory_type not null,
  response_payload jsonb not null,
  ai_model text not null,
  confidence_score numeric(4,3),
  language text not null default 'en',
  created_at timestamptz not null default now()
);

create index idx_advisory_responses_request_id on public.advisory_responses(request_id);
create index idx_advisory_responses_user_id on public.advisory_responses(user_id);

-- =========================================================
-- CROP / LEAF IMAGES (metadata; binary lives in Supabase Storage)
-- =========================================================
create table public.advisory_images (
  id uuid primary key default uuid_generate_v4(),
  request_id uuid not null references public.advisory_requests(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  storage_path text not null,
  file_size_bytes integer not null,
  mime_type text not null,
  created_at timestamptz not null default now()
);

-- =========================================================
-- MARKET PRICE CACHE
-- =========================================================
create table public.market_price_cache (
  id uuid primary key default uuid_generate_v4(),
  crop_name text not null,
  market_name text not null,
  state text,
  district text,
  price_per_quintal numeric(10,2) not null,
  price_date date not null,
  source text not null default 'gemini_estimate',
  created_at timestamptz not null default now()
);

create index idx_market_price_crop on public.market_price_cache(crop_name, price_date desc);

-- =========================================================
-- WEATHER CACHE
-- =========================================================
create table public.weather_cache (
  id uuid primary key default uuid_generate_v4(),
  farm_id uuid not null references public.farms(id) on delete cascade,
  raw_payload jsonb not null,
  fetched_at timestamptz not null default now()
);

-- =========================================================
-- NOTIFICATIONS
-- =========================================================
create table public.notifications (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  farm_id uuid references public.farms(id) on delete cascade,
  title text not null,
  message text not null,
  severity notification_severity not null default 'info',
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create index idx_notifications_user_id on public.notifications(user_id, is_read);

-- =========================================================
-- UPDATED_AT TRIGGER FUNCTION
-- =========================================================
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger trg_profiles_updated_at before update on public.profiles
  for each row execute function public.set_updated_at();

create trigger trg_farms_updated_at before update on public.farms
  for each row execute function public.set_updated_at();

-- =========================================================
-- SEED DATA: CROP MASTER
-- =========================================================
insert into public.crop_master (crop_name, category, typical_season) values
  ('Paddy (Rice)', 'Cereals', 'kharif'),
  ('Wheat', 'Cereals', 'rabi'),
  ('Maize', 'Cereals', 'kharif'),
  ('Pearl Millet (Bajra)', 'Cereals', 'kharif'),
  ('Chickpea (Gram)', 'Pulses', 'rabi'),
  ('Pigeon Pea (Tur)', 'Pulses', 'kharif'),
  ('Green Gram (Moong)', 'Pulses', 'zaid'),
  ('Groundnut', 'Oilseeds', 'kharif'),
  ('Mustard', 'Oilseeds', 'rabi'),
  ('Soybean', 'Oilseeds', 'kharif'),
  ('Cotton', 'Cash Crops', 'kharif'),
  ('Sugarcane', 'Cash Crops', 'kharif'),
  ('Tomato', 'Vegetables', 'rabi'),
  ('Onion', 'Vegetables', 'rabi'),
  ('Potato', 'Vegetables', 'rabi'),
  ('Chili', 'Spices', 'kharif'),
  ('Turmeric', 'Spices', 'kharif')
on conflict (crop_name) do nothing;
