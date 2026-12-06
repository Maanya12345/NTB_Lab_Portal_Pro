import { supabase, isSupabaseConfigured } from './supabaseClient';

export const authService = {
  async signIn(email, password) {
    if (!isSupabaseConfigured) return { user: null, session: null, error: 'Supabase is not configured.' };
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { user: null, session: null, error: error.message };
    return { user: data.user, session: data.session, error: null };
  },

  async getProfile(userId) {
    if (!userId) return null;
    const { data, error } = await supabase.from('profiles')
      .select('id, email, full_name, role, section_name, personnel_code, is_active')
      .eq('id', userId).maybeSingle();
    if (error) throw error;
    return data;
  },

  async getSession() {
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    return { session: data.session, user: data.session?.user ?? null };
  },

  onAuthStateChange(callback) {
    const { data } = supabase.auth.onAuthStateChange(callback);
    return data.subscription;
  },

  async signOut() {
    const { error } = await supabase.auth.signOut();
    return { error: error?.message ?? null };
  },

  async resetPassword(email) {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin
    });
    return { error: error?.message ?? null };
  }
};
