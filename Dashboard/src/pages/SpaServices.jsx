import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { toast } from 'react-toastify';
import { FaEdit, FaTrash, FaSpa, FaClock, FaTag, FaPlus } from 'react-icons/fa';
import './SpaServices.css'; // CSS neeche hai

const SpaServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchServices = async () => {
    try {
      const res = await axios.get('http://localhost:3001/spaservice');
      if (res.data.success) {
        setServices(res.data.services);
      }
    } catch (error) {
      toast.error("Failed to load services");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this service?")) {
      try {
        await axios.delete(`http://localhost:3001/spaservice/${id}`);
        toast.success("Service Deleted");
        fetchServices();
      } catch (error) {
        toast.error("Error deleting service");
      }
    }
  };

  useEffect(() => { fetchServices(); }, []);

  return (
    <div className="page-container">
      <Sidebar />
      <div className="content-area">
        <div className="page-header" style={{borderLeft: '5px solid #00cec9'}}>
          <h1><FaSpa style={{marginRight:'10px'}}/> Spa Menu</h1>
          <button className="add-btn" style={{backgroundColor: '#00cec9'}} onClick={() => navigate('/add-spa-service')}>
            <FaPlus /> Add Service
          </button>
        </div>

        {loading ? <p>Loading...</p> : (
          <div className="spa-grid">
            {services.length > 0 ? (
              services.map((item) => (
                <div key={item._id} className="spa-card">
                  <div className="spa-icon-box"><FaSpa /></div>
                  <div className="spa-info">
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <div className="spa-meta">
                        <span><FaClock /> {item.duration} Mins</span>
                        <span style={{fontWeight:'bold', color:'#00cec9'}}><FaTag /> Rs. {item.price}</span>
                    </div>
                  </div>
                  <div className="spa-actions">
                    <button className="action-icon edit" onClick={() => navigate(`/edit-spa-service/${item._id}`)}><FaEdit /></button>
                    <button className="action-icon delete" onClick={() => handleDelete(item._id)}><FaTrash /></button>
                  </div>
                </div>
              ))
            ) : <div className="no-data">No Services Found.</div>}
          </div>
        )}
      </div>
    </div>
  );
};

export default SpaServices;