import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { toast } from 'react-toastify';
import './AddBooking.css'; // Consistent Styling

const AddReview = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [rooms, setRooms] = useState([]);

  const [formData, setFormData] = useState({
    user: '',
    room: '',
    rating: 5,
    comment: '',
    isVisible: true
  });

  useEffect(() => {
    // Users aur Rooms lao dropdown ke liye
    const fetchData = async () => {
        try {
            const userRes = await axios.get('http://localhost:3001/user');
            const roomRes = await axios.get('http://localhost:3001/room');
            if (userRes.data.success) setUsers(userRes.data.users);
            if (roomRes.data.success) setRooms(roomRes.data.rooms);
        } catch (err) { console.error(err); }
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...formData, rating: Number(formData.rating) };
      await axios.post('http://localhost:3001/review', payload);
      toast.success("Review Added Successfully!");
      navigate('/reviews');
    } catch (error) {
      toast.error(error.response?.data?.message || "Operation Failed");
    }
  };

  return (
    <div className="booking-form-container">
      <Sidebar />
      <div className="booking-form-content">
        <div className="booking-card" style={{borderTop: '5px solid #f1c40f'}}>
          <h2>Add Guest Feedback</h2>
          
          <form onSubmit={handleSubmit}>
            
            <div className="form-group">
                <label>Select Guest</label>
                <select name="user" value={formData.user} onChange={handleChange} required>
                    <option value="">-- Choose Guest --</option>
                    {users.map((u) => (
                        <option key={u._id} value={u._id}>{u.name} ({u.email})</option>
                    ))}
                </select>
            </div>

            <div className="form-group">
                <label>Select Room</label>
                <select name="room" value={formData.room} onChange={handleChange} required>
                    <option value="">-- Choose Room --</option>
                    {rooms.map((r) => (
                        <option key={r._id} value={r._id}>Room {r.roomNumber}</option>
                    ))}
                </select>
            </div>

            <div className="form-group">
                <label>Rating (1-5 Stars)</label>
                <select name="rating" value={formData.rating} onChange={handleChange}>
                    <option value="5">⭐⭐⭐⭐⭐ (Excellent)</option>
                    <option value="4">⭐⭐⭐⭐ (Good)</option>
                    <option value="3">⭐⭐⭐ (Average)</option>
                    <option value="2">⭐⭐ (Poor)</option>
                    <option value="1">⭐ (Terrible)</option>
                </select>
            </div>

            <div className="form-group">
                <label>Comment / Feedback</label>
                <textarea 
                    name="comment" 
                    rows="4" 
                    value={formData.comment} 
                    onChange={handleChange} 
                    placeholder="Guest's experience..."
                    required
                    style={{width:'100%', padding:'10px', borderRadius:'6px', border:'1px solid #cbd5e1'}}
                ></textarea>
            </div>

            <div className="form-actions">
              <button type="button" className="btn-cancel" onClick={() => navigate('/reviews')}>Cancel</button>
              <button type="submit" className="btn-submit" style={{backgroundColor: '#f1c40f', color:'black'}}>Submit Review</button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default AddReview;