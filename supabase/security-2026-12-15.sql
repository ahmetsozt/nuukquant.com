-- Security fixes, 15 Dec 2026. Run once in the Supabase SQL editor; safe to re-run.

-- 1) Admin rights need a TOTP-verified session (aal2), not just role = 'admin'.
--    Every admin policy and RPC goes through is_admin(), so a stolen password alone
--    no longer reaches admin data even if the portal's TOTP screen is skipped.
--    The admin must have TOTP enrolled (portal → Güvenlik) before this runs.
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce(auth.jwt() ->> 'aal', '') = 'aal2'
     and exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
$$;

-- 2) The public application form is gone (/tr/apply/ redirects home), but anyone with the
--    public key could still insert unlimited rows and trigger a notification per row.
--    Remove the anonymous insert path; admins (applications_admin) and the Stripe webhook
--    (service role) keep working.
drop policy if exists applications_insert_public on public.applications;
revoke insert on public.applications from anon;

-- Check after running (expect: no applications_insert_public row, anon has no INSERT):
-- select policyname from pg_policies where tablename = 'applications';
-- select grantee, privilege_type from information_schema.role_table_grants where table_name = 'applications' and grantee = 'anon';
