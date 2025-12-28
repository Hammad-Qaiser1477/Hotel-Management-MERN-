import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { toast } from 'react-toastify';
import './AddBooking.css';

const AddStaff = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '', 
    phone: '',
    role: 'Receptionist',
    salary: '',
    shift: 'Morning',
    address: '',
    joiningDate: '',
    imageUrl: '',
    status: 'Active'
  });

  const formatDateForInput = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toISOString().split('T')[0];
  };

  useEffect(() => {
    if (isEditMode) {
      const fetchStaff = async () => {
        try {
          const res = await axios.get(`http://localhost:3001/staff/${id}`);
          if (res.data.success) {
            const data = res.data.staff;
            setFormData({
              name: data.name,
              email: data.email,
              phone: data.phone,
              role: data.role,
              salary: data.salary,
              shift: data.shift,
              address: data.address,
              imageUrl: data.imageUrl,
              status: data.status,
              password: '', // Edit mode me password blank rahega
              joiningDate: formatDateForInput(data.joiningDate)
            });
          }
        } catch (err) { toast.error("Error loading staff data"); }
      };
      fetchStaff();
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // 1. Payload Banao (Salary ko Number convert karo)
      const payload = { ...formData, salary: Number(formData.salary) };

      // 2. --- FIX: Agar Edit Mode hai, to password field hata do ---
      // Taake backend empty password update na kare
      if (isEditMode) {
        delete payload.password;
      }

      if (isEditMode) {
        await axios.put(`http://localhost:3001/staff/${id}`, payload);
        toast.success("Staff Updated Successfully!");
      } else {
        await axios.post('http://localhost:3001/staff', payload);
        toast.success("Staff & Login Account Created!");
      }
      navigate('/staff');
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Operation Failed");
    }
  };

  return (
    <div className="booking-form-container">
      <Sidebar />
      <div className="booking-form-content">
        <div className="booking-card" style={{ borderTop: '5px solid #34495e' }}>
          <h2>{isEditMode ? "Edit Employee" : "Add New Employee"}</h2>

          <form onSubmit={handleSubmit}>

            <div className="form-row">
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="e.g. John Doe" />
              </div>
              <div className="form-group">
                <label>Email (Login ID)</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="john@hotel.com" />
              </div>
            </div>

            {/* --- PASSWORD FIELD (Sirf New Staff ke liye dikhega) --- */}
            {!isEditMode && (
                <div className="form-group" style={{backgroundColor: '#fff3cd', padding: '10px', borderRadius: '5px', border: '1px solid #ffeeba'}}>
                    <label style={{color: '#856404'}}>Login Password (Required)</label>
                    <input 
                        type="text" 
                        name="password" 
                        value={formData.password} 
                        onChange={handleChange} 
                        required 
                        placeholder="Assign a password (e.g. 123456)" 
                    />
                </div>
            )}

            <div className="form-row">
              <div className="form-group">
                <label>Phone</label>
                <input type="text" name="phone" value={formData.phone} onChange={handleChange} required placeholder="0300-1234567" />
              </div>
              <div className="form-group">
                <label>Role (Access Level)</label>
                <select name="role" value={formData.role} onChange={handleChange}>
                  <option value="Manager">Manager</option>
                  <option value="Receptionist">Receptionist</option>
                  <option value="Housekeeping">Housekeeping</option>
                  <option value="Maintenance">Maintenance</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Salary (Rs.)</label>
                <input type="number" name="salary" value={formData.salary} onChange={handleChange} required placeholder="e.g. 50000" />
              </div>
              <div className="form-group">
                <label>Shift</label>
                <select name="shift" value={formData.shift} onChange={handleChange}>
                  <option value="Morning">Morning</option>
                  <option value="Evening">Evening</option>
                  <option value="Night">Night</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Joining Date</label>
                <input type="date" name="joiningDate" value={formData.joiningDate} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Status</label>
                <select name="status" value={formData.status} onChange={handleChange}>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Profile Image URL</label>
              <input type="text" name="imageUrl" value={formData.imageUrl} onChange={handleChange} placeholder="https://..." />
            </div>

            <div className="form-group">
              <label>Address</label>
              <textarea name="address" rows="2" value={formData.address} onChange={handleChange} placeholder="Full residential address..." style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}></textarea>
            </div>

            <div className="form-actions">
              <button type="button" className="btn-cancel" onClick={() => navigate('/staff')}>Cancel</button>
              <button type="submit" className="btn-submit" style={{ backgroundColor: '#34495e' }}>{isEditMode ? "Update" : "Create Account"}</button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default AddStaff;