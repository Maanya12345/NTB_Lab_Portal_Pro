# NTB Lab Portal Pro

Independent NTB Lab Portal deployment. This repository is configured to use a **new, dedicated Supabase project** and will not fall back to the existing NTB Supabase project.

## Stack
- React 19 + Vite
- Supabase Auth and PostgreSQL
- Supabase Row Level Security (RLS)

## Create the dedicated Supabase project

1. In the Supabase dashboard, select **New project**.
2. Name it **NTB Lab Portal Pro**.
3. Create a strong database password and store it securely.
4. Choose a region close to your users and wait for provisioning to finish.
5. Open **Project Settings -> API** (or **Connect**) and copy the Project URL and publishable key.
6. In the repository, copy `.env.example` to `.env.local` and replace both placeholders with the values from the NEW project. Never put a service-role/secret key in frontend code.
7. In the NEW project's SQL Editor, run `supabase/schema.sql`.
8. In **Authentication -> Users**, create employee accounts. For each user, copy the Auth UUID and insert the matching row in `public.profiles`:

```sql
insert into public.profiles
  (id, email, full_name, personnel_code, role, section_name, is_active)
values
  ('AUTH_USER_UUID', 'employee@example.org', 'Employee Name',
   'EMP-001', 'Technical Engineer', 'Mechanical', true);
```

Allowed roles: `Technical Manager`, `Technical Engineer`, `Sample Cell`, `Reporting Manager`, `Admin`.

**Do not run this repository's schema on the existing NTB Supabase project.** The existing project has a different `profiles` and `audit_logs` design. Keep it untouched.

## Run locally

```bash
npm install
cp .env.example .env.local
# Edit .env.local with the NEW project's URL and publishable key.
npm run dev
```

The app deliberately has no hard-coded fallback to the old Supabase project. Until both environment variables are configured, Supabase is considered unconfigured.

## Security
- Browser uses only the publishable key.
- Never expose a service-role key or database password.
- RLS policies require an authenticated active employee profile.
- Review role-specific permissions before production rollout.

## Deployment
Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` as build-time environment variables in the hosting provider, using values from the NEW project.
