import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";

// component
import NotFound from "./NotFound";
import TherapistCard from './components/TherapistCard';
import Auth from "./pages/auth/Auth";
import LandingPage from "./pages/LandingPage";
import MainLayout from "./components/MainLayout";
import LoginCustomer from "./pages/auth/LoginCustomer";
import RegisterCustomer from "./pages/auth/RegisterCustomer";
import About from "./pages/About";
import Catalog from "./pages/Catalog";
import TherapistDetails from "./pages/customer/TherapistDetails";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false); 
  const [userRole, setUserRole] = useState('Customer');

  return (
    <Router>
      <ScrollToTop />
      <MainLayout isLoggedIn={isLoggedIn} userRole={userRole}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginCustomer />} />
          <Route path="/register" element={<RegisterCustomer />} />
          <Route path="/about" element={<About />} />

          {/* Customers */}
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/therapist/:id" element={<TherapistDetails />} />

          {/* Dashboard */}
          <Route path="/auth/dashboard" element={<Auth />} />

          {/* Not Found */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
