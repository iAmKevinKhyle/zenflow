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

const TherapistProfile = () => (
  <div className="p-10">
    <h1>Therapist Profile</h1>
  </div>
);

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false); 
  const [userRole, setUserRole] = useState('Customer');

  return (
    <Router>
      <MainLayout isLoggedIn={isLoggedIn} userRole={userRole}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginCustomer />} />
          <Route path="/register" element={<RegisterCustomer />} />
          <Route path="/about" element={<About />} />
          <Route path="/catalog" element={<Catalog />} />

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
