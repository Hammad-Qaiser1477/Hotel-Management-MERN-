import React from 'react';
import { Box, Container, Typography, Grid } from '@mui/material';

const Footer = () => {
  return (
    <Box sx={{ bgcolor: '#2c3e50', color: 'white', py: 6, mt: 'auto' }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" gutterBottom fontWeight="bold">GRAND HOTEL</Typography>
            <Typography variant="body2">
              Experience luxury and comfort in the heart of the city. 
              Your perfect stay awaits.
            </Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" gutterBottom fontWeight="bold">Contact Us</Typography>
            <Typography variant="body2">123 Hotel Street, Karachi, Pakistan</Typography>
            <Typography variant="body2">Phone: +92 300 1234567</Typography>
            <Typography variant="body2">Email: info@grandhotel.com</Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" gutterBottom fontWeight="bold">Quick Links</Typography>
            <Typography variant="body2">Rooms</Typography>
            <Typography variant="body2">Services</Typography>
            <Typography variant="body2">My Bookings</Typography>
          </Grid>
        </Grid>
        <Box textAlign="center" sx={{ pt: 5, borderTop: '1px solid #4a6274', mt: 5 }}>
          <Typography variant="body2">
            &copy; {new Date().getFullYear()} Grand Hotel Management System. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;