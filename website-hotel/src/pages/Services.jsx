import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Container, Grid, Card, CardContent, Typography, Button, 
  CardMedia, Tabs, Tab, Box, CircularProgress, Dialog, 
  DialogTitle, DialogContent, TextField, DialogActions, Chip, Divider
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Services = () => {
  const [tabValue, setTabValue] = useState(0); 
  const [restaurants, setRestaurants] = useState([]);
  const [spaServices, setSpaServices] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [open, setOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  // Form Data mein Room Number rakha hai (Frontend tak mehdood)
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    guests: 1,
    roomNumber: '' 
  });

  const navigate = useNavigate();
  const BASE_URL = "http://localhost:3001"; 

  // 1. DATA FETCHING
  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const resRest = await axios.get(`${BASE_URL}/resturant`);
      setRestaurants(resRest.data.resturants || []);

      const resSpa = await axios.get(`${BASE_URL}/spaservice`);
      setSpaServices(resSpa.data.services || []);

      setLoading(false);
    } catch (err) {
      console.error("Error fetching services:", err);
      setLoading(false);
    }
  };

  const getRestaurantImage = (item, index) => {
    if (item.menu && item.menu.length > 0 && item.menu[0].image) {
      const img = item.menu[0].image;
      return img.startsWith('http') ? img : `${BASE_URL}/uploads/${img}`;
    }
    return `https://source.unsplash.com/600x400/?restaurant,food&sig=${index}`;
  };

  // 2. OPEN MODAL
  const handleBook = (item, type) => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert("Please Login first to book a service!");
      navigate('/login');
      return;
    }

    setSelectedItem({ ...item, type });
    // Reset Form
    setFormData({ date: '', time: '', guests: 1, roomNumber: '' });
    setOpen(true);
  };

  // 3. CONFIRM BOOKING (LOGIC: Room No ko Time ke sath jor do)
  const confirmBooking = async () => {
    const token = localStorage.getItem('token');
    const userId = localStorage.getItem('userId'); 

    if (!formData.date || !formData.time) {
      alert("Please select Date and Time");
      return;
    }

    if (!formData.roomNumber) {
      alert("Please enter your Room Number so we can serve you.");
      return;
    }

    // 💡 TRICK: Room Number ko Time ke sath merge kar rahe hain
    // Taake Backend bina change kiye Room No save kar le.
    const combinedTime = `${formData.time} (Room: ${formData.roomNumber})`;

    try {
      let endpoint = "";
      let payload = {};

      if (selectedItem.type === 'Restaurant') {
        endpoint = `${BASE_URL}/reservation`; 
        payload = {
          user: userId,            
          resturant: selectedItem._id, 
          date: formData.date,
          time: combinedTime, // 👇 Yahan hack lagaya hai
          guests: formData.guests
        };
      } else {
        endpoint = `${BASE_URL}/spabooking`; 
        payload = {
          user: userId,            
          service: selectedItem._id,   
          date: formData.date,
          time: combinedTime // 👇 Yahan bhi hack lagaya hai
        };
      }

      console.log("Sending Payload:", payload);

      const res = await axios.post(endpoint, payload, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (res.data.success || res.status === 200 || res.status === 201) {
        alert("✅ Booking Successful! Admin will see your Room Number.");
        setOpen(false);
      } else {
        alert("❌ Booking Failed: " + (res.data.message || "Unknown error"));
      }

    } catch (err) {
      console.error("Booking API Error:", err);
      const serverMsg = err.response?.data?.message || "Server Error";
      alert("Error: " + serverMsg);
    }
  };

  return (
    <Container sx={{ py: 5 }}>
      <Typography variant="h3" textAlign="center" fontWeight="bold" gutterBottom>
        Premium Services
      </Typography>
      <Typography variant="subtitle1" textAlign="center" color="text.secondary" sx={{ mb: 4 }}>
        Experience luxury dining and wellness treatments.
      </Typography>

      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 4 }}>
        <Tabs value={tabValue} onChange={(e, val) => setTabValue(val)} centered indicatorColor="primary">
          <Tab label="Dining & Restaurants" />
          <Tab label="Spa & Wellness" />
        </Tabs>
      </Box>

      {loading ? (
        <Box textAlign="center" mt={5}><CircularProgress /></Box>
      ) : (
        <Grid container spacing={4}>
          
          {/* RESTAURANTS */}
          {tabValue === 0 && restaurants.map((rest, index) => (
            <Grid item key={rest._id} xs={12} md={4}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', boxShadow: 3 }}>
                <CardMedia component="img" height="200" image={getRestaurantImage(rest, index)} alt={rest.name} />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h5" fontWeight="bold">{rest.name}</Typography>
                  <Typography variant="body2" color="text.secondary" gutterBottom>⏰ {rest.timings}</Typography>
                  
                  {/* Menu Highlights */}
                  <Box sx={{ mt: 2, mb: 1, p: 1, bgcolor: '#f9f9f9', borderRadius: 1 }}>
                    <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 1 }}>Highlights:</Typography>
                    {rest.menu && rest.menu.length > 0 ? (
                      rest.menu.slice(0, 3).map((item, i) => (
                        <Box key={i} display="flex" justifyContent="space-between" sx={{ mb: 0.5 }}>
                          <Typography variant="body2" sx={{ fontSize: '0.9rem' }}>• {item.itemName || item.name}</Typography>
                          <Typography variant="body2" fontWeight="bold" color="primary">Rs. {item.price}</Typography>
                        </Box>
                      ))
                    ) : (
                      <Typography variant="caption" color="text.secondary">Menu available at location</Typography>
                    )}
                  </Box>

                  <Button variant="contained" fullWidth sx={{ mt: 'auto', bgcolor: '#e67e22' }}
                    onClick={() => handleBook(rest, 'Restaurant')}
                  >
                    Reserve Table
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}

          {/* SPA SERVICES */}
          {tabValue === 1 && spaServices.map((spa) => (
            <Grid item key={spa._id} xs={12} md={4}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', boxShadow: 3, borderTop: '5px solid #2ecc71' }}>
                <CardContent sx={{ flexGrow: 1, p: 3 }}>
                  <Typography variant="h5" fontWeight="bold">{spa.name}</Typography>
                  <Chip label={`${spa.duration} mins`} size="small" variant="outlined" sx={{ mb: 2, borderColor: '#2ecc71', color: '#27ae60' }} />
                  <Typography variant="h5" color="primary" fontWeight="bold" sx={{ mt: 'auto', mb: 2 }}>Rs. {spa.price}</Typography>
                  <Button variant="contained" fullWidth sx={{ bgcolor: '#2ecc71' }}
                    onClick={() => handleBook(spa, 'Spa')}
                  >
                    Book Appointment
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}

        </Grid>
      )}

      {/* BOOKING MODAL */}
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Book {selectedItem?.name}</DialogTitle>
        <DialogContent sx={{ minWidth: 300 }}>
          
          <TextField 
            label="Date" type="date" fullWidth margin="normal" InputLabelProps={{ shrink: true }} 
            value={formData.date}
            onChange={(e) => setFormData({...formData, date: e.target.value})}
          />
          <TextField 
            label="Time" type="time" fullWidth margin="normal" InputLabelProps={{ shrink: true }} 
            value={formData.time}
            onChange={(e) => setFormData({...formData, time: e.target.value})}
          />

          {/* ROOM NUMBER FIELD */}
          <TextField 
            label="Your Room Number" 
            placeholder="e.g. 101"
            fullWidth 
            required
            margin="normal" 
            value={formData.roomNumber}
            onChange={(e) => setFormData({...formData, roomNumber: e.target.value})}
            helperText="Admin will check this room number."
          />
          
          {selectedItem?.type === 'Restaurant' && (
             <TextField 
               label="No. of Guests" type="number" fullWidth margin="normal" 
               value={formData.guests}
               onChange={(e) => setFormData({...formData, guests: e.target.value})}
             />
          )}

        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={confirmBooking} variant="contained" color="primary">Confirm Booking</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Services;