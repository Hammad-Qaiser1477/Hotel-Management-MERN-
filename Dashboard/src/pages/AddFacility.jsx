import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { toast } from 'react-toastify';
import './AddBooking.css'; // Standard Form Style

const AddFacility = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    image: '',
    isActive: true // Default Active rahega
  });

  useEffect(() => {
    if (isEditMode) {
      const fetchFacility = async () => {
        try {
          const res = await axios.get(`http://localhost:3001/facilities/${id}`);
          if (res.data.success) {
            setFormData(res.data.facility);
          }
        } catch (err) { toast.error("Error loading data"); }
      };
      fetchFacility();
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    const value = e.target.type === 'select-one' && e.target.name === 'isActive' 
        ? e.target.value === 'true' // String 'true' ko Boolean true banana
        : e.target.value;

    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditMode) {
        await axios.put(`http://localhost:3001/facilities/${id}`, formData);
        toast.success("Facility Updated!");
      } else {
        await axios.post('http://localhost:3001/facilities', formData);
        toast.success("Facility Added!");
      }
      navigate('/facilities');
    } catch (error) {
      toast.error(error.response?.data?.message || "Operation Failed");
    }
  };

  return (
    <div className="booking-form-container">
      <Sidebar />
      <div className="booking-form-content">
        <div className="booking-card" style={{borderTop: '5px solid #2ecc71'}}>
          <h2>{isEditMode ? "Edit Facility" : "Add New Facility"}</h2>
          
          <form onSubmit={handleSubmit}>
            
            <div className="form-group">
                <label>Facility Name</label>
                <input 
                    type="text" 
                    name="name" 
                    value={formData.name} 
                    onChange={handleChange} 
                    required 
                    placeholder="e.g. Swimming Pool, Gym, Free WiFi" 
                />
            </div>

            <div className="form-group">
                <label>Description</label>
                <textarea 
                    name="description" 
                    rows="3"
                    value={formData.description} 
                    onChange={handleChange} 
                    placeholder="Brief details..."
                    style={{width:'100%', padding:'10px', borderRadius:'6px', border:'1px solid #cbd5e1'}}
                ></textarea>
            </div>

            <div className="form-group">
                <label>Image URL</label>
                <input 
                    type="text" 
                    name="image" 
                    value={formData.image} 
                    onChange={handleChange} 
                    placeholder="https://example.com/pool.jpg" 
                />
            </div>

            <div className="form-group">
                <label>Status</label>
                <select name="isActive" value={formData.isActive} onChange={handleChange}>
                    <option value="true">Active (Available)</option>
                    <option value="false">Inactive (Under Maintenance)</option>
                </select>
            </div>

            <div className="form-actions">
              <button type="button" className="btn-cancel" onClick={() => navigate('/facilities')}>Cancel</button>
              <button type="submit" className="btn-submit" style={{backgroundColor: '#2ecc71'}}>Save Facility</button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default AddFacility;