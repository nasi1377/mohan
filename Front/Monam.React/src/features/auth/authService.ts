
import axios from 'axios';

import type {
  LoginFormValues,
  LoginResponse,
} from './authTypes';

const api = axios.create({
  baseURL: 'http://localhost:6100',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const loginUser = async (
  values: LoginFormValues
): Promise<LoginResponse> => {
  const response = await api.post<LoginResponse>(
    '/api/auth/login',
    values
  );

  return response.data;
};
