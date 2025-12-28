import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = ({ allowedRoles }) => {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user'));

  // 1. Agar Token nahi hai -> Login pe bhejo
  if (!token || !user) {
    return <Navigate to="/" replace />;
  }

  // 2. Agar Role allowed nahi hai -> Dashboard pe wapis bhejo (Security)
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  // 3. Sab theek hai -> Page dikhao
  return <Outlet />;
};

export default ProtectedRoute;