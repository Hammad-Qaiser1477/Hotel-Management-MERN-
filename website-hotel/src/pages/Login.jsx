import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Container, Paper, TextField, Button, Typography, Alert, Box } from '@mui/material';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Backend URL
  const LOGIN_URL = "http://localhost:3001/api/auth/login";

  const handleLogin = async (e) => {
    e.preventDefault(); // Page refresh hone se roko
    setError('');

    try {
      console.log("Logging in with:", email);
      
      const response = await axios.post(LOGIN_URL, {
        email: email,
        password: password
      });

      console.log("Login Success:", response.data);

      if (response.data.success) {
        // 🔥 SABSE IMPORTANT STEP: Token aur ID save karna
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('userId', response.data.id); // Ye Booking page par kaam ayega
        localStorage.setItem('role', response.data.role); // Admin check karne ke liye
        localStorage.setItem('userName', response.data.name);

        alert("Login Successful!");

        // Agar Admin hai to Admin Panel, nahi to Home Page
        if (response.data.role === 'admin') {
          navigate('/admin-dashboard'); // (Agar ye page nahi bana to Home pe bhej do)
        } else {
          navigate('/'); // Home Page
        }
        
        // Page ko reload karo taake Navbar update ho jaye
        window.location.reload(); 
      }

    } catch (err) {
      console.error("Login Error:", err);
      // Agar backend se koi message aya hai to wo dikhao, warna default message
      const errorMsg = err.response?.data?.message || "Login Failed! Check Email/Password.";
      setError(errorMsg);
    }
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 10 }}>
      <Paper elevation={3} sx={{ p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        
        <Typography component="h1" variant="h5" fontWeight="bold">
          Sign In
        </Typography>

        {/* Error Message Show karna */}
        {error && <Alert severity="error" sx={{ mt: 2, width: '100%' }}>{error}</Alert>}

        <Box component="form" onSubmit={handleLogin} sx={{ mt: 1, width: '100%' }}>
          <TextField
            margin="normal"
            required
            fullWidth
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2, bgcolor: '#2c3e50', py: 1.5 }}
          >
            Login
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default Login;