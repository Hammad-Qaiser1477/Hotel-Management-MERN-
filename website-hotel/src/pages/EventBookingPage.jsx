import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Container,
  Typography,
  TextField,
  Button,
  Paper,
  Box,
  Alert,
  MenuItem,
} from "@mui/material";

const EventBookingPage = () => {
  const { hallId } = useParams();
  const navigate = useNavigate();

  const [eventDate, setEventDate] = useState("");
  const [eventType, setEventType] = useState("");
  const [hallDetails, setHallDetails] = useState(null);
  const [error, setError] = useState("");

  const BASE_URL = "http://localhost:3001";

  // Fetch hall details
  useEffect(() => {
    const fetchHall = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/eventhall/${hallId}`);
        const hall = res.data.hall || res.data;
        setHallDetails(hall);
      } catch (err) {
        console.error(err);
        setError("Hall details load nahi hui.");
      }
    };
    fetchHall();
  }, [hallId]);

  // Handle Booking
  const handleBooking = async () => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      alert("Please login first!");
      navigate("/login");
      return;
    }
    if (!eventDate) {
      alert("Please select event date!");
      return;
    }
    if (!hallId) {
      alert("Invalid hall selected!");
      return;
    }

    const payload = {
      hall: hallId,        // ✅ Backend expects 'hall'
      user: userId,        // ✅ Backend expects 'user'
      date: eventDate,     // ✅ Backend expects 'date'
      eventType,           // optional
    };

    try {
      console.log("Sending Event Booking:", payload);
      await axios.post(`${BASE_URL}/eventbooking`, payload);
      alert("Booking request sent to admin!");
      navigate("/events");
    } catch (err) {
      console.error("AxiosError:", err.response);
      alert(err.response?.data?.message || "Booking Failed");
    }
  };

  if (!hallDetails)
    return (
      <Typography sx={{ mt: 5, textAlign: "center" }}>
        Loading Hall Details...
      </Typography>
    );

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Book Event Hall: {hallDetails.name}
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Typography variant="h6" color="primary" gutterBottom>
          Price: Rs. {hallDetails.pricePerDay} / Day
        </Typography>

        <Box component="form" sx={{ mt: 2 }}>
          <TextField
            select
            label="Event Type"
            fullWidth
            margin="normal"
            value={eventType}
            onChange={(e) => setEventType(e.target.value)}
          >
            <MenuItem value="Wedding">Wedding</MenuItem>
            <MenuItem value="Birthday">Birthday</MenuItem>
            <MenuItem value="Conference">Conference</MenuItem>
          </TextField>

          <TextField
            label="Event Date"
            type="date"
            fullWidth
            margin="normal"
            InputLabelProps={{ shrink: true }}
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
          />

          <Typography variant="h5" sx={{ mt: 3, fontWeight: "bold" }}>
            Total Amount: Rs. {hallDetails.pricePerDay}
          </Typography>

          <Button
            variant="contained"
            fullWidth
            size="large"
            sx={{ mt: 3, bgcolor: "#8e44ad" }}
            onClick={handleBooking}
            disabled={!eventDate}
          >
            Confirm Booking
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default EventBookingPage;
