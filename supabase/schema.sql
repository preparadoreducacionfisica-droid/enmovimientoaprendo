-- EnMovimientoAprendo · esquema de base de datos (Supabase)
-- Pegar entero en Supabase → SQL Editor → Run.

-- Perfiles de cada persona
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  email text unique,
  name text,
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);

-- Catálogo de pruebas / tests (5K, 10K, 100 flexiones, Hyrox...)
create table if not exists public.tests (
  id bigint generated always as identity primary key,
  name text not null unique,
  kind text not null check (kind in ('time','reps','kg','distance')),
  lower_is_better boolean not null default true,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

-- Plan de entrenamiento de cada persona (lo carga el admin)
create table if not exists public.plan_items (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  day date not null,
  kind text not null default 'entreno' check (kind in ('entreno','carrera','test','descanso')),
  title text not null,
  details text,
  done boolean not null default false,
  done_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists plan_items_user_day on public.plan_items(user_id, day);

-- Marcas registradas
create table if not exists public.records (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  test_id bigint not null references public.tests(id) on delete cascade,
  value numeric not null,           -- segundos, repeticiones, kg o metros
  day date not null default current_date,
  note text,
  created_at timestamptz not null default now()
);
create index if not exists records_user_test on public.records(user_id, test_id);

-- ¿Es admin quien llama?
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select is_admin from public.profiles where id = auth.uid()), false);
$$;

-- Crear perfil automáticamente al registrarse
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'name', split_part(new.email,'@',1)))
  on conflict (id) do nothing;
  return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Seguridad por filas
alter table public.profiles enable row level security;
alter table public.tests enable row level security;
alter table public.plan_items enable row level security;
alter table public.records enable row level security;

drop policy if exists "perfiles visibles para el grupo" on public.profiles;
create policy "perfiles visibles para el grupo" on public.profiles
  for select to authenticated using (true);
drop policy if exists "editar mi perfil" on public.profiles;
create policy "editar mi perfil" on public.profiles
  for update to authenticated using (id = auth.uid())
  with check (id = auth.uid() and is_admin = (select p.is_admin from public.profiles p where p.id = auth.uid()));

drop policy if exists "tests visibles" on public.tests;
create policy "tests visibles" on public.tests for select to authenticated using (true);
drop policy if exists "crear tests" on public.tests;
create policy "crear tests" on public.tests for insert to authenticated with check (true);
drop policy if exists "admin gestiona tests" on public.tests;
create policy "admin gestiona tests" on public.tests for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "ver mi plan" on public.plan_items;
create policy "ver mi plan" on public.plan_items for select to authenticated
  using (user_id = auth.uid() or public.is_admin());
drop policy if exists "marcar hecho" on public.plan_items;
create policy "marcar hecho" on public.plan_items for update to authenticated
  using (user_id = auth.uid() or public.is_admin())
  with check (user_id = auth.uid() or public.is_admin());
drop policy if exists "admin crea plan" on public.plan_items;
create policy "admin crea plan" on public.plan_items for insert to authenticated
  with check (public.is_admin());
drop policy if exists "admin borra plan" on public.plan_items;
create policy "admin borra plan" on public.plan_items for delete to authenticated
  using (public.is_admin());

-- Marcas: todos las ven (para el ranking), cada uno gestiona las suyas
drop policy if exists "marcas visibles para el grupo" on public.records;
create policy "marcas visibles para el grupo" on public.records
  for select to authenticated using (true);
drop policy if exists "registrar mis marcas" on public.records;
create policy "registrar mis marcas" on public.records
  for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "borrar mis marcas" on public.records;
create policy "borrar mis marcas" on public.records
  for delete to authenticated using (user_id = auth.uid() or public.is_admin());

-- Permisos de la API (la seguridad real la ponen las políticas de arriba)
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant usage, select on all sequences in schema public to authenticated;
grant execute on function public.is_admin() to authenticated;

-- Pruebas iniciales
insert into public.tests (name, kind, lower_is_better) values
  ('5K', 'time', true),
  ('10K', 'time', true),
  ('Hyrox completo', 'time', true),
  ('1 km', 'time', true),
  ('100 flexiones', 'time', true),
  ('Máx. flexiones', 'reps', false),
  ('Máx. dominadas', 'reps', false),
  ('SkiErg 1000 m', 'time', true),
  ('Remo 1000 m', 'time', true),
  ('100 wall balls', 'time', true),
  ('Sentadilla 1RM', 'kg', false),
  ('Peso muerto 1RM', 'kg', false)
on conflict (name) do nothing;

-- Tras registrarte en la app, hazte admin (cambia el correo):
-- update public.profiles set is_admin = true where email = 'TU_CORREO@ejemplo.com';

-- Perfil (ajustes): foto, apodo, fecha de nacimiento, género y box
alter table public.profiles add column if not exists avatar text, add column if not exists nick text,
  add column if not exists birth date, add column if not exists gender text, add column if not exists box text;

-- Tareas del día (to-do personal en Hoy)
create table if not exists public.todos (id bigserial primary key, user_id uuid not null default auth.uid() references auth.users(id) on delete cascade, day date not null default current_date, text text not null, done boolean not null default false, created_at timestamptz not null default now());
alter table public.todos enable row level security;
create policy todos_own on public.todos for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Próximos retos (carreras/competiciones futuras); visibles para el grupo, cada uno gestiona los suyos
create table if not exists public.retos (id bigserial primary key, user_id uuid not null default auth.uid() references auth.users(id) on delete cascade, day date not null, hora text, title text not null, note text, created_at timestamptz not null default now());
alter table public.retos enable row level security;
drop policy if exists retos_ver on public.retos; create policy retos_ver on public.retos for select to authenticated using (true);
drop policy if exists retos_crear on public.retos; create policy retos_crear on public.retos for insert to authenticated with check (user_id = auth.uid());
drop policy if exists retos_editar on public.retos; create policy retos_editar on public.retos for update to authenticated using (user_id = auth.uid());
drop policy if exists retos_borrar on public.retos; create policy retos_borrar on public.retos for delete to authenticated using (user_id = auth.uid());

-- Parciales de cada marca (Hyrox: runs[8], st{estación}, rox; running: segs[])
alter table public.records add column if not exists splits jsonb;
drop policy if exists "editar mis marcas" on public.records;
create policy "editar mis marcas" on public.records for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
