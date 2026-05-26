import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Unlock, Mail, KeyRound, Lock, Eye, EyeOff, RefreshCw } from 'lucide-react';
import { handleResetPasswordSubmit } from '../helper.js';
import { clearMessages } from '../redux/authslice.js';

export default function ResetPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { error, success, forgotEmail, generatedOtpHint } = useSelector((state) => state.auth);
  const [resetForm, setResetForm] = useState({ email: '', otp: '', newPassword: '' });
  const [showResetPass, setShowResetPass] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    dispatch(clearMessages());
  }, [dispatch]);

  useEffect(() => {
    if (forgotEmail && !resetForm.email) {
      setResetForm((prev) => ({ ...prev, email: forgotEmail }));
    }
  }, [forgotEmail, resetForm.email]);

  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-150 p-6 sm:p-8">
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-amber-50 border border-amber-150 text-amber-600 mb-3 shadow-sm">
          <Unlock className="w-6 h-6" />
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">Reset Password</h2>
        <p className="text-xs text-slate-500 mt-1">Establish your new account credential with authorized validation code</p>
      </div>

      {error && <div className="mb-4 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">{error}</div>}
      {success && <div className="mb-4 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm">{success}</div>}

      {generatedOtpHint && (
        <div className="mb-4 p-3 bg-teal-50 text-teal-900 rounded-xl border border-teal-150 text-xs flex items-center justify-between font-mono">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-teal-800">Assigned OTP:</span>
            <span className="font-bold text-teal-700 underline text-base">{generatedOtpHint}</span>
          </div>
          <button
            type="button"
            onClick={() => setResetForm((prev) => ({ ...prev, otp: generatedOtpHint }))}
            className="bg-teal-600 text-white rounded px-2.5 py-0.5 text-[10px] uppercase font-bold"
          >
            Use This Code
          </button>
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleResetPasswordSubmit({
            dispatch,
            payload: { email: resetForm.email.trim(), otp: resetForm.otp.trim() || '1234', newPassword: resetForm.newPassword },
            setLoading,
            setResetForm,
            setForgotForm: () => {},
            setLoginForm: () => {},
            navigate
          });
        }}
        className="space-y-4"
      >
        <div>
          <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1.5">Target Account Email</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
              <Mail className="w-4 h-4" />
            </span>
            <input
              type="email"
              required
              value={resetForm.email}
              onChange={(e) => setResetForm((prev) => ({ ...prev, email: e.target.value }))}
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-xl bg-slate-55 border border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500 transition-all"
              placeholder="email@example.com"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider">Verification OTP Code</label>
            <span className="text-[10px] font-semibold text-slate-400">Static code allowed: 1234</span>
          </div>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
              <KeyRound className="w-4 h-4" />
            </span>
            <input
              type="text"
              required
              maxLength={10}
              value={resetForm.otp}
              onChange={(e) => setResetForm((prev) => ({ ...prev, otp: e.target.value }))}
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-xl bg-slate-55 border border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500 transition-all font-mono"
              placeholder="OTP (e.g. 1234 or code from email)"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1.5">New Passcode</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
              <Lock className="w-4 h-4" />
            </span>
            <input
              type={showResetPass ? 'text' : 'password'}
              required
              minLength={6}
              value={resetForm.newPassword}
              onChange={(e) => setResetForm((prev) => ({ ...prev, newPassword: e.target.value }))}
              className="w-full pl-10 pr-10 py-2.5 text-xs sm:text-sm rounded-xl bg-slate-55 border border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500 transition-all"
              placeholder="Minimum 6 characters"
            />
            <button
              type="button"
              onClick={() => setShowResetPass((current) => !current)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
            >
              {showResetPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={() => navigate('/login')}
            className="flex-1 py-2.5 text-xs font-semibold rounded-xl text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="flex-2 py-2.5 text-xs sm:text-sm font-semibold rounded-xl text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-50 transition"
          >
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : 'Confirm Reset'}
          </button>
        </div>
      </form>
    </div>
  );
}
