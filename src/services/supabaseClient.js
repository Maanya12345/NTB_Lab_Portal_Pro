import { createClient } from '@supabase/supabase-js';

// The publishable key is designed for browser use. Protect all data with RLS.
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://xapjceomplbjklksexuq.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_tbqVoQAdWdShEfS7CO_erA_JL5cA9jN';

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY);
export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});

export const supabaseConfig = {
  url: SUPABASE_URL,
  isConfigured: isSupabaseConfigured
};
