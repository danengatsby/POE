-- Storage buckets
insert into storage.buckets (id, name, public) values ('images','images', true) on conflict do nothing;
insert into storage.buckets (id, name, public) values ('videos','videos', true) on conflict do nothing;

-- Tables
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  username text unique,
  created_at timestamptz default now()
);

create table if not exists public.poems (
  id uuid primary key default gen_random_uuid(),
  author_id uuid references public.profiles(id) on delete set null,
  title text not null,
  body text not null,
  cover_image_url text,
  video_url text,
  visibility text not null default 'public' check (visibility in ('public','private')),
  created_at timestamptz default now()
);

create table if not exists public.tags (
  id bigserial primary key,
  tag text unique not null
);

create table if not exists public.poem_tags (
  poem_id uuid references public.poems(id) on delete cascade,
  tag_id bigint references public.tags(id) on delete cascade,
  primary key (poem_id, tag_id)
);

create table if not exists public.likes (
  id bigserial primary key,
  poem_id uuid references public.poems(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  created_at timestamptz default now(),
  unique (poem_id, user_id)
);

create table if not exists public.comments (
  id bigserial primary key,
  poem_id uuid references public.poems(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  body text not null,
  created_at timestamptz default now()
);

-- Views
create or replace view poems_public as
  select
    p.id, p.title, p.body, p.cover_image_url, p.video_url, p.created_at,
    coalesce((select count(*) from likes l where l.poem_id = p.id),0)::int as like_count,
    coalesce((select count(*) from comments c where c.poem_id = p.id),0)::int as comment_count,
    (select json_agg(json_build_object('tag', t.tag)) from poem_tags pt join tags t on t.id=pt.tag_id where pt.poem_id=p.id) as tags
  from poems p
  where p.visibility = 'public';

create or replace view poem_full as
  select
    p.*, 
    coalesce((select count(*) from likes l where l.poem_id = p.id),0)::int as like_count,
    coalesce((select count(*) from comments c where c.poem_id = p.id),0)::int as comment_count,
    (select json_agg(json_build_object('tag', t.tag)) from poem_tags pt join tags t on t.id=pt.tag_id where pt.poem_id=p.id) as tags,
    (select json_agg(json_build_object('id', c.id, 'body', c.body, 'created_at', c.created_at)) 
       from comments c where c.poem_id=p.id order by c.created_at asc) as comments
  from poems p;

-- RPC: simple search (title/body/tags)
create or replace function search_poems(query text)
returns setof poems_public
language sql stable as $$
  select * from poems_public pp
  where
    pp.title ilike '%'||query||'%'
    or pp.body ilike '%'||query||'%'
    or exists (
      select 1 from json_array_elements(pp.tags) as t(obj)
      where (t.obj->>'tag') ilike '%'||query||'%'
    )
  order by created_at desc
  limit 50;
$$;

-- RPC: ensure tags and link
create or replace function ensure_tags_and_link(poem_id uuid, tags text[])
returns void language plpgsql as $$
declare t text;
declare tid bigint;
begin
  foreach t in array tags loop
    insert into tags(tag) values (t) on conflict(tag) do update set tag=excluded.tag returning id into tid;
    insert into poem_tags(poem_id, tag_id) values (poem_id, tid) on conflict do nothing;
  end loop;
end; $$;

-- RLS policies
alter table profiles enable row level security;
alter table poems enable row level security;
alter table poem_tags enable row level security;
alter table likes enable row level security;
alter table comments enable row level security;

-- Profiles
create policy "public read profiles" on profiles for select using (true);
create policy "users insert own profile" on profiles for insert with check (auth.uid() = id);
create policy "users update own profile" on profiles for update using (auth.uid() = id);

-- Poems
create policy "public read public poems" on poems for select using (visibility='public' or author_id = auth.uid());
create policy "authenticated create poem" on poems for insert with check (auth.uid() = author_id or author_id is null);
create policy "owner update/delete poem" on poems for update using (auth.uid() = author_id);
create policy "owner delete poem" on poems for delete using (auth.uid() = author_id);

-- Tags + poem_tags
create policy "read tags" on tags for select using (true);
create policy "maintain tags via rpc" on tags for insert with check (true);

create policy "read poem_tags" on poem_tags for select using (true);
create policy "link tags auth" on poem_tags for insert with check (exists (select 1 from poems p where p.id=poem_id and p.author_id=auth.uid()));
create policy "unlink tags owner" on poem_tags for delete using (exists (select 1 from poems p where p.id=poem_id and p.author_id=auth.uid()));

-- Likes
create policy "read likes" on likes for select using (true);
create policy "like auth" on likes for insert with check (auth.uid() = user_id or user_id is null);
create policy "unlike self" on likes for delete using (auth.uid() = user_id);

-- Comments
create policy "read comments" on comments for select using (true);
create policy "comment auth" on comments for insert with check (auth.uid() = user_id or user_id is null);
create policy "delete own comment" on comments for delete using (auth.uid() = user_id);
