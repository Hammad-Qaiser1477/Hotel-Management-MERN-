import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { toast } from 'react-toastify';
import './AddRoom.css'; // Design same rakhne ke liye AddRoom wali CSS use kar lo

const AddEventHall = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    name: '',
    capacity: '',
    pricePerDay: '',
    images: ''
  });

  useEffect(() => {
    if (isEditMode) {
      const fetchHall = async () => {
        try {
          const res = await axios.get(`http://localhost:3001/eventhall/${id}`);
          if (res.data.success) {
            const hall = res.data.hall;
            setFormData({
              name: hall.name,
              capacity: hall.capacity,
              pricePerDay: hall.pricePerDay,
              images: hall.images ? hall.images.join(', ') : ''
            });
          }
        } catch (err) { toast.error("Could not load hall data"); }
      };
      fetchHall();
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        // String to Array conversion
        images: formData.images.split(',').map(url => url.trim())
      };

      if (isEditMode) {
        await axios.put(`http://localhost:3001/eventhall/${id}`, payload);
        toast.success("Hall Updated Successfully!");
      } else {
        await axios.post('http://localhost:3001/eventhall', payload);
        toast.success("Hall Created Successfully!");
      }
      navigate('/event-halls');
    } catch (error) {
      toast.error(error.response?.data?.message || "Operation Failed");
    }
  };

  return (
    <div className="form-container">
      <Sidebar />
      <div className="form-content">
        <div className="form-card">
          <h2>{isEditMode ? "Edit Event Hall" : "Add New Event Hall"}</h2>
          
          <form onSubmit={handleSubmit}>
            
            <div className="form-group">
              <label>Hall Name</label>
              <input 
                type="text" 
                name="name" 
                value={formData.name} 
                onChange={handleChange} 
                placeholder="e.g. Grand Ballroom"
                required 
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Capacity (People)</label>
                <input 
                  type="number" 
                  name="capacity" 
                  value={formData.capacity} 
                  onChange={handleChange} 
                  placeholder="e.g. 500"
                  required 
                />
              </div>
              <div className="form-group">
                <label>Price Per Day</label>
                <input 
                  type="number" 
                  name="pricePerDay" 
                  value={formData.pricePerDay} 
                  onChange={handleChange} 
                  placeholder="e.g. 50000"
                  required 
                />
              </div>
            </div>

            <div className="form-group">
              <label>Image URLs (Comma separated)</label>
              <textarea 
                name="images" 
                rows="3"
                value={formData.images}
                onChange={handleChange}
                placeholder="https://img1.jpg, https://img2.jpg"
                required
              ></textarea>
            </div>

            <div className="form-actions">
              <button type="button" className="cancel-btn" onClick={() => navigate('/event-halls')}>Cancel</button>
              <button type="submit" className="submit-btn">{isEditMode ? "Update Hall" : "Create Hall"}</button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default AddEventHall;