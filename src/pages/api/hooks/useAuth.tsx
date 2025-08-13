import { useState } from 'react';
import { login } from '../repositories/auth';

export const useLogin = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (phone: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await login(phone, password);
      return res;
    } catch (err: any) {
      setError(err.response?.data?.message || 'Something went wrong');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { handleLogin, loading, error };
};
