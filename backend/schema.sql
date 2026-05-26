create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

create table app_users (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  password_hash text not null,
  first_name text not null,
  last_name text not null,
  display_name text not null,
  handle text unique,
  favorite_tcg text,
  home_location text,
  collector_url text,
  avatar_url text,
  trust_score integer not null default 0 check (trust_score between 0 and 100),
  base_xp integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table stores (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  chain text,
  address text,
  city text,
  region text,
  postal_code text,
  country text not null default 'US',
  latitude numeric(10, 7),
  longitude numeric(10, 7),
  created_at timestamptz not null default now()
);

create table pings (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references stores(id) on delete cascade,
  user_id uuid not null references app_users(id) on delete cascade,
  ping_type text not null default 'restock' check (ping_type in ('restock', 'line')),
  tcg text not null,
  product text not null,
  stock_status text not null default 'in_stock' check (stock_status in ('in_stock', 'unknown')),
  item_location text not null default 'shelf' check (item_location in ('shelf', 'behind_counter', 'front_door', 'unknown')),
  note text,
  latitude numeric(10, 7),
  longitude numeric(10, 7),
  location_verified boolean not null default false,
  status text not null default 'active' check (status in ('active', 'expired', 'removed')),
  created_at timestamptz not null default now()
);

create table ping_votes (
  ping_id uuid not null references pings(id) on delete cascade,
  user_id uuid not null references app_users(id) on delete cascade,
  vote text not null check (vote in ('up', 'down')),
  created_at timestamptz not null default now(),
  primary key (ping_id, user_id)
);

create table restock_events (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references stores(id) on delete cascade,
  ping_id uuid references pings(id) on delete set null,
  day_of_week integer not null check (day_of_week between 0 and 6),
  hour_of_day integer not null check (hour_of_day between 0 and 23),
  weight integer not null default 1,
  source text not null default 'ping' check (source in ('ping', 'line', 'vote', 'moderator')),
  created_at timestamptz not null default now()
);

create table marketplace_listings (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references app_users(id) on delete cascade,
  title text not null,
  tcg text not null,
  condition text,
  description text,
  price_cents integer,
  trade_value text,
  for_sale boolean not null default false,
  for_trade boolean not null default false,
  status text not null default 'active' check (status in ('active', 'pending', 'completed', 'removed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (for_sale or for_trade)
);

create table listing_images (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references marketplace_listings(id) on delete cascade,
  image_url text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  unique (listing_id, sort_order),
  check (sort_order between 0 and 5)
);

create table transactions (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references marketplace_listings(id) on delete restrict,
  seller_id uuid not null references app_users(id) on delete restrict,
  buyer_id uuid not null references app_users(id) on delete restrict,
  status text not null default 'pending' check (status in ('pending', 'completed', 'cancelled', 'disputed')),
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  check (seller_id <> buyer_id)
);

create table transaction_ratings (
  id uuid primary key default gen_random_uuid(),
  transaction_id uuid not null references transactions(id) on delete cascade,
  rated_user_id uuid not null references app_users(id) on delete cascade,
  reviewer_id uuid not null references app_users(id) on delete cascade,
  score integer not null check (score between 1 and 5),
  item text not null,
  note text,
  created_at timestamptz not null default now(),
  unique (transaction_id, reviewer_id),
  check (rated_user_id <> reviewer_id)
);

create table friendships (
  requester_id uuid not null references app_users(id) on delete cascade,
  addressee_id uuid not null references app_users(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'blocked')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (requester_id, addressee_id),
  check (requester_id <> addressee_id)
);

create table reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references app_users(id) on delete cascade,
  target_type text not null check (target_type in ('ping', 'listing', 'profile', 'rating')),
  target_id uuid not null,
  reason text not null,
  status text not null default 'open' check (status in ('open', 'reviewing', 'resolved', 'dismissed')),
  created_at timestamptz not null default now()
);

create index idx_stores_location on stores(latitude, longitude);
create index idx_pings_store_created on pings(store_id, created_at desc);
create index idx_ping_votes_ping on ping_votes(ping_id);
create index idx_restock_store_time on restock_events(store_id, day_of_week, hour_of_day);
create index idx_listings_status_created on marketplace_listings(status, created_at desc);
create index idx_transactions_users on transactions(seller_id, buyer_id, status);
create index idx_ratings_user on transaction_ratings(rated_user_id, created_at desc);
