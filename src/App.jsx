import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";

// components
import NotFound from "./NotFound";
import TherapistCard from './components/TherapistCard';
import Auth from "./pages/auth/Auth";
import LandingPage from "./pages/customer/LandingPage";
import MainLayout from "./components/MainLayout";
import LoginCustomer from "./pages/auth/LoginCustomer";
import RegisterCustomer from "./pages/auth/RegisterCustomer";
import About from "./pages/customer/About";
import ScrollToTop from "./components/ScrollToTop";

import Catalog from "./pages/customer/Catalog";
import TherapistDetails from "./pages/customer/TherapistDetails";
import Checkout from "./pages/customer/Checkout";
import Success from "./pages/customer/Success";
import Dashboard from "./pages/customer/Dashboard";
import Settings from "./pages/customer/Settings";
import BookingDetails from "./pages/customer/BookingDetails";
import TherapistDashboard from "./pages/therapist/TherapistDashboard";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(true); 
  const [userRole, setUserRole] = useState('Therapist');

  return (
    <Router>
      <ScrollToTop />
      <MainLayout isLoggedIn={isLoggedIn} userRole={userRole}>
        <Routes>
          {/* Customer Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginCustomer />} />
          <Route path="/register" element={<RegisterCustomer />} />
          <Route path="/about" element={<About />} />

          {/* Customers */}
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/therapist/:id" element={<TherapistDetails />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/success" element={<Success />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/booking/:id" element={<BookingDetails />} />

          {/* Therapist Login */}
          <Route path="/auth/dashboard" element={<Auth />} />

          {/* Therapist */}
          <Route path="/therapist/dashboard" element={<TherapistDashboard />} />

          {/* Not Found */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
