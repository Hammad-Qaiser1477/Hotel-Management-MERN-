import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { toast } from 'react-toastify';
import './AddRoom.css'; // Design wahi purana use kar rahe hain

const UpdateRoom = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // URL se ID li

  const [formData, setFormData] = useState({
    roomNumber: '',
    type: 'Room', 
    pricePerNight: '',
    pricePerHour: '',
    status: 'available',
    images: '' 
  });

  // Data Lana
  const fetchRoomById = async () => {
    try {
      const res = await axios.get(`http://localhost:3001/room/${id}`);
      if (res.data.success) {
        const roomData = res.data.room;
        
        // State update karo
        setFormData({
          roomNumber: roomData.roomNumber,
          type: roomData.type,
          pricePerNight: roomData.pricePerNight,
          pricePerHour: roomData.pricePerHour,
          status: roomData.status,
          // NOTE: Array ko wapis String banana padega taake textarea mein dikhe
          images: roomData.images ? roomData.images.join(', ') : '' 
        });
      }
    } catch (error) {
      toast.error("Error fetching room details");
    }
  };

  useEffect(() => {
    fetchRoomById();
  }, [id]); // [id] zaroori hai taake loop na bane

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Wapis String se Array banao
      const payload = {
        ...formData,
        images: formData.images.split(',').map(url => url.trim()) 
      };

      // NOTE: Update ke liye PUT request use hoti hai, aur URL mein ID jati hai
      const res = await axios.put(`http://localhost:3001/room/${id}`, payload);
      
      if (res.data.success) {
        toast.success("Room Updated Successfully!");
        navigate('/rooms');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update room");
    }
  };

  return (
    <div className="form-container">
      <Sidebar />
      
      <div className="form-content">
        <div className="form-card">
          <h2>Update Room</h2>
          
          <form onSubmit={handleSubmit}>
            
            <div className="form-group">
              <label>Room Number</label>
              <input 
                type="text" 
                name="roomNumber" 
                // Ye value attribute ZAROORI hai data dikhane ke liye
                value={formData.roomNumber} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="form-group">
              <label>Room Type</label>
              <select name="type" onChange={handleChange} value={formData.type}>
                <option value="Room">Standard Room</option>
                <option value="Deluxe">Deluxe</option>
                <option value="Luxury">Luxury</option>
                <option value="VIP">VIP</option>
              </select>
            </div>

            <div style={{ display: 'flex', gap: '15px' }}>
              <div className="form-group" style={{ flex: 1 }}>
                <label>Price Per Night</label>
                <input 
                  type="number" 
                  name="pricePerNight" 
                  value={formData.pricePerNight} 
                  onChange={handleChange} 
                  required 
                />
              </div>

              <div className="form-group" style={{ flex: 1 }}>
                <label>Price Per Hour</label>
                <input 
                  type="number" 
                  name="pricePerHour" 
                  value={formData.pricePerHour} 
                  onChange={handleChange} 
                  required 
                />
              </div>
            </div>

            <div className="form-group">
              <label>Status</label>
              <select name="status" onChange={handleChange} value={formData.status}>
                <option value="available">Available</option>
                <option value="occupied">Occupied</option>
                <option value="cleaning">Cleaning</option>
                <option value="maintenance">Maintenance</option>
              </select>
            </div>

            <div className="form-group">
              <label>Image URLs (Comma separated)</label>
              <textarea 
                name="images" 
                rows="3"
                value={formData.images} // Yahan bhi value chahiye
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <div className="form-actions">
              <button type="button" className="cancel-btn" onClick={() => navigate('/rooms')}>
                Cancel
              </button>
              <button type="submit" className="submit-btn">
                Update Room
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default UpdateRoom;