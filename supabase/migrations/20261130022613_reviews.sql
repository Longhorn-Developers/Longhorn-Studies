-- Reviews functionality!
-- * capped at one per student per spot right now (although users can delete a review and write a new one)
-- * all spots (parent or child) can be reviewed
-- * bad reviews are deleted by admins manually right now (pending future censorship checks both in front/back-end)
-- * ratings from from 1-5 stars with half stars allowed
-- * reviews are capped at 3 photo uploads

create table public.reviews (
  id          uuid         not null default gen_random_uuid(),
  spot_id     uuid         not null,
  user_id     uuid         not null default auth.uid(),
  rating      numeric(2,1) not null,
  body        text,
  photo_paths text[]       not null default '{}',
  created_at  timestamptz  not null default now(),
  constraint reviews_pkey primary key (id),
  -- deleting a spot/account deletes all its reviews
  constraint reviews_spot_id_fkey foreign key (spot_id)
    references public.spots (id) on update cascade on delete cascade,
  constraint reviews_user_id_fkey foreign key (user_id)
    references public.profiles (id) on update cascade on delete cascade,
  -- one review per student per spot constraint!
  constraint reviews_one_per_spot unique (spot_id, user_id),
  -- allowable ratings constraint
  constraint reviews_rating_check check (rating in (1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5)),
  -- review text left empty (null) rather than blank
  constraint reviews_body_check check (char_length(body) between 1 and 500),
  -- review_photos bucket photo cap
  constraint reviews_photo_paths_check check (cardinality(photo_paths) <= 3)
);

comment on table public.reviews is 'star ratings with optional text/photos, one per student per spot';

-- quick location of a user's reviews
create index reviews_user_id_idx on public.reviews (user_id);

alter table public.reviews enable row level security;

create policy reviews_read on public.reviews
  for select to authenticated
  using (true);

create policy reviews_insert_own on public.reviews
  for insert to authenticated
  with check (
    (select auth.uid()) = user_id
    -- Every photo must be in the author's own folder: <user id>/<file name>.<jpg|jpeg|png|webp>
    and not exists (
      select 1
        from unnest(photo_paths) as path
       where path !~* ('^' || user_id::text || '/[a-z0-9_-]{1,100}\.(jpe?g|png|webp)$')
    )
  );

create policy reviews_delete_own on public.reviews
  for delete to authenticated
  using ((select auth.uid()) = user_id);

-- users can read all reviews and only post and delete their own reviews. NO editing reviews for now.
revoke all on table public.reviews from anon, authenticated;
grant all on table public.reviews to service_role;
grant select, delete on table public.reviews to authenticated;
grant insert (spot_id, user_id, rating, body, photo_paths) on table public.reviews to authenticated;


-- adds average rating and review count to each spot. 
-- * kept up to date by below triggers
-- * parent spots include ratings for their child spots.
alter table public.spots
  add column rating_avg numeric(3,2),
  add column review_count integer not null default 0,
  add constraint spots_rating_avg_check check (rating_avg between 1 and 5),
  add constraint spots_review_count_check check (review_count >= 0),
  -- NULL avg check
  add constraint spots_rating_matches_count check ((review_count = 0) = (rating_avg is null));

comment on column public.spots.rating_avg is 'average review rating (parents include their child spots); set automatically';
comment on column public.spots.review_count is 'number of reviews (parents include their child spots); set automatically';

-- function for calculating review rating avg and review count
create or replace function private.refresh_spot_ratings(targets uuid[])
  returns void
  language plpgsql
  set search_path = ''
as $$
begin
  -- lock the spot, perform the update, unlock it (provides atomicity of review updates)
  perform 1 from public.spots where id = any (targets) order by id for update;

  update public.spots s
     set rating_avg   = r.average,
         review_count = r.total
    from (select t.id,
                 round(avg(rv.rating), 2) as average,
                 count(rv.id)::integer    as total
            from unnest(targets) as t (id)
            left join public.spots c   on c.id = t.id or c.parent_spot_id = t.id
            left join public.reviews rv on rv.spot_id = c.id
           group by t.id) r
   where s.id = r.id
     -- don't update a spot if avg and count didn't change
     and (s.rating_avg is distinct from r.average or s.review_count <> r.total);
end;
$$;

-- function for updating spot and spot's parent on review addition/removal
create or replace function private.update_spot_rating()
  returns trigger
  language plpgsql
  security definer
  set search_path = ''
as $$
declare
  targets uuid[];
begin
  select array_agg(distinct x)
    into targets
    from public.spots s,
         unnest(array[s.id, s.parent_spot_id]) as x
   where s.id in (old.spot_id, new.spot_id)
     and x is not null;

  if targets is not null then
    perform private.refresh_spot_ratings(targets);
  end if;
  return null;
end;
$$;

-- trigger for starting update functions on review addition
create trigger reviews_update_spot_rating
  after insert or delete or update of rating, spot_id on public.reviews
  for each row execute function private.update_spot_rating();


-- function for updating a parent spot rating if children change (are added/removed or have their reviews changed)
create or replace function private.update_parent_rating()
  returns trigger
  language plpgsql
  security definer
  set search_path = ''
as $$
declare
  targets uuid[];
begin
  if tg_op = 'UPDATE' and old.parent_spot_id is not distinct from new.parent_spot_id then
    return null;
  end if;

  select array_agg(distinct x)
    into targets
    from unnest(array[old.parent_spot_id, new.parent_spot_id]) as x
   where x is not null;

  if targets is not null then
    perform private.refresh_spot_ratings(targets);
  end if;
  return null;
end;
$$;

create trigger spots_update_parent_rating
  after delete or update of parent_spot_id on public.spots
  for each row execute function private.update_parent_rating();


-- review photos bucket access rules (bucket itself will be created in dashboard manually)
-- * users can upload/delete only in their own folder
-- * reviews can only be deleted, not edited
create policy review_photos_select_own on storage.objects
  for select to authenticated
  using (bucket_id = 'review_photos' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy review_photos_insert_own on storage.objects
  for insert to authenticated
  with check (bucket_id = 'review_photos' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy review_photos_delete_own on storage.objects
  for delete to authenticated
  using (bucket_id = 'review_photos' and (storage.foldername(name))[1] = (select auth.uid())::text);