import React from 'react';
import { 
  Box, Typography, Button, Container, Grid, Card, 
  CardContent, CardMedia, CardActionArea, Stack, Avatar, Rating, Divider 
} from '@mui/material';
import { Link } from 'react-router-dom';
import KingBedIcon from '@mui/icons-material/KingBed';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import SpaIcon from '@mui/icons-material/Spa';
import PoolIcon from '@mui/icons-material/Pool';
import WifiIcon from '@mui/icons-material/Wifi';
import LocalParkingIcon from '@mui/icons-material/LocalParking';
import StarIcon from '@mui/icons-material/Star';

const Home = () => {
  return (
    <Box sx={{ bgcolor: '#fdfbf7', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      
      {/* 1. HERO SECTION (Parallax & Gradient) */}
      <Box sx={{
        height: '90vh',
        backgroundImage: 'url(https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1920&auto=format&fit=crop)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed', // Parallax Effect
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        '&::after': {
          content: '""',
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'linear-gradient(180deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.7) 100%)' // Dark Gradient
        }
      }}>
        <Container maxWidth="md" sx={{ position: 'relative', zIndex: 2, textAlign: 'center', color: 'white' }}>
          <Typography 
            variant="h6" 
            sx={{ letterSpacing: 5, textTransform: 'uppercase', color: '#f39c12', mb: 2, fontWeight: 'bold' }}
          >
            Welcome to Paradise
          </Typography>
          <Typography 
            variant="h1" 
            sx={{ 
              fontWeight: 900, 
              mb: 3, 
              fontSize: { xs: '2.5rem', md: '4.5rem' }, 
              textShadow: '0px 4px 20px rgba(0,0,0,0.6)' 
            }}
          >
            GRAND HOTEL & SUITES
          </Typography>
          <Typography variant="h5" sx={{ mb: 5, opacity: 0.9, fontWeight: 300 }}>
            Experience the pinnacle of luxury and comfort in the heart of the city.
          </Typography>
          
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} justifyContent="center">
            <Button 
              variant="contained" 
              size="large" 
              component={Link} 
              to="/rooms"
              sx={{ 
                bgcolor: '#f39c12', 
                color: 'white',
                fontSize: '1rem', 
                py: 1.8, px: 5, 
                borderRadius: '50px',
                fontWeight: 'bold',
                boxShadow: '0 8px 20px rgba(243, 156, 18, 0.4)',
                '&:hover': { bgcolor: '#e67e22', transform: 'translateY(-2px)' } 
              }}
            >
              Book Your Stay
            </Button>
            <Button 
              variant="outlined" 
              size="large" 
              component={Link} 
              to="/facilities"
              sx={{ 
                color: 'white', 
                borderColor: 'rgba(255,255,255,0.8)', 
                fontSize: '1rem', 
                py: 1.8, px: 5, 
                borderRadius: '50px',
                borderWidth: '2px',
                backdropFilter: 'blur(5px)',
                '&:hover': { borderColor: '#f39c12', color: '#f39c12', bgcolor: 'rgba(0,0,0,0.5)' } 
              }}
            >
              View Amenities
            </Button>
          </Stack>
        </Container>
      </Box>

      {/* 2. SERVICES SECTION */}
      <Container sx={{ py: 10 }}>
        <Box textAlign="center" mb={8}>
          <Typography variant="overline" color="primary" sx={{ letterSpacing: 3, fontWeight: 'bold', fontSize: '1rem' }}>
            Our Services
          </Typography>
          <Typography variant="h3" fontWeight="800" sx={{ color: '#2c3e50', mt: 1 }}>
            Redefining Luxury
          </Typography>
          <Divider sx={{ width: '60px', height: '4px', bgcolor: '#f39c12', mx: 'auto', mt: 2, borderRadius: 2 }} />
        </Box>

        <Grid container spacing={4}>
          {[
            { title: "Luxury Rooms", icon: <KingBedIcon />, img: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=600&auto=format&fit=crop", link: "/rooms", desc: "Designed for comfort and style with premium bedding." },
            { title: "Fine Dining", icon: <RestaurantIcon />, img: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=600&auto=format&fit=crop", link: "/services", desc: "Savor exquisite dishes crafted by world-class chefs." },
            { title: "Spa & Wellness", icon: <SpaIcon />, img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=600&auto=format&fit=crop", link: "/services", desc: "Relax and rejuvenate with our signature spa treatments." },
          ].map((item, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card sx={{ 
                height: '100%', 
                borderRadius: '16px', 
                overflow: 'hidden', 
                boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
                transition: 'all 0.4s ease',
                '&:hover': { transform: 'translateY(-10px)', boxShadow: '0 20px 50px rgba(0,0,0,0.15)' }
              }}>
                <CardActionArea component={Link} to={item.link}>
                  <Box sx={{ position: 'relative', overflow: 'hidden' }}>
                    <CardMedia
                      component="img"
                      height="280"
                      image={item.img}
                      alt={item.title}
                      sx={{ transition: '0.5s', '&:hover': { transform: 'scale(1.1)' } }}
                    />
                    <Box sx={{
                      position: 'absolute', bottom: 0, left: 0, 
                      bgcolor: 'white', py: 1, px: 3, 
                      borderTopRightRadius: '20px', fontWeight: 'bold', color: '#2c3e50',
                      display: 'flex', alignItems: 'center', gap: 1
                    }}>
                      {item.icon} {item.title}
                    </Box>
                  </Box>
                  <CardContent sx={{ p: 4 }}>
                    <Typography variant="body1" color="text.secondary" lineHeight={1.8}>
                      {item.desc}
                    </Typography>
                    <Typography variant="button" sx={{ mt: 2, display: 'block', color: '#f39c12', fontWeight: 'bold' }}>
                      Explore More →
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* 3. PARALLAX BANNER (Call to Action) */}
      <Box sx={{
        py: 12,
        backgroundImage: 'url(https://images.unsplash.com/photo-1571896349842-6e53ce41e887?q=80&w=1920&auto=format&fit=crop)',
        backgroundAttachment: 'fixed',
        backgroundPosition: 'center',
        backgroundSize: 'cover',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        '&::before': {
          content: '""', position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.6)'
        }
      }}>
        <Container sx={{ position: 'relative', zIndex: 1, textAlign: 'center', color: 'white' }}>
          <StarIcon sx={{ fontSize: 50, color: '#f39c12', mb: 2 }} />
          <Typography variant="h3" fontWeight="bold" gutterBottom>
            A Stay You Will Never Forget
          </Typography>
          <Typography variant="h6" sx={{ mb: 5, maxWidth: '700px', mx: 'auto', fontWeight: 300 }}>
            From the moment you walk in, you will be treated like royalty. Experience the difference of true hospitality.
          </Typography>
          <Button 
            variant="contained" 
            size="large" 
            component={Link} 
            to="/contact"
            sx={{ bgcolor: 'white', color: 'black', py: 1.5, px: 5, fontWeight: 'bold', '&:hover': { bgcolor: '#f1f1f1' } }}
          >
            Contact Us Today
          </Button>
        </Container>
      </Box>

      {/* 4. AMENITIES GRID */}
      <Box sx={{ bgcolor: 'white', py: 10 }}>
        <Container>
          <Typography variant="h4" textAlign="center" fontWeight="bold" sx={{ mb: 6, color: '#2c3e50' }}>
            Hotel Amenities
          </Typography>
          <Grid container spacing={3}>
            {[
              { label: 'High-Speed Wifi', icon: <WifiIcon fontSize="large" /> },
              { label: 'Swimming Pool', icon: <PoolIcon fontSize="large" /> },
              { label: 'In-House Dining', icon: <RestaurantIcon fontSize="large" /> },
              { label: 'Secure Parking', icon: <LocalParkingIcon fontSize="large" /> },
            ].map((amenity, idx) => (
              <Grid item xs={6} md={3} key={idx}>
                <Box sx={{
                  p: 4, 
                  textAlign: 'center', 
                  borderRadius: 4, 
                  bgcolor: '#f8f9fa', 
                  transition: '0.3s',
                  '&:hover': { bgcolor: '#fff3e0', transform: 'translateY(-5px)' }
                }}>
                  <Box sx={{ color: '#f39c12', mb: 2 }}>{amenity.icon}</Box>
                  <Typography variant="h6" fontWeight="600">{amenity.label}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* 5. FOOTER STYLE BANNER */}
      <Box sx={{ bgcolor: '#2c3e50', color: 'white', py: 6, textAlign: 'center' }}>
        <Typography variant="h5" sx={{ opacity: 0.8 }}>
          Ready to experience luxury?
        </Typography>
        <Typography variant="h2" sx={{ fontWeight: 900, my: 2, color: '#f39c12' }}>
          GRAND HOTEL
        </Typography>
        <Button variant="text" sx={{ color: 'white', textDecoration: 'underline' }} component={Link} to="/rooms">
          Check Availability
        </Button>
      </Box>

    </Box>
  );
};

export default Home;