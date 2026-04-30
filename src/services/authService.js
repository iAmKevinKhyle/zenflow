import api from '../api/axios';

export const login = async (email, password) => {
  // Sending credentials to your existing POST /api/auth/sign-in
  const response = await api.post('/auth/sign-in', { email, password });
  
  return response.data;
};