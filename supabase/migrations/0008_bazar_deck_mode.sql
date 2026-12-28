-- la modalità Mazzo anche nelle stanze tra amici
alter table public.bazar_rooms drop constraint if exists bazar_rooms_mode_check;
alter table public.bazar_rooms add constraint bazar_rooms_mode_check check (mode in ('classic', 'destiny', 'deck'));

create or replace function public.bazar_invite_friend(p_code text, p_key uuid, p_nick text, p_mode text) returns text
language plpgsql security definer set search_path = public
as $$
begin
  update public.bazar_rooms set mode = case when p_mode in ('destiny', 'deck') then p_mode else 'classic' end
  where code = p_code and host_key = p_key and status = 'waiting';
  return public.bazar_invite(p_code, p_key, p_nick);
end;
$$;
