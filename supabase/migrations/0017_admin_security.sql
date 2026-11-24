-- Administrator safeguards for handling sensitive information (receipts). Run once after 0016.
--
-- 1. Activity log: which administrator looked at or changed whose information, when and from where.
--    Kept at least two years and never edited: only the server inserts, and nobody (not even the
--    server key) may update or delete rows through the API. The admin id has no foreign key so the
--    record outlives the account.
create table public.admin_audit_log (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  admin_id uuid not null,
  action text not null,
  target_type text,
  target_ids text[] not null default '{}',
  detail jsonb,
  ip text
);
create index admin_audit_log_at_idx on public.admin_audit_log (at desc);
create index admin_audit_log_admin_idx on public.admin_audit_log (admin_id, at desc);

alter table public.admin_audit_log enable row level security;
-- No policies: members and administrators can't read it through the API; check it in the Supabase dashboard.
revoke all on public.admin_audit_log from anon, authenticated;
revoke update, delete, truncate on public.admin_audit_log from service_role;

-- 2. Administrator rights in the database also need the second factor (aal2) in this session.
--    Without it an administrator is treated like any member, so a stolen password alone can't
--    read receipts or other members' data through the API.
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select is_admin from public.profiles where id = auth.uid()), false)
     and coalesce(auth.jwt() ->> 'aal', '') = 'aal2'
$$;
