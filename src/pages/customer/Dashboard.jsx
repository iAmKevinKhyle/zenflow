import {
  Star,
  CreditCard,
  MessageSquare,
  User2,
} from "lucide-react";

// import { BOOKINGS } from "../../data/data";
import BookingCard from "../../components/BookingCard";
import { Link } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Dashboard Header */}
      <div className="bg-white border-b border-gray-100 pt-12 pb-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-6">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">
              Welcome back, User!
            </h1>
            <p className="text-gray-500 font-medium">
              You have 1 session scheduled for this week.
            </p>
          </div>
          <div className="flex gap-3">
            <Link to={"/settings"} className="p-3 bg-gray-100 rounded-2xl text-gray-600 hover:bg-teal-50 hover:text-teal-600 transition">
              <User2 size={20} />
            </Link>
            <Link to={"/catalog"} className="bg-teal-600 text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-teal-100 hover:bg-teal-700 transition">
              Book New Session
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Booking List */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-bold text-gray-900">My Bookings</h2>

          {/* {BOOKINGS.map((booking) => (
            <BookingCard key={booking.id} booking={booking} />
          ))} */}
        </div>

        {/* Right Column: Profile Stats & Quick Actions */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-6 uppercase text-xs tracking-widest">
              Account Overview
            </h3>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-orange-50 text-orange-600 rounded-xl">
                    <Star size={20} />
                  </div>
                  <span className="font-bold text-gray-700">Zen Points</span>
                </div>
                <span className="text-xl font-black text-gray-900">450</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                    <CreditCard size={20} />
                  </div>
                  <span className="font-bold text-gray-700">Wallet</span>
                </div>
                <span className="text-xl font-black text-gray-900">₱0.00</span>
              </div>
            </div>
          </div>

          <div className="bg-teal-900 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
            <div className="relative z-10">
              <MessageSquare className="mb-4 text-teal-300" size={32} />
              <h3 className="text-xl font-bold mb-2">Need Help?</h3>
              <p className="text-teal-100 text-sm mb-6 leading-relaxed">
                Our support team is available 24/7 for any concerns regarding
                your booking.
              </p>
              <button className="w-full bg-white text-teal-900 py-3 rounded-xl font-bold hover:bg-teal-50 transition">
                Contact Support
              </button>
            </div>
            {/* Decorative Circle */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-teal-800 rounded-full opacity-50"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
