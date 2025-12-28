import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { toast } from 'react-toastify';
import './AddRestaurant.css';

const FoodOrder = () => {
  const navigate = useNavigate();
  
  const [bookings, setBookings] = useState([]); 
  const [restaurants, setRestaurants] = useState([]);
  
  const [selectedBooking, setSelectedBooking] = useState('');
  const [selectedRestaurant, setSelectedRestaurant] = useState('');
  const [cart, setCart] = useState([]);
  const [totalBill, setTotalBill] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const bookRes = await axios.get('http://localhost:3001/booking');
        const restRes = await axios.get('http://localhost:3001/resturant');
        
        if (bookRes.data.success) {
            // Sirf Active (Confirmed) Bookings lao
            const active = bookRes.data.bookings.filter(b => b.status === 'Confirmed');
            setBookings(active);
        }
        if (restRes.data.success) {
            setRestaurants(restRes.data.resturants);
        }
      } catch (err) { toast.error("Error loading data"); }
    };
    fetchData();
  }, []);

  const addToCart = (item) => {
    setCart([...cart, item]);
    setTotalBill(prev => prev + Number(item.price));
  };

  const removeFromCart = (index) => {
    const item = cart[index];
    setTotalBill(prev => prev - Number(item.price));
    setCart(cart.filter((_, i) => i !== index));
  };

  const handlePlaceOrder = async () => {
    if (!selectedBooking) {
        toast.error("Please select a Room first!");
        return;
    }
    if (cart.length === 0) {
        toast.error("Cart is empty!");
        return;
    }

    try {
        const bookingDetails = bookings.find(b => b._id === selectedBooking);

        // --- 1. ITEMS KE NAAM NIKALO ---
        // Example: ["Pizza", "Burger", "Coke"]
        const itemNames = cart.map(i => i.itemName).join(', ');

        const paymentData = {
            user: bookingDetails.user._id,
            bookingId: selectedBooking,
            amount: totalBill,
            // --- 2. YAHAN TYPE MEIN BHEJO ---
            type: `Food Order: ${itemNames}`, 
            method: 'Room Charge',
            status: 'Pending'
        };

        const res = await axios.post('http://localhost:3001/payment', paymentData);
        if (res.data.success) {
            toast.success("Order added to Room Bill!");
            setCart([]);
            setTotalBill(0);
            // User ko turant Bill dikhana hai to ye line uncomment karo:
            // navigate(`/booking-bill/${selectedBooking}`);
        }
    } catch (error) {
        console.error(error);
        toast.error("Order Failed");
    }
  };

  const currentMenu = restaurants.find(r => r._id === selectedRestaurant)?.menu || [];

  return (
    <div className="form-container">
      <Sidebar />
      <div className="form-content" style={{flexDirection:'row', gap:'20px', alignItems:'start'}}>
        
        {/* Left Side: Menu */}
        <div className="rest-card" style={{flex: 2}}>
          <h2>Order Food</h2>
          <div className="form-row">
            <div className="form-group">
                <label>Select Guest / Room</label>
                <select value={selectedBooking} onChange={(e) => setSelectedBooking(e.target.value)}>
                    <option value="">-- Select Active Room --</option>
                    {bookings.map(b => (
                        <option key={b._id} value={b._id}>
                            Room {b.room?.roomNumber} - {b.user?.name}
                        </option>
                    ))}
                </select>
            </div>
            <div className="form-group">
                <label>Select Restaurant</label>
                <select value={selectedRestaurant} onChange={(e) => setSelectedRestaurant(e.target.value)}>
                    <option value="">-- Select Menu --</option>
                    {restaurants.map(r => (
                        <option key={r._id} value={r._id}>{r.name}</option>
                    ))}
                </select>
            </div>
          </div>
          <hr/>
          <div className="menu-grid">
            {currentMenu.length > 0 ? (
                currentMenu.map((item, index) => (
                    <div key={index} className="menu-card" onClick={() => addToCart(item)} style={{cursor:'pointer', borderColor: '#2ecc71'}}>
                        <div className="menu-inputs">
                            <h4 style={{margin:0}}>{item.itemName}</h4>
                            <span style={{fontWeight:'bold', color:'#e67e22'}}>Rs. {item.price}</span>
                        </div>
                        <button type="button" className="btn-add-item" style={{marginLeft:'auto'}}>+</button>
                    </div>
                ))
            ) : <p style={{textAlign:'center'}}>Select a restaurant to view menu.</p>}
          </div>
        </div>

        {/* Right Side: Bill */}
        <div className="rest-card" style={{flex: 1, position:'sticky', top:'20px', borderTop:'5px solid #2ecc71'}}>
            <h2>Cart</h2>
            {cart.length === 0 ? <p style={{color:'#999'}}>Empty</p> : (
                <ul style={{listStyle:'none', padding:0}}>
                    {cart.map((item, i) => (
                        <li key={i} style={{display:'flex', justifyContent:'space-between', padding:'10px 0', borderBottom:'1px solid #eee'}}>
                            <span>{item.itemName}</span>
                            <div style={{display:'flex', gap:'10px'}}>
                                <strong>{item.price}</strong>
                                <span onClick={() => removeFromCart(i)} style={{color:'red', cursor:'pointer'}}>x</span>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
            <div style={{marginTop:'20px', borderTop:'2px dashed #ccc', paddingTop:'15px'}}>
                <div style={{display:'flex', justifyContent:'space-between', fontSize:'18px', fontWeight:'bold'}}>
                    <span>Total:</span>
                    <span>Rs. {totalBill}</span>
                </div>
                <button 
                    onClick={handlePlaceOrder}
                    style={{width:'100%', padding:'15px', marginTop:'15px', background:'#27ae60', color:'white', border:'none', borderRadius:'8px', fontWeight:'bold', cursor:'pointer'}}
                >
                    Charge to Room
                </button>
            </div>
        </div>

      </div>
    </div>
  );
};

export default FoodOrder;