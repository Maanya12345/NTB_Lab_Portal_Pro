# NTB Lab Portal Pro

Independent development copy of the NTB Lab Portal, configured for the Supabase project supplied by the owner.

## Stack
- React 19 + Vite
- Supabase Auth and PostgreSQL
- Supabase Row Level Security (RLS)

## Supabase setup (do not skip the compatibility check)
The connected Supabase project already contains objects named `audit_logs` and `profiles`. `CREATE TABLE IF NOT EXISTS` does not reconcile their columns or constraints. **Do not run `supabase/schema.sql` until the existing database has been inspected and a compatible migration has been prepared.**

1. Open the Supabase project: https://supabase.com/dashboard/project/xapjceomplbjklksexuq
2. Open **SQL Editor** and run `supabase/diagnose_existing_schema.sql`. This is a read-only report; it makes no database changes.
3. Share the complete results for all seven query sections so the migration can be matched to the actual table columns, constraints, indexes, RLS policies, triggers, and functions.
4. Only after the compatibility migration is prepared should you run it. Then create employee Auth users and matching profile rows.
3. In **Authentication → Users**, create each employee account with the employee's official email and a temporary password.
4. Copy each new user's UUID and add their employee profile from the SQL Editor. Example:

```sql
insert into public.profiles
  (id, email, full_name, personnel_code, role, section_name, is_active)
values
  ('AUTH_USER_UUID', 'employee@organization.gov.in', 'Employee Name',
   'EMP-001', 'Technical Engineer', 'Mechanical', true);
```

Use one of these roles exactly: `Technical Manager`, `Technical Engineer`, `Sample Cell`, `Reporting Manager`, `Admin`.

**Important:** Do not allow public sign-up. Create employee Auth accounts administratively and assign roles only in `public.profiles`. The frontend does not contain a service-role key. RLS requires an active employee profile for access to portal tables.

## Run locally
```bash
npm install
cp .env.example .env.local
# If using .env.local, replace the publishable key with the project's publishable key.
npm run dev
```

The project URL and publishable key are already set in the client configuration for this Supabase project. The `.env.local` values, if supplied, override those defaults.

## Security notes
- The browser uses only the Supabase publishable key.
- No service-role key or database password belongs in this repository.
- The schema removes the original anonymous read/write policies and requires authenticated, active employee profiles.
- Business-table access currently allows authenticated active employees; refine write permissions by role before production deployment.
- The SQL schema is non-destructive and contains no DROP TABLE statements.

## Deployment
Configure `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` as build-time environment variables in the hosting provider if you prefer not to use the in-repository defaults.
