-- Bazar delle Creature: stanze per le sfide tra amici.
-- La tabella non è leggibile né scrivibile direttamente: si passa solo dalle
-- funzioni qui sotto. Chi ha il codice di una stanza può vederla e rispondere;
-- solo chi ha la chiave (o l'account che l'ha creata) può invitare o eliminarla.
-- Le stanze scadono dopo 24 ore.

create table public.bazar_rooms (
  code text primary key,
  name text not null,
  host_key uuid not null default gen_random_uuid(),
  host_id uuid references auth.users(id) on delete cascade,
  host_name text not null,
  invited_id uuid references auth.users(id) on delete cascade,
  guest_name text,
  status text not null default 'waiting' check (status in ('waiting', 'accepted', 'declined')),
  created_at timestamptz not null default now()
);
create index bazar_rooms_host on public.bazar_rooms (host_id);
create index bazar_rooms_invited on public.bazar_rooms (invited_id);
alter table public.bazar_rooms enable row level security;
revoke all on public.bazar_rooms from anon, authenticated;

-- filtro dei nomi (italiano, inglese, francese): non è completo
create function public.bazar_clean(t text) returns boolean
language sql immutable
as $$
  select translate(lower(t), '013457@$àâéèêëîïôùûç', 'oieastasaaeeeeiiouuc') !~
    '(cazz|merd|stronz|puttan|troia|vaffan|coglion|minchi|negr[oi]|froci|ricchion|stupr|porn|fuck|shit|bitch|cunt|nigg|fagg|rape|whore|slut|dick|pussy|putain|salope|encul|connard|connasse|nique|bite|viol(er|eur)|pede)'
$$;

-- nome di chi chiama: il nickname dell'account, o quello proposto da un ospite
create function public.bazar_name(p_guest text) returns text
language sql stable security definer set search_path = public
as $$
  select coalesce(
    (select nickname from public.profiles where id = auth.uid()),
    case when p_guest ~ '^Player_[0-9]{4}$' then p_guest else 'Player' end)
$$;
revoke execute on function public.bazar_name(text) from public, anon, authenticated;

create function public.bazar_create_room(p_code text, p_name text, p_guest text default null) returns uuid
language plpgsql security definer set search_path = public
as $$
declare n text := btrim(coalesce(p_name, '')); k uuid;
begin
  delete from public.bazar_rooms where created_at < now() - interval '24 hours';
  if p_code is null or p_code !~ '^[A-Z0-9]{8}$' then raise exception 'bad_code'; end if;
  if char_length(n) < 2 or char_length(n) > 24 or n ~ '[<>&"]' or not public.bazar_clean(n) then raise exception 'bad_name'; end if;
  if (select count(*) from public.bazar_rooms) >= 2000
     or (auth.uid() is not null and (select count(*) from public.bazar_rooms where host_id = auth.uid()) >= 5)
  then raise exception 'limit'; end if;
  insert into public.bazar_rooms (code, name, host_id, host_name)
  values (p_code, n, auth.uid(), public.bazar_name(p_guest))
  returning host_key into k;
  return k;
end;
$$;

create function public.bazar_invite(p_code text, p_key uuid, p_nick text) returns text
language plpgsql security definer set search_path = public
as $$
declare target uuid;
begin
  select id into target from public.profiles where nickname_lower = lower(btrim(p_nick));
  if target is null then return 'no_user'; end if;
  if target = auth.uid() then return 'self'; end if;
  -- al massimo 5 inviti in attesa per la stessa persona
  if (select count(*) from public.bazar_rooms where invited_id = target and status = 'waiting'
      and created_at > now() - interval '24 hours') >= 5 then return 'limit'; end if;
  update public.bazar_rooms set invited_id = target
  where code = p_code and host_key = p_key and status = 'waiting';
  if not found then return 'gone'; end if;
  return 'ok';
end;
$$;

create function public.bazar_rooms_info(p_codes text[])
returns table(code text, name text, host_name text, invited_name text, guest_name text, status text)
language sql stable security definer set search_path = public
as $$
  select r.code, r.name, r.host_name, p.nickname, r.guest_name, r.status
  from public.bazar_rooms r left join public.profiles p on p.id = r.invited_id
  where r.code = any(p_codes[1:20]) and r.created_at > now() - interval '24 hours'
$$;

-- le stanze del proprio account: create o ricevute come invito
create function public.bazar_my_rooms()
returns table(code text, name text, host_name text, invited_name text, guest_name text, status text, mine boolean, host_key uuid)
language sql stable security definer set search_path = public
as $$
  select r.code, r.name, r.host_name, p.nickname, r.guest_name, r.status,
         r.host_id is not distinct from auth.uid(),
         case when r.host_id = auth.uid() then r.host_key end
  from public.bazar_rooms r left join public.profiles p on p.id = r.invited_id
  where auth.uid() is not null and (r.host_id = auth.uid() or r.invited_id = auth.uid())
    and r.created_at > now() - interval '24 hours'
  order by r.created_at desc
$$;

create function public.bazar_respond(p_code text, p_accept boolean, p_guest text default null) returns boolean
language plpgsql security definer set search_path = public
as $$
begin
  update public.bazar_rooms
  set status = case when p_accept then 'accepted' else 'declined' end,
      guest_name = public.bazar_name(p_guest)
  where code = p_code and status = 'waiting'
    and created_at > now() - interval '24 hours'
    and (invited_id is null or invited_id = auth.uid())
    and (host_id is null or host_id is distinct from auth.uid());
  return found;
end;
$$;

create function public.bazar_delete_room(p_code text, p_key uuid) returns void
language sql security definer set search_path = public
as $$
  delete from public.bazar_rooms where code = p_code and host_key = p_key
$$;

grant execute on function public.bazar_create_room(text, text, text) to anon, authenticated;
grant execute on function public.bazar_invite(text, uuid, text) to anon, authenticated;
grant execute on function public.bazar_rooms_info(text[]) to anon, authenticated;
grant execute on function public.bazar_my_rooms() to authenticated;
grant execute on function public.bazar_respond(text, boolean, text) to anon, authenticated;
grant execute on function public.bazar_delete_room(text, uuid) to anon, authenticated;
