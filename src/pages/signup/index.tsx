import { useState } from 'react';
import { useRouter } from 'next/router';
import { Container, Box, Typography, TextField, Button, Link } from '@mui/material';

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignup = () => {
    localStorage.setItem('dummyUser', JSON.stringify({ email, password }));
    alert('Account created! Please login.');
    router.push('/login');
  };

  return (
    <Container maxWidth="sm">
      <Box mt={8}>
        <Typography variant="h4" gutterBottom>Sign Up</Typography>
        <TextField fullWidth margin="normal" label="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <TextField fullWidth margin="normal" label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <Button variant="contained" fullWidth sx={{ mt: 2 }} onClick={handleSignup}>Sign Up</Button>
        <Box mt={2}>
          <Link href="/login" underline="hover">Already have an account? Login</Link>
        </Box>
      </Box>
    </Container>
  );
}
