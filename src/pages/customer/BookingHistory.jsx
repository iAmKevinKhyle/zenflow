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
import BookingRow from "../../components/BookingRow";

const BookingHistory = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState({ pages: 1 });
  const [expandedId, setExpandedId] = useState(null);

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

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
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
                <BookingRow
                  key={booking._id}
                  booking={booking}
                  expandedId={expandedId}
                  toggleExpand={toggleExpand}
                  fetchHistory={fetchHistory}
                />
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
    </div>
  );
};

export default BookingHistory;
