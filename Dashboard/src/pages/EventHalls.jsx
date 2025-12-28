import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { toast } from 'react-toastify';
import './EventHalls.css'; // CSS Import

const EventHalls = () => {
  const [halls, setHalls] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Fetch Halls
  const fetchHalls = async () => {
    try {
      const res = await axios.get('http://localhost:3001/eventhall');
      if (res.data.success) {
        setHalls(res.data.halls);
      }
    } catch (error) {
      toast.error("Failed to load halls");
    } finally {
      setLoading(false);
    }
  };

  // Delete Hall
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this hall?")) {
      try {
        await axios.delete(`http://localhost:3001/eventhall/${id}`);
        toast.success("Hall Deleted Successfully");
        fetchHalls();
      } catch (error) {
        toast.error("Error deleting hall");
      }
    }
  };

  useEffect(() => {
    fetchHalls();
  }, []);

  return (
    <div className="page-container">
      <Sidebar />
      <div className="content-area">
        <div className="page-header">
          <h1>Event Halls</h1>
          <button className="add-btn" onClick={() => navigate('/add-event-hall')}>
            + Add New Hall
          </button>
        </div>

        {loading ? <p>Loading Halls...</p> : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Hall Name</th>
                <th>Capacity</th>
                <th>Price / Day</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {halls.length > 0 ? (
                halls.map((hall) => (
                  <tr key={hall._id}>
                    <td>
                      <img 
                        src={hall.images && hall.images.length > 0 ? hall.images[0] : "https://placehold.co/60x40?text=No+Img"} 
                        alt="Hall" 
                        className="room-image"
                        onError={(e) => {e.target.onerror = null; e.target.src="https://placehold.co/60x40?text=No+Img"}}
                      />
                    </td>
                    <td><strong>{hall.name}</strong></td>
                    <td>{hall.capacity} People</td>
                    <td style={{fontWeight: 'bold'}}>Rs. {hall.pricePerDay}</td>
                    <td>
                      <button 
                        className="edit-btn" // Rooms wali CSS use hogi
                        style={{marginRight: '10px', padding: '6px 12px', background: '#f39c12', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer'}}
                        onClick={() => navigate(`/edit-event-hall/${hall._id}`)}
                      >
                        Edit
                      </button>
                      <button className="delete-btn" onClick={() => handleDelete(hall._id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="5" className="no-data">No Halls Found.</td></tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default EventHalls;