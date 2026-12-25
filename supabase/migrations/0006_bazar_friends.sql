-- Bazar delle Creature: amici, chi è online e inviti in stanza.
-- Come le stanze (0005), le tabelle non sono leggibili né scrivibili
-- direttamente: si passa solo dalle funzioni qui sotto, e solo con un account.
-- Lo stato online lo vedono soltanto gli amici che hanno accettato.

create table public.bazar_friends (
  from_id uuid not null references auth.users(id) on delete cascade,
  to_id uuid not null references auth.users(id) on delete cascade,
  accepted boolean not null default false,
  created_at timestamptz not null default now(),
  primary key (from_id, to_id),
  check (from_id <> to_id)
);
create index bazar_friends_to on public.bazar_friends (to_id);
alter table public.bazar_friends enable row level security;
revoke all on public.bazar_friends from anon, authenticated;

-- ultimo segno di vita di chi ha il gioco aperto
create table public.bazar_seen (
  user_id uuid primary key references auth.users(id) on delete cascade,
  seen_at timestamptz not null default now(),
  busy boolean not null default false
);
alter table public.bazar_seen enable row level security;
revoke all on public.bazar_seen from anon, authenticated;

-- la modalità della stanza, per mostrarla a chi viene invitato
alter table public.bazar_rooms add column mode text not null default 'classic' check (mode in ('classic', 'destiny'));

create function public.bazar_add_friend(p_nick text) returns text
language plpgsql security definer set search_path = public
as $$
declare me uuid := auth.uid(); target uuid;
begin
  if me is null then raise exception 'no_account'; end if;
  select id into target from public.profiles where nickname_lower = lower(btrim(p_nick));
  if target is null then return 'no_user'; end if;
  if target = me then return 'self'; end if;
  if exists (select 1 from public.bazar_friends where accepted and
             ((from_id = me and to_id = target) or (from_id = target and to_id = me))) then return 'already'; end if;
  -- se me l'aveva già chiesta l'altro, diventa subito amicizia
  update public.bazar_friends set accepted = true where from_id = target and to_id = me;
  if found then return 'friends'; end if;
  if (select count(*) from public.bazar_friends where from_id = me or (to_id = me and accepted)) >= 50
     or (select count(*) from public.bazar_friends where to_id = target and not accepted) >= 20
  then return 'limit'; end if;
  insert into public.bazar_friends (from_id, to_id) values (me, target) on conflict do nothing;
  return 'sent';
end;
$$;

create function public.bazar_accept_friend(p_nick text) returns void
language sql security definer set search_path = public
as $$
  update public.bazar_friends set accepted = true
  where to_id = auth.uid()
    and from_id = (select id from public.profiles where nickname_lower = lower(btrim(p_nick)))
$$;

-- rifiuta una richiesta, ritira la propria o toglie un amico
create function public.bazar_remove_friend(p_nick text) returns void
language sql security definer set search_path = public
as $$
  delete from public.bazar_friends f
  using public.profiles p
  where p.nickname_lower = lower(btrim(p_nick))
    and ((f.from_id = auth.uid() and f.to_id = p.id) or (f.to_id = auth.uid() and f.from_id = p.id))
$$;

-- segnala che sono online e restituisce amici, richieste e inviti in stanza
create function public.bazar_friends_state(p_busy boolean default false) returns jsonb
language plpgsql security definer set search_path = public
as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'no_account'; end if;
  insert into public.bazar_seen (user_id, seen_at, busy) values (me, now(), coalesce(p_busy, false))
  on conflict (user_id) do update set seen_at = excluded.seen_at, busy = excluded.busy;
  return jsonb_build_object(
    'friends', coalesce((
      select jsonb_agg(jsonb_build_object(
        'nick', p.nickname,
        'wins', coalesce(g.score, 0),
        'state', case when s.seen_at is null or s.seen_at < now() - interval '35 seconds' then 'off'
                      when s.busy then 'play' else 'on' end))
      from public.bazar_friends f
      join public.profiles p on p.id = case when f.from_id = me then f.to_id else f.from_id end
      left join public.bazar_seen s on s.user_id = p.id
      left join public.game_progress g on g.user_id = p.id and g.game = 'bazar-creature'
      where f.accepted and (f.from_id = me or f.to_id = me)), '[]'::jsonb),
    'requests', coalesce((
      select jsonb_agg(p.nickname order by f.created_at)
      from public.bazar_friends f join public.profiles p on p.id = f.from_id
      where f.to_id = me and not f.accepted), '[]'::jsonb),
    'sent', coalesce((
      select jsonb_agg(p.nickname order by f.created_at)
      from public.bazar_friends f join public.profiles p on p.id = f.to_id
      where f.from_id = me and not f.accepted), '[]'::jsonb),
    'invites', coalesce((
      select jsonb_agg(jsonb_build_object('code', r.code, 'name', r.name, 'host', r.host_name, 'mode', r.mode) order by r.created_at desc)
      from public.bazar_rooms r
      where r.invited_id = me and r.status = 'waiting' and r.created_at > now() - interval '24 hours'), '[]'::jsonb));
end;
$$;

-- invito di un amico nella propria stanza, con la modalità scelta
create function public.bazar_invite_friend(p_code text, p_key uuid, p_nick text, p_mode text) returns text
language plpgsql security definer set search_path = public
as $$
begin
  update public.bazar_rooms set mode = case when p_mode = 'destiny' then 'destiny' else 'classic' end
  where code = p_code and host_key = p_key and status = 'waiting';
  return public.bazar_invite(p_code, p_key, p_nick);
end;
$$;

revoke execute on function public.bazar_add_friend(text) from public, anon;
revoke execute on function public.bazar_accept_friend(text) from public, anon;
revoke execute on function public.bazar_remove_friend(text) from public, anon;
revoke execute on function public.bazar_friends_state(boolean) from public, anon;
revoke execute on function public.bazar_invite_friend(text, uuid, text, text) from public, anon;
grant execute on function public.bazar_add_friend(text) to authenticated;
grant execute on function public.bazar_accept_friend(text) to authenticated;
grant execute on function public.bazar_remove_friend(text) to authenticated;
grant execute on function public.bazar_friends_state(boolean) to authenticated;
grant execute on function public.bazar_invite_friend(text, uuid, text, text) to authenticated;
