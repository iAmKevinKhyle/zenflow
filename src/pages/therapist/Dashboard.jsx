import { useEffect, useState } from "react";
import {
  Calendar,
  Clock,
  Wallet,
  Star,
  ChevronRight,
  Play,
  CheckCircle,
  Power,
} from "lucide-react";
import AppointmentCard from "../../components/AppointmentCard";
import DashboardSkeleton from "../../components/DashboardSkeleton";
import NotFound from "../../NotFound";
import {
  getAllAppointments,
  getDashboardStats,
  toggleOnlineStatus,
  updateBookingStatus,
} from "../../services/therapistServices";
import toast from "react-hot-toast";
import Empty from "../../components/Empty";
import WithdrawModal from "./WithdrawModal";

const TherapistDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [stats, setStats] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [isOnline, setIsOnline] = useState(false);
  const [pendingBookings, setPendingBookings] = useState([]);
  const [confirmedBookings, setConfirmedBookings] = useState([]);
  const [disputedBookings, setDisputedBookings] = useState([]);
  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState(false);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, aptsRes] = await Promise.all([
        getDashboardStats(),
        getAllAppointments(),
      ]);

      if (statsRes.success) {
        setStats(statsRes.data);
        setIsOnline(statsRes.data.isAcceptingBookings);
      }

      if (aptsRes.success) {
        setAppointments(aptsRes.data);
        setPendingBookings(aptsRes.data.filter((b) => b.status === "pending"));
        setConfirmedBookings(
          aptsRes.data.filter((b) => b.status === "confirmed"),
        );
        setDisputedBookings(
          aptsRes.data.filter(
            (b) => b.status === "disputed" || b.status === "under_review",
          ),
        );
      }
    } catch (error) {
      console.error("Dashboard Load Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleOnline = async () => {
    const newStatus = !isOnline;
    try {
      setIsOnline(newStatus);

      await toggleOnlineStatus(newStatus);
    } catch (error) {
      setIsOnline(!newStatus); // Rollback on error
      toast.error(error.error || "Failed to update status", { duration: 3000 });
    }
  };

  const handleRejectBooking = async (bookingId) => {
    setBookingLoading(true);
    try {
      const res = await updateBookingStatus(bookingId, "reject");
      if (res.success) {
        toast.success(res.message || "Booking Rejected!");

        setPendingBookings((prev) => prev.filter((b) => b._id !== bookingId));
      }
    } catch (error) {
      toast.error("Failed to accept booking.");
    } finally {
      setBookingLoading(false);
    }
  };

  const handleAcceptBooking = async (bookingId) => {
    setBookingLoading(true);
    try {
      const res = await updateBookingStatus(bookingId, "confirm");
      if (res.success) {
        toast.success(res.message || "Booking Confirmed!");

        // Move booking from pending to confirmed in local state
        const acceptedApt = pendingBookings.find((b) => b._id === bookingId);
        setPendingBookings((prev) => prev.filter((b) => b._id !== bookingId));
        setConfirmedBookings((prev) => [
          ...prev,
          { ...acceptedApt, status: "confirmed" },
        ]);
      }
    } catch (error) {
      toast.error("Failed to accept booking.");
    } finally {
      setBookingLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    setBookingLoading(true);
    try {
      const res = await updateBookingStatus(bookingId, "cancel");
      if (res.success) {
        toast.success(res.message || "Booking Cancelled!");

        setConfirmedBookings((prev) => prev.filter((b) => b._id !== bookingId));
      }
    } catch (error) {
      toast.error("Failed to accept booking.");
    } finally {
      setBookingLoading(false);
    }
  };

  // const handleCounterDispute = async (bookingId) => {
  //   setBookingLoading(true);
  //   console.log("Dispute: ", bookingId);
  // }

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* 1. STATUS & QUICK STATS BAR */}
      <div
        className={`${isOnline ? "bg-teal-900" : "bg-gray-800"} text-white pt-16 pb-12 px-6 transition-colors duration-500`}
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <p className="text-teal-300 text-xs font-bold uppercase tracking-widest mb-2">
                Welcome Back,
              </p>
              <h1 className="text-4xl font-black tracking-tight uppercase">
                {stats?.fullName || "No Name"}
              </h1>
            </div>

            <button
              onClick={handleToggleOnline}
              className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-bold transition-all ${
                isOnline
                  ? "bg-teal-500 shadow-lg shadow-teal-500/20 text-white"
                  : "bg-gray-700 text-gray-400 border border-gray-600"
              }`}
            >
              <Power size={20} />
              {isOnline ? "You are Online" : "Go Online"}
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
            <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
              <p className="text-teal-400 text-[10px] font-bold uppercase mb-1">
                Today's Earnings
              </p>
              <p className="text-2xl font-black">
                ₱{stats?.today?.earnings.toLocaleString() || 0}
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
              <p className="text-teal-400 text-[10px] font-bold uppercase mb-1">
                Today's Bookings
              </p>
              <p className="text-2xl font-black">
                {stats?.today?.bookings || 0}
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
              <p className="text-teal-400 text-[10px] font-bold uppercase mb-1">
                Rating
              </p>
              <p className="text-2xl font-black flex items-center gap-1">
                {stats?.rating?.toFixed(1) || "0.0"}
                <Star
                  size={18}
                  className="fill-orange-400 text-orange-400 border-none"
                />
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
              <p className="text-teal-400 text-[10px] font-bold uppercase mb-1">
                Completion Rate
              </p>
              <p className="text-2xl font-black">
                {stats?.performance?.monthlyCompletionRate || 0}%
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 -mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 2. MAIN SCHEDULE (Left Column) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                Upcoming Bookings
              </h2>
              <span className="text-xs font-bold text-teal-600 bg-teal-50 px-3 py-1 rounded-full uppercase tracking-widest">
                Upcoming
              </span>
            </div>

            {/* Left Column */}
            <div className="lg:col-span-2 space-y-6">
              <div className="rounded-3xl">
                {pendingBookings.length > 0 && (
                  <h2 className="text-xl font-bold text-amber-900 mb-6 flex items-center gap-2">
                    Action Required{" "}
                    <span className="text-[10px] bg-amber-200 px-2 py-1 rounded-lg">
                      {pendingBookings?.length || ""}
                    </span>
                  </h2>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {pendingBookings.length > 0 ? (
                    pendingBookings.map((apt) => (
                      <AppointmentCard
                        key={apt._id}
                        apt={apt}
                        onAccept={handleAcceptBooking}
                        onReject={handleRejectBooking}
                        loading={bookingLoading}
                      />
                    ))
                  ) : (
                    <p className="text-center py-10 text-gray-400 font-bold text-sm col-span-2">
                      No upcoming bookings.
                    </p>
                  )}
                </div>
              </div>

              {/* Confirmed Route Section */}
              <div className="bg-white">
                <h2 className="text-xl font-bold text-gray-900 mb-6">
                  Confirmed Bookings
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {confirmedBookings.length > 0 ? (
                    confirmedBookings.map((apt) => (
                      <AppointmentCard
                        key={apt._id}
                        apt={apt}
                        onCancel={handleCancelBooking}
                        loading={bookingLoading}
                      />
                    ))
                  ) : (
                    <p className="text-center py-10 text-gray-400 font-bold text-sm col-span-2">
                      No confirmed bookings.
                    </p>
                  )}
                </div>
              </div>

              {/* Disputed Bookings Section */}
              <div className="bg-white">
                <h2 className="text-xl font-bold text-gray-900 mb-6">
                  Disputed Bookings
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {disputedBookings.length > 0 ? (
                    disputedBookings.map((apt) => (
                      <AppointmentCard
                        key={apt._id}
                        apt={apt}
                        // onCounter={handleCounterDispute}
                        // loading={bookingLoading}
                      />
                    ))
                  ) : (
                    <p className="text-center py-10 text-gray-400 font-bold text-sm col-span-2">
                      No disputed bookings.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. WALLET & SETTINGS (Right Column) */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 h-min sticky top-24">
          <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Wallet size={18} className="text-teal-600" />
            Wallet Balance
          </h3>
          <div className="space-y-4">
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                Available for Payout
              </p>
              <p className="text-3xl font-black text-gray-900">
                ₱{stats?.walletBalance?.toLocaleString() || "0.00"}
              </p>
            </div>
            <button
              onClick={() => setIsWithdrawModalOpen(true)}
              className="w-full bg-teal-600 text-white py-4 rounded-2xl font-black text-sm shadow-lg shadow-teal-100 hover:bg-teal-700 transition"
            >
              Withdraw
            </button>
          </div>
        </div>
      </div>

      <WithdrawModal
        isOpen={isWithdrawModalOpen}
        onClose={() => setIsWithdrawModalOpen(false)}
        balance={stats?.walletBalance || 0}
        onRefresh={fetchDashboardData}
      />
    </div>
  );
};

export default TherapistDashboard;
