import { api } from "../axiosInstance";

export const AUTH_LOGIN = {
  login: 'auth/login',
};

export const login = async (phone: string, password: string) => {
  const { data } = await api.post(AUTH_LOGIN.login, {
    phone,
    password,
    platform: 'web',
  });
  return data;
};
