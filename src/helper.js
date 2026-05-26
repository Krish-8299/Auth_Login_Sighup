import {
  login,
  signup,
  forgotPassword,
  resetPasswordAction,
  changePasswordAction,
  logout,
  clearMessages
} from './redux/authslice.js';

export const createLog = (action, status, detail) => {
  if (typeof console !== 'undefined') {
    console.info(`${action} | ${status} | ${detail}`);
  }
};

export const handleSignupSubmit = async ({ dispatch, payload, setLoading, setSignupForm, setLoginForm, navigate }) => {
  dispatch(clearMessages());
  setLoading(true);
  try {
    await dispatch(signup(payload)).unwrap();
    createLog('User Signup', 'Success', `User ${payload.name} registered`);
    setLoginForm({ email: payload.email, password: '' });
    setSignupForm({ name: '', email: '', password: '', role: 'user' });
    navigate('/login');
  } catch (err) {
    createLog('User Signup', 'Failed', err?.message || String(err));
  } finally {
    setLoading(false);
  }
};

export const handleLoginSubmit = async ({ dispatch, payload, setLoading, setLoginForm, navigate }) => {
  dispatch(clearMessages());
  setLoading(true);
  try {
    await dispatch(login(payload)).unwrap();
    createLog('User Login', 'Success', `Logged in ${payload.email}`);
    setLoginForm({ email: '', password: '' });
    navigate('/dashboard');
  } catch (err) {
    createLog('User Login', 'Failed', err?.message || String(err));
  } finally {
    setLoading(false);
  }
};

export const handleForgotPasswordSubmit = async ({ dispatch, email, setLoading, navigate }) => {
  dispatch(clearMessages());
  setLoading(true);
  try {
    await dispatch(forgotPassword(email)).unwrap();
    createLog('Request OTP', 'Success', `OTP requested for ${email}`);
  } catch (err) {
    createLog('Request OTP', 'Failed', err?.message || String(err));
  } finally {
    setLoading(false);
    navigate('/reset-password');
  }
};

export const handleResetPasswordSubmit = async ({ dispatch, payload, setLoading, setResetForm, setForgotForm, setLoginForm, navigate }) => {
  dispatch(clearMessages());
  setLoading(true);
  try {
    await dispatch(resetPasswordAction(payload)).unwrap();
    createLog('Reset Password', 'Success', `Password reset for ${payload.email}`);
    setResetForm({ email: '', otp: '', newPassword: '' });
    setForgotForm({ email: '' });
    setLoginForm((prev) => ({ ...prev, email: payload.email }));
    navigate('/login');
  } catch (err) {
    createLog('Reset Password', 'Failed', err?.message || String(err));
  } finally {
    setLoading(false);
  }
};

export const handleChangePasswordSubmit = async ({ dispatch, payload, setLoading, setChangePasswordForm }) => {
  dispatch(clearMessages());
  setLoading(true);
  try {
    await dispatch(changePasswordAction(payload)).unwrap();
    createLog('Change Password', 'Success', 'Password updated');
    setChangePasswordForm({ oldPassword: '', newPassword: '' });
  } catch (err) {
    createLog('Change Password', 'Failed', err?.message || String(err));
  } finally {
    setLoading(false);
  }
};

export const handleLogout = ({ dispatch, navigate }) => {
  dispatch(logout());
  navigate('/login');
};
