import client from './client'

export const authApi = {
  sendOtp: (phone_number, purpose) =>
    client.post('/auth/send-otp/', { phone_number, purpose }),

  verifyOtp: (phone_number, otp_code, purpose) =>
    client.post('/auth/verify-otp/', { phone_number, otp_code, purpose }),

  register: (data) =>
    client.post('/auth/register/', data),

  login: (phone_number, password) =>
    client.post('/auth/login/', { phone_number, password }),

  logout: (refresh) =>
    client.post('/auth/logout/', { refresh }),

  changePassword: (data) =>
    client.post('/auth/change-password/', data),

  resetPassword: (data) =>
    client.post('/auth/reset-password/', data),
}