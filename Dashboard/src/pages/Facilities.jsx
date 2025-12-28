import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { toast } from 'react-toastify';
import { FaEdit, FaTrash, FaSwimmingPool, FaCheckCircle, FaTimesCircle, FaPlus } from 'react-icons/fa';
import './SpaServices.css'; // Wahi Card Wala Design

const Facilities = () => {
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Fetch Data
  const fetchFacilities = async () => {
    try {
      const res = await axios.get('http://localhost:3001/facilities');
      if (res.data.success) {
        setFacilities(res.data.facilities);
      }
    } catch (error) {
      toast.error("Failed to load facilities");
    } finally {
      setLoading(false);
    }
  };

  // Delete
  const handleDelete = async (id) => {
    if (window.confirm("Remove this facility?")) {
      try {
        await axios.delete(`http://localhost:3001/facilities/${id}`);
        toast.success("Facility Removed");
        fetchFacilities();
      } catch (error) {
        toast.error("Error removing facility");
      }
    }
  };

  useEffect(() => { fetchFacilities(); }, []);

  return (
    <div className="page-container">
      <Sidebar />
      <div className="content-area">
        <div className="page-header" style={{borderLeft: '5px solid #2ecc71'}}>
          <h1><FaSwimmingPool style={{marginRight:'10px'}}/> Hotel Facilities</h1>
          <button className="add-btn" style={{backgroundColor: '#2ecc71'}} onClick={() => navigate('/add-facility')}>
            <FaPlus /> Add New Facility
          </button>
        </div>

        {loading ? <p>Loading...</p> : (
          <div className="spa-grid">
            {facilities.length > 0 ? (
              facilities.map((item) => (
                <div key={item._id} className="spa-card" style={{borderTop: '4px solid #2ecc71'}}>
                  <img 
                    src={item.image || "https://placehold.co/300x150?text=Facility"} 
                    alt={item.name}
                    style={{width:'100%', height:'150px', objectFit:'cover', borderRadius:'8px', marginBottom:'15px'}}
                    onError={(e) => {e.target.src="https://placehold.co/300x150?text=No+Img"}}
                  />
                  
                  <div className="spa-info">
                    <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                        <h3 style={{margin:0}}>{item.name}</h3>
                        {item.isActive ? 
                            <span style={{color:'green', fontSize:'12px', display:'flex', alignItems:'center', gap:'4px'}}><FaCheckCircle/> Active</span> : 
                            <span style={{color:'red', fontSize:'12px', display:'flex', alignItems:'center', gap:'4px'}}><FaTimesCircle/> Inactive</span>
                        }
                    </div>
                    <p style={{marginTop:'10px'}}>{item.description}</p>
                  </div>

                  <div className="spa-actions">
                    <button className="action-icon edit" onClick={() => navigate(`/edit-facility/${item._id}`)}><FaEdit /></button>
                    <button className="action-icon delete" onClick={() => handleDelete(item._id)}><FaTrash /></button>
                  </div>
                </div>
              ))
            ) : <div className="no-data">No Facilities Added Yet.</div>}
          </div>
        )}
      </div>
    </div>
  );
};

export default Facilities;