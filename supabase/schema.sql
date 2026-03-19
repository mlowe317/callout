-- Enable RLS
create extension if not exists "uuid-ossp";

-- Calls table
create table public.calls (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  phone_number text not null,
  instructions text,
  status text not null default 'queued',
  vapi_call_id text unique,
  transcript jsonb,
  summary text,
  duration integer,
  ended_reason text,
  started_at timestamptz,
  ended_at timestamptz,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- Indexes
create index calls_user_id_idx on public.calls(user_id);
create index calls_vapi_call_id_idx on public.calls(vapi_call_id);
create index calls_status_idx on public.calls(status);

-- RLS policies
alter table public.calls enable row level security;

create policy "Users can view their own calls"
  on public.calls for select
  using (auth.uid() = user_id);

create policy "Users can insert their own calls"
  on public.calls for insert
  with check (auth.uid() = user_id);

create policy "Service role can update calls"
  on public.calls for update
  using (true);

-- Updated at trigger
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger calls_updated_at
  before update on public.calls
  for each row execute procedure public.handle_updated_at();

-- Enterprise inquiries table
create table public.enterprise_inquiries (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  email text not null,
  company text not null,
  title text,
  team_size text not null,
  use_case text not null,
  message text,
  created_at timestamptz default now() not null
);

alter table public.enterprise_inquiries enable row level security;

create policy "Service role can insert enterprise inquiries"
  on public.enterprise_inquiries for insert
  with check (true);
