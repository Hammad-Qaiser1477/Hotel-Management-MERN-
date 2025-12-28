import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { toast } from 'react-toastify';
import './AddRoom.css'; // CSS Import

const AddRoom = () => {
  const navigate = useNavigate();

  // Form States
  const [formData, setFormData] = useState({
    roomNumber: '',
    type: 'Room', 
    pricePerNight: '',
    pricePerHour: '',
    status: 'available',
    images: '' // User se URL string lenge
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Backend ko array chahiye, toh comma se split karke array banayenge
      const payload = {
        ...formData,
        images: formData.images.split(',').map(url => url.trim()) 
      };

      const res = await axios.post('http://localhost:3001/room', payload);
      
      if (res.data.success) {
        toast.success("Room Created Successfully!");
        navigate('/rooms');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create room");
    }
  };

  return (
    <div className="form-container">
      <Sidebar />
      
      <div className="form-content">
        <div className="form-card">
          <h2>Add New Room</h2>
          
          <form onSubmit={handleSubmit}>
            
            {/* Room Number */}
            <div className="form-group">
              <label>Room Number</label>
              <input 
                type="text" 
                name="roomNumber" 
                placeholder="e.g. A-101" 
                onChange={handleChange} 
                required 
              />
            </div>

            {/* Room Type */}
            <div className="form-group">
              <label>Room Type</label>
              <select name="type" onChange={handleChange} value={formData.type}>
                <option value="Room">Standard Room</option>
                <option value="Deluxe">Deluxe</option>
                <option value="Luxury">Luxury</option>
                <option value="VIP">VIP</option>
              </select>
            </div>

            {/* Prices (Flex Layout) */}
            <div style={{ display: 'flex', gap: '15px' }}>
              <div className="form-group" style={{ flex: 1 }}>
                <label>Price Per Night</label>
                <input 
                  type="number" 
                  name="pricePerNight" 
                  placeholder="e.g. 5000" 
                  onChange={handleChange} 
                  required 
                />
              </div>

              <div className="form-group" style={{ flex: 1 }}>
                <label>Price Per Hour</label>
                <input 
                  type="number" 
                  name="pricePerHour" 
                  placeholder="e.g. 500" 
                  onChange={handleChange} 
                  required 
                />
              </div>
            </div>

            {/* Status */}
            <div className="form-group">
              <label>Initial Status</label>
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
                placeholder="https://example.com/img1.jpg, https://example.com/img2.jpg" 
                onChange={handleChange}
                required
              ></textarea>
            </div>

            {/* Action Buttons */}
            <div className="form-actions">
              <button type="button" className="cancel-btn" onClick={() => navigate('/rooms')}>
                Cancel
              </button>
              <button type="submit" className="submit-btn">
                Create Room
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default AddRoom;