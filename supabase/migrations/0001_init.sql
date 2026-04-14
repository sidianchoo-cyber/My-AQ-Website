-- AQ Technology Services - initial schema
-- Run this in Supabase Studio SQL editor, or via `supabase db push`.

-- ---------- enums ----------
create type public.job_status as enum (
  'scheduled', 'in_progress', 'completed', 'cancelled'
);

create type public.invoice_status as enum (
  'draft', 'sent', 'paid', 'cancelled'
);

create type public.service_type as enum (
  'electrical', 'solar', 'ev', 'networking', 'alarm', 'cctv', 'other'
);

-- ---------- profiles ----------
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  preferred_language text check (preferred_language in ('en','ms','zh')) default 'en',
  created_at timestamptz not null default now()
);

-- keep profiles in sync with auth.users
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, phone, preferred_language)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce(new.raw_user_meta_data->>'phone', ''),
    coalesce(new.raw_user_meta_data->>'preferred_language', 'en')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- jobs ----------
create table public.jobs (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text,
  service_type public.service_type not null default 'electrical',
  status public.job_status not null default 'scheduled',
  scheduled_date date,
  completed_date date,
  technician_name text,
  created_at timestamptz not null default now()
);
create index jobs_customer_id_idx on public.jobs(customer_id);

create table public.job_status_events (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.jobs(id) on delete cascade,
  status public.job_status not null,
  note text,
  created_at timestamptz not null default now()
);
create index job_status_events_job_id_idx on public.job_status_events(job_id);

create table public.job_photos (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.jobs(id) on delete cascade,
  storage_path text not null,
  caption text,
  uploaded_at timestamptz not null default now()
);
create index job_photos_job_id_idx on public.job_photos(job_id);

-- ---------- quotes & invoices ----------
create table public.quotes (
  id uuid primary key default gen_random_uuid(),
  job_id uuid references public.jobs(id) on delete set null,
  customer_id uuid not null references public.profiles(id) on delete cascade,
  amount_cents integer not null check (amount_cents >= 0),
  description text,
  status text not null default 'draft' check (status in ('draft','sent','accepted','rejected')),
  created_at timestamptz not null default now()
);
create index quotes_customer_id_idx on public.quotes(customer_id);

create table public.invoices (
  id uuid primary key default gen_random_uuid(),
  job_id uuid references public.jobs(id) on delete set null,
  customer_id uuid not null references public.profiles(id) on delete cascade,
  amount_cents integer not null check (amount_cents >= 0),
  currency text not null default 'MYR',
  description text,
  status public.invoice_status not null default 'draft',
  billplz_bill_id text,
  billplz_paid_at timestamptz,
  created_at timestamptz not null default now()
);
create index invoices_customer_id_idx on public.invoices(customer_id);
create index invoices_billplz_bill_id_idx on public.invoices(billplz_bill_id);

-- ---------- contact enquiries (public site) ----------
create table public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  message text not null,
  language text check (language in ('en','ms','zh')) default 'en',
  created_at timestamptz not null default now()
);

-- ---------- storage bucket for job photos ----------
insert into storage.buckets (id, name, public)
values ('job-photos', 'job-photos', false)
on conflict (id) do nothing;

-- ---------- Row Level Security ----------
alter table public.profiles enable row level security;
alter table public.jobs enable row level security;
alter table public.job_status_events enable row level security;
alter table public.job_photos enable row level security;
alter table public.quotes enable row level security;
alter table public.invoices enable row level security;
alter table public.contact_enquiries enable row level security;

-- profiles: users can read/update their own row
create policy "profiles select own"
  on public.profiles for select
  using (auth.uid() = id);
create policy "profiles update own"
  on public.profiles for update
  using (auth.uid() = id);

-- jobs: customers can read their own jobs only
create policy "jobs select own"
  on public.jobs for select
  using (auth.uid() = customer_id);

-- job_status_events: readable if the parent job belongs to the user
create policy "job_status_events select own"
  on public.job_status_events for select
  using (
    exists (
      select 1 from public.jobs j
      where j.id = job_status_events.job_id
        and j.customer_id = auth.uid()
    )
  );

-- job_photos: readable if the parent job belongs to the user
create policy "job_photos select own"
  on public.job_photos for select
  using (
    exists (
      select 1 from public.jobs j
      where j.id = job_photos.job_id
        and j.customer_id = auth.uid()
    )
  );

-- quotes & invoices: customers read their own
create policy "quotes select own"
  on public.quotes for select using (auth.uid() = customer_id);

create policy "invoices select own"
  on public.invoices for select using (auth.uid() = customer_id);

-- contact_enquiries: no customer-facing access via anon key.
-- Inserts happen through the service-role client inside the server action.
-- (Leave RLS on with no policies so only service_role can read/write.)

-- storage policy: customers can read photos belonging to their own jobs
create policy "job-photos read own"
  on storage.objects for select
  using (
    bucket_id = 'job-photos'
    and exists (
      select 1
      from public.job_photos jp
      join public.jobs j on j.id = jp.job_id
      where jp.storage_path = storage.objects.name
        and j.customer_id = auth.uid()
    )
  );
