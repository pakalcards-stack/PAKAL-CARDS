-- Run once in Supabase SQL Editor. Existing routes are not deleted.
create table if not exists public.route_details (
 route_id uuid primary key references public.routes(id) on delete cascade,
 location text, arrival text, difficulty text, duration text, distance text,
 accessibility text, equipment text, notes text, map_url text
);
alter table public.route_details enable row level security;
revoke all on public.route_details from anon, authenticated;
grant select on public.route_details to authenticated;
grant insert,update,delete on public.route_details to authenticated;
drop policy if exists "members read route details" on public.route_details;
create policy "members read route details" on public.route_details for select to authenticated using (auth.uid() is not null and exists (select 1 from public.routes r where r.id=route_id and r.active=true));
drop policy if exists "admins insert route details" on public.route_details;
create policy "admins insert route details" on public.route_details for insert to authenticated with check (public.is_admin());
drop policy if exists "admins update route details" on public.route_details;
create policy "admins update route details" on public.route_details for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "admins delete route details" on public.route_details;
create policy "admins delete route details" on public.route_details for delete to authenticated using (public.is_admin());
-- Public route summaries remain publicly readable as before.
-- Fill route_details rows for routes that have verified information.
