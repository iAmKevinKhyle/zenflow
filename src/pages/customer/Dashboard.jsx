import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  User2,
  Star,
  CreditCard,
  MessageSquare,
  Plus,
  History,
  Clock,
  ChevronRight,
  Loader2,
  AlertCircle,
  ArrowDownLeft,
  RotateCcw,
  ArrowUpRight,
  Send,
  XCircle,
  AlertTriangle,
} from "lucide-react";
import {
  getDashboardOverview,
  handleBooking,
} from "../../services/customerService";
import Loading from "../../components/Loading";
import TopUpModal from "./TopUpModal";
import logo from "../../assets/zenflow.svg";
import AuthenticatedImage from "../../components/AuthenticatedImage";
import Empty from "../../components/Empty";
import toast from "react-hot-toast";
import ConfirmModal from "../../components/ConfirmModal";
import { Button } from "antd";
import ReportIssueModal from "../../components/ReportIssueModal";

// todo: fix timezone error

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showTopUpModal, setShowTopUpModal] = useState(false);
  const [showActionConfirmModal, setShowActionConfirmModal] = useState(false);
  const [actionData, setActionData] = useState({});
  const [showDisputeModal, setShowDisputeModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState({});

  useEffect(() => {
    fetchOverview();
  }, []);

  const fetchOverview = async () => {
    try {
      const response = await getDashboardOverview();
      setData(response.data);
    } catch (err) {
      console.error("Dashboard load failed", err);
    } finally {
      setLoading(false);
    }
  };
  const handleActionConfirm = (id, action) => {
    setShowActionConfirmModal(true);
    setActionData({ id, action });
  };

  const handleAction = async () => {
    try {
      const { id, action } = actionData;

      if (!actionData) {
        toast.error("Failed to perform action");
      }

      const endpoint = action === "cancel" ? "cancel" : "complete";
      await handleBooking(id, endpoint);

      // Refresh data after action
      const response = await getDashboardOverview();
      setData(response.data);

      toast.success(`Booking marked as ${endpoint}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Action failed");
    }
  };

  if (loading) return <Loading />;
  if (!data) return;

  const { user, upcomingBookings, recentTransactions } = data;

  const miniTransactionConfig = {
    topup: {
      icon: <ArrowDownLeft size={14} />,
      bg: "bg-green-50 text-green-600",
      sign: "+",
      amountColor: "text-green-600",
    },
    refund: {
      icon: <RotateCcw size={14} />,
      bg: "bg-green-50 text-green-600",
      sign: "+",
      amountColor: "text-green-600",
    },
    payment: {
      icon: <ArrowUpRight size={14} />,
      bg: "bg-red-50 text-red-600",
      sign: "-",
      amountColor: "text-red-600",
    },
    payout: {
      icon: <Send size={14} />,
      bg: "bg-red-50 text-red-600",
      sign: "-",
      amountColor: "text-red-600",
    },
  };

  const miniStatusOverrides = {
    rejected: {
      icon: <XCircle size={14} />,
      bg: "bg-red-100 text-red-500",
      amountColor: "text-red-500",
      sign: "",
    },
    failed: {
      icon: <AlertTriangle size={14} />,
      bg: "bg-red-50 text-red-500",
      amountColor: "text-red-500",
      sign: "",
    },
    pending: {
      icon: <Clock size={14} />,
      bg: "bg-orange-50 text-orange-500",
      amountColor: "text-orange-500",
    },
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Dashboard Header */}
      <div className="bg-white border-b border-gray-100 pt-12 pb-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-6">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">
              Welcome back, {user?.firstName?.split(" ")[0]}!
            </h1>
            <p className="text-gray-500 font-medium">
              You have {upcomingBookings.length} session
              {upcomingBookings.length !== 1 ? "s" : ""} scheduled.
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              to="/settings"
              className="p-3 bg-gray-100 rounded-2xl text-gray-600 hover:bg-teal-50 hover:text-teal-600 transition"
            >
              <User2 size={20} />
            </Link>
            <Link
              to="/catalog"
              className="bg-teal-600 text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-teal-100 hover:bg-teal-700 transition"
            >
              Book New Session
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Booking List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-900">Active Bookings</h2>
            <Link
              to="/history/bookings"
              className="text-sm font-bold text-teal-600 hover:underline"
            >
              View Past History
            </Link>
          </div>

          {upcomingBookings.length > 0 ? (
            upcomingBookings.map((booking) => (
              <div
                key={booking._id}
                className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm flex flex-col sm:flex-row items-center gap-6"
              >
                {booking.therapistId.profileUrl ? (
                  <AuthenticatedImage
                    path={`/files/profile/${booking.therapistId.profileUrl.split("/").pop()}`}
                    className="w-20 h-20 rounded-2xl object-cover bg-teal-50"
                    alt="Profile"
                  />
                ) : (
                  <img
                    src={logo}
                    className="w-20 h-20 rounded-2xl object-cover bg-teal-50"
                    alt="Profile"
                  />
                )}
                <div className="flex-1 text-center sm:text-left">
                  <span
                    className={`text-[10px] font-black uppercase px-3 py-1 rounded-full ${
                      booking.status === "confirmed"
                        ? "bg-green-50 text-green-600"
                        : "bg-orange-50 text-orange-600"
                    }`}
                  >
                    {booking.status}
                  </span>
                  <h3 className="font-bold text-gray-900 text-lg mt-1">
                    {booking.service.name}
                  </h3>
                  <p className="text-gray-500 text-sm font-medium">
                    with {booking.therapistId.firstName}
                  </p>
                </div>
                <div className="bg-gray-50 px-6 py-3 rounded-2xl text-center">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    Schedule
                  </p>
                  <p className="font-bold text-gray-800">
                    {new Date(booking.schedule.date).toLocaleDateString(
                      "en-US",
                      { month: "short", day: "numeric" },
                    )}
                  </p>
                  <p className="text-teal-600 font-bold text-xs">
                    {booking.schedule.startTime}
                  </p>
                </div>
                <div className="flex flex-col gap-2 w-full sm:w-auto">
                  {/* Show CANCEL if status is pending */}
                  {booking.status === "pending" && (
                    <button
                      onClick={() => handleActionConfirm(booking._id, "cancel")}
                      className="px-4 py-2 bg-red-50 text-red-600 rounded-xl text-xs font-black hover:bg-red-100 transition"
                    >
                      Cancel Request
                    </button>
                  )}

                  {/* Show COMPLETE if status is confirmed */}
                  {booking.status === "confirmed" && (
                    <button
                      onClick={() =>
                        handleActionConfirm(booking._id, "complete")
                      }
                      className="px-4 py-2 bg-teal-600 text-white rounded-xl text-xs font-black hover:bg-teal-700 shadow-lg shadow-teal-100 transition"
                    >
                      Mark Completed
                    </button>
                  )}

                  {booking.status === "confirmed" &&
                    new Date() > new Date(booking.schedule.date) && (
                      <button
                        onClick={() => {
                          setShowDisputeModal(true);
                          setSelectedBooking(booking);
                        }}
                        className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-red-100 transition-all active:scale-95 border border-red-100"
                      >
                        <AlertTriangle size={10} />
                        Report Issue
                      </button>
                    )}
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-3xl p-12 text-center border border-dashed border-gray-200">
              <Empty title={"No upcoming appointments found."} />
              <Link
                to="/catalog"
                className="text-teal-600 font-bold hover:underline"
              >
                Find a therapist now
              </Link>
            </div>
          )}
        </div>

        {/* Right Column: Wallet & Transactions */}
        <div className="space-y-6">
          {/* Wallet Card */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-6">
              <h3 className="font-bold text-gray-900 uppercase text-xs tracking-widest">
                Your Wallet
              </h3>
              <div className="p-2 bg-teal-50 text-teal-600 rounded-lg">
                <CreditCard size={18} />
              </div>
            </div>

            <div className="mb-8">
              <span className="text-3xl font-black text-gray-900">
                ₱{user?.walletBalance.toLocaleString()}
              </span>
              <p className="text-gray-400 text-xs font-bold mt-1">
                Available Balance
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setShowTopUpModal(true)}
                className="flex items-center justify-center gap-2 bg-gray-900 text-white py-3 rounded-xl font-bold hover:bg-black transition"
              >
                <Plus size={18} /> Top Up
              </button>
              <Link
                to="/history/transactions"
                className="flex items-center justify-center gap-2 bg-gray-100 text-gray-600 py-3 rounded-xl font-bold hover:bg-gray-200 transition"
              >
                <History size={18} /> History
              </Link>
            </div>
          </div>

          {/* Mini Transaction Ledger */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4 text-sm">
              Recent Activity
            </h3>

            <div className="space-y-4">
              {recentTransactions.map((tx) => {
                const base = miniTransactionConfig[tx.type] || {
                  icon: <Search size={14} />,
                  bg: "bg-gray-50 text-gray-600",
                  sign: "-",
                  amountColor: "text-gray-900",
                };

                const override = miniStatusOverrides[tx.status];
                const config = override ? { ...base, ...override } : base;

                return (
                  <div
                    key={tx._id}
                    className="flex justify-between items-center"
                  >
                    {/* LEFT */}
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${config.bg}`}>
                        {config.icon}
                      </div>

                      <div>
                        <p className="text-xs font-bold text-gray-800 capitalize">
                          {tx.type}
                        </p>
                        <p className="text-[10px] text-gray-400">
                          {new Date(tx.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    {/* RIGHT */}
                    <span
                      className={`text-xs font-black ${config.amountColor}`}
                    >
                      {config.sign && `${config.sign} `}₱
                      {tx.amount.toLocaleString()}
                    </span>
                  </div>
                );
              })}

              <Link
                to="/history/transactions"
                className="block text-center text-[10px] font-black text-teal-600 uppercase tracking-tighter pt-2 border-t border-gray-50"
              >
                View All Transactions
              </Link>
            </div>
          </div>

          {/* Support Card */}
          {/* <div className="bg-teal-900 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
            <div className="relative z-10">
              <MessageSquare className="mb-4 text-teal-300" size={32} />
              <h3 className="text-xl font-bold mb-2">Need Help?</h3>
              <p className="text-teal-100 text-sm mb-6 leading-relaxed">
                Our support team is available 24/7 for any concerns.
              </p>
              <button className="w-full bg-white text-teal-900 py-3 rounded-xl font-bold hover:bg-teal-50 transition">
                Contact Support
              </button>
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-teal-800 rounded-full opacity-50"></div>
          </div> */}
        </div>
      </div>

      {showTopUpModal && (
        <TopUpModal onClose={() => setShowTopUpModal(false)} />
      )}

      {showActionConfirmModal && (
        <ConfirmModal
          title={`Perform ${actionData.action} action?`}
          message={`Are you sure you want to ${actionData.action} this booking?`}
          confirmText="Confirm"
          cancelText="Cancel"
          loading={loading}
          onCancel={() => {
            setActionData({});
            setShowActionConfirmModal(false);
          }}
          onConfirm={() => {
            handleAction();
            setActionData({});
            setShowActionConfirmModal(false);
          }}
        />
      )}

      {showDisputeModal && (
        <ReportIssueModal
          booking={selectedBooking}
          setShowDisputeModal={setShowDisputeModal}
          onSuccess={() => {
            fetchOverview();
            toast.success("Report has been submitted successfully.");
            setShowDisputeModal(false);
            setSelectedBooking({});
          }}
        />
      )}
    </div>
  );
};

export default Dashboard;
