import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { toast } from 'react-toastify';
import './AddBooking.css';

const AddBooking = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const [rooms, setRooms] = useState([]);
  const [users, setUsers] = useState([]); 
  
  const [formData, setFormData] = useState({
    user: '', 
    room: '',
    bookingType: 'Night',
    checkInDate: '',
    checkOutDate: '',
    totalAmount: 0,
    status: 'Confirmed',
    paymentStatus: 'Pending'
  });

  // FIX 1: Correct Local Date-Time for Input
  // Ye function Current Local Time nikalega 'YYYY-MM-DDTHH:MM' format mein
  const getMinDateTime = () => {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    return now.toISOString().slice(0, 16);
  };

  const formatDateTimeForInput = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toISOString().slice(0, 16);
  };

  useEffect(() => {
    axios.get('http://localhost:3001/room')
      .then(res => { if (res.data.success) setRooms(res.data.rooms); })
      .catch(err => console.error("Rooms Error", err));

    axios.get('http://localhost:3001/user')
      .then(res => { if (res.data.success) setUsers(res.data.users); })
      .catch(err => console.log("User API not found"));

    if (isEditMode) {
      const fetchBooking = async () => {
        try {
          const res = await axios.get(`http://localhost:3001/booking/${id}`);
          if (res.data.success) {
            const data = res.data.booking;
            setFormData({
              user: data.user?._id || data.user, 
              room: data.room?._id || data.room,
              bookingType: data.bookingType || 'Night',
              checkInDate: formatDateTimeForInput(data.checkInDate),
              checkOutDate: formatDateTimeForInput(data.checkOutDate),
              totalAmount: data.totalAmount,
              status: data.status,
              paymentStatus: data.paymentStatus
            });
          }
        } catch (err) {
          toast.error("Could not load booking");
        }
      };
      fetchBooking();
    }
  }, [id, isEditMode]);

  useEffect(() => {
    if (formData.room && formData.checkInDate && formData.checkOutDate) {
      const selectedRoom = rooms.find(r => r._id === formData.room);
      if (selectedRoom) {
        const start = new Date(formData.checkInDate);
        const end = new Date(formData.checkOutDate);
        const diffMs = end - start;

        if (diffMs > 0) {
          let calculatedPrice = 0;
          if (formData.bookingType === 'Hour') {
            const hours = Math.ceil(diffMs / (1000 * 60 * 60));
            calculatedPrice = hours * Number(selectedRoom.pricePerHour);
          } else {
            const days = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
            const nights = days > 0 ? days : 1;
            calculatedPrice = nights * Number(selectedRoom.pricePerNight);
          }
          setFormData(prev => ({ ...prev, totalAmount: calculatedPrice }));
        }
      }
    }
  }, [formData.room, formData.checkInDate, formData.checkOutDate, formData.bookingType, rooms]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // FIX 2: Strict Validation on Submit
    const checkIn = new Date(formData.checkInDate);
    const now = new Date();

    if (checkIn < now) {
      toast.error("You cannot book for a past date/time!");
      return;
    }

    try {
      const payload = {
        ...formData,
        user: formData.user.trim(),
        totalAmount: Number(formData.totalAmount)
      };

      if (isEditMode) {
        await axios.put(`http://localhost:3001/booking/${id}`, payload);
        toast.success("Booking Updated Successfully!");
      } else {
        await axios.post('http://localhost:3001/booking', payload);
        toast.success("Booking Created Successfully!");
      }
      navigate('/bookings');
    } catch (error) {
      toast.error(error.response?.data?.message || "Operation Failed");
    }
  };

  return (
    <div className="booking-form-container">
      <Sidebar />
      <div className="booking-form-content">
        <div className="booking-card">
          <h2>{isEditMode ? "Edit Booking" : "Create New Booking"}</h2>

          <form onSubmit={handleSubmit}>
            <div className="form-group" style={{ marginBottom: '15px' }}>
              <label>Select Guest</label>
              {users.length > 0 ? (
                <select name="user" value={formData.user} onChange={handleChange} required disabled={isEditMode}>
                  <option value="">-- Choose Guest --</option>
                  {users.map((u) => (
                    <option key={u._id} value={u._id}>{u.name} ({u.email})</option>
                  ))}
                </select>
              ) : (
                <input type="text" name="user" placeholder="Paste Guest ID" value={formData.user} onChange={handleChange} required disabled={isEditMode} />
              )}
            </div>

            <div className="form-group" style={{ marginBottom: '15px' }}>
              <label>Select Room</label>
              <select name="room" value={formData.room} onChange={handleChange} required>
                <option value="">-- Choose Room --</option>
                {rooms.map((room) => (
                  <option key={room._id} value={room._id}>
                    Room {room.roomNumber} ({room.type}) - Night: {room.pricePerNight} / Hour: {room.pricePerHour}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group" style={{ marginBottom: '15px' }}>
              <label>Booking Type</label>
              <select name="bookingType" value={formData.bookingType} onChange={handleChange}>
                <option value="Night">Per Night (Daily)</option>
                <option value="Hour">Per Hour (Hourly)</option>
              </select>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Check-In Date & Time</label>
                <input
                  type="datetime-local"
                  name="checkInDate"
                  value={formData.checkInDate}
                  onChange={handleChange}
                  min={getMinDateTime()}
                  required
                />
              </div>
              <div className="form-group">
                <label>Check-Out Date & Time</label>
                <input
                  type="datetime-local"
                  name="checkOutDate"
                  value={formData.checkOutDate}
                  onChange={handleChange}
                  min={formData.checkInDate || getMinDateTime()}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Total Amount</label>
                <input type="number" name="totalAmount" value={formData.totalAmount} readOnly style={{ backgroundColor: '#e9ecef' }} />
              </div>
              <div className="form-group">
                <label>Status</label>
                <select name="status" value={formData.status} onChange={handleChange}>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Pending">Pending</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Payment Status</label>
              <select name="paymentStatus" value={formData.paymentStatus} onChange={handleChange}>
                <option value="Pending">Pending</option>
                <option value="Paid">Paid</option>
                <option value="Refunded">Refunded</option>
              </select>
            </div>

            <div className="form-actions">
              <button type="button" className="btn-cancel" onClick={() => navigate('/bookings')}>Cancel</button>
              <button type="submit" className="btn-submit">{isEditMode ? "Update" : "Confirm"}</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddBooking;
