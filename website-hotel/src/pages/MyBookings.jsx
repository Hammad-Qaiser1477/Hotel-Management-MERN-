import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Container, Typography, Card, CardContent, Grid, Chip, 
  CircularProgress, Box, Tabs, Tab, Divider 
} from '@mui/material';

// Icons
import BedroomParentIcon from '@mui/icons-material/BedroomParent'; 
import EventIcon from '@mui/icons-material/Event'; 
import RestaurantIcon from '@mui/icons-material/Restaurant'; 
import SpaIcon from '@mui/icons-material/Spa'; 

const MyBookings = () => {
  const [tabValue, setTabValue] = useState(0);
  
  const [roomBookings, setRoomBookings] = useState([]);
  const [eventBookings, setEventBookings] = useState([]);
  const [restaurantBookings, setRestaurantBookings] = useState([]);
  const [spaBookings, setSpaBookings] = useState([]);
  
  const [loading, setLoading] = useState(true);

  const userId = localStorage.getItem('userId');
  const token = localStorage.getItem('token');
  const BASE_URL = "http://localhost:3001";

  useEffect(() => {
    fetchAllBookings();
  }, []);

  const fetchAllBookings = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };

      // 1. Fetch ROOM Bookings
      const roomRes = await axios.get(`${BASE_URL}/booking`, config);
      const myRooms = (roomRes.data.bookings || []).filter(
        (item) => item.user?._id === userId || item.user === userId
      );
      setRoomBookings(myRooms);

      // 2. Fetch EVENT Bookings
      const eventRes = await axios.get(`${BASE_URL}/eventbooking`, config);
      const myEvents = (eventRes.data.bookings || []).filter(
        (item) => item.user?._id === userId || item.user === userId
      );
      setEventBookings(myEvents);

      // 3. Restaurant
      const restRes = await axios.get(`${BASE_URL}/reservation`, config);
      const myRestBookings = (restRes.data.reservations || []).filter(
        (item) => item.user?._id === userId || item.user === userId
      );
      setRestaurantBookings(myRestBookings);

      // 4. Spa
      const spaRes = await axios.get(`${BASE_URL}/spabooking`, config);
      const mySpaBookings = (spaRes.data.bookings || []).filter(
        (item) => item.user?._id === userId || item.user === userId
      );
      setSpaBookings(mySpaBookings);

      setLoading(false);

    } catch (err) {
      console.error("Error fetching bookings:", err);
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    if (!status) return 'default';
    const s = status.toLowerCase();
    if (s === 'confirmed' || s === 'approved') return 'success';
    if (s === 'cancelled' || s === 'rejected') return 'error';
    return 'warning';
  };

  // --- PRICE CALCULATOR HELPER (Updated) ---
  const getPrice = (booking, type) => {
    // 👇 Yahan maine 'totalAmount' add kar diya hai
    if (booking.totalAmount) return booking.totalAmount;
    if (booking.totalPrice) return booking.totalPrice;
    if (booking.price) return booking.price;
    if (booking.amount) return booking.amount;

    // Calculation Backup (Agar backend se price 0 ya missing aye)
    if (type === 'room' && booking.room?.price && booking.checkInDate && booking.checkOutDate) {
      const start = new Date(booking.checkInDate);
      const end = new Date(booking.checkOutDate);
      const diffTime = Math.abs(end - start);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1; 
      return booking.room.price * diffDays;
    }

    return "N/A";
  };

  return (
    <Container sx={{ py: 5, minHeight: '80vh' }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        My Bookings & Status
      </Typography>

      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={tabValue} onChange={(e, val) => setTabValue(val)} variant="scrollable" scrollButtons="auto">
          <Tab icon={<BedroomParentIcon />} label="Rooms" iconPosition="start" />
          <Tab icon={<EventIcon />} label="Events" iconPosition="start" />
          <Tab icon={<RestaurantIcon />} label="Dining" iconPosition="start" />
          <Tab icon={<SpaIcon />} label="Spa & Wellness" iconPosition="start" />
        </Tabs>
      </Box>

      {loading ? (
        <Box textAlign="center" mt={5}><CircularProgress /></Box>
      ) : (
        <Grid container spacing={3}>
          
          {/* --- ROOMS --- */}
          {tabValue === 0 && (
            roomBookings.length > 0 ? (
              roomBookings.map((booking) => (
                <Grid item xs={12} md={6} key={booking._id}>
                  <Card sx={{ borderLeft: '5px solid #3498db', boxShadow: 2 }}>
                    <CardContent>
                      <Box display="flex" justifyContent="space-between">
                        <Typography variant="h6" fontWeight="bold">
                          {booking.room?.name || booking.roomType || "Room Booking"}
                        </Typography>
                        <Chip label={booking.status || 'Pending'} color={getStatusColor(booking.status)} size="small" />
                      </Box>
                      <Divider sx={{ my: 1 }} />
                      <Typography variant="body2">📅 In: {new Date(booking.checkInDate).toLocaleDateString()}</Typography>
                      <Typography variant="body2">📅 Out: {new Date(booking.checkOutDate).toLocaleDateString()}</Typography>
                      
                      {/* 👇 PRICE UPDATE */}
                      <Typography variant="h6" color="primary" sx={{ mt: 1 }}>
                        💰 Total: Rs. {getPrice(booking, 'room')}
                      </Typography>
                      
                      <Typography variant="caption" color="text.secondary">ID: {booking._id}</Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))
            ) : <Typography sx={{ p: 3 }}>No Room Bookings found.</Typography>
          )}

          {/* --- EVENTS --- */}
          {tabValue === 1 && (
            eventBookings.length > 0 ? (
              eventBookings.map((booking) => (
                <Grid item xs={12} md={6} key={booking._id}>
                  <Card sx={{ borderLeft: '5px solid #9b59b6', boxShadow: 2 }}>
                    <CardContent>
                      <Box display="flex" justifyContent="space-between">
                        <Typography variant="h6" fontWeight="bold">
                          {booking.hall?.name || booking.eventType || "Event"}
                        </Typography>
                        <Chip label={booking.status || 'Pending'} color={getStatusColor(booking.status)} size="small" />
                      </Box>
                      <Divider sx={{ my: 1 }} />
                      <Typography variant="body2">📅 Date: {new Date(booking.eventDate || booking.date).toLocaleDateString()}</Typography>
                      <Typography variant="body2">👥 Guests: {booking.numberOfGuests || booking.guests}</Typography>
                      
                      {/* 👇 PRICE UPDATE */}
                      <Typography variant="h6" color="primary" sx={{ mt: 1 }}>
                        💰 Cost: Rs. {getPrice(booking, 'event')}
                      </Typography>

                    </CardContent>
                  </Card>
                </Grid>
              ))
            ) : <Typography sx={{ p: 3 }}>No Event Bookings found.</Typography>
          )}

          {/* --- RESTAURANT --- */}
          {tabValue === 2 && (
            restaurantBookings.map((booking) => (
              <Grid item xs={12} md={6} key={booking._id}>
                <Card sx={{ borderLeft: '5px solid #e67e22', boxShadow: 2 }}>
                  <CardContent>
                    <Typography variant="h6" fontWeight="bold">{booking.resturant?.name || "Restaurant"}</Typography>
                    <Chip label={booking.status || "Pending"} color={getStatusColor(booking.status)} size="small" sx={{mb:1}} />
                    <Typography variant="body2">📅 {new Date(booking.date).toLocaleDateString()} | ⏰ {booking.time}</Typography>
                    <Typography variant="body2">👥 Guests: {booking.guests}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))
          )}

          {/* --- SPA --- */}
          {tabValue === 3 && (
            spaBookings.map((booking) => (
              <Grid item xs={12} md={6} key={booking._id}>
                <Card sx={{ borderLeft: '5px solid #2ecc71', boxShadow: 2 }}>
                  <CardContent>
                    <Typography variant="h6" fontWeight="bold">{booking.service?.name || "Spa Service"}</Typography>
                    <Chip label={booking.status || "Pending"} color={getStatusColor(booking.status)} size="small" sx={{mb:1}} />
                    <Typography variant="body2">📅 {new Date(booking.date).toLocaleDateString()} | ⏰ {booking.time}</Typography>
                    <Typography variant="h6" color="primary" sx={{mt:1}}>
                      Rs. {booking.service?.price || getPrice(booking, 'spa')}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))
          )}

        </Grid>
      )}
    </Container>
  );
};

export default MyBookings;