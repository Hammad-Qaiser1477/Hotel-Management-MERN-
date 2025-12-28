import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { toast } from 'react-toastify';
import './Bookings.css'; 

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchBookings = async () => {
    try {
      const res = await axios.get('http://localhost:3001/booking');
      if (res.data.success) {
        setBookings(res.data.bookings);
      }
    } catch (error) {
      toast.error("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Cancel this booking?")) {
      try {
        await axios.delete(`http://localhost:3001/booking/${id}`);
        toast.success("Booking Cancelled");
        fetchBookings();
      } catch (error) {
        toast.error("Error cancelling booking");
      }
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString();
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div className="booking-container">
      <Sidebar />
      <div className="booking-content">
        <div className="booking-header">
          <h1>Room Bookings</h1>
          <button className="add-btn" onClick={() => navigate('/add-booking')}>+ New Booking</button>
        </div>

        {loading ? <p>Loading...</p> : (
          <table className="booking-table">
            <thead>
              <tr>
                <th>Guest</th>
                <th>Room</th>
                <th>Dates</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.length > 0 ? (
                bookings.map((booking) => (
                  <tr key={booking._id}>
                    <td><strong>{booking.user?.name || "Guest"}</strong></td>
                    <td>{booking.room?.roomNumber || "N/A"}</td>
                    <td>
                        <div style={{fontSize:'12px'}}>In: {formatDate(booking.checkInDate)}</div>
                        <div style={{fontSize:'12px'}}>Out: {formatDate(booking.checkOutDate)}</div>
                    </td>
                    <td>Rs. {booking.totalAmount}</td>
                    <td>
                      <span className={`badge-status status-${booking.status}`}>
                        {booking.status}
                      </span>
                    </td>
                    <td>
                      {/* Only Show Edit if NOT Completed */}
                      {booking.status !== 'Completed' && (
                        <button
                          className="btn-edit" 
                          style={{ marginRight: '8px', padding: '5px 10px', background: '#f39c12', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                          onClick={() => navigate(`/edit-booking/${booking._id}`)}
                        >
                          Edit
                        </button>
                      )}

                      <button
                        style={{ marginRight: '8px', padding: '5px 10px', background: '#3498db', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                        onClick={() => navigate(`/booking-bill/${booking._id}`)}
                      >
                        Bill
                      </button>
                      
                      <button
                        className="btn-cancel-booking"
                        onClick={() => handleDelete(booking._id)}
                      >
                        Cancel
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="6" className="no-data">No Bookings Found</td></tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Bookings;