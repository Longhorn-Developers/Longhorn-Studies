-- Added bookmarking feature for users. 
--  * All spots (parent or child) can be saved
--  * All bookmarks are public for now with post mvp social features (friends/blocking/public and private accounts) coming later

create table public.bookmarks (
  user_id    uuid        not null default auth.uid(),
  spot_id    uuid        not null,
  created_at timestamptz not null default now(),
  -- user bookmarks must be singular to each spot!
  constraint bookmarks_pkey primary key (user_id, spot_id),
  -- user account deletions delete bookmarks
  constraint bookmarks_user_id_fkey foreign key (user_id)
    references public.profiles (id) on update cascade on delete cascade,
  constraint bookmarks_spot_id_fkey foreign key (spot_id)
    references public.spots (id) on update cascade on delete cascade
);

comment on table public.bookmarks is 'spots students have saved (visible to all signed-in students for now)';

-- fast location of spot bookmarks for spot deletion
create index bookmarks_spot_id_idx on public.bookmarks (spot_id);

alter table public.bookmarks enable row level security;

create policy bookmarks_read on public.bookmarks
  for select to authenticated
  using (true);

create policy bookmarks_insert_own on public.bookmarks
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy bookmarks_delete_own on public.bookmarks
  for delete to authenticated
  using ((select auth.uid()) = user_id);

-- user perms: can read all, add to your own bookmarks and remove only your own bookmarks
revoke all on table public.bookmarks from anon, authenticated;
grant all on table public.bookmarks to service_role;
grant select, delete on table public.bookmarks to authenticated;
grant insert (user_id, spot_id) on table public.bookmarks to authenticated;