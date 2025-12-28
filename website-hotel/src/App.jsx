import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// --- COMPONENTS ---
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// --- PAGES ---
import Home from './pages/Home';
import Rooms from './pages/Rooms';
import Login from './pages/Login';
import Signup from './pages/Signup';
import BookingPage from './pages/BookingPage';
import Services from './pages/Services';
import Events from './pages/Events';
import EventBookingPage from './pages/EventBookingPage';
import MyBookings from './pages/MyBookings';
import Facilities from './pages/Facilities'; // ✅ Facilities Import Kiya

function App() {
  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        
        {/* Navbar Hamesha Top pe */}
        <Navbar />

        {/* Main Content */}
        <div style={{ flex: 1 }}>
          <Routes>
            
            {/* --- PUBLIC ROUTES (Sab ke liye khule hain) --- */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            
            {/* Pages jo bina login ke khulne chahiye */}
            <Route path="/" element={<Home />} />
            <Route path="/rooms" element={<Rooms />} />
            <Route path="/services" element={<Services />} />
            <Route path="/events" element={<Events />} />
            
            {/* ✅ Facilities Route Added */}
            <Route path="/facilities" element={<Facilities />} />

            {/* --- PROTECTED ROUTES (Sirf Login walon ke liye) --- */}
            
            {/* Room Booking */}
            <Route 
              path="/book/:roomId" 
              element={
                <ProtectedRoute>
                  <BookingPage />
                </ProtectedRoute>
              } 
            />

            {/* Event Hall Booking */}
            <Route 
              path="/book-event/:hallId" 
              element={
                <ProtectedRoute>
                  <EventBookingPage />
                </ProtectedRoute>
              } 
            />

            {/* My Bookings Page (User Status Check karega) */}
            <Route 
              path="/my-bookings" 
              element={
                <ProtectedRoute>
                  <MyBookings />
                </ProtectedRoute>
              } 
            />

          </Routes>
        </div>

        {/* Footer Hamesha Bottom pe */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;