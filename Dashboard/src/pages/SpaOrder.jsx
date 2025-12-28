import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { toast } from 'react-toastify';
import './AddBooking.css';

const SpaOrder = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]); 
  const [services, setServices] = useState([]); 
  
  const [selectedBooking, setSelectedBooking] = useState('');
  const [selectedService, setSelectedService] = useState('');
  const [appointmentDate, setAppointmentDate] = useState('');

  // Local Time Helper (Past date disable)
  const getMinDateTime = () => {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    return now.toISOString().slice(0, 16);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const bookRes = await axios.get('http://localhost:3001/booking');
        const spaRes = await axios.get('http://localhost:3001/spaservice');
        
        if (bookRes.data.success) {
            setBookings(bookRes.data.bookings.filter(b => b.status === 'Confirmed'));
        }
        if (spaRes.data.success) {
            setServices(spaRes.data.services);
        }
      } catch (err) { toast.error("Error loading data"); }
    };
    fetchData();
  }, []);

  const handleCharge = async (e) => {
    e.preventDefault();
    if (!selectedBooking || !selectedService || !appointmentDate) {
        toast.error("All fields required!"); return;
    }

    try {
        const bookingDetail = bookings.find(b => b._id === selectedBooking);
        const serviceDetail = services.find(s => s._id === selectedService);
        const displayDate = new Date(appointmentDate).toLocaleString();

        const paymentData = {
            user: bookingDetail.user._id,
            bookingId: selectedBooking,
            amount: serviceDetail.price,
            type: `Spa: ${serviceDetail.name} (on ${displayDate})`, // Bill Details
            method: 'Room Charge',
            status: 'Pending'
        };

        const res = await axios.post('http://localhost:3001/payment', paymentData);
        if (res.data.success) {
            toast.success("Spa Charged to Room! 💆‍♀️");
            navigate(`/booking-bill/${selectedBooking}`); // Bill dikhao
        }
    } catch (error) { toast.error("Failed to charge"); }
  };

  return (
    <div className="booking-form-container">
      <Sidebar />
      <div className="booking-form-content">
        <div className="booking-card" style={{borderTop: '5px solid #00cec9'}}>
          <h2>Book & Charge Spa</h2>
          <form onSubmit={handleCharge}>
            
            <div className="form-group">
                <label>Select Guest / Room</label>
                <select value={selectedBooking} onChange={(e) => setSelectedBooking(e.target.value)} required>
                    <option value="">-- Select Active Room --</option>
                    {bookings.map(b => (
                        <option key={b._id} value={b._id}>Room {b.room?.roomNumber} - {b.user?.name}</option>
                    ))}
                </select>
            </div>

            <div className="form-group">
                <label>Select Service</label>
                <select value={selectedService} onChange={(e) => setSelectedService(e.target.value)} required>
                    <option value="">-- Choose Service --</option>
                    {services.map(s => (
                        <option key={s._id} value={s._id}>{s.name} - Rs. {s.price}</option>
                    ))}
                </select>
            </div>

            <div className="form-group">
                <label>Date & Time</label>
                <input type="datetime-local" value={appointmentDate} onChange={(e) => setAppointmentDate(e.target.value)} min={getMinDateTime()} required />
            </div>

            <button type="submit" className="btn-submit" style={{marginTop:'20px', backgroundColor:'#00cec9'}}>Confirm & Charge to Bill</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SpaOrder;