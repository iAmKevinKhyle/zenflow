import React, { useState, useEffect } from "react";
import {
  ArrowLeft,
  Star,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Loader2,
  MessageSquareText,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import ReviewModal from "./ReviewModal";
import { getMyBookingHistory } from "../../services/customerService";
import logo from "../../assets/zenflow.svg";
import AuthenticatedImage from "../../components/AuthenticatedImage";

const BookingHistory = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState({ pages: 1 });
  const [selectedBooking, setSelectedBooking] = useState(null);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const res = await getMyBookingHistory(currentPage);
      
      setBookings(res.data);
      setPagination(res.pagination);
    } catch (err) {
      console.error("History fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [currentPage]);

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-teal-50 text-teal-600";
      case "cancelled":
        return "bg-red-50 text-red-600";
      case "rejected":
        return "bg-gray-100 text-gray-500";
      default:
        return "bg-gray-50 text-gray-600";
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 py-8 px-6 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-3 hover:bg-gray-50 rounded-2xl text-gray-600 transition"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">
            Booking History
          </h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="animate-spin text-teal-600 mb-4" size={40} />
            <p className="text-gray-400 font-bold uppercase text-xs tracking-widest">
              Retrieving History...
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.length > 0 ? (
              bookings.map((booking) => (
                <div
                  key={booking._id}
                  className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    {/* Left: Info */}
                    <div className="flex gap-5">
                      <div className="relative">
                        {booking?.therapistId?.profileUrl ? (
                          <AuthenticatedImage
                            path={`/files/profile/${booking.therapistId.profileUrl.split("/").pop()}`}
                            className="w-20 h-20 rounded-[24px] object-cover bg-gray-100 grayscale-[0.3]"
                            alt="Profile picture"
                          />
                        ) : (
                          <img
                            src={logo}
                            className="w-20 h-20 rounded-[24px] object-cover bg-gray-100 grayscale-[0.3]"
                            alt="Profile"
                          />
                        )}
                        <div
                          className={`absolute -bottom-2 -right-2 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${getStatusColor(booking.status)} shadow-sm border border-white`}
                        >
                          {booking.status}
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-black text-gray-900">
                          {booking.service.name}
                        </h3>
                        <p className="text-gray-500 font-bold text-sm">
                          with {booking?.therapistId?.firstName}
                        </p>
                        <div className="flex items-center gap-3 mt-2 text-gray-400">
                          <span className="text-xs font-bold">
                            {new Date(booking.schedule.date).toLocaleDateString(
                              "en-US",
                              {
                                month: "long",
                                day: "numeric",
                                year: "numeric",
                              },
                            )}
                          </span>
                          <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                          <span className="text-xs font-bold">
                            {booking.schedule.startTime}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Actions */}
                    <div className="flex w-full md:w-auto gap-3">
                      {booking.status === "completed" &&
                        !booking.isReviewed && (
                          <button
                            onClick={() => setSelectedBooking(booking)}
                            className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-orange-50 text-orange-600 px-6 py-3 rounded-2xl font-black text-sm hover:bg-orange-100 transition"
                          >
                            <Star size={18} fill="currentColor" /> Rate
                          </button>
                        )}
                      <button
                        onClick={() => navigate(`/catalog`)} // Short way to rebook
                        className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-2xl font-black text-sm hover:bg-black transition"
                      >
                        <RotateCcw size={18} /> Rebook
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-20 bg-white rounded-[40px] border border-dashed border-gray-200">
                <MessageSquareText
                  className="mx-auto text-gray-200 mb-4"
                  size={48}
                />
                <p className="text-gray-400 font-bold">
                  No past bookings found.
                </p>
                <button
                  onClick={() => navigate("/catalog")}
                  className="mt-4 text-teal-600 font-black hover:underline"
                >
                  Start Booking
                </button>
              </div>
            )}

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div className="flex items-center justify-between pt-10">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => p - 1)}
                  className="p-4 bg-white border border-gray-100 rounded-2xl shadow-sm disabled:opacity-30 transition"
                >
                  <ChevronLeft />
                </button>
                <p className="text-sm font-black text-gray-400 uppercase tracking-widest">
                  Page {currentPage} of {pagination.pages}
                </p>
                <button
                  disabled={currentPage === pagination.pages}
                  onClick={() => setCurrentPage((p) => p + 1)}
                  className="p-4 bg-white border border-gray-100 rounded-2xl shadow-sm disabled:opacity-30 transition"
                >
                  <ChevronRight />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Review Modal Backdrop Layer */}
      {selectedBooking && (
        <ReviewModal
          booking={selectedBooking}
          onClose={() => setSelectedBooking(null)}
          onSuccess={fetchHistory}
        />
      )}
    </div>
  );
};

export default BookingHistory;
