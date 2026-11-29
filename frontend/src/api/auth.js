import apiClient from './client';

/**
 * Register a new user
 */
export const register = async (formData) => {
  const response = await apiClient.post('/register', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

/**
 * Login user
 */
export const login = async (credentials) => {
  const response = await apiClient.post('/login', credentials);
  return response.data;
};

export const forgotPassword = async (email) => {
  const response = await apiClient.post('/forgot-password', { email });
  return response.data;
};

export const resetPassword = async (data) => {
  const response = await apiClient.post('/reset-password', data);
  return response.data;
};

/**
 * Logout user
 */
export const logout = async () => {
  const response = await apiClient.post('/logout');
  return response.data;
};

/**
 * Get current authenticated user
 */
export const getCurrentUser = async () => {
  const response = await apiClient.get('/user');
  return response.data;
};

/**
 * Resend email verification link
 */
export const resendEmailVerification = async () => {
  const response = await apiClient.post('/email/resend');
  return response.data;
};
