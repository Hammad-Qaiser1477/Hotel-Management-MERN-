import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { toast } from 'react-toastify';
import './AddBooking.css'; // Form styling

const AddSpaService = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    name: '', description: '', duration: '', price: ''
  });

  useEffect(() => {
    if (isEditMode) {
      const fetchService = async () => {
        try {
          const res = await axios.get(`http://localhost:3001/spaservice/${id}`);
          if (res.data.success) setFormData(res.data.service);
        } catch (err) { toast.error("Error loading data"); }
      };
      fetchService();
    }
  }, [id, isEditMode]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...formData, duration: Number(formData.duration), price: Number(formData.price) };
      if (isEditMode) {
        await axios.put(`http://localhost:3001/spaservice/${id}`, payload);
        toast.success("Service Updated!");
      } else {
        await axios.post('http://localhost:3001/spaservice', payload);
        toast.success("Service Added!");
      }
      navigate('/spa-services');
    } catch (error) { toast.error("Operation Failed"); }
  };

  return (
    <div className="booking-form-container">
      <Sidebar />
      <div className="booking-form-content">
        <div className="booking-card" style={{borderTop: '5px solid #00cec9'}}>
          <h2>{isEditMode ? "Edit Spa Service" : "Add New Spa Service"}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
                <label>Service Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="e.g. Thai Massage" />
            </div>
            <div className="form-group">
                <label>Description</label>
                <input type="text" name="description" value={formData.description} onChange={handleChange} required placeholder="Short details..." />
            </div>
            <div className="form-row">
                <div className="form-group">
                    <label>Duration (Mins)</label>
                    <input type="number" name="duration" value={formData.duration} onChange={handleChange} required placeholder="60" />
                </div>
                <div className="form-group">
                    <label>Price (Rs.)</label>
                    <input type="number" name="price" value={formData.price} onChange={handleChange} required placeholder="3000" />
                </div>
            </div>
            <div className="form-actions">
              <button type="button" className="btn-cancel" onClick={() => navigate('/spa-services')}>Cancel</button>
              <button type="submit" className="btn-submit" style={{backgroundColor: '#00cec9'}}>Save Service</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddSpaService;