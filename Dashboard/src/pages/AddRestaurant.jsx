import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { toast } from 'react-toastify';
import { FaTrash, FaPlus, FaUtensils } from 'react-icons/fa'; // Icons Import
import './AddRestaurant.css';

const AddRestaurant = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    name: '',
    timings: '',
    menu: [] 
  });

  const [timeInputs, setTimeInputs] = useState({ open: '', close: '' });

  const formatTime12Hour = (time24) => {
    if (!time24) return '';
    const [hours, minutes] = time24.split(':');
    let h = parseInt(hours, 10);
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12;
    h = h ? h : 12; 
    return `${h}:${minutes} ${ampm}`;
  };

  const convertTo24Hour = (time12) => {
    if (!time12) return '';
    const [time, modifier] = time12.split(' ');
    let [hours, minutes] = time.split(':');
    if (hours === '12') hours = '00';
    if (modifier === 'PM') hours = parseInt(hours, 10) + 12;
    return `${hours}:${minutes}`;
  };

  useEffect(() => {
    if (isEditMode) {
      const fetchRestaurant = async () => {
        try {
          const res = await axios.get(`http://localhost:3001/resturant/${id}`);
          if (res.data.success) {
            const data = res.data.resturant;
            setFormData(data);
            if (data.timings && data.timings.includes(' - ')) {
                const [start, end] = data.timings.split(' - ');
                setTimeInputs({ open: convertTo24Hour(start), close: convertTo24Hour(end) });
            }
          }
        } catch (err) { toast.error("Could not load data"); }
      };
      fetchRestaurant();
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleTimeChange = (e) => {
    const { name, value } = e.target;
    const updatedTimes = { ...timeInputs, [name]: value };
    setTimeInputs(updatedTimes);
    if (updatedTimes.open && updatedTimes.close) {
        const formattedString = `${formatTime12Hour(updatedTimes.open)} - ${formatTime12Hour(updatedTimes.close)}`;
        setFormData(prev => ({ ...prev, timings: formattedString }));
    }
  };

  // Menu Logic
  const addMenuItem = () => {
    setFormData({
      ...formData,
      menu: [...formData.menu, { itemName: '', price: '', category: '', image: '' }]
    });
  };

  const removeMenuItem = (index) => {
    const updatedMenu = formData.menu.filter((_, i) => i !== index);
    setFormData({ ...formData, menu: updatedMenu });
  };

  const handleMenuChange = (index, e) => {
    const { name, value } = e.target;
    const updatedMenu = [...formData.menu];
    updatedMenu[index][name] = value;
    setFormData({ ...formData, menu: updatedMenu });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditMode) {
        await axios.put(`http://localhost:3001/resturant/${id}`, formData);
        toast.success("Menu Updated Successfully!");
      } else {
        await axios.post('http://localhost:3001/resturant', formData);
        toast.success("Restaurant Created Successfully!");
      }
      navigate('/restaurant');
    } catch (error) {
      toast.error(error.response?.data?.message || "Operation Failed");
    }
  };

  return (
    <div className="form-container">
      <Sidebar />
      <div className="form-content">
        <div className="rest-card">
          <h2><FaUtensils style={{marginRight:'10px'}}/> {isEditMode ? "Manage Restaurant & Menu" : "Add New Restaurant"}</h2>
          
          <form onSubmit={handleSubmit}>
            
            <div className="form-group">
                <label>Restaurant Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="e.g. The Royal Kitchen" />
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label>Opening Time</label>
                    <input type="time" name="open" value={timeInputs.open} onChange={handleTimeChange} required />
                </div>
                <div className="form-group">
                    <label>Closing Time</label>
                    <input type="time" name="close" value={timeInputs.close} onChange={handleTimeChange} required />
                </div>
            </div>

            <div className="form-group">
                <label style={{fontSize:'12px'}}>Preview Timing:</label>
                <input type="text" value={formData.timings} readOnly style={{background:'#f9f9f9', color:'#666', border:'none', fontStyle:'italic'}} />
            </div>

            <hr style={{margin: '30px 0', border: '0', borderTop: '1px solid #f1f2f6'}}/>
            
            <div className="menu-header">
                <h3>Menu Items</h3>
                <button type="button" className="btn-add-item" onClick={addMenuItem}><FaPlus /> Add Dish</button>
            </div>

            {formData.menu.length === 0 ? (
                <div className="no-items"> No items added yet. Click "Add Dish" to start.</div>
            ) : (
                <div className="menu-grid">
                    {formData.menu.map((item, index) => (
                        <div key={index} className="menu-card">
                            {/* Image Preview */}
                            <img 
                                src={item.image || "https://placehold.co/80?text=Dish"} 
                                alt="Dish" 
                                className="menu-img-preview"
                                onError={(e) => {e.target.src="https://placehold.co/80?text=No+Img"}}
                            />
                            
                            {/* Inputs */}
                            <div className="menu-inputs">
                                <input 
                                    type="text" name="itemName" value={item.itemName} 
                                    onChange={(e) => handleMenuChange(index, e)} 
                                    placeholder="Dish Name (e.g. Biryani)" 
                                    className="compact-input" required 
                                    style={{fontWeight:'bold'}}
                                />
                                <input 
                                    type="text" name="category" value={item.category} 
                                    onChange={(e) => handleMenuChange(index, e)} 
                                    placeholder="Category (e.g. Main Course)" 
                                    className="compact-input" 
                                />
                                <input 
                                    type="number" name="price" value={item.price} 
                                    onChange={(e) => handleMenuChange(index, e)} 
                                    placeholder="Price (Rs.)" 
                                    className="compact-input" required 
                                />
                                <input 
                                    type="text" name="image" value={item.image} 
                                    onChange={(e) => handleMenuChange(index, e)} 
                                    placeholder="Image URL" 
                                    className="compact-input" style={{fontSize:'11px'}}
                                />
                            </div>

                            {/* Delete Button */}
                            <button type="button" className="btn-remove-icon" onClick={() => removeMenuItem(index)}>
                                <FaTrash />
                            </button>
                        </div>
                    ))}
                </div>
            )}

            <div className="form-actions">
              <button type="button" className="cancel-btn" onClick={() => navigate('/restaurant')}>Cancel</button>
              <button type="submit" className="submit-btn">{isEditMode ? "Save Changes" : "Create Restaurant"}</button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default AddRestaurant;