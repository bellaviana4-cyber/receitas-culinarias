-- Private recipe notebook: each row belongs to the signed-in user.
create table if not exists public.recipes (
 owner_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
 recipe_id bigint not null check (recipe_id > 0 and recipe_id <= 9007199254740991),
 data jsonb not null check (jsonb_typeof(data) = 'object'),
 updated_at timestamptz not null default now(),
 primary key (owner_id, recipe_id)
);
alter table public.recipes enable row level security;
revoke all on public.recipes from anon;
grant select, insert, update, delete on public.recipes to authenticated;
create policy "read own recipes" on public.recipes for select to authenticated using ((select auth.uid()) = owner_id);
create policy "insert own recipes" on public.recipes for insert to authenticated with check ((select auth.uid()) = owner_id);
create policy "update own recipes" on public.recipes for update to authenticated using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);
create policy "delete own recipes" on public.recipes for delete to authenticated using ((select auth.uid()) = owner_id);
create table public.recipe_search_quota (
 owner_id uuid not null references auth.users(id) on delete cascade,
 day date not null,
 requests integer not null,
 primary key(owner_id,day)
);
alter table public.recipe_search_quota enable row level security;
revoke all on public.recipe_search_quota from anon, authenticated;
create or replace function public.consume_recipe_search()
returns boolean language plpgsql security definer set search_path = '' as $$
declare n integer;
begin
 if auth.uid() is null then return false; end if;
 insert into public.recipe_search_quota(owner_id,day,requests)
 values(auth.uid(),current_date,1)
 on conflict(owner_id,day) do update set requests=public.recipe_search_quota.requests+1
 where public.recipe_search_quota.requests < 30
 returning requests into n;
 return n is not null;
end;
$$;
revoke all on function public.consume_recipe_search() from public, anon;
grant execute on function public.consume_recipe_search() to authenticated;
