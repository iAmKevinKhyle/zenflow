import { Navigate, Outlet } from 'react-router-dom';

const MaintenanceGuard = ({ isMaintenance, userRole }) => {  
  // If maintenance is ON and the user is NOT an admin, block access
  if (isMaintenance && userRole !== 'admin') {
    return <Navigate to="/maintenance" replace />;
  }

  // Otherwise, let them through to the requested route
  return <Outlet />;
};

export default MaintenanceGuard;
