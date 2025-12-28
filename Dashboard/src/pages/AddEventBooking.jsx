import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { toast } from 'react-toastify';
import './AddBooking.css';

const AddEventBooking = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditMode = Boolean(id);

    const [halls, setHalls] = useState([]);
    const [users, setUsers] = useState([]);

    const [formData, setFormData] = useState({
        user: '',
        hall: '',
        eventType: 'Wedding',
        date: '',
        status: 'Confirmed'
    });

    const getTodayDate = () => {
        return new Date().toISOString().split('T')[0];
    };

    const formatDateForInput = (dateString) => {
        if (!dateString) return '';
        return dateString.split('T')[0];
    };

    useEffect(() => {
        axios.get('http://localhost:3001/eventhall')
            .then(res => { if (res.data.success) setHalls(res.data.halls); })
            .catch(err => console.error("Halls Error", err));

        axios.get('http://localhost:3001/user')
            .then(res => { if (res.data.success) setUsers(res.data.users); })
            .catch(err => console.log("User API issue"));

        if (isEditMode) {
            const fetchEvent = async () => {
                try {
                    const res = await axios.get(`http://localhost:3001/eventbooking/${id}`);
                    if (res.data.success) {
                        const data = res.data.event;
                        setFormData({
                            user: data.user?._id || data.user,
                            hall: data.hall?._id || data.hall,
                            eventType: data.eventType,
                            date: formatDateForInput(data.date),
                            status: data.status
                        });
                    }
                } catch (err) {
                    toast.error("Could not load event details");
                }
            };
            fetchEvent();
        }
    }, [id, isEditMode]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const selectedDate = new Date(formData.date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (selectedDate < today) {
            toast.error("You cannot book an event in the past!");
            return;
        }

        try {
            const payload = {
                ...formData,
                user: formData.user.trim(),
                date: formData.date
            };

            if (isEditMode) {
                await axios.put(`http://localhost:3001/eventbooking/${id}`, payload);
                toast.success("Event Updated Successfully!");
            } else {
                await axios.post('http://localhost:3001/eventbooking', payload);
                toast.success("Event Booked Successfully!");
            }
            navigate('/event-bookings');
        } catch (error) {
            toast.error(error.response?.data?.message || "Booking Failed");
        }
    };

    return (
        <div className="booking-form-container">
            <Sidebar />
            <div className="booking-form-content">
                <div className="booking-card">
                    <h2>{isEditMode ? "Edit Event Booking" : "Book New Event"}</h2>

                    <form onSubmit={handleSubmit}>
                        <div className="form-group" style={{ marginBottom: '15px' }}>
                            <label>Select Guest</label>
                            <select name="user" value={formData.user} onChange={handleChange} required disabled={isEditMode}>
                                <option value="">-- Choose Guest --</option>
                                {users.map((u) => (
                                    <option key={u._id} value={u._id}>{u.name} ({u.email})</option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group" style={{ marginBottom: '15px' }}>
                            <label>Select Event Hall</label>
                            <select name="hall" value={formData.hall} onChange={handleChange} required>
                                <option value="">-- Choose Hall --</option>
                                {halls.map((hall) => (
                                    <option key={hall._id} value={hall._id}>
                                        {hall.name} (Cap: {hall.capacity}) - Rs.{hall.pricePerDay}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Event Type</label>
                                <input
                                    type="text"
                                    name="eventType"
                                    value={formData.eventType}
                                    onChange={handleChange}
                                    placeholder="e.g. Wedding, Birthday"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Event Date</label>
                                <input
                                    type="date"
                                    name="date"
                                    value={formData.date}
                                    onChange={handleChange}
                                    min={getTodayDate()}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Booking Status</label>
                            <select name="status" value={formData.status} onChange={handleChange}>
                                <option value="Confirmed">Confirmed</option>
                                <option value="Pending">Pending</option>
                                <option value="Cancelled">Cancelled</option>
                                <option value="Completed">Completed</option>
                            </select>
                        </div>

                        <div className="form-actions">
                            <button type="button" className="btn-cancel" onClick={() => navigate('/event-bookings')}>Cancel</button>
                            <button type="submit" className="btn-submit">
                                {isEditMode ? "Update Event" : "Book Event"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddEventBooking;
