-- Clubs (Open Play communities)
create table clubs (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  event_title text,
  sport text,
  schedule text,
  members text,
  joined integer,
  capacity integer,
  price text,
  event_date text,
  event_time text,
  location text,
  address text,
  organizer text,
  created_by text,
  payment_note text,
  description text,
  summary text,
  image text,
  tags text[] default '{}',
  level text,
  home_court text,
  home_court_href text,
  meeting_point text,
  benefits text[] default '{}',
  created_at timestamptz not null default now()
);

create table club_sessions (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references clubs (id) on delete cascade,
  title text,
  day text,
  time text,
  description text,
  position integer not null default 0
);

create table club_reviews (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references clubs (id) on delete cascade,
  name text,
  role text,
  quote text,
  position integer not null default 0
);

-- Courts (bookable facilities)
create table courts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  category text,
  price_range text,
  schedule text,
  capacity text,
  image text,
  summary text,
  description text,
  surface text,
  hours text,
  best_for text[] default '{}',
  amenities text[] default '{}',
  booking_notes text[] default '{}',
  created_at timestamptz not null default now()
);

create table court_units (
  id uuid primary key default gen_random_uuid(),
  court_id uuid not null references courts (id) on delete cascade,
  unit_key text not null,
  name text,
  surface text,
  price text,
  status text,
  unavailable_slots text[] default '{}',
  position integer not null default 0
);

-- Blog
create table blogs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  category text,
  excerpt text,
  date text,
  read_time text,
  author text,
  image text,
  tags text[] default '{}',
  intro text,
  created_at timestamptz not null default now()
);

create table blog_sections (
  id uuid primary key default gen_random_uuid(),
  blog_id uuid not null references blogs (id) on delete cascade,
  heading text,
  body text[] default '{}',
  position integer not null default 0
);

-- Auth-linked
create table profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  phone text,
  created_at timestamptz not null default now()
);

create table bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  court_unit_id uuid references court_units (id) on delete set null,
  club_id uuid references clubs (id) on delete set null,
  booking_date date,
  time_slot text,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'cancelled')),
  price text,
  created_at timestamptz not null default now()
);

create index club_sessions_club_id_idx on club_sessions (club_id);
create index club_reviews_club_id_idx on club_reviews (club_id);
create index court_units_court_id_idx on court_units (court_id);
create index blog_sections_blog_id_idx on blog_sections (blog_id);
create index bookings_user_id_idx on bookings (user_id);

-- RLS: deny-by-default everywhere. All access goes through the Express API,
-- which uses the Supabase service role key and enforces authorization in
-- application code, not via Postgres policies.
alter table clubs enable row level security;
alter table club_sessions enable row level security;
alter table club_reviews enable row level security;
alter table courts enable row level security;
alter table court_units enable row level security;
alter table blogs enable row level security;
alter table blog_sections enable row level security;
alter table profiles enable row level security;
alter table bookings enable row level security;

-- Auto-create a profile row whenever a new Supabase Auth user signs up.
create function handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data ->> 'full_name');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure handle_new_user();

-- The Express API uses the service_role key exclusively (no anon/authenticated
-- access), so grant it full table access; RLS above still blocks anon/authenticated.
grant usage on schema public to service_role;
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;
alter default privileges in schema public grant all on tables to service_role;
alter default privileges in schema public grant all on sequences to service_role;
