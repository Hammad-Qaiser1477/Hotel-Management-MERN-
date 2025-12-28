import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  CardMedia,
  Box,
  CircularProgress,
  Chip,
  Divider,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const Events = () => {
  const [halls, setHalls] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const BASE_URL = "http://localhost:3001";

  useEffect(() => {
    const fetchHalls = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/eventhall`);
        const data = Array.isArray(res.data) ? res.data : res.data.halls || [];
        setHalls(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchHalls();
  }, []);

  const getHallImage = (hall, index) => {
    if (hall.images && hall.images.length > 0) {
      const img = hall.images[0];
      return img.startsWith("http") ? img : `${BASE_URL}/uploads/${img}`;
    }
    return `https://source.unsplash.com/600x400/?wedding,hall,party&sig=${index}`;
  };

  return (
    <Container sx={{ py: 5 }}>
      <Typography variant="h3" textAlign="center" fontWeight="bold" gutterBottom>
        Event Venues & Halls
      </Typography>
      {loading ? (
        <Box textAlign="center"><CircularProgress /></Box>
      ) : (
        <Grid container spacing={4}>
          {halls.map((hall, index) => (
            <Grid item key={hall._id} xs={12} md={6}>
              <Card sx={{ height: "100%", display: "flex", flexDirection: "column", boxShadow: 4 }}>
                <CardMedia
                  component="img"
                  height="300"
                  image={getHallImage(hall, index)}
                  alt={hall.name}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <Typography variant="h4" fontWeight="bold">{hall.name}</Typography>
                    <Chip label={`Capacity: ${hall.capacity}`} color="primary" variant="outlined" />
                  </div>
                  <Divider sx={{ my: 2 }} />
                  <Typography variant="h5" color="error" fontWeight="bold">
                    Rs. {hall.pricePerDay} <span style={{fontSize:'16px', color:'gray', fontWeight:'normal'}}>/ Day</span>
                  </Typography>
                  <Button
                    variant="contained"
                    fullWidth
                    size="large"
                    sx={{ mt: 3, bgcolor: "#8e44ad" }}
                    onClick={() => navigate(`/book-event/${hall._id}`)}
                  >
                    Book Venue
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
          {halls.length === 0 && (
            <Typography sx={{ width: "100%", textAlign: "center", mt: 4, color: "gray" }}>
              No Event Halls added yet.
            </Typography>
          )}
        </Grid>
      )}
    </Container>
  );
};

export default Events;
