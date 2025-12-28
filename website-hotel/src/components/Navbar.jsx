import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import HotelIcon from '@mui/icons-material/Hotel';
import AccountCircle from '@mui/icons-material/AccountCircle';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  
  const token = localStorage.getItem('token');
  const userName = localStorage.getItem('userName');

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
    window.location.reload(); 
  };

  return (
    <AppBar position="static" sx={{ bgcolor: '#2c3e50' }}>
      <Toolbar>
        {/* Logo */}
        <HotelIcon sx={{ mr: 2 }} />
        <Typography 
          variant="h6" 
          component={Link} 
          to="/" 
          sx={{ flexGrow: 1, fontWeight: 'bold', color: 'white', textDecoration: 'none' }}
        >
          GRAND HOTEL
        </Typography>
        
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          
          {/* 👇 LINKS SECTION */}
          <Button color="inherit" component={Link} to="/">Home</Button>
          <Button color="inherit" component={Link} to="/rooms">Rooms</Button>
          
          {/* ✅ Facilities ka Link Add kiya */}
          <Button color="inherit" component={Link} to="/facilities">Facilities</Button>
          
          <Button color="inherit" component={Link} to="/services">Services</Button>
          <Button color="inherit" component={Link} to="/events">Events</Button>

          {/* 👇 USER ACTIONS */}
          {token ? (
            // AGAR LOGIN HAI
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Button color="inherit" component={Link} to="/my-bookings" sx={{ border: '1px solid rgba(255,255,255,0.3)' }}>
                My Bookings
              </Button>

              <Box sx={{ display: 'flex', alignItems: 'center', bgcolor: 'rgba(255,255,255,0.1)', px: 2, py: 0.5, borderRadius: 2 }}>
                <AccountCircle sx={{ mr: 1 }} />
                <Typography variant="body2" sx={{ mr: 2, fontWeight: 'bold' }}>
                  {userName || "User"}
                </Typography>
                <Button 
                  color="error" 
                  variant="contained" 
                  size="small" 
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </Box>
            </Box>
          ) : (
            // AGAR LOGIN NAHI HAI
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button color="inherit" component={Link} to="/login">Login</Button>
              <Button 
                variant="contained" 
                sx={{ bgcolor: '#e67e22', '&:hover': { bgcolor: '#d35400' } }} 
                component={Link} 
                to="/signup"
              >
                Sign Up
              </Button>
            </Box>
          )}

        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;