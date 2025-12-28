import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { Container, Paper, TextField, Button, Typography, Alert, Box } from '@mui/material';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const SIGNUP_URL = "http://localhost:3001/api/auth/signup";

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');

    try {
      // Backend ko data bhej rahe hain
      const res = await axios.post(SIGNUP_URL, formData);
      
      if (res.data.success) {
        alert("Account Created Successfully! Please Login.");
        navigate('/login'); // Signup ke baad Login page par bhejo
      }

    } catch (err) {
      console.error("Signup Error:", err);
      const errorMsg = err.response?.data?.message || "Signup Failed! Try again.";
      setError(errorMsg);
    }
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 8 }}>
      <Paper elevation={3} sx={{ p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        
        <Typography component="h1" variant="h5" fontWeight="bold">
          Create Account
        </Typography>

        {error && <Alert severity="error" sx={{ mt: 2, width: '100%' }}>{error}</Alert>}

        <Box component="form" onSubmit={handleSignup} sx={{ mt: 3, width: '100%' }}>
          
          {/* Name Field */}
          <TextField
            required
            fullWidth
            label="Full Name"
            name="name"
            margin="normal"
            onChange={handleChange}
          />

          {/* Email Field */}
          <TextField
            required
            fullWidth
            label="Email Address"
            name="email"
            type="email"
            margin="normal"
            onChange={handleChange}
          />

          {/* Password Field */}
          <TextField
            required
            fullWidth
            label="Password"
            name="password"
            type="password"
            margin="normal"
            onChange={handleChange}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2, bgcolor: '#e67e22' }}
          >
            Sign Up
          </Button>

          {/* Link to Login Page */}
          <Box textAlign="center" sx={{ mt: 2 }}>
            <Typography variant="body2">
              Already have an account?{' '}
              <Link to="/login" style={{ textDecoration: 'none', color: '#1976d2', fontWeight: 'bold' }}>
                Login here
              </Link>
            </Typography>
          </Box>

        </Box>
      </Paper>
    </Container>
  );
};

export default Signup;