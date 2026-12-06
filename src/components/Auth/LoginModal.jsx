import React, { useState } from 'react';
import { LogIn, Lock, Mail, X } from 'lucide-react';
import { useWorkflow } from '../../context/WorkflowContext';
import { authService } from '../../services/authService';

export default function LoginModal({ isOpen, onClose }) {
  const { login, triggerNotification } = useWorkflow();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const result = await authService.signIn(email.trim(), password);
      if (result.error || !result.user) throw new Error(result.error || 'Sign-in failed.');
      const profile = await authService.getProfile(result.user.id);
      if (!profile || !profile.is_active) {
        await authService.signOut();
        throw new Error('Your employee profile is not active. Contact the portal administrator.');
      }
      await login(profile.role, {
        id: profile.personnel_code || result.user.id,
        name: profile.full_name || result.user.email,
        email: result.user.email,
        section: profile.section_name || ''
      });
      triggerNotification('Signed in securely with Supabase.', 'success');
      onClose();
    } catch (error) {
      triggerNotification(error.message || 'Unable to sign in.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
      <div className="fixed inset-0" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between bg-[#1e3a8a] p-5 text-white">
          <div className="flex items-center gap-3">
            <LogIn className="text-amber-400" />
            <div><h2 className="font-bold">NTB Portal Login</h2><p className="text-xs text-blue-100">Secure employee access</p></div>
          </div>
          <button type="button" onClick={onClose} aria-label="Close login" className="rounded-lg p-2 hover:bg-white/10"><X size={19} /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">Official email</label>
            <div className="relative"><Mail size={16} className="absolute left-3 top-3 text-slate-400" />
              <input type="email" required autoComplete="username" value={email} onChange={e => setEmail(e.target.value)} placeholder="name@organization.gov.in" className="w-full rounded-lg border border-slate-300 py-3 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-600">Password</label>
            <div className="relative"><Lock size={16} className="absolute left-3 top-3 text-slate-400" />
              <input type="password" required autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Your password" className="w-full rounded-lg border border-slate-300 py-3 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
          </div>
          <button disabled={loading} className="w-full rounded-lg bg-[#1e3a8a] py-3 text-sm font-bold text-white hover:bg-blue-900 disabled:opacity-60">{loading ? 'Signing in…' : 'Sign in securely'}</button>
          <p className="text-center text-xs text-slate-500">Access is managed by your NTB portal administrator.</p>
        </form>
      </div>
    </div>
  );
}
