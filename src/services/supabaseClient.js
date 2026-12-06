import { createClient } from '@supabase/supabase-js';

// The publishable key is intended for browser use. Database access must still
// be protected by correctly configured Row Level Security policies.
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://qachfvzjicvmtfbtrkcr.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_JCpm1z4uY87oUcye0jYAkg_BRIhl80L';

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY);
export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});

export const supabaseConfig = {
  url: SUPABASE_URL,
  isConfigured: isSupabaseConfigured
};
