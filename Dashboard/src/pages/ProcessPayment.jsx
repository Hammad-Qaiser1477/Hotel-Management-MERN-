import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import { toast } from 'react-toastify';
import { FaMoneyBillWave, FaCreditCard, FaCheckCircle, FaUser, FaBed } from 'react-icons/fa';
import './ProcessPayment.css';

const ProcessPayment = () => {
    const { state } = useLocation();
    const navigate = useNavigate();

    if (!state) {
        return <p style={{padding:'40px', marginLeft:'260px'}}>No Booking Selected. Go back to Bill.</p>;
    }

    // Hamein userId bhi chahiye jo piche se aayegi
    const { bookingId, guestName, roomNumber, totalAmount, userId } = state;

    const [paymentMethod, setPaymentMethod] = useState('Cash');
    const [isProcessing, setIsProcessing] = useState(false);

    const handleFinalPayment = async () => {
        setIsProcessing(true);
        try {
            // 1. UPDATE BOOKING STATUS
            await axios.put(`http://localhost:3001/booking/${bookingId}`, {
                status: 'Completed',       
                paymentStatus: 'Paid'      
            });

            // 2. CREATE PAYMENT RECORD (Ye missing tha)
            // Ab ye Payments List me show hoga
            await axios.post('http://localhost:3001/payment', {
                user: userId, // Guest ID
                bookingId: bookingId,
                amount: totalAmount,
                type: 'Final Settlement (Checkout)', // Description
                method: paymentMethod,
                status: 'Success'
            });

            toast.success(`Checkout Complete! Payment Recorded.`);
            navigate('/bookings'); 
        } catch (error) {
            console.error(error);
            toast.error("Payment Failed. Try again.");
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="payment-container">
            <Sidebar />
            <div className="payment-content">
                <div className="payment-card">
                    <div className="payment-header">
                        <h2>Checkout & Payment</h2>
                        <p>Final Settlement</p>
                    </div>

                    <div className="summary-box">
                        <div className="summary-row">
                            <span><FaUser /> Guest:</span>
                            <strong>{guestName}</strong>
                        </div>
                        <div className="summary-row">
                            <span><FaBed /> Room:</span>
                            <strong>{roomNumber}</strong>
                        </div>
                        <div className="summary-row total-highlight">
                            <span>Payable Amount:</span>
                            <span>Rs. {totalAmount}</span>
                        </div>
                    </div>

                    <div className="method-section">
                        <h3>Select Payment Method</h3>
                        <div className="method-options">
                            <label className={`method-card ${paymentMethod === 'Cash' ? 'active' : ''}`}>
                                <input type="radio" name="method" value="Cash" checked={paymentMethod === 'Cash'} onChange={(e) => setPaymentMethod(e.target.value)}/>
                                <FaMoneyBillWave size={24}/> <span>Cash</span>
                            </label>
                            <label className={`method-card ${paymentMethod === 'Card' ? 'active' : ''}`}>
                                <input type="radio" name="method" value="Card" checked={paymentMethod === 'Card'} onChange={(e) => setPaymentMethod(e.target.value)}/>
                                <FaCreditCard size={24}/> <span>Card</span>
                            </label>
                            <label className={`method-card ${paymentMethod === 'Online' ? 'active' : ''}`}>
                                <input type="radio" name="method" value="Online" checked={paymentMethod === 'Online'} onChange={(e) => setPaymentMethod(e.target.value)}/>
                                <FaCheckCircle size={24}/> <span>Online</span>
                            </label>
                        </div>
                    </div>

                    <button className="btn-confirm-pay" onClick={handleFinalPayment} disabled={isProcessing}>
                        {isProcessing ? "Processing..." : `Confirm & Checkout`}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProcessPayment;