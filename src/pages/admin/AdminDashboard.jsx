import React, { useState, useEffect } from "react";
import {
  TrendingUp,
  ArrowUpRight,
  BarChart3,
  Calendar,
  Download,
  PieChart,
  Users,
  ShoppingBag,
  Wallet,
  KeySquare,
} from "lucide-react";
import api from "../../api/axios";
import {
  changePassword,
  getDashboardStats,
  isMaintenanceMode,
  toggleMaintenanceMode,
} from "../../services/adminService";
import { formatCurrency } from "../../utils/formatCurrency";
import Loading from "../../components/Loading";
import { generateRevenueReport } from "../../utils/reportGenerator";
import DecisionModal from "../../components/DecisionModal";
import StatusModal from "../../components/StatusModal";
import ChangePasswordForm from "../../components/ChangePasswordForm";
import toast from "react-hot-toast";

const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState({ start: "", end: "" });
  const [isMaintenance, setIsMaintenance] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [statusFeedback, setStatusFeedback] = useState(null);
  const [showSecurityModal, setShowSecurityModal] = useState(false);

  useEffect(() => {
    fetchStats();
  }, [dateRange]);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const { start, end } = dateRange;
      const query = start && end ? `?startDate=${start}&endDate=${end}` : "";
      const response = await getDashboardStats(query);
      const response2 = await isMaintenanceMode();

      setData(response.data);
      setIsMaintenance(response2?.isMaintenance);
    } catch (err) {
      console.error("Failed to fetch stats", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading && !data) return <Loading />;

  const statCards = [
    {
      label: "Total GMV",
      value: formatCurrency(data?.revenue?.totalGMV),
      detail: "Gross Booking Value",
      icon: <BarChart3 size={20} />,
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      label: "Platform Revenue",
      value: formatCurrency(data?.revenue?.totalRevenue),
      detail: "Net Commission Earned",
      icon: <TrendingUp size={20} />,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Active Users",
      value: data?.overview?.totalUsers || 0,
      detail: "Total registered accounts",
      icon: <Users size={20} />,
      color: "bg-sky-50 text-sky-600",
    },
    {
      label: "Total Bookings",
      value: data?.revenue?.totalBookings || 0,
      detail: "Successful appointments",
      icon: <ShoppingBag size={20} />,
      color: "bg-purple-50 text-purple-600",
    },
  ];

  const handleDownloadReport = () => {
    if (!data) return; // Guard clause if data isn't loaded
    generateRevenueReport(data);
  };

  const handleMaintenanceToggle = async (adminNote) => {
    setLoading(true);
    // If it's currently OFF, we are turning it ON (true), and vice versa
    const nextState = !isMaintenance;

    try {
      await toggleMaintenanceMode(nextState, adminNote);

      setIsMaintenance(nextState);
      setShowModal(false);

      setStatusFeedback({
        type: nextState ? "warning" : "success",
        title: nextState ? "Maintenance Active" : "System Live",
        message: nextState
          ? "The platform is now offline for users. Only admins can access."
          : "The platform is now back online for all users.",
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header Actions */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">
              Financial Overview
            </h1>
            <p className="text-slate-500 font-medium">
              Data for {data?.period?.start || "All Time"} —{" "}
              {data?.period?.end || "Present"}
            </p>
          </div>
          <div className="flex gap-3">
            <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-2xl px-4 py-1">
              <input
                type="date"
                className="text-xs font-bold text-slate-600 outline-none bg-transparent py-2"
                onChange={(e) =>
                  setDateRange((prev) => ({ ...prev, start: e.target.value }))
                }
              />
              <span className="text-slate-300">—</span>
              <input
                type="date"
                className="text-xs font-bold text-slate-600 outline-none bg-transparent py-2"
                onChange={(e) =>
                  setDateRange((prev) => ({ ...prev, end: e.target.value }))
                }
              />
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {statCards.map((stat, i) => (
            <div
              key={i}
              className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
            >
              <div
                className={`w-12 h-12 rounded-2xl ${stat.color} flex items-center justify-center mb-4`}
              >
                {stat.icon}
              </div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                {stat.label}
              </p>
              <h3 className="text-2xl font-black text-slate-900 mt-1 tracking-tight">
                {stat.value}
              </h3>
              <p className="text-[10px] text-slate-400 mt-2 font-bold uppercase">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Detailed Breakdown */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100">
              <h2 className="text-xl font-bold text-slate-900 mb-6">
                Revenue Distribution
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 bg-slate-50 rounded-[24px] border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                    Therapist Payouts
                  </p>
                  <h4 className="text-xl font-black text-slate-700">
                    {formatCurrency(data?.revenue?.therapistEarnings)}
                  </h4>
                  <div className="mt-4 flex items-center gap-2 text-[10px] font-bold text-slate-400">
                    <Wallet size={14} /> Total owed to service providers
                  </div>
                </div>
                <div className="p-6 bg-indigo-50/50 rounded-[24px] border border-indigo-100">
                  <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-1">
                    Average Booking Value
                  </p>
                  <h4 className="text-xl font-black text-indigo-700">
                    {formatCurrency(data?.revenue?.avgBookingValue)}
                  </h4>
                  <div className="mt-4 flex items-center gap-2 text-[10px] font-bold text-indigo-400">
                    <TrendingUp size={14} /> Per transaction average
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar: Performance */}
          <div className="space-y-6">
            <div className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100">
              <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
                <PieChart size={18} className="text-indigo-600" />
                Operational Status
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl">
                  <span className="text-xs font-bold text-slate-500 uppercase">
                    Pending Verifications
                  </span>
                  <span
                    className={`text-sm font-black ${data?.overview?.pendingVerifications > 0 ? "text-orange-500" : "text-slate-900"}`}
                  >
                    {data?.overview?.pendingVerifications}
                  </span>
                </div>
                <div className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl">
                  <span className="text-xs font-bold text-slate-500 uppercase">
                    Total Cash Inflow
                  </span>
                  <span className="text-sm font-black text-emerald-600">
                    {formatCurrency(data?.cashFlow?.totalCashIn)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mt-5">
          <h3 className="font-bold text-gray-900 mb-6">Quick Actions</h3>
          <div className="space-y-3 flex sm:flex-row flex-col gap-2">
            <button
              onClick={() => setShowSecurityModal(true)}
              className="w-full py-3 px-4 m-0 bg-orange-50 text-orange-700 rounded-xl font-bold text-xs text-left hover:bg-orange-100 hover:text-orange-600 transition flex items-center gap-2"
            >
              <span className="text-[10px] bg-white px-2 py-0.5 rounded-md border border-slate-200">
                <KeySquare size={12} />
              </span>
              <span>Change Password</span>
            </button>
            <button
              onClick={handleDownloadReport}
              className="w-full py-3 px-4 m-0 bg-slate-50 text-slate-700 rounded-xl font-bold text-xs text-left hover:bg-indigo-50 hover:text-indigo-600 transition flex items-center gap-2"
            >
              <span className="text-[10px] bg-white px-2 py-0.5 rounded-md border border-slate-200">
                PDF
              </span>
              <span>Generate Revenue Report</span>
            </button>
            <button
              onClick={() => setShowModal(true)}
              className="w-full py-3 px-4 bg-red-50 text-red-600 rounded-xl font-bold text-xs text-left hover:bg-red-100 transition flex items-center justify-between"
            >
              <span>Maintenance Mode</span>
              <span className="text-[9px] uppercase tracking-tighter bg-white px-2 py-0.5 rounded border border-red-100">
                Status: {isMaintenance ? "ON" : "OFF"}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Decision Modal */}
      {showModal && (
        <DecisionModal
          type={isMaintenance ? "approve" : "reject"}
          loading={loading}
          title={["Disable Maintenance", "Enable Maintenance Mode"]}
          options={[
            [
              "Maintenance Finished",
              "Updates Complete",
              "System Stable",
              "Other",
            ],
            [
              "Emergency Update",
              "Database Migration",
              "Scheduled Downtime",
              "Other",
            ],
          ]}
          onConfirm={handleMaintenanceToggle}
          onCancel={() => setShowModal(false)}
        />
      )}

      {/* Success/Error Feedback */}
      {statusFeedback && (
        <StatusModal
          type={statusFeedback.type}
          title={statusFeedback.title}
          message={statusFeedback.message}
          onClose={() => setStatusFeedback(null)}
        />
      )}

      {showSecurityModal && (
        <ChangePasswordForm
          isOpen={showSecurityModal}
          onSuccess={() => {
            toast.success("Password changed successfully!");
            setShowSecurityModal(false);
          }}
          onClose={() => setShowSecurityModal(false)}
          service={changePassword}
        />
      )}
    </div>
  );
};

export default AdminDashboard;
