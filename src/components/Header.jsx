import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, User, LogOut, Settings } from "lucide-react";
import logo from "../assets/zenflow.svg";
import { useAuth } from "../context/AuthContext";
import ConfirmModal from "./ConfirmModal";

const Header = ({ isLoggedIn = false, userRole = "customer", isMaintenance = false }) => {
  if (isMaintenance && userRole !== "admin") return;

  const [isOpen, setIsOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const { logout } = useAuth();

  // Helper to determine the dashboard path based on role
  const getDashboardPath = () => {
    if (userRole === "therapist") return "/therapist/dashboard";
    if (userRole === "admin") return "/admin/dashboard";
    return "/dashboard";
  };

  const navLinks = {
    public: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
    ],
    customer: [{ name: "Find Therapists", path: "/catalog" }],
    therapist: [
      { name: "Schedule", path: "/therapist/schedules" },
      { name: "Earnings", path: "/therapist/earnings" },
      { name: "Profile", path: "/therapist/profile" },
    ],
    admin: [
      { name: "Users", path: "/admin/users" },
      { name: "Verify", path: "/admin/applications" },
      { name: "Top up", path: "/admin/topup" },
      { name: "Payout", path: "/admin/payout" },
      { name: "Report", path: "/admin/report" },
    ],
  };

  const currentLinks = () => {
    if (!isLoggedIn) {
      return navLinks["public"];
    }

    if (isLoggedIn && userRole === "customer") {
      return [...navLinks["public"], ...navLinks[userRole]];
    }

    return navLinks[userRole] || navLinks.Public;
  };

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src={logo}
            alt="ZenFlow logo"
            className="w-10 h-10 rounded-xl shadow"
          />
          <span className="text-2xl font-bold text-gray-900 tracking-tight">
            ZenFlow
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6">
            {currentLinks().map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-gray-600 hover:text-teal-600 font-medium transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="h-6 w-px bg-gray-200 mx-2"></div>

          {isLoggedIn ? (
            <div className="flex items-center gap-4">
              <Link
                to={getDashboardPath()}
                className="flex items-center gap-2 text-gray-700 font-semibold capitalize bg-gray-50 px-4 py-2 rounded-lg hover:bg-gray-200 transition"
              >
                <User size={18} />
                {userRole} Portal
              </Link>

              {/* <Link to="/settings" className="text-gray-400 hover:text-teal-600 transition">
                <Settings size={20} />
              </Link> */}

              <button
                onClick={() => setShowLogoutConfirm(true)}
                className="text-gray-400 hover:text-red-500 transition"
              >
                <LogOut size={20} className="cursor-pointer" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="px-5 py-2.5 text-teal-600 font-bold hover:bg-teal-50 rounded-xl transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-6 py-2.5 bg-teal-600 text-white font-bold rounded-xl hover:bg-teal-700 shadow-lg shadow-teal-100 transition"
              >
                Register
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-gray-600 cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 p-6 space-y-4 shadow-xl animate-in slide-in-from-top duration-300">
          {currentLinks().map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="block text-lg font-medium text-gray-600 hover:text-teal-600"
            >
              {link.name}
            </Link>
          ))}

          <hr className="border-gray-100" />

          {!isLoggedIn ? (
            <div className="flex flex-col gap-3 pt-2">
              <Link
                to="/login"
                className="w-full py-3 text-center border border-teal-600 text-teal-600 rounded-xl font-bold"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="w-full py-3 text-center bg-teal-600 text-white rounded-xl font-bold"
              >
                Register
              </Link>
            </div>
          ) : (
            <div className="space-y-4 pt-2">
              <Link
                to={getDashboardPath()}
                onClick={() => setIsOpen(false)}
                className="block text-lg font-medium text-teal-600 capitalize"
              >
                {userRole} Dashboard
              </Link>
              <button
                onClick={() => setShowLogoutConfirm(true)}
                className="flex items-center gap-2 text-red-500 font-bold"
              >
                <LogOut size={20} /> Logout
              </button>
            </div>
          )}
        </div>
      )}

      {showLogoutConfirm && (
        <ConfirmModal
          title="Logout"
          message="Are you sure you want to log out of your account?"
          confirmText="Logout"
          cancelText="Cancel"
          loading={loading}
          onCancel={() => setShowLogoutConfirm(false)}
          onConfirm={async () => {
            setLoading(true);
            try {
              await logout();
            } finally {
              setLoading(false);
              setShowLogoutConfirm(false);
            }
          }}
        />
      )}
    </nav>
  );
};

export default Header;
