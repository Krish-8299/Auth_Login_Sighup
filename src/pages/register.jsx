import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { UserPlus, Mail, Lock, Eye, EyeOff, RefreshCw, User as UserIcon } from 'lucide-react';
import { handleSignupSubmit } from '../helper.js';
import { clearMessages } from '../redux/authslice.js';

export default function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { error, success } = useSelector((state) => state.auth);
  const [signupForm, setSignupForm] = useState({ name: '', email: '', password: '', role: 'user' });
  const [showSignupPass, setShowSignupPass] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    dispatch(clearMessages());
  }, [dispatch]);

  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-150 p-6 sm:p-8">
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-teal-50 border border-teal-100 text-teal-600 mb-3 shadow-sm">
          <UserPlus className="w-6 h-6" />
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">Create Account</h2>
      </div>

      {error && (
        <div className="mb-4 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">{error}</div>
      )}
      {success && (
        <div className="mb-4 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm">{success}</div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSignupSubmit({ dispatch, payload: signupForm, setLoading, setSignupForm, setLoginForm: () => {}, navigate });
        }}
        className="space-y-4"
      >
        <div>
          <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1.5">Full Name</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
              <UserIcon className="w-4 h-4" />
            </span>
            <input
              type="text"
              required
              value={signupForm.name}
              onChange={(e) => setSignupForm((prev) => ({ ...prev, name: e.target.value }))}
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-xl bg-slate-55 border border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/10 focus:border-teal-500 transition-all"
              placeholder="Enter full name"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1.5">Email Address</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
              <Mail className="w-4 h-4" />
            </span>
            <input
              type="email"
              required
              value={signupForm.email}
              onChange={(e) => setSignupForm((prev) => ({ ...prev, email: e.target.value }))}
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-xl bg-slate-55 border border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/10 focus:border-teal-500 transition-all"
              placeholder="email@example.com"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1.5">Password</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
              <Lock className="w-4 h-4" />
            </span>
            <input
              type={showSignupPass ? 'text' : 'password'}
              required
              minLength={6}
              value={signupForm.password}
              onChange={(e) => setSignupForm((prev) => ({ ...prev, password: e.target.value }))}
              className="w-full pl-10 pr-10 py-2.5 text-xs sm:text-sm rounded-xl bg-slate-55 border border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/10 focus:border-teal-500 transition-all"
              placeholder="Minimum 6 characters"
            />
            <button
              type="button"
              onClick={() => setShowSignupPass((current) => !current)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
            >
              {showSignupPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1.5">Role Authority</label>
          <div className="grid grid-cols-2 gap-2 mt-1">
            <label className={`flex items-center justify-center gap-2 p-2.5 rounded-xl border-2 text-xs font-semibold cursor-pointer transition-all ${signupForm.role === 'user' ? 'border-teal-500 bg-teal-500/5 text-teal-800' : 'border-slate-200 hover:bg-slate-50 text-slate-600'}`}>
              <input type="radio" name="role" value="user" checked={signupForm.role === 'user'} onChange={() => setSignupForm((prev) => ({ ...prev, role: 'user' }))} className="sr-only" />
              <span>Standard User</span>
            </label>
            <label className={`flex items-center justify-center gap-2 p-2.5 rounded-xl border-2 text-xs font-semibold cursor-pointer transition-all ${signupForm.role === 'admin' ? 'border-indigo-600 bg-indigo-500/5 text-indigo-900' : 'border-slate-200 hover:bg-slate-50 text-slate-600'}`}>
              <input type="radio" name="role" value="admin" checked={signupForm.role === 'admin'} onChange={() => setSignupForm((prev) => ({ ...prev, role: 'admin' }))} className="sr-only" />
              <span>Administrator</span>
            </label>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full mt-2 flex items-center justify-center gap-1.5 py-3 text-xs sm:text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-50 rounded-xl transition"
        >
          {loading ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Creating Security Account...</span>
            </>
          ) : (
            <span>Register Account</span>
          )}
        </button>
      </form>

      <div className="mt-6 pt-4 border-t border-slate-100 text-center">
        <p className="text-xs text-slate-500">
          Already registered?{' '}
          <button type="button" onClick={() => navigate('/login')} className="font-bold text-teal-600 hover:text-teal-700 underline">
            Sign In Instead
          </button>
        </p>
      </div>
    </div>
  );
}
