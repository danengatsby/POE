-- Auto-fill user_id fields from auth.uid()
create or replace function set_auth_uid() returns trigger language plpgsql as $$
begin
  if new.user_id is null then new.user_id := auth.uid(); end if;
  if TG_ARGV[0] is not null and new.author_id is null then new.author_id := auth.uid(); end if;
  return new;
end $$;

drop trigger if exists set_user_on_likes on likes;
create trigger set_user_on_likes before insert on likes for each row execute function set_auth_uid();

drop trigger if exists set_user_on_comments on comments;
create trigger set_user_on_comments before insert on comments for each row execute function set_auth_uid();

drop trigger if exists set_author_on_poems on poems;
create trigger set_author_on_poems before insert on poems for each row execute function set_auth_uid('poems');
