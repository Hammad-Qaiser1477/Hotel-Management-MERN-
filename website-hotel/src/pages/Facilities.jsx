import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Container, Grid, Card, CardContent, CardMedia, 
  Typography, Box, CircularProgress, Chip, Divider 
} from '@mui/material';
import PoolIcon from '@mui/icons-material/Pool'; // Icon for fallback

const Facilities = () => {
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(true);

  const BASE_URL = "http://localhost:3001";
  // Make sure server.js mein app.use("/facilities", ...) ho
  const API_URL = `${BASE_URL}/facilities`; 

  useEffect(() => {
    fetchFacilities();
  }, []);

  const fetchFacilities = async () => {
    try {
      const res = await axios.get(API_URL);
      
      // Data nikalna (Backend structure ke hisaab se)
      const data = res.data.facilities || res.data || [];
      
      // Sirf Active Facilities dikhao
      const activeFacilities = Array.isArray(data) ? data.filter(f => f.isActive) : [];
      
      setFacilities(activeFacilities);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching facilities:", err);
      setLoading(false);
    }
  };

  // Image URL Helper
  const getImageUrl = (img) => {
    if (!img) return "https://source.unsplash.com/600x400/?gym,pool"; // Placeholder
    return img.startsWith('http') ? img : `${BASE_URL}/uploads/${img}`;
  };

  return (
    <Container sx={{ py: 5 }}>
      {/* HEADER */}
      <Box textAlign="center" mb={5}>
        <Typography variant="h3" fontWeight="bold" gutterBottom>
          World-Class Amenities
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
          Relax and rejuvenate with our premium hotel facilities designed for your comfort.
        </Typography>
        <Divider sx={{ mt: 2, width: '100px', mx: 'auto', bgcolor: 'primary.main', height: 3 }} />
      </Box>

      {/* LOADING STATE */}
      {loading ? (
        <Box display="flex" justifyContent="center" mt={5}>
          <CircularProgress />
        </Box>
      ) : (
        <Grid container spacing={4}>
          
          {facilities.length > 0 ? (
            facilities.map((facility) => (
              <Grid item key={facility._id} xs={12} sm={6} md={4}>
                <Card 
                  sx={{ 
                    height: '100%', 
                    display: 'flex', 
                    flexDirection: 'column',
                    transition: 'transform 0.3s',
                    '&:hover': { transform: 'scale(1.02)', boxShadow: 6 }
                  }}
                >
                  <CardMedia
                    component="img"
                    height="250"
                    image={getImageUrl(facility.image)}
                    alt={facility.name}
                    sx={{ objectFit: 'cover' }}
                  />
                  
                  <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                    <Typography variant="h5" fontWeight="bold" gutterBottom>
                      {facility.name}
                    </Typography>
                    
                    <Typography variant="body2" color="text.secondary" paragraph>
                      {facility.description || "Experience the best service with us."}
                    </Typography>

                    <Chip 
                      icon={<PoolIcon />} 
                      label="Available for Guests" 
                      color="primary" 
                      variant="outlined" 
                      size="small" 
                      sx={{ mt: 1 }}
                    />
                  </CardContent>
                </Card>
              </Grid>
            ))
          ) : (
            <Box width="100%" textAlign="center" mt={4}>
              <Typography variant="h6" color="text.secondary">
                No facilities added yet. Check back soon!
              </Typography>
            </Box>
          )}

        </Grid>
      )}
    </Container>
  );
};

export default Facilities;