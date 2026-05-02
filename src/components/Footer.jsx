import {
  Globe,
  MessageCircle,
  Share2,
  Mail,
  Phone,
  Terminal,
  Activity,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { isMaintenanceMode } from "../services/adminService";

const Footer = ({ userRole = "customer" }) => {
  const currentYear = new Date().getFullYear();
  const [isMaintenance, setIsMaintenance] = useState(false);

  useEffect(() => {
    fetchMode();
  }, []);

  const fetchMode = async () => {
    if (userRole !== "admin") return;
    
    try {
      const response = await isMaintenanceMode();

      setIsMaintenance(response?.isMaintenance);
    } catch (err) {
      console.error("Failed to fetch mode", err);
    }
  };

  // 1. THE RICH CUSTOMER FOOTER
  const CustomerFooter = () => (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        {/* Brand & Socials */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-white tracking-tight">
            ZenFlow
          </h2>
          <p className="text-sm leading-relaxed text-gray-400">
            Professional massage and spa services delivered to your doorstep.
            Experience the ultimate relaxation today.
          </p>
          <div className="flex gap-4 pt-2">
            <div className="p-2 bg-gray-800 rounded-lg hover:text-teal-400 transition cursor-pointer">
              <Globe size={18} />
            </div>
            <div className="p-2 bg-gray-800 rounded-lg hover:text-teal-400 transition cursor-pointer">
              <MessageCircle size={18} />
            </div>
            <div className="p-2 bg-gray-800 rounded-lg hover:text-teal-400 transition cursor-pointer">
              <Share2 size={18} />
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="text-white font-bold mb-6">Explore</h4>
          <ul className="space-y-4 text-sm">
            <li>
              <Link to="/catalog" className="hover:text-teal-400 transition">
                Search Therapists
              </Link>
            </li>
            <li>
              <Link
                to="/join/therapist"
                className="hover:text-teal-400 transition"
              >
                Join as Therapist
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-teal-400 transition">
                About ZenFlow
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Information */}
        <div>
          <h4 className="text-white font-bold mb-6">Contact Us</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <Phone size={16} className="text-teal-500" />
              <span>+63 912 345 6789</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-teal-500" />
              <span>support@zenflow.ph</span>
            </li>
          </ul>
        </div>

        {/* Subscription */}
        <div>
          <h4 className="text-white font-bold mb-6">Stay Zen</h4>
          <p className="text-sm mb-4 text-gray-400">
            Get promo updates and wellness tips.
          </p>
          <div className="flex">
            <input
              type="email"
              placeholder="Email"
              className="bg-gray-800 border-none rounded-l-lg px-4 py-2 w-full focus:ring-1 focus:ring-teal-500 outline-none text-white text-sm"
            />
            <button className="bg-teal-600 text-white px-4 py-2 rounded-r-lg hover:bg-teal-700 transition font-bold">
              Go
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-gray-800 text-center">
        <p className="text-xs text-gray-500">
          © {currentYear} ZenFlow Philippines. All rights reserved.
        </p>
      </div>
    </footer>
  );

  // 2. THE COMPACT DASHBOARD FOOTER (Therapist & Admin)
  const DashboardFooter = () => (
    <footer className="bg-gray-900 px-6 py-4 text-[10px] text-gray-400 flex items-center justify-between border-t border-gray-800">
      <div className="flex items-center gap-4">
        <span className="font-bold text-gray-500">
          © {currentYear} ZENFLOW PORTAL
        </span>
        <span className="hidden md:inline text-gray-600">|</span>
        <span className="hidden md:inline">System v1.0.4-stable</span>
      </div>

      <div className="flex items-center gap-6 font-bold uppercase tracking-widest">
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-gray-300">API: Online</span>
        </div>

        {userRole === "admin" && (
          <>
            {isMaintenance ? (
              <div className="flex items-center gap-1.5 text-orange-400">
                <Terminal size={12} />
                <span>Maintenance Mode</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 text-green-400">
                <Terminal size={12} />
                <span>Live Mode</span>
              </div>
            )}
          </>
        )}

        <Link to="/docs" className="hover:text-white transition">
          Support Docs
        </Link>
      </div>
    </footer>
  );

  return ["admin", "therapsit"].includes(userRole) ? (
    <DashboardFooter />
  ) : (
    <CustomerFooter />
  );
};

export default Footer;
