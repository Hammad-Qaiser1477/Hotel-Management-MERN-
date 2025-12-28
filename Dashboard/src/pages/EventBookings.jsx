import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { toast } from 'react-toastify';
import './Bookings.css';

const EventBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Fetch Event Bookings
  const fetchBookings = async () => {
    try {
      const res = await axios.get('http://localhost:3001/eventbooking');
      if (res.data.success) {
        setBookings(res.data.events);
      }
    } catch (error) {
      toast.error("Failed to load event bookings");
    } finally {
      setLoading(false);
    }
  };

  // Delete Booking
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to cancel this event?")) {
      try {
        await axios.delete(`http://localhost:3001/eventbooking/${id}`);
        toast.success("Event Cancelled Successfully");
        fetchBookings();
      } catch (error) {
        toast.error("Error cancelling event");
      }
    }
  };

  // Date Formatter
const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  // Date object mat banao, seedha string kaat lo
  return dateString.split('T')[0]; 
};

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div className="booking-container">
      <Sidebar />
      <div className="booking-content">
        <div className="booking-header">
          <h1>Event Bookings</h1>
          <button 
            className="add-btn" 
            style={{background: '#8e44ad'}} // Purple button for events
            onClick={() => navigate('/add-event-booking')}
          >
            + Book Event
          </button>
        </div>

        {loading ? <p>Loading Events...</p> : (
          <table className="booking-table">
            <thead>
              <tr>
                <th>Guest</th>
                <th>Hall Name</th>
                <th>Event Type</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.length > 0 ? (
                bookings.map((item) => (
                  <tr key={item._id}>
                    {/* Populate User */}
                    <td><strong>{item.user?.name || "Unknown"}</strong></td>
                    
                    {/* Populate Hall */}
                    <td>{item.hall?.name || "N/A"}</td>
                    
                    <td>
                        <span style={{background: '#e8daef', color: '#8e44ad', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold'}}>
                            {item.eventType}
                        </span>
                    </td>
                    
                    <td>{formatDate(item.date)}</td>
                    
                    <td>
                      <span className={`badge-status status-${item.status}`}>
                        {item.status}
                      </span>
                    </td>
                    
                    <td>
                      <button 
                        className="btn-edit" 
                        onClick={() => navigate(`/edit-event-booking/${item._id}`)}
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
                <tr><td colSpan="6" className="no-data">No Event Bookings Found</td></tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default EventBookings;