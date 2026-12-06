import { createClient } from '@supabase/supabase-js';

// Never fall back to the existing NTB production project.
// Configure a separate Supabase project through .env.local.
const configuredUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const configuredKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();

export const isSupabaseConfigured = Boolean(configuredUrl && configuredKey);

const SUPABASE_URL = configuredUrl || 'https://not-configured.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = configuredKey || 'not-configured';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});

export const supabaseConfig = {
  url: configuredUrl || '',
  isConfigured: isSupabaseConfigured
};
