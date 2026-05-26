import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { LogOut, Lock } from 'lucide-react';
import { handleChangePasswordSubmit, handleLogout } from '../helper.js';
import { clearMessages } from '../redux/authslice.js';

export default function DashboardPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentUser, error, success } = useSelector((state) => state.auth);
  const [changePasswordForm, setChangePasswordForm] = useState({ oldPassword: '', newPassword: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    dispatch(clearMessages());
  }, [dispatch]);

  if (!currentUser) {
    return null;
  }

  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-150 p-6 sm:p-8">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Dashboard</h2>
          <p className="text-xs text-slate-500 mt-0.5">{currentUser.email}</p>
        </div>
        <button
          onClick={() => handleLogout({ dispatch, navigate })}
          className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-150 rounded-xl transition"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Logout</span>
        </button>
      </div>

      {error && <div className="mb-4 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">{error}</div>}
      {success && <div className="mb-4 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm">{success}</div>}

      <div className="space-y-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Change Password</h3>
          <p className="text-xs text-slate-500 mt-1">Keep your credentials up to date by submitting password modifications.</p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleChangePasswordSubmit({ dispatch, payload: changePasswordForm, setLoading, setChangePasswordForm });
          }}
          className="space-y-4"
        >
          <div>
            <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">Current Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
                <Lock className="w-3.5 h-3.5" />
              </span>
              <input
                type="password"
                required
                value={changePasswordForm.oldPassword}
                onChange={(e) => setChangePasswordForm((prev) => ({ ...prev, oldPassword: e.target.value }))}
                className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm rounded-xl bg-slate-55 border border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500 transition-all"
                placeholder="Your current password"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">New Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
                <Lock className="w-3.5 h-3.5" />
              </span>
              <input
                type="password"
                required
                minLength={6}
                value={changePasswordForm.newPassword}
                onChange={(e) => setChangePasswordForm((prev) => ({ ...prev, newPassword: e.target.value }))}
                className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm rounded-xl bg-slate-55 border border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500 transition-all"
                placeholder="Minimum 6 characters"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-50 rounded-xl transition"
          >
            {loading ? 'Updating Password...' : 'Update Password'}
          </button>
        </form>
      </div>
    </div>
  );
}
