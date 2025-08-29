import axios from 'axios';
import { API_URL } from '../config';
import { RegisterPayload, LoginPayload, TokenResponse } from '../types/auth';

export const register = async (data: RegisterPayload): Promise<TokenResponse> => {
  const res = await axios.post(`${API_URL}/auth/register`, data);
  return res.data;
};

export const login = async (data: LoginPayload): Promise<TokenResponse> => {
  const res = await axios.post(`${API_URL}/auth/login`, data);
  return res.data;
};

export const refreshToken = async (token: string): Promise<TokenResponse> => {
  const res = await axios.post(`${API_URL}/auth/refresh`, {}, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};
