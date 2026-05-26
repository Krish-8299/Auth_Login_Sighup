import axios from 'axios';

const DEFAULT_BASE_URL = localStorage.getItem('api_base_url') || 'https://backend-auth-gdiz.onrender.com/api';
const api = axios.create({
  baseURL: DEFAULT_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

const storedToken = localStorage.getItem('auth_token');
if (storedToken) {
  api.defaults.headers.common.Authorization = `Bearer ${storedToken}`;
}

const normalizeError = (error) => {
  if (!error) return 'An unknown network error occurred.';
  return error?.response?.data?.msg || error?.response?.data?.error || error.message || String(error);
};

export const setBaseUrl = (url) => {
  api.defaults.baseURL = url;
  localStorage.setItem('api_base_url', url);
};

export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
};

export const registerUser = async (payload) => {
  try {
    const response = await api.post('/auth/register', payload);
    return response.data;
  } catch (error) {
    throw new Error(normalizeError(error));
  }
};

export const loginUser = async (payload) => {
  try {
    const response = await api.post('/auth/login', payload);
    return response.data;
  } catch (error) {
    throw new Error(normalizeError(error));
  }
};

export const requestOtp = async (payload) => {
  try {
    const response = await api.post('/auth/forgot-password', payload);
    return response.data;
  } catch (error) {
    throw new Error(normalizeError(error));
  }
};

export const resetPassword = async (payload) => {
  try {
    const response = await api.post('/auth/reset-password', payload);
    return response.data;
  } catch (error) {
    throw new Error(normalizeError(error));
  }
};

export const changePassword = async (payload) => {
  try {
    const response = await api.put('/auth/change-password', payload);
    return response.data;
  } catch (error) {
    throw new Error(normalizeError(error));
  }
};

export { api };
