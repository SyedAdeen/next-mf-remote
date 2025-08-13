import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { Container, Box, Typography, Button } from '@mui/material';

export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
      router.push('/login');
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    router.push('/login');
  };

  return (
    <Container>
      <Box mt={8}>
        <Typography variant="h4" gutterBottom>Dashboard</Typography>
        <Typography>Welcome to your dashboard!</Typography>
        <Button variant="contained" color="secondary" sx={{ mt: 2 }} onClick={handleLogout}>
          Logout
        </Button>
      </Box>
    </Container>
  );
}
