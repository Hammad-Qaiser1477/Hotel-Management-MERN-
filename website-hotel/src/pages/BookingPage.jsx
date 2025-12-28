import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Container, Typography, TextField, Button, Paper, Box, Alert } from '@mui/material';

const BookingPage = () => {
  const { roomId } = useParams(); // URL se Room ID li
  const navigate = useNavigate();

  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [totalPrice, setTotalPrice] = useState(0);
  const [roomDetails, setRoomDetails] = useState(null); // Room ka naam aur price store karne ke liye
  const [error, setError] = useState('');

  // 1. Room ki details mangwao (Taake Price pata chale)
  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const res = await axios.get(`http://localhost:3001/room/${roomId}`);
        // Data structure handle karna
        const room = res.data.room || res.data; 
        setRoomDetails(room);
      } catch (err) {
        console.error("Room details fetch error:", err);
        setError("Room details load nahi hui.");
      }
    };
    fetchRoom();
  }, [roomId]);

  // 2. Total Price Calculation
  useEffect(() => {
    if (checkIn && checkOut && roomDetails) {
      const start = new Date(checkIn);
      const end = new Date(checkOut);
      const diffTime = Math.abs(end - start);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays > 0) {
        setTotalPrice(diffDays * roomDetails.pricePerNight);
      } else {
        setTotalPrice(0);
      }
    }
  }, [checkIn, checkOut, roomDetails]);

  // 3. BOOKING SUBMIT (Automatic ID Logic)
  const handleBooking = async () => {
    try {
      // 🔥 MAGIC: Login karte waqt jo ID save ki thi, wo yahan utha li
      const userId = localStorage.getItem('userId');

      if (!userId) {
        alert("Please Login First!");
        navigate('/login');
        return;
      }

      const payload = {
        user: userId,       // <-- Automatic ID
        room: roomId,       // <-- Automatic Room ID
        checkInDate: checkIn,
        checkOutDate: checkOut,
        totalAmount: totalPrice
      };

      console.log("Sending Booking:", payload);

      await axios.post('http://localhost:3001/booking', payload);
      
      alert('Booking Successful! We have received your request.');
      navigate('/'); // Wapas ghar bhejo
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Booking Failed. Please try again.");
    }
  };

  if (!roomDetails) return <Typography sx={{mt:5, textAlign:'center'}}>Loading Room Details...</Typography>;

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Book Room: {roomDetails.type}
        </Typography>
        
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Typography variant="h6" color="primary" gutterBottom>
          Rate: Rs. {roomDetails.pricePerNight} / Night
        </Typography>

        <Box component="form" sx={{ mt: 2 }}>
          <TextField
            label="Check-in Date"
            type="date"
            fullWidth
            margin="normal"
            InputLabelProps={{ shrink: true }}
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
          />
          
          <TextField
            label="Check-out Date"
            type="date"
            fullWidth
            margin="normal"
            InputLabelProps={{ shrink: true }}
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
          />

          <Typography variant="h5" sx={{ mt: 3, fontWeight: 'bold' }}>
            Total Amount: Rs. {totalPrice}
          </Typography>

          <Button 
            variant="contained" 
            fullWidth 
            size="large"
            sx={{ mt: 3, bgcolor: '#e67e22' }}
            onClick={handleBooking}
            disabled={totalPrice <= 0}
          >
            Confirm & Pay
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default BookingPage;