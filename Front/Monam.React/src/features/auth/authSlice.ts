
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';

import type { LoginFormValues, LoginResponse } from './authTypes';
import { loginUser } from './authService';

type AuthState = {
  accessToken: string | null;
  username: string | null;
  expiresAt: string | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
};

const initialState: AuthState = {
  accessToken: sessionStorage.getItem('accessToken'),
  username: sessionStorage.getItem('username'),
  expiresAt: sessionStorage.getItem('expiresAt'),
  status: 'idle',
  error: null,
};

export const login = createAsyncThunk<
  LoginResponse,
  LoginFormValues,
  { rejectValue: string }
>(
  'auth/login',
  async (values, { rejectWithValue }) => {
    try {
      return await loginUser(values);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const data = error.response?.data as
          | { detail?: string; title?: string }
          | undefined;

        return rejectWithValue(
          data?.detail ||
          data?.title ||
          'Login failed. Check your username and password.'
        );
      }

      return rejectWithValue('Unexpected error occurred.');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.accessToken = null;
      state.username = null;
      state.expiresAt = null;
      state.status = 'idle';
      state.error = null;

      sessionStorage.removeItem('accessToken');
      sessionStorage.removeItem('username');
      sessionStorage.removeItem('expiresAt');
    },

    clearAuthError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })

      .addCase(login.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.accessToken = action.payload.accessToken;
        state.username = action.payload.username;
        state.expiresAt = action.payload.expiresAt;

        sessionStorage.setItem(
          'accessToken',
          action.payload.accessToken
        );

        sessionStorage.setItem(
          'username',
          action.payload.username
        );

        sessionStorage.setItem(
          'expiresAt',
          action.payload.expiresAt
        );
      })

      .addCase(login.rejected, (state, action) => {
        state.status = 'failed';
        state.error =
          action.payload ?? 'Login request failed.';
      });
  },
});

export const { logout, clearAuthError } = authSlice.actions;

export default authSlice.reducer;
