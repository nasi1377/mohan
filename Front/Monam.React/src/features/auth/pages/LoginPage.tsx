import { Container, Paper } from '@mui/material';
import LoginForm from '../components/LoginForm';

function LoginPage() {
  return (
    <Container maxWidth="sm" sx={{ mt: 10 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <LoginForm />
      </Paper>
    </Container>
  );
}

export default LoginPage;