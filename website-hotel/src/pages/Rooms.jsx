import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { 
  Container, Grid, Card, CardMedia, CardContent, 
  Typography, CardActions, Button, Chip, CircularProgress, Alert, 
  Dialog, DialogTitle, DialogContent, DialogActions, Box 
} from '@mui/material';

// 👇 Import the Review Component (Jo humne pehle banaya tha)
import RoomReviews from '../components/RoomReviews';

const Rooms = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // 👇 Review Modal States
  const [openReview, setOpenReview] = useState(false);
  const [selectedRoomId, setSelectedRoomId] = useState(null);
  const [selectedRoomName, setSelectedRoomName] = useState('');

  const navigate = useNavigate();

  const API_URL = "http://localhost:3001/room"; 
  const BASE_URL = "http://localhost:3001"; 

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const response = await axios.get(API_URL);
        const roomData = Array.isArray(response.data) ? response.data : response.data.rooms || [];
        setRooms(roomData);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching rooms:", err);
        setError("Backend connect nahi ho raha. Make sure server is running.");
        setLoading(false);
      }
    };
    fetchRooms();
  }, []);

  // 👇 Handler to Open Review Modal
  const handleOpenReviews = (room) => {
    setSelectedRoomId(room._id);
    // Title ke liye Room Type + Number mix kar rahe hain
    setSelectedRoomName(`${room.type} (Room ${room.roomNumber})`);
    setOpenReview(true);
  };

  return (
    <Container sx={{ py: 5 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Available Accommodation
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
      
      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '50px' }}>
          <CircularProgress />
        </div>
      ) : (
        <Grid container spacing={4}>
          {rooms.map((room) => (
            <Grid key={room._id} item xs={12} sm={6} md={4}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', boxShadow: 4 }}>
                <CardMedia
                  component="img"
                  height="220"
                  image={
                    room.images && room.images.length > 0 
                      ? (room.images[0].startsWith('http') ? room.images[0] : `${BASE_URL}/uploads/${room.images[0]}`)
                      : "https://via.placeholder.com/400x300"
                  }
                  alt={room.type}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="h5" fontWeight="bold">{room.type}</Typography>
                    <Chip 
                      label={room.status} 
                      color={room.status === 'available' ? 'success' : 'default'} 
                      size="small" 
                    />
                  </div>
                  
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    Room No: {room.roomNumber}
                  </Typography>
                  <Typography variant="h6" color="primary" sx={{ mt: 2 }}>
                    Rs. {room.pricePerNight} / Night
                  </Typography>
                </CardContent>

                <CardActions sx={{ p: 2 }}>
                  <Box display="flex" gap={1} width="100%">
                    {/* BOOK NOW BUTTON */}
                    <Button 
                      variant="contained" 
                      sx={{ flex: 1, bgcolor: '#2c3e50' }}
                      disabled={room.status !== 'available'}
                      onClick={() => navigate(`/book/${room._id}`)}
                    >
                      {room.status === 'available' ? 'Book' : 'Occupied'}
                    </Button>

                    {/* 👇 REVIEWS BUTTON (New) */}
                    <Button 
                      variant="outlined" 
                      color="primary"
                      sx={{ flex: 1 }}
                      onClick={() => handleOpenReviews(room)}
                    >
                      Reviews
                    </Button>
                  </Box>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* 👇 REVIEW DIALOG / POPUP */}
      <Dialog open={openReview} onClose={() => setOpenReview(false)} fullWidth maxWidth="sm">
        <DialogTitle sx={{ bgcolor: '#f5f5f5' }}>
          Reviews for {selectedRoomName}
        </DialogTitle>
        <DialogContent dividers>
          {/* RoomReviews Component ko Room ID pass kar rahe hain */}
          {selectedRoomId && <RoomReviews roomId={selectedRoomId} />}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenReview(false)} color="secondary">Close</Button>
        </DialogActions>
      </Dialog>

    </Container>
  );
};

export default Rooms;