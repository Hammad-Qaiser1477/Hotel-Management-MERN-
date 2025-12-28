import { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { toast } from 'react-toastify';
import './BookingBill.css';

const BookingBill = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    
    const [booking, setBooking] = useState(null);
    const [charges, setCharges] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBill = async () => {
            try {
                const res = await axios.get(`http://localhost:3001/booking/bill/${id}`);
                if (res.data.success) {
                    setBooking(res.data.booking);
                    setCharges(res.data.extraCharges);
                }
            } catch {
                toast.error("Could not generate bill");
            } finally {
                setLoading(false);
            }
        };
        fetchBill();
    }, [id]);

    if (loading) return <p style={{ marginLeft: '260px', padding: '20px' }}>Generating Bill...</p>;
    if (!booking) return <p>Booking not found</p>;

    const roomRent = booking.totalAmount;
    const extraTotal = charges.reduce((sum, c) => sum + Number(c.amount), 0);
    const grandTotal = roomRent + extraTotal;

    // --- LOGIC CHANGE HERE ---
    // Sirf tab 'Completed' mano jab status explicitly 'Completed' ho.
    // Payment 'Paid' hone par bhi button dikhega agar status update nahi hua.
    const isCheckedOut = booking.status === 'Completed';

    const getServiceType = (text) => {
        if (!text) return 'Service';
        const t = text.toLowerCase();
        if (t.includes('food') || t.includes('restaurant')) return 'Dining';
        if (t.includes('spa') || t.includes('massage')) return 'Wellness';
        if (t.includes('transport') || t.includes('taxi')) return 'Travel';
        return 'Service';
    };

    const handleCheckout = () => {
        if (isCheckedOut) return; // Extra safety

        navigate('/process-payment', {
            state: {
                bookingId: booking._id,
                guestName: booking.user?.name,
                roomNumber: booking.room?.roomNumber,
                totalAmount: grandTotal, 
                email: booking.user?.email,
                userId: booking.user?._id
            }
        });
    };

    return (
        <div className="bill-container">
            <Sidebar />
            <div className="bill-content">
                <div className="invoice-card">

                    {/* HEADER */}
                    <div className="invoice-header">
                        <div>
                            <h1>INVOICE</h1>
                            <p>Booking ID: #{booking._id.slice(-6).toUpperCase()}</p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <h3>Grand Hotel</h3>
                            <p>{new Date().toLocaleDateString()}</p>
                            
                            {/* Status Badge */}
                            <span style={{
                                background: isCheckedOut ? '#27ae60' : '#f39c12',
                                color: 'white', padding: '5px 10px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold'
                            }}>
                                {isCheckedOut ? 'CHECKED OUT' : 'ACTIVE / DUE'}
                            </span>
                        </div>
                    </div>

                    <hr />

                    {/* GUEST INFO */}
                    <div className="guest-info">
                        <div>
                            <strong>Guest:</strong> {booking.user?.name}<br />
                            <strong>Email:</strong> {booking.user?.email}
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <strong>Room:</strong> {booking.room?.roomNumber} ({booking.room?.type})<br />
                            <strong>Check-In:</strong> {new Date(booking.checkInDate).toLocaleDateString()}
                        </div>
                    </div>

                    {/* BILL TABLE */}
                    <table className="bill-table">
                        <thead>
                            <tr>
                                <th>Description</th>
                                <th>Type</th>
                                <th>Date</th>
                                <th style={{ textAlign: 'right' }}>Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Room Charges ({booking.bookingType})</td>
                                <td><span className="badge-room">Accommodation</span></td>
                                <td>{new Date(booking.checkInDate).toLocaleDateString()}</td>
                                <td style={{ textAlign: 'right', fontWeight: 'bold' }}>Rs. {roomRent}</td>
                            </tr>
                            {charges.map((charge) => (
                                <tr key={charge._id}>
                                    <td>{charge.type}</td>
                                    <td><span className="badge-service">{getServiceType(charge.type)}</span></td>
                                    <td>{new Date(charge.createdAt).toLocaleDateString()}</td>
                                    <td style={{ textAlign: 'right' }}>Rs. {charge.amount}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {/* TOTALS */}
                    <div className="invoice-footer">
                        <div className="total-row"><span>Subtotal (Room):</span><span>Rs. {roomRent}</span></div>
                        <div className="total-row"><span>Extra Services:</span><span>Rs. {extraTotal}</span></div>
                        <div className="total-row grand-total"><span>GRAND TOTAL:</span><span>Rs. {grandTotal}</span></div>
                    </div>

                    {/* ACTIONS */}
                    <div className="bill-actions">
                        <button className="btn-print" onClick={() => window.print()}>Print Invoice</button>
                        
                        {/* --- BUTTON LOGIC UPDATE --- */}
                        {/* Button sirf tab gayab hoga jab status 'Completed' ho */}
                        {isCheckedOut ? (
                            <button 
                                className="btn-checkout" 
                                style={{background: '#27ae60', cursor: 'default', boxShadow: 'none'}} 
                                disabled
                            >
                                CHECKED OUT
                            </button>
                        ) : (
                            <button className="btn-checkout" onClick={handleCheckout}>
                                Checkout
                            </button>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
};

export default BookingBill;