-- Дигитални наръчници за гости (Airbnb / апартаменти)
--
-- Публична страница: guide.html?g=<slug>
-- Панел на домакина: host.html (вход през login.html)
-- Админ: admin.html → таб „Наръчници“
--
-- Съдържанието на страницата стои в guides.content (jsonb, текстовете са
-- {bg, en}). Никой не чете таблиците директно — всичко минава през
-- функциите отдолу. Линкът към календара на Airbnb (ical_url) съдържа таен
-- токен, затова не се връща на публичната страница; заетите дати ги чете
-- edge функцията guide-calendar.

create table if not exists public.guides (
  id           uuid primary key default gen_random_uuid(),
  slug         text not null unique check (slug ~ '^[a-z0-9][a-z0-9-]{1,58}[a-z0-9]$'),
  owner_id     uuid references auth.users (id) on delete set null,
  title        text not null default '',
  content      jsonb not null default '{}'::jsonb,
  ical_url     text,
  is_published boolean not null default false,
  is_demo      boolean not null default false,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create index if not exists guides_owner_idx on public.guides (owner_id);

create table if not exists public.guide_reviews (
  id          bigint generated always as identity primary key,
  guide_id    uuid not null references public.guides (id) on delete cascade,
  created_at  timestamptz not null default now(),
  rating      smallint check (rating between 1 and 5),
  guest_name  text not null,
  comment     text not null,
  improvement text,
  lang        text,
  is_read     boolean not null default false
);

create index if not exists guide_reviews_guide_idx on public.guide_reviews (guide_id, created_at desc);

alter table public.guides enable row level security;
alter table public.guide_reviews enable row level security;
-- Без политики: anon/authenticated нямат директен достъп.
grant all on public.guides to service_role;
grant all on public.guide_reviews to service_role;
grant usage, select on all sequences in schema public to service_role;

-- Право да редактира: собственикът или админ на сайта
create or replace function public.guide_is_editor(p_guide_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select public.is_app_admin()
      or exists (select 1 from public.guides g
                 where g.id = p_guide_id and g.owner_id = auth.uid());
$$;

revoke all on function public.guide_is_editor(uuid) from public;
grant execute on function public.guide_is_editor(uuid) to authenticated;

-- Публично: съдържанието на наръчника (без ical_url)
create or replace function public.get_guide(p_slug text)
returns jsonb
language sql
stable
security definer
set search_path = public
as $$
  select jsonb_build_object(
           'id', g.id,
           'slug', g.slug,
           'title', g.title,
           'content', g.content,
           'has_calendar', coalesce(g.ical_url, '') <> '',
           'is_published', g.is_published
         )
  from public.guides g
  where g.slug = lower(trim(p_slug))
    and (g.is_published or public.guide_is_editor(g.id));
$$;

revoke all on function public.get_guide(text) from public;
grant execute on function public.get_guide(text) to anon, authenticated;

-- Публично: отзив от гост
create or replace function public.submit_guide_review(
  p_slug text,
  p_rating int,
  p_name text,
  p_comment text,
  p_improvement text default null,
  p_lang text default null
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_guide uuid;
  v_recent int;
begin
  select id into v_guide from public.guides
   where slug = lower(trim(p_slug)) and is_published;
  if v_guide is null then
    raise exception 'Наръчникът не е намерен';
  end if;
  if length(trim(coalesce(p_name, ''))) < 2 or length(trim(coalesce(p_comment, ''))) < 5 then
    raise exception 'Липсва име или коментар';
  end if;
  if p_rating is not null and (p_rating < 1 or p_rating > 5) then
    raise exception 'Невалидна оценка';
  end if;

  -- Груба защита от спам: до 30 отзива на час за един наръчник
  select count(*) into v_recent from public.guide_reviews
   where guide_id = v_guide and created_at > now() - interval '1 hour';
  if v_recent >= 30 then
    raise exception 'Твърде много отзиви. Опитайте по-късно.';
  end if;

  insert into public.guide_reviews (guide_id, rating, guest_name, comment, improvement, lang)
  values (v_guide, p_rating, left(trim(p_name), 120), left(trim(p_comment), 3000),
          nullif(left(trim(coalesce(p_improvement, '')), 3000), ''), left(p_lang, 5));
end;
$$;

revoke all on function public.submit_guide_review(text, int, text, text, text, text) from public;
grant execute on function public.submit_guide_review(text, int, text, text, text, text) to anon, authenticated;

-- Домакин: неговите наръчници (админът вижда всички)
create or replace function public.get_my_guides()
returns table (
  id uuid,
  slug text,
  title text,
  is_published boolean,
  is_demo boolean,
  updated_at timestamptz,
  reviews_total bigint,
  reviews_unread bigint,
  rating_avg numeric
)
language sql
stable
security definer
set search_path = public
as $$
  select g.id, g.slug, g.title, g.is_published, g.is_demo, g.updated_at,
         count(r.id),
         count(r.id) filter (where not r.is_read),
         round(avg(r.rating), 2)
  from public.guides g
  left join public.guide_reviews r on r.guide_id = g.id
  where g.owner_id = auth.uid()
  group by g.id
  order by g.created_at;
$$;

revoke all on function public.get_my_guides() from public;
grant execute on function public.get_my_guides() to authenticated;

-- Редактор: целият наръчник, включително ical_url
create or replace function public.get_guide_for_edit(p_id uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  v jsonb;
begin
  if not public.guide_is_editor(p_id) then
    raise exception 'Нямате достъп до този наръчник';
  end if;
  select jsonb_build_object(
           'id', g.id, 'slug', g.slug, 'title', g.title, 'content', g.content,
           'ical_url', coalesce(g.ical_url, ''), 'is_published', g.is_published,
           'updated_at', g.updated_at
         ) into v
  from public.guides g where g.id = p_id;
  return v;
end;
$$;

revoke all on function public.get_guide_for_edit(uuid) from public;
grant execute on function public.get_guide_for_edit(uuid) to authenticated;

-- Редактор: запис. p_expected_updated_at пази от презаписване на по-нова версия
-- (напр. домакинът и админът редактират едновременно).
create or replace function public.save_guide(
  p_id uuid,
  p_title text,
  p_content jsonb,
  p_ical_url text,
  p_expected_updated_at timestamptz default null
)
returns timestamptz
language plpgsql
security definer
set search_path = public
as $$
declare
  v_current timestamptz;
  v_ical text := nullif(trim(coalesce(p_ical_url, '')), '');
  v_now timestamptz := now();
begin
  if not public.guide_is_editor(p_id) then
    raise exception 'Нямате достъп до този наръчник';
  end if;
  if jsonb_typeof(p_content) <> 'object' then
    raise exception 'Невалидно съдържание';
  end if;
  if pg_column_size(p_content) > 400000 then
    raise exception 'Съдържанието е твърде голямо';
  end if;
  if v_ical is not null and v_ical !~* '^https://[^\s]+$' then
    raise exception 'Линкът към календара трябва да започва с https://';
  end if;

  select updated_at into v_current from public.guides where id = p_id for update;
  if p_expected_updated_at is not null and v_current > p_expected_updated_at + interval '1 millisecond' then
    raise exception 'Наръчникът е променен от друго място. Презаредете страницата.';
  end if;

  update public.guides
     set title = left(trim(coalesce(p_title, '')), 200),
         content = p_content,
         ical_url = left(v_ical, 1000),
         updated_at = v_now
   where id = p_id;
  return v_now;
end;
$$;

revoke all on function public.save_guide(uuid, text, jsonb, text, timestamptz) from public;
grant execute on function public.save_guide(uuid, text, jsonb, text, timestamptz) to authenticated;

-- Редактор: отзиви
create or replace function public.get_guide_reviews(p_id uuid)
returns setof public.guide_reviews
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if not public.guide_is_editor(p_id) then
    raise exception 'Нямате достъп до този наръчник';
  end if;
  return query
  select * from public.guide_reviews where guide_id = p_id
  order by created_at desc limit 1000;
end;
$$;

revoke all on function public.get_guide_reviews(uuid) from public;
grant execute on function public.get_guide_reviews(uuid) to authenticated;

create or replace function public.mark_guide_reviews_read(p_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.guide_is_editor(p_id) then
    raise exception 'Нямате достъп до този наръчник';
  end if;
  update public.guide_reviews set is_read = true where guide_id = p_id and not is_read;
end;
$$;

revoke all on function public.mark_guide_reviews_read(uuid) from public;
grant execute on function public.mark_guide_reviews_read(uuid) to authenticated;

create or replace function public.delete_guide_review(p_review_id bigint)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_guide uuid;
begin
  select guide_id into v_guide from public.guide_reviews where id = p_review_id;
  if v_guide is null or not public.guide_is_editor(v_guide) then
    raise exception 'Нямате достъп до този отзив';
  end if;
  delete from public.guide_reviews where id = p_review_id;
end;
$$;

revoke all on function public.delete_guide_review(bigint) from public;
grant execute on function public.delete_guide_review(bigint) to authenticated;

-- Вход: накъде да прати потребителя (визитка или наръчник)
create or replace function public.my_account_kind()
returns jsonb
language sql
stable
security definer
set search_path = public
as $$
  select jsonb_build_object(
    'has_profile', exists (select 1 from public.profiles where user_id = auth.uid()),
    'has_guides',  exists (select 1 from public.guides where owner_id = auth.uid())
  );
$$;

revoke all on function public.my_account_kind() from public;
grant execute on function public.my_account_kind() to authenticated;

-- Админ: всички наръчници
create or replace function public.admin_list_guides()
returns table (
  id uuid,
  slug text,
  title text,
  owner_email text,
  is_published boolean,
  is_demo boolean,
  has_calendar boolean,
  created_at timestamptz,
  updated_at timestamptz,
  reviews_total bigint,
  reviews_unread bigint,
  rating_avg numeric
)
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if not public.is_app_admin() then
    return;
  end if;
  return query
  select g.id, g.slug, g.title, u.email::text, g.is_published, g.is_demo,
         coalesce(g.ical_url, '') <> '', g.created_at, g.updated_at,
         count(r.id), count(r.id) filter (where not r.is_read), round(avg(r.rating), 2)
  from public.guides g
  left join auth.users u on u.id = g.owner_id
  left join public.guide_reviews r on r.guide_id = g.id
  group by g.id, u.email
  order by g.is_demo desc, g.created_at desc;
end;
$$;

revoke all on function public.admin_list_guides() from public;
grant execute on function public.admin_list_guides() to authenticated;

create or replace function public.admin_set_guide_published(p_id uuid, p_published boolean)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_app_admin() then
    raise exception 'Нямате достъп';
  end if;
  update public.guides set is_published = p_published, updated_at = now() where id = p_id;
end;
$$;

revoke all on function public.admin_set_guide_published(uuid, boolean) from public;
grant execute on function public.admin_set_guide_published(uuid, boolean) to authenticated;

-- Админ: нов наръчник. Съдържанието се копира от шаблон (по подразбиране demo).
-- p_owner_id идва от edge функцията guide-admin, която създава акаунта на домакина.
create or replace function public.admin_create_guide(
  p_slug text,
  p_title text,
  p_owner_id uuid default null,
  p_template_slug text default 'demo'
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_id uuid;
  v_content jsonb;
  v_ical text;
begin
  if not (public.is_app_admin() or coalesce(auth.role(), '') = 'service_role') then
    raise exception 'Нямате достъп';
  end if;
  select content, ical_url into v_content, v_ical
    from public.guides where slug = coalesce(nullif(trim(p_template_slug), ''), 'demo');

  insert into public.guides (slug, title, owner_id, content, is_published)
  values (lower(trim(p_slug)), left(trim(coalesce(p_title, '')), 200), p_owner_id,
          coalesce(v_content, '{}'::jsonb), false)
  returning id into v_id;
  return v_id;
exception
  when unique_violation then
    raise exception 'Адресът „%“ вече е зает', p_slug;
  when check_violation then
    raise exception 'Адресът може да съдържа само малки латински букви, цифри и тире (3–60 знака)';
end;
$$;

revoke all on function public.admin_create_guide(text, text, uuid, text) from public;
grant execute on function public.admin_create_guide(text, text, uuid, text) to authenticated, service_role;

-- Админ: смяна на собственика по имейл (акаунтът трябва да съществува)
create or replace function public.admin_set_guide_owner(p_id uuid, p_email text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user uuid;
begin
  if not public.is_app_admin() then
    raise exception 'Нямате достъп';
  end if;
  if coalesce(trim(p_email), '') = '' then
    update public.guides set owner_id = null where id = p_id;
    return;
  end if;
  select id into v_user from auth.users where lower(email) = lower(trim(p_email));
  if v_user is null then
    raise exception 'Няма акаунт с имейл %', p_email;
  end if;
  update public.guides set owner_id = v_user, updated_at = now() where id = p_id;
end;
$$;

revoke all on function public.admin_set_guide_owner(uuid, text) from public;
grant execute on function public.admin_set_guide_owner(uuid, text) to authenticated;

create or replace function public.admin_delete_guide(p_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_app_admin() then
    raise exception 'Нямате достъп';
  end if;
  if exists (select 1 from public.guides where id = p_id and is_demo) then
    raise exception 'Демо наръчникът не може да се изтрие';
  end if;
  delete from public.guides where id = p_id;
end;
$$;

revoke all on function public.admin_delete_guide(uuid) from public;
grant execute on function public.admin_delete_guide(uuid) to authenticated;

-- За edge функцията guide-admin: id на акаунт по имейл
create or replace function public.guide_user_id_by_email(p_email text)
returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select id from auth.users where lower(email) = lower(trim(p_email)) limit 1;
$$;

revoke all on function public.guide_user_id_by_email(text) from public, anon, authenticated;
grant execute on function public.guide_user_id_by_email(text) to service_role;

-- За edge функцията guide-calendar: линкът към календара на публикуван наръчник
create or replace function public.guide_ical_url(p_slug text)
returns text
language sql
stable
security definer
set search_path = public
as $$
  select ical_url from public.guides where slug = lower(trim(p_slug)) and is_published;
$$;

revoke all on function public.guide_ical_url(text) from public, anon, authenticated;
grant execute on function public.guide_ical_url(text) to service_role;

-- Снимки: bucket guide-media, папка = id на наръчника.
-- Четене публично по адрес; качване, смяна и триене само от редактора.
create or replace function public.guide_folder_is_mine(p_folder text)
returns boolean
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if p_folder !~ '^[0-9a-f-]{36}$' then
    return false;
  end if;
  return public.guide_is_editor(p_folder::uuid);
end;
$$;

revoke all on function public.guide_folder_is_mine(text) from public;
grant execute on function public.guide_folder_is_mine(text) to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('guide-media', 'guide-media', true, 8388608,
        array['image/webp', 'image/jpeg', 'image/png', 'image/gif', 'image/svg+xml'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "guide_media_insert" on storage.objects;
create policy "guide_media_insert" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'guide-media' and public.guide_folder_is_mine((storage.foldername(name))[1]));

drop policy if exists "guide_media_update" on storage.objects;
create policy "guide_media_update" on storage.objects
  for update to authenticated
  using (bucket_id = 'guide-media' and public.guide_folder_is_mine((storage.foldername(name))[1]));

drop policy if exists "guide_media_delete" on storage.objects;
create policy "guide_media_delete" on storage.objects
  for delete to authenticated
  using (bucket_id = 'guide-media' and public.guide_folder_is_mine((storage.foldername(name))[1]));

drop policy if exists "guide_media_select_own" on storage.objects;
create policy "guide_media_select_own" on storage.objects
  for select to authenticated
  using (bucket_id = 'guide-media' and public.guide_folder_is_mine((storage.foldername(name))[1]));
