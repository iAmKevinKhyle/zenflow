import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function PublicRoute({ children }) {
  const { isLoggedIn, loading, userRole } = useAuth();

  if (loading) return null;

  if (isLoggedIn) {
    return <Navigate to={`/${userRole}/dashboard`} replace />;
  }

  return children;
}