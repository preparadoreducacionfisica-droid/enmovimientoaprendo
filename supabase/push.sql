-- Avisos push: «X ya ha entrenado. ¿Y tú?»
create table if not exists public.push_subs (
  endpoint text primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  sub jsonb not null,
  created_at timestamptz not null default now()
);
alter table public.push_subs enable row level security;
drop policy if exists "mis avisos" on public.push_subs;
create policy "mis avisos" on public.push_subs for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

create table if not exists public.push_log (
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null,
  primary key (user_id, day)
);
alter table public.push_log enable row level security; -- sin políticas: solo la función

-- Devuelve a quién avisar cuando el usuario que llama acaba de registrar un entreno de hoy.
-- Solo a quien no ha entrenado hoy, como mucho un aviso al día por persona.
create or replace function public.push_targets()
returns table (endpoint text, sub jsonb, who text)
language plpgsql security definer set search_path = public as $$
declare
  me uuid := auth.uid();
  hoy date := (now() at time zone 'Europe/Madrid')::date;
  nombre text;
begin
  if me is null then return; end if;
  if not exists (select 1 from sessions s where s.user_id = me and s.day = hoy) then return; end if;
  if exists (select 1 from profiles p where p.id = me and p.share_sessions = false) then return; end if;
  select coalesce(nullif(p.nick, ''), split_part(p.name, ' ', 1), 'Alguien') into nombre from profiles p where p.id = me;
  return query
  with objetivo as (
    select distinct ps.user_id from push_subs ps
    where ps.user_id <> me
      and not exists (select 1 from sessions s where s.user_id = ps.user_id and s.day = hoy)
      and not exists (select 1 from push_log l where l.user_id = ps.user_id and l.day = hoy)
  ), marcados as (
    insert into push_log (user_id, day) select o.user_id, hoy from objetivo o on conflict do nothing returning push_log.user_id
  )
  select ps.endpoint, ps.sub, nombre from push_subs ps join marcados m on m.user_id = ps.user_id;
end $$;
revoke all on function public.push_targets() from public, anon;
grant execute on function public.push_targets() to authenticated;

-- Borra suscripciones caducadas (el servidor push devolvió 404/410)
create or replace function public.push_drop(e text)
returns void language sql security definer set search_path = public as $$
  delete from push_subs where endpoint = e and created_at < now() - interval '1 minute';
$$;
revoke all on function public.push_drop(text) from public, anon;
grant execute on function public.push_drop(text) to authenticated;
