-- Automatically deletes images in buckets when rows containing them are deleted, covering:
-- * review photos when review is deleted (by its author, an admin, or with its spot)
-- * every photo in a user's folder (avatars and review photos) when their account is deleted
--
-- Storage API can't delete images with SQL so pg_net requests handle deletion in the background
-- once delete has gone through. Failures are not retried so stale data is possible.
-- * depends on two Vault secrets in the supa dashboard:
--   1) project_url            https://<project ref>.supabase.co
--   2) storage_cleanup_key    a secret API key made just for this
-- * without those secrets, local and preview database cleanup is skipped with a warning

create extension if not exists pg_net with schema extensions;

-- creates a file path for use in a URL (with /s between folders)
create or replace function private.url_encode_path(path text)
  returns text
  language sql
  immutable
  set search_path = ''
as $$
  select coalesce(string_agg(
           case when ch ~ '[A-Za-z0-9._~/-]' then ch
                else regexp_replace(upper(encode(convert_to(ch, 'UTF8'), 'hex')), '(..)', '%\1', 'g')
           end, '' order by i), '')
    from unnest(string_to_array(path, null)) with ordinality as t (ch, i);
$$;

-- function for requesting image deletion from a bucket
-- * never errors so review/account deletion always succeed
create or replace function private.delete_storage_files(bucket text, paths text[])
  returns void
  language plpgsql
  security definer
  set search_path = ''
as $$
declare
  project_url text;
  api_key     text;
  path        text;
begin
  if coalesce(cardinality(paths), 0) = 0 then
    return;
  end if;

  select decrypted_secret into project_url from vault.decrypted_secrets where name = 'project_url';
  select decrypted_secret into api_key from vault.decrypted_secrets where name = 'storage_cleanup_key';
  if project_url is null or api_key is null then
    raise warning 'Storage cleanup skipped: add the project_url and storage_cleanup_key secrets in Vault.';
    return;
  end if;

  foreach path in array paths loop
    perform net.http_delete(
      url     := rtrim(project_url, '/') || '/storage/v1/object/' || bucket || '/' || private.url_encode_path(path),
      -- New secret keys (sb_secret_...) MUST go in the api key header; a legacy service_role key (a JWT, starting with eyJ) also needs the Auth header
      headers := jsonb_build_object('apikey', api_key)
                 || case when api_key like 'eyJ%'
                         then jsonb_build_object('Authorization', 'Bearer ' || api_key)
                         else '{}'::jsonb
                    end
    );
  end loop;
exception when others then
  raise warning 'Storage cleanup failed: %', sqlerrm;
end;
$$;

-- ensure only the cleanup triggers can call delete image function
revoke execute on function private.delete_storage_files(text, text[]) from public, anon, authenticated;

-- function for deleting review photos on review deletion
create or replace function private.delete_review_photos()
  returns trigger
  language plpgsql
  security definer
  set search_path = ''
as $$
begin
  perform private.delete_storage_files('review_photos', old.photo_paths);
  return null;
end;
$$;

create trigger reviews_delete_photos
  after delete on public.reviews
  for each row execute function private.delete_review_photos();

-- deletes all photos in user's folder on account deletion 
create or replace function private.delete_user_files()
  returns trigger
  language plpgsql
  security definer
  set search_path = ''
as $$
declare
  bucket text;
  paths  text[];
begin
  foreach bucket in array array['user_avatars', 'review_photos'] loop
    select array_agg(o.name)
      into paths
      from storage.objects o
     where o.bucket_id = bucket
       and (storage.foldername(o.name))[1] = old.id::text;

    perform private.delete_storage_files(bucket, paths);
  end loop;
  return null;
exception when others then
  raise warning 'Storage cleanup failed: %', sqlerrm;
  return null;
end;
$$;

create trigger users_delete_files
  after delete on auth.users
  for each row execute function private.delete_user_files();