import { createSlice } from '@reduxjs/toolkit';

const getInitialState = () => {
  const token = localStorage.getItem('zalo_token');
  const userStr = localStorage.getItem('zalo_user');
  
  return {
    user: userStr ? JSON.parse(userStr) : null,
    token: token,
    isAuthenticated: !!token,
    isLoading: false,
    error: null,
    qrLoading: false,
    qrError: null,
  };
};

const authSlice = createSlice({
  name: 'auth',
  initialState: getInitialState(),
  reducers: {
    loginStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.isLoading = false;
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.error = null;
      
      localStorage.setItem('zalo_token', action.payload.token);
      localStorage.setItem('zalo_user', JSON.stringify(action.payload.user));
    },
    loginFailure: (state, action) => {
      state.isLoading = false;
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;
      state.error = action.payload;
      
      localStorage.removeItem('zalo_token');
      localStorage.removeItem('zalo_user');
    },
    qrLoginStart: (state) => {
      state.qrLoading = true;
      state.qrError = null;
    },
    qrLoginSuccess: (state, action) => {
      state.qrLoading = false;
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.qrError = null;
      
      localStorage.setItem('zalo_token', action.payload.token);
      localStorage.setItem('zalo_user', JSON.stringify(action.payload.user));
    },
    qrLoginFailure: (state, action) => {
      state.qrLoading = false;
      state.qrError = action.payload;
    },
    clearQrError: (state) => {
      state.qrError = null;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;
      state.error = null;
      state.qrError = null;
      
      localStorage.removeItem('zalo_token');
      localStorage.removeItem('zalo_user');
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { 
  loginStart, 
  loginSuccess, 
  loginFailure, 
  qrLoginStart,
  qrLoginSuccess,
  qrLoginFailure,
  clearQrError,
  logout, 
  clearError 
} = authSlice.actions;

export default authSlice.reducer;