import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";

// Other Components
import NotFound from "./NotFound";
import TherapistCard from "./components/TherapistCard";
import MainLayout from "./components/MainLayout";
import ScrollToTop from "./components/ScrollToTop";

// Customer Components
import LoginCustomer from "./pages/auth/LoginCustomer";
import RegisterCustomer from "./pages/auth/RegisterCustomer";
import About from "./pages/customer/About";
import LandingPage from "./pages/customer/LandingPage";
import Catalog from "./pages/customer/Catalog";
import Checkout from "./pages/customer/Checkout";
import Success from "./pages/customer/Success";
import Dashboard from "./pages/customer/Dashboard";
import Settings from "./pages/customer/Settings";
import TherapistDetails from "./pages/customer/TherapistDetails";
import BookingDetails from "./pages/customer/BookingDetails";

// Therapist Components
import TherapistDashboard from "./pages/therapist/Dashboard";
import TherapistProfile from "./pages/therapist/Profile";
import Earnings from "./pages/therapist/Earnings";
import Schedule from "./pages/therapist/Schedule";
import AuthTherapist from "./pages/auth/AuthTherapist";

import Auth from "./pages/auth/Auth";
import AdminDashboard from "./pages/admin/AdminDashboard";
import UsersPage from "./pages/admin/UsersPage";
import VerifyTherapists from "./pages/admin/VerifyTherapists";
import ApplicationsPage from "./pages/admin/ApplicationsPage";
import ProtectedRoute from "./components/ProtectedRoute";
import { useAuth } from "./context/AuthContext";
import PublicRoute from "./components/PublicRoute";
import TopUpRequestsPage from "./pages/admin/TopUpRequestsPage";
import UserDetails from "./pages/admin/UserDetails";
import TopUpDetails from "./pages/admin/TopUpDetails";
import { isMaintenanceMode } from "./services/adminService";
import MaintenancePage from "./components/MaintenancePage";
import MaintenanceGuard from "./components/MaintenanceGuard";
import { Toaster } from "react-hot-toast";
import TransactionHistory from "./pages/customer/TransactionHistory";
import BookingHistory from "./pages/customer/BookingHistory";
import PayoutRequestsPage from "./pages/admin/PayoutRequestPage";
import PayoutDetails from "./pages/admin/PayoutDetails";
import AdminResolutionCenter from "./pages/admin/AdminResolutionCenter";

function App() {
  const { isLoggedIn, userRole } = useAuth();
  const [isMaintenance, setIsMaintenance] = useState(false);

  useEffect(() => {
    const checkStatus = async () => {
      try {
        const res = await isMaintenanceMode();

        setIsMaintenance(res.isMaintenance);
      } catch (err) {
        console.error("Status check failed");
      }
    };
    checkStatus();
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <MainLayout isLoggedIn={isLoggedIn} userRole={userRole} isMaintenance={isMaintenance}>
        <Routes>
          <Route
            path="/auth/admin"
            element={
              <PublicRoute>
                <Auth />
              </PublicRoute>
            }
          />

          <Route path="/maintenance" element={<MaintenancePage  isMaintenance={isMaintenance} userRole={userRole}/>} />

          <Route
            element={
              <MaintenanceGuard
                isMaintenance={isMaintenance}
                userRole={userRole}
              />
            }
          >
            {/* Public Routes (Doesn't required login to access) */}
            <Route
              path="/login"
              element={
                <PublicRoute>
                  <LoginCustomer />
                </PublicRoute>
              }
            />
            <Route
              path="/register"
              element={
                <PublicRoute>
                  <RegisterCustomer />
                </PublicRoute>
              }
            />
            <Route path="/" element={<LandingPage />} />
            <Route path="/about" element={<About />} />

            {/* Customers (logged in required to access)*/}
            <Route element={<ProtectedRoute allowedRole={"customer"} />}>
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/therapist/:id" element={<TherapistDetails />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/success" element={<Success />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/booking/:id" element={<BookingDetails />} />

              <Route path="/history/transactions" element={<TransactionHistory />} />
              <Route path="/history/bookings" element={<BookingHistory />} />
            </Route>

            {/* Therapist Auth (Public routes) */}
            <Route
              path="/join/therapist"
              element={
                <PublicRoute>
                  <AuthTherapist />
                </PublicRoute>
              }
            />

            {/* Therapist */}
            <Route element={<ProtectedRoute allowedRole={"therapist"} />}>
              <Route
                path="/therapist/dashboard"
                element={<TherapistDashboard />}
              />
              <Route path="/therapist/profile" element={<TherapistProfile />} />
              <Route path="/therapist/earnings" element={<Earnings />} />
              <Route path="/therapist/schedules" element={<Schedule />} />
            </Route>

            {/* Admin routes */}
            <Route element={<ProtectedRoute allowedRole={"admin"} />}>
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/users" element={<UsersPage />} />
              <Route path="/admin/:id/details" element={<UserDetails />} />
              <Route path="/admin/earnings" element={<AdminDashboard />} />
              <Route
                path="/admin/applications"
                element={<ApplicationsPage />}
              />
              <Route path="/admin/topup" element={<TopUpRequestsPage />} />
              <Route path="/admin/payout" element={<PayoutRequestsPage />} />
              <Route path="/admin/report" element={<AdminResolutionCenter />} />
              <Route path="/admin/topup/:id" element={<TopUpDetails />} />
              <Route path="/admin/payout/:id" element={<PayoutDetails />} />
              <Route path="/admin/verify/:id" element={<VerifyTherapists />} />
            </Route>
          </Route>

          {/* Not Found */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Toaster position="bottom-right" reverseOrder={false} />
      </MainLayout>
    </Router>
  );
}

export default App;
