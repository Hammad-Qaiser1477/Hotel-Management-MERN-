import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { toast } from 'react-toastify';
import { FaStar, FaTrash, FaPlus, FaQuoteLeft, FaUser, FaBed } from 'react-icons/fa';
import './Reviews.css';

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Fetch Reviews
  const fetchReviews = async () => {
    try {
      const res = await axios.get('http://localhost:3001/review');
      if (res.data.success) {
        setReviews(res.data.reviews);
      }
    } catch (error) {
      toast.error("Failed to load reviews");
    } finally {
      setLoading(false);
    }
  };

  // Delete Review
  const handleDelete = async (id) => {
    if (window.confirm("Delete this review?")) {
      try {
        await axios.delete(`http://localhost:3001/review/${id}`);
        toast.success("Review Deleted");
        fetchReviews();
      } catch (error) {
        toast.error("Error deleting review");
      }
    }
  };

  // Helper: Convert Number to Stars
  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
        <FaStar key={i} color={i < rating ? "#f1c40f" : "#e0e0e0"} />
    ));
  };

  useEffect(() => { fetchReviews(); }, []);

  return (
    <div className="page-container">
      <Sidebar />
      <div className="content-area">
        <div className="page-header" style={{borderLeft: '5px solid #f1c40f'}}>
          <h1><FaStar style={{marginRight:'10px', color:'#f1c40f'}}/> Guest Reviews</h1>
          <button className="add-btn" style={{backgroundColor: '#f1c40f', color:'black'}} onClick={() => navigate('/add-review')}>
            <FaPlus /> Add Feedback
          </button>
        </div>

        {loading ? <p>Loading Reviews...</p> : (
          <div className="review-grid">
            {reviews.length > 0 ? (
              reviews.map((item) => (
                <div key={item._id} className="review-card">
                  <div className="review-header">
                    <div className="user-info">
                        <span className="icon-circle"><FaUser /></span>
                        <div>
                            <h4>{item.user?.name || "Anonymous"}</h4>
                            <small>{new Date(item.createdAt).toLocaleDateString()}</small>
                        </div>
                    </div>
                    <div className="rating-box">
                        {renderStars(item.rating)}
                    </div>
                  </div>

                  <div className="review-body">
                    <FaQuoteLeft className="quote-icon" />
                    <p>{item.comment}</p>
                  </div>

                  <div className="review-footer">
                    <span className="room-tag"><FaBed /> Room {item.room?.roomNumber || "N/A"}</span>
                    <button className="delete-icon" onClick={() => handleDelete(item._id)}>
                        <FaTrash />
                    </button>
                  </div>
                </div>
              ))
            ) : <div className="no-data">No Reviews Yet.</div>}
          </div>
        )}
      </div>
    </div>
  );
};

export default Reviews;