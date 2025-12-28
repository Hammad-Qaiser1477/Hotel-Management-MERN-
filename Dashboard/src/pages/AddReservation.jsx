import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { toast } from 'react-toastify';
import './AddBooking.css';

const AddReservation = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const [restaurants, setRestaurants] = useState([]);
  const [users, setUsers] = useState([]);
  
  const [formData, setFormData] = useState({
    user: '', 
    resturant: '', // <--- SPELLING CHANGED HERE
    date: '',
    time: '',
    guests: '',
    status: 'Confirmed'
  });

  const getTodayDate = () => {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    return now.toISOString().split('T')[0];
  };

  const formatDateForInput = (dateString) => {
    if (!dateString) return '';
    return dateString.split('T')[0];
  };

  useEffect(() => {
    // Fetch Restaurants
    axios.get('http://localhost:3001/resturant')
      .then(res => { if(res.data.success) setRestaurants(res.data.resturants); })
      .catch(err => console.error("Restaurant Error", err));

    // Fetch Users
    axios.get('http://localhost:3001/user')
      .then(res => { if(res.data.success) setUsers(res.data.users); })
      .catch(err => console.log("User API issue"));

    // Edit Mode Data
    if (isEditMode) {
      const fetchReservation = async () => {
        try {
          const res = await axios.get(`http://localhost:3001/reservation/${id}`);
          if (res.data.success) {
            const data = res.data.reservation;
            setFormData({
              user: data.user?._id || data.user, 
              // Backend se bhi 'resturant' ya 'restaurant' check karke set karo
              resturant: data.resturant?._id || data.resturant || data.restaurant?._id, 
              date: formatDateForInput(data.date),
              time: data.time,
              guests: data.guests,
              status: data.status
            });
          }
        } catch (err) { toast.error("Could not load reservation details"); }
      };
      fetchReservation();
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const selectedDate = new Date(formData.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
        toast.error("Cannot book in the past!");
        return;
    }

    try {
      const payload = {
        ...formData,
        user: formData.user.trim(),
        guests: Number(formData.guests)
      };

      if (isEditMode) {
        await axios.put(`http://localhost:3001/reservation/${id}`, payload);
        toast.success("Reservation Updated!");
      } else {
        await axios.post('http://localhost:3001/reservation', payload);
        toast.success("Table Reserved Successfully!");
      }
      navigate('/reservations');
    } catch (error) {
      toast.error(error.response?.data?.message || "Reservation Failed");
    }
  };

  return (
    <div className="booking-form-container">
      <Sidebar />
      <div className="booking-form-content">
        <div className="booking-card">
          <h2>{isEditMode ? "Edit Reservation" : "Reserve a Table"}</h2>
          
          <form onSubmit={handleSubmit}>
            
            <div className="form-group" style={{marginBottom: '15px'}}>
              <label>Select Guest</label>
              <select name="user" value={formData.user} onChange={handleChange} required disabled={isEditMode}>
                <option value="">-- Choose Guest --</option>
                {users.map((u) => (
                  <option key={u._id} value={u._id}>{u.name} ({u.email})</option>
                ))}
              </select>
            </div>

            {/* Restaurant Dropdown (name='resturant') */}
            <div className="form-group" style={{marginBottom: '15px'}}>
              <label>Select Restaurant</label>
              <select name="resturant" value={formData.resturant} onChange={handleChange} required>
                <option value="">-- Choose Restaurant --</option>
                {restaurants.map((rest) => (
                  <option key={rest._id} value={rest._id}>
                    {rest.name} (Timings: {rest.timings})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Date</label>
                <input type="date" name="date" value={formData.date} onChange={handleChange} min={getTodayDate()} required />
              </div>
              <div className="form-group">
                <label>Time</label>
                <input type="time" name="time" value={formData.time} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>No. of Guests</label>
                <input type="number" name="guests" value={formData.guests} onChange={handleChange} placeholder="e.g. 4" required />
              </div>
              <div className="form-group">
                <label>Status</label>
                <select name="status" value={formData.status} onChange={handleChange}>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Pending">Pending</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            <div className="form-actions">
              <button type="button" className="btn-cancel" onClick={() => navigate('/reservations')}>Cancel</button>
              <button type="submit" className="btn-submit">{isEditMode ? "Update" : "Reserve Table"}</button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default AddReservation;