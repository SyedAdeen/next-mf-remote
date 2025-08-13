import { useState } from 'react';
import { useRouter } from 'next/router';
import { Container, Box, Typography, TextField, Button, Link, Alert } from '@mui/material';
import { useLogin } from '../api/hooks/useAuth';

export default function LoginPage() {
  const router = useRouter();
  const { handleLogin, loading, error } = useLogin();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const onLoginClick = async () => {
    try {
      const res = await handleLogin(phone, password);
      // store token or login flag
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('token', res?.token || '');
      router.push('/dashboard');
    } catch {
      // error handled in hook
    }
  };

  return (
    <Container maxWidth="sm">
      <Box mt={8}>
        <Typography variant="h4" gutterBottom>
          Login
        </Typography>
        {error && <Alert severity="error">{error}</Alert>}
        <TextField
          fullWidth
          margin="normal"
          label="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <TextField
          fullWidth
          margin="normal"
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button
          variant="contained"
          fullWidth
          sx={{ mt: 2 }}
          onClick={onLoginClick}
          disabled={loading}
        >
          {loading ? 'Signing in...' : 'Sign In'}
        </Button>
        <Box mt={2}>
          <Link href="/signup" underline="hover">
            Don&apos;t have an account? Sign Up
          </Link>
        </Box>
      </Box>
    </Container>
  );
}
