import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ allowedRole }) => {
  const { user, loading, isLoggedIn } = useAuth();

  if (loading) return <p>Loading...</p>;
  if (!isLoggedIn || user.role !== allowedRole) {
    if (allowedRole === 'admin') {
      return <Navigate to="/auth/admin" />
    }

    if (allowedRole === 'therapist') {
      return <Navigate to="/join/therapist" />
    }

    if (allowedRole === 'customer') {
      return <Navigate to="/login" />
    }
  }

  return <Outlet />;
};

export default ProtectedRoute;