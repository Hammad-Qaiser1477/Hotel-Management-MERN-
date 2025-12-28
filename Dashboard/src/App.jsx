import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ProtectedRoute from './components/ProtectedRoute';

// Pages Imports
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Rooms from './pages/Rooms';
import AddRoom from './pages/AddRoom';
import UpdateRoom from './pages/UpdateRoom';
import Bookings from './pages/Bookings';
import AddBooking from './pages/AddBooking';
import BookingBill from './pages/BookingBill';
import ProcessPayment from './pages/ProcessPayment';
import EventHalls from './pages/EventHalls';
import AddEventHall from './pages/AddEventHall';
import EventBookings from './pages/EventBookings';
import AddEventBooking from './pages/AddEventBooking';
import Restaurants from './pages/Restaurants';
import AddRestaurant from './pages/AddRestaurant';
import Reservations from './pages/Reservations';
import AddReservation from './pages/AddReservation';
import FoodOrder from './pages/FoodOrder';
import SpaServices from './pages/SpaServices';
import AddSpaService from './pages/AddSpaService';
import SpaOrder from './pages/SpaOrder';
import Staff from './pages/Staff';
import AddStaff from './pages/AddStaff';
import Maintenance from './pages/Maintenance';
import AddMaintenance from './pages/AddMaintenance';
import Facilities from './pages/Facilities';
import AddFacility from './pages/AddFacility';
import Payments from './pages/Payments';
import Reviews from './pages/Reviews';
import AddReview from './pages/AddReview';

function App() {
  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={3000} />

      <Routes>
        <Route path="/" element={<Login />} />

        {/* --- FIX IS HERE: Maintenance ko Dashboard dekhne ki permission do --- */}
        <Route
          element={
            <ProtectedRoute
              allowedRoles={['Admin', 'Manager', 'Receptionist', 'Housekeeping', 'Maintenance']} 
            />
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>

        {/* --- OPERATIONS (Maintenance Walo ka Area) --- */}
        <Route element={<ProtectedRoute allowedRoles={['Admin', 'Manager', 'Housekeeping', 'Maintenance']} />}>
          <Route path="/maintenance" element={<Maintenance />} />
          <Route path="/add-maintenance" element={<AddMaintenance />} />
          <Route path="/edit-maintenance/:id" element={<AddMaintenance />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/add-facility" element={<AddFacility />} />
          <Route path="/edit-facility/:id" element={<AddFacility />} />
        </Route>

        {/* --- FRONT DESK (Receptionist) --- */}
        <Route element={<ProtectedRoute allowedRoles={['Admin', 'Manager', 'Receptionist']} />}>
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/add-booking" element={<AddBooking />} />
          <Route path="/edit-booking/:id" element={<AddBooking />} />
          <Route path="/booking-bill/:id" element={<BookingBill />} />
          <Route path="/process-payment" element={<ProcessPayment />} />
          
          <Route path="/order-food" element={<FoodOrder />} />
          <Route path="/reservations" element={<Reservations />} />
          <Route path="/add-reservation" element={<AddReservation />} />
          <Route path="/edit-reservation/:id" element={<AddReservation />} />
          
          <Route path="/order-spa" element={<SpaOrder />} />
          
          <Route path="/event-bookings" element={<EventBookings />} />
          <Route path="/add-event-booking" element={<AddEventBooking />} />
          <Route path="/edit-event-booking/:id" element={<AddEventBooking />} />
        </Route>

        {/* --- ROOMS VIEW (Sabke liye including Housekeeping) --- */}
        <Route element={<ProtectedRoute allowedRoles={['Admin', 'Manager', 'Receptionist', 'Housekeeping']} />}>
          <Route path="/rooms" element={<Rooms />} />
        </Route>

        {/* --- ADMIN & MANAGER --- */}
        <Route element={<ProtectedRoute allowedRoles={['Admin', 'Manager']} />}>
          <Route path="/staff" element={<Staff />} />
          <Route path="/add-staff" element={<AddStaff />} />
          <Route path="/edit-staff/:id" element={<AddStaff />} />
          <Route path="/add-room" element={<AddRoom />} />
          <Route path="/edit-room/:id" element={<UpdateRoom />} />
        </Route>

        {/* --- ADMIN ONLY --- */}
        <Route element={<ProtectedRoute allowedRoles={['Admin']} />}>
          <Route path="/payments" element={<Payments />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/add-review" element={<AddReview />} />
          <Route path="/restaurant" element={<Restaurants />} />
          <Route path="/add-restaurant" element={<AddRestaurant />} />
          <Route path="/edit-restaurant/:id" element={<AddRestaurant />} />
          <Route path="/spa-services" element={<SpaServices />} />
          <Route path="/add-spa-service" element={<AddSpaService />} />
          <Route path="/edit-spa-service/:id" element={<AddSpaService />} />
          <Route path="/event-halls" element={<EventHalls />} />
          <Route path="/add-event-hall" element={<AddEventHall />} />
          <Route path="/edit-event-hall/:id" element={<AddEventHall />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;