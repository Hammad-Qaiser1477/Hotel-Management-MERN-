import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Box, Typography, TextField, Button, Rating, Avatar, 
  List, ListItem, ListItemAvatar, ListItemText, Divider, Alert 
} from '@mui/material';

const RoomReviews = ({ roomId }) => {
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const userId = localStorage.getItem('userId');
  const token = localStorage.getItem('token');
  const userName = localStorage.getItem('userName'); // Agar login ke waqt save kiya tha
  const BASE_URL = "http://localhost:3001";

  useEffect(() => {
    fetchReviews();
  }, [roomId]);

  // 1. Fetch Reviews
  const fetchReviews = async () => {
    try {
      // Backend se saare reviews mangwao
      const res = await axios.get(`${BASE_URL}/review`);
      
      // Frontend pe filter karo: Sirf IS Room ke reviews chahiye
      // (Backend change nahi kar rahe isliye yahan filter kar rahe hain)
      const roomReviews = res.data.filter(r => r.room === roomId || r.room?._id === roomId);
      
      setReviews(roomReviews);
    } catch (err) {
      console.error("Error fetching reviews", err);
    }
  };

  // 2. Submit Review
  const handleSubmit = async () => {
    if (!token) {
      setError("Please Login to write a review.");
      return;
    }
    if (rating === 0) {
      setError("Please select a star rating.");
      return;
    }
    if (!comment.trim()) {
      setError("Please write a comment.");
      return;
    }

    try {
      const payload = {
        user: userId,
        room: roomId,
        rating: rating,
        comment: comment
      };

      await axios.post(`${BASE_URL}/review`, payload, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setSuccess("Review Added Successfully!");
      setComment('');
      setRating(0);
      fetchReviews(); // Refresh list immediately
      
      // Clear alerts after 3 sec
      setTimeout(() => {
        setSuccess('');
        setError('');
      }, 3000);

    } catch (err) {
      console.error(err);
      setError("Failed to add review. Try again.");
    }
  };

  return (
    <Box sx={{ mt: 2 }}>
      
      {/* --- ADD REVIEW FORM --- */}
      <Box sx={{ p: 2, bgcolor: '#f5f5f5', borderRadius: 2, mb: 3 }}>
        <Typography variant="h6" gutterBottom>Write a Review</Typography>
        
        {error && <Alert severity="error" sx={{ mb: 1 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 1 }}>{success}</Alert>}

        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Typography component="legend" sx={{ mr: 1 }}>Rating:</Typography>
          <Rating
            value={rating}
            onChange={(event, newValue) => setRating(newValue)}
          />
        </Box>
        
        <TextField
          fullWidth
          multiline
          rows={2}
          placeholder="Share your experience..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          sx={{ mb: 2, bgcolor: 'white' }}
        />
        
        <Button variant="contained" onClick={handleSubmit} disabled={!token}>
          {token ? "Post Review" : "Login to Post"}
        </Button>
      </Box>

      {/* --- REVIEWS LIST --- */}
      <Typography variant="h6" sx={{ mb: 1 }}>User Reviews ({reviews.length})</Typography>
      
      {reviews.length === 0 ? (
        <Typography color="text.secondary" sx={{ fontStyle: 'italic' }}>No reviews yet. Be the first!</Typography>
      ) : (
        <List sx={{ maxHeight: 300, overflow: 'auto' }}>
          {reviews.map((rev) => (
            <React.Fragment key={rev._id}>
              <ListItem alignItems="flex-start">
                <ListItemAvatar>
                  <Avatar alt={rev.user?.name || "User"} src="/static/images/avatar/1.jpg" />
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <Box display="flex" alignItems="center">
                      <Typography variant="subtitle2" sx={{ mr: 1, fontWeight: 'bold' }}>
                        {rev.user?.name || "Guest User"} 
                      </Typography>
                      <Rating value={rev.rating} readOnly size="small" />
                    </Box>
                  }
                  secondary={
                    <React.Fragment>
                      <Typography component="span" variant="body2" color="text.primary">
                        {rev.comment}
                      </Typography>
                      <br />
                      <Typography variant="caption" color="text.secondary">
                        {new Date(rev.createdAt).toLocaleDateString()}
                      </Typography>
                    </React.Fragment>
                  }
                />
              </ListItem>
              <Divider variant="inset" component="li" />
            </React.Fragment>
          ))}
        </List>
      )}
    </Box>
  );
};

export default RoomReviews;