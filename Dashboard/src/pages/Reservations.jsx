import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { toast } from 'react-toastify';
import './Bookings.css'; 

const Reservations = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchReservations = async () => {
    try {
      const res = await axios.get('http://localhost:3001/reservation');
      if (res.data.success) {
        setReservations(res.data.reservations);
      }
    } catch (error) {
      toast.error("Failed to load reservations");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Cancel this reservation?")) {
      try {
        await axios.delete(`http://localhost:3001/reservation/${id}`);
        toast.success("Reservation Cancelled");
        fetchReservations();
      } catch (error) {
        toast.error("Error cancelling reservation");
      }
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return dateString.split('T')[0];
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  return (
    <div className="booking-container">
      <Sidebar />
      <div className="booking-content">
        <div className="booking-header">
          <h1>Table Reservations</h1>
          <button 
            className="add-btn" 
            style={{background: '#e67e22'}} 
            onClick={() => navigate('/add-reservation')}
          >
            + New Reservation
          </button>
        </div>

        {loading ? <p>Loading...</p> : (
          <table className="booking-table">
            <thead>
              <tr>
                <th>Guest Name</th>
                <th>Restaurant</th>
                <th>Date</th>
                <th>Time</th>
                <th>Guests</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reservations.length > 0 ? (
                reservations.map((item) => (
                  <tr key={item._id}>
                    <td><strong>{item.user?.name || "Unknown"}</strong></td>
                    
                    {/* SPELLING CHANGE: restaurant -> resturant */}
                    <td>{item.resturant?.name || "N/A"}</td>
                    
                    <td>{formatDate(item.date)}</td>
                    <td>{item.time}</td>
                    <td>{item.guests} People</td>
                    
                    <td>
                      <span className={`badge-status status-${item.status}`}>
                        {item.status}
                      </span>
                    </td>
                    
                    <td>
                      <button 
                        className="btn-edit" 
                        onClick={() => navigate(`/edit-reservation/${item._id}`)}
                      >
                        Edit
                      </button>
                      <button 
                        className="btn-cancel-booking"
                        onClick={() => handleDelete(item._id)}
                      >
                        Cancel
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="7" className="no-data">No Reservations Found</td></tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Reservations;