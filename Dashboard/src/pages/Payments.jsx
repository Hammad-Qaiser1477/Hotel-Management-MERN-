import { useEffect, useState } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import { toast } from 'react-toastify';
import { FaMoneyBillWave, FaCheckCircle, FaClock, FaHistory } from 'react-icons/fa';
import './Payments.css';

const Payments = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ total: 0, pending: 0, collected: 0 });

  // Fetch Data
  const fetchPayments = async () => {
    try {
      const res = await axios.get('http://localhost:3001/payment');
      if (res.data.success) {
        const data = res.data.payments;
        setPayments(data);
        calculateStats(data);
      }
    } catch (error) {
      toast.error("Failed to load payment history");
    } finally {
      setLoading(false);
    }
  };

  // Calculate Totals for Top Cards
  const calculateStats = (data) => {
    let total = 0;
    let pending = 0;
    let collected = 0;

    data.forEach(p => {
        total += p.amount;
        if (p.status === 'Success' || p.status === 'Paid') {
            collected += p.amount;
        } else {
            pending += p.amount;
        }
    });

    setStats({ total, pending, collected });
  };

  // Update Status (Pending -> Success)
  const handleMarkAsPaid = async (id) => {
    if (window.confirm("Confirm payment receipt?")) {
        try {
            await axios.put(`http://localhost:3001/payment/${id}`, { 
                status: 'Success',
                method: 'Cash' // Default Cash kar rahe hain, chaho to dropdown laga lena
            });
            toast.success("Payment Recorded Successfully!");
            fetchPayments(); // Refresh list
        } catch (error) {
            toast.error("Update failed");
        }
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  return (
    <div className="page-container">
      <Sidebar />
      <div className="content-area">
        
        <div className="page-header" style={{borderLeft: '5px solid #27ae60'}}>
          <h1><FaMoneyBillWave style={{marginRight:'10px'}}/> Finance & Payments</h1>
        </div>

        {/* --- STATS CARDS --- */}
        <div className="stats-row">
            <div className="stat-box blue">
                <h3>Total Revenue</h3>
                <p>Rs. {stats.total.toLocaleString()}</p>
                <FaHistory className="stat-icon"/>
            </div>
            <div className="stat-box green">
                <h3>Collected</h3>
                <p>Rs. {stats.collected.toLocaleString()}</p>
                <FaCheckCircle className="stat-icon"/>
            </div>
            <div className="stat-box orange">
                <h3>Pending (Due)</h3>
                <p>Rs. {stats.pending.toLocaleString()}</p>
                <FaClock className="stat-icon"/>
            </div>
        </div>

        {/* --- TABLE --- */}
        {loading ? <p>Loading Transactions...</p> : (
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Guest Name</th>
                  <th>Description (Type)</th>
                  <th>Amount</th>
                  <th>Method</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {payments.length > 0 ? (
                  payments.map((pay) => (
                    <tr key={pay._id}>
                      <td>{new Date(pay.createdAt).toLocaleDateString()}</td>
                      
                      <td><strong>{pay.user?.name || "Unknown"}</strong></td>
                      
                      <td>{pay.type || "Room Charge"}</td>
                      
                      <td style={{fontWeight:'bold', color:'#27ae60'}}>Rs. {pay.amount}</td>
                      
                      <td>{pay.method}</td>
                      
                      <td>
                        <span className={`status-badge ${pay.status === 'Success' ? 'paid' : 'pending'}`}>
                            {pay.status === 'Success' ? 'PAID' : 'PENDING'}
                        </span>
                      </td>
                      
                      <td>
                        {pay.status === 'Pending' && (
                            <button 
                                className="btn-pay-now"
                                onClick={() => handleMarkAsPaid(pay._id)}
                            >
                                Mark Paid
                            </button>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="7" className="no-data">No Transactions Found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Payments;