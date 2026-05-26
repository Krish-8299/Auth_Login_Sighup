import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { KeyRound, Mail, Info, RefreshCw } from 'lucide-react';
import { handleForgotPasswordSubmit } from '../helper.js';
import { clearMessages } from '../redux/authslice.js';

export default function ForgotPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { error, success } = useSelector((state) => state.auth);
  const [forgotForm, setForgotForm] = useState({ email: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    dispatch(clearMessages());
  }, [dispatch]);

  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-150 p-6 sm:p-8">
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-amber-50 border border-amber-150 text-amber-600 mb-3 shadow-sm">
          <KeyRound className="w-6 h-6" />
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">Generate OTP</h2>
        <p className="text-xs text-slate-500 mt-1">Generate a temporary verification passcode for safe security reset</p>
      </div>

      {error && <div className="mb-4 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">{error}</div>}
      {success && <div className="mb-4 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm">{success}</div>}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleForgotPasswordSubmit({ dispatch, email: forgotForm.email, setLoading, navigate });
        }}
        className="space-y-4"
      >
        <div>
          <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1.5">Email Address</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
              <Mail className="w-4 h-4" />
            </span>
            <input
              type="email"
              required
              value={forgotForm.email}
              onChange={(e) => setForgotForm({ email: e.target.value })}
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-xl bg-slate-55 border border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500 transition-all"
              placeholder="Provide registered email"
            />
          </div>
        </div>

        <div className="p-3 bg-amber-50 rounded-xl text-[11px] leading-relaxed text-amber-900 border border-amber-100 flex items-start gap-2">
          <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
          <div>
            <span className="font-semibold block mb-0.5">OTP Verification</span>
            Use the code from your email or the fallback <span className="font-bold">1234</span> on the reset page.
          </div>
        </div>

        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={() => navigate('/login')}
            className="flex-1 py-2.5 text-xs font-semibold rounded-xl text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition"
          >
            Go Back
          </button>
          <button
            type="submit"
            disabled={loading}
            className="flex-2 py-2.5 text-xs sm:text-sm font-semibold rounded-xl text-white bg-amber-500 hover:bg-amber-600 disabled:opacity-50 transition"
          >
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : 'Generate Passcode'}
          </button>
        </div>
      </form>
    </div>
  );
}
