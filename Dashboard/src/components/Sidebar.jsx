import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FaHome, FaBed, FaCalendarCheck, FaUserTie, FaUtensils,
  FaGlassCheers, FaSpa, FaBus, FaTools, FaSwimmingPool,
  FaMoneyBillWave, FaStar, FaSignOutAlt, FaClipboardList, FaCar
} from 'react-icons/fa';
import './Sidebar.css';

const Sidebar = () => {
  const navigate = useNavigate();
  
  // Tera User Model: ["Admin", "Manager", "Receptionist", "Housekeeping", "Guest"]
  const user = JSON.parse(localStorage.getItem('user')) || { name: 'User', role: 'Guest' };
  const role = user.role;

  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleLogoutClick = () => setShowLogoutModal(true);

  const confirmLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  const cancelLogout = () => setShowLogoutModal(false);

  // --- ACCESS GROUPS ---
  const canViewFrontDesk = ['Admin', 'Manager', 'Receptionist'].includes(role);
  const canViewOperations = ['Admin', 'Manager', 'Housekeeping', 'Maintenance'].includes(role); 
  const canViewManagement = ['Admin', 'Manager'].includes(role);
  const canViewFinance = ['Admin'].includes(role);
  return (
    <>
      <div className="sidebar">
        <div className="sidebar-logo">
          <h2>Grand Hotel</h2>
        </div>

        <div className="sidebar-menu">
          {/* 1. Dashboard (Sabke liye except Guest) */}
          {role !== 'Guest' && (
            <Link to="/dashboard" className="menu-item"><FaHome /> Dashboard</Link>
          )}

          {/* 2. ACCOMMODATION (Admin, Manager, Receptionist, Housekeeping) */}
          {/* Housekeeping needs to see Rooms for cleaning status */}
          {(canViewFrontDesk || role === 'Housekeeping') && (
             <>
               <div className="menu-label">Accommodation</div>
               <Link to="/rooms" className="menu-item"><FaBed /> Rooms Status</Link>
               {/* Bookings sirf Front Desk ke liye */}
               {canViewFrontDesk && (
                 <Link to="/bookings" className="menu-item"><FaCalendarCheck /> Room Bookings</Link>
               )}
             </>
          )}

          {/* 3. SERVICES (Events, Dining, Spa - Sirf Front Desk) */}
          {canViewFrontDesk && (
            <>
              <div className="menu-label">Services & POS</div>
              
              <Link to="/event-bookings" className="menu-item"><FaGlassCheers /> Events</Link>
              
              <Link to="/order-food" className="menu-item"><FaUtensils /> Order Food</Link>
              <Link to="/reservations" className="menu-item"><FaClipboardList /> Table Reserv.</Link>
              
              <Link to="/order-spa" className="menu-item"><FaSpa /> Book Spa</Link>

            </>
          )}

          {/* 4. OPERATIONS (Admin, Manager, Housekeeping) */}
          {canViewOperations && (
            <>
              <div className="menu-label">Operations</div>
              
              {/* Housekeeping ka main kaam Maintenance hai */}
              <Link to="/maintenance" className="menu-item"><FaTools /> Maintenance</Link>
              
              {/* Sirf Managers Staff manage karenge, Housekeeping nahi */}
              {canViewManagement && (
                 <Link to="/staff" className="menu-item"><FaUserTie /> Staff Management</Link>
              )}
              
              <Link to="/facilities" className="menu-item"><FaSwimmingPool /> Facilities</Link>
            </>
          )}

          {/* 5. FINANCE (Sirf Admin) */}
          {canViewFinance && (
            <>
              <div className="menu-label">Admin Only</div>
              <Link to="/payments" className="menu-item"><FaMoneyBillWave /> Finance & Revenue</Link>
              <Link to="/reviews" className="menu-item"><FaStar /> Guest Reviews</Link>
              
              {/* Setup Links */}
              <Link to="/restaurant" className="menu-item">Manage Menus</Link>
              <Link to="/spa-services" className="menu-item">Manage Services</Link>
            </>
          )}

        </div>

        <div className="sidebar-footer">
          <p style={{ fontSize: '12px', color: '#888', marginBottom: '5px' }}>
            {user.name} <br/> 
            <span style={{color: '#e94560', fontWeight:'bold', textTransform:'uppercase'}}>
              {user.role}
            </span>
          </p>
          <button onClick={handleLogoutClick} className="logout-btn"><FaSignOutAlt /> Logout</button>
        </div>
      </div>

      {showLogoutModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Logout?</h3>
            <p>End session for {user.email}?</p>
            <div className="modal-actions">
              <button onClick={cancelLogout} className="btn-cancel">No</button>
              <button onClick={confirmLogout} className="btn-confirm">Yes, Logout</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;