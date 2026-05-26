import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  setBaseUrl as setApiBaseUrl,
  setAuthToken,
  registerUser,
  loginUser,
  requestOtp,
  resetPassword as resetPasswordApi,
  changePassword as changePasswordApi
} from '../api.js';

const DEFAULT_BASE_URL = 'https://backend-auth-gdiz.onrender.com/api';
const savedBaseUrl = localStorage.getItem('api_base_url') || DEFAULT_BASE_URL;
const savedToken = localStorage.getItem('auth_token');
const savedUser = (() => {
  try {
    const saved = localStorage.getItem('current_user');
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
})();

if (savedToken) {
  setAuthToken(savedToken);
}
setApiBaseUrl(savedBaseUrl);

const getErrorMessage = (error) => {
  if (!error) return 'An unknown error occurred.';
  return error?.response?.data?.msg || error?.response?.data?.error || error.message || String(error);
};

export const signup = createAsyncThunk('auth/signup', async (payload, { rejectWithValue }) => {
  try {
    const data = await registerUser(payload);
    return data;
  } catch (err) {
    return rejectWithValue(getErrorMessage(err));
  }
});

export const login = createAsyncThunk('auth/login', async (payload, { rejectWithValue }) => {
  try {
    const data = await loginUser(payload);
    if (!data.token) {
      throw new Error('Server did not return an access token.');
    }
    const activeUser = {
      name: data.name || 'Student User',
      role: data.role || 'user',
      email: payload.email,
    };

    localStorage.setItem('auth_token', data.token);
    localStorage.setItem('current_user', JSON.stringify(activeUser));
    setAuthToken(data.token);

    return activeUser;
  } catch (err) {
    return rejectWithValue(getErrorMessage(err));
  }
});

export const forgotPassword = createAsyncThunk('auth/forgotPassword', async (email, { rejectWithValue }) => {
  try {
    const data = await requestOtp({ email });
    return {
      email,
      otp: data.otp || '1234',
    };
  } catch (err) {
    return rejectWithValue(getErrorMessage(err));
  }
});

export const resetPasswordAction = createAsyncThunk('auth/resetPassword', async (payload, { rejectWithValue }) => {
  try {
    await resetPasswordApi(payload);
    return payload.email;
  } catch (err) {
    return rejectWithValue(getErrorMessage(err));
  }
});

export const changePasswordAction = createAsyncThunk('auth/changePassword', async (payload, { rejectWithValue }) => {
  try {
    const data = await changePasswordApi(payload);
    return data;
  } catch (err) {
    return rejectWithValue(getErrorMessage(err));
  }
});

const initialState = {
  baseUrl: savedBaseUrl,
  authToken: savedToken || null,
  currentUser: savedUser,
  status: 'idle',
  error: null,
  success: null,
  forgotEmail: '',
  generatedOtpHint: '',
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.authToken = null;
      state.currentUser = null;
      state.status = 'idle';
      state.error = null;
      state.success = null;
      state.forgotEmail = '';
      state.generatedOtpHint = '';
      localStorage.removeItem('auth_token');
      localStorage.removeItem('current_user');
      setAuthToken(null);
    },
    clearMessages(state) {
      state.error = null;
      state.success = null;
    },
    setBaseUrl(state, action) {
      state.baseUrl = action.payload;
      setApiBaseUrl(action.payload);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(signup.pending, (state) => {
        state.status = 'loading';
        state.error = null;
        state.success = null;
      })
      .addCase(signup.fulfilled, (state) => {
        state.status = 'succeeded';
        state.success = 'Registration successful. Please sign in to continue.';
      })
      .addCase(signup.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(login.pending, (state) => {
        state.status = 'loading';
        state.error = null;
        state.success = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.authToken = localStorage.getItem('auth_token');
        state.currentUser = action.payload;
        state.success = 'Login successful.';
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(forgotPassword.pending, (state) => {
        state.status = 'loading';
        state.error = null;
        state.success = null;
      })
      .addCase(forgotPassword.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.forgotEmail = action.payload.email;
        state.generatedOtpHint = action.payload.otp;
        state.success = `OTP generated successfully. Use code ${action.payload.otp} or 1234.`;
      })
      .addCase(forgotPassword.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(resetPasswordAction.pending, (state) => {
        state.status = 'loading';
        state.error = null;
        state.success = null;
      })
      .addCase(resetPasswordAction.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.success = 'Password reset successfully. Please sign in with your new password.';
      })
      .addCase(resetPasswordAction.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(changePasswordAction.pending, (state) => {
        state.status = 'loading';
        state.error = null;
        state.success = null;
      })
      .addCase(changePasswordAction.fulfilled, (state) => {
        state.status = 'succeeded';
        state.success = 'Password updated successfully.';
      })
      .addCase(changePasswordAction.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  }
});

export const { logout, clearMessages, setBaseUrl } = authSlice.actions;
export default authSlice.reducer;
