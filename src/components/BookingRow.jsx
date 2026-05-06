import {
  Calendar,
  ChevronDown,
  ChevronUp,
  Clock,
  MapPin,
  RotateCcw,
  Star,
} from "lucide-react";
import logo from "../assets/zenflow.svg";
import AuthenticatedImage from "./AuthenticatedImage";
import { useState } from "react";
import ReviewModal from "../pages/customer/ReviewModal";

const BookingRow = ({ booking, expandedId, toggleExpand, fetchHistory }) => {
  const [selectedBooking, setSelectedBooking] = useState(null);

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
    <>
      <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden">
        <div className="p-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            {/* Left: Info */}
            <div className="flex gap-5 flex-1">
              <div className="relative flex-shrink-0">
                {booking?.therapistId?.profileUrl ? (
                  <AuthenticatedImage
                    path={`/files/profile/${booking.therapistId.profileUrl.split("/").pop()}`}
                    className="w-20 h-20 rounded-[24px] object-cover bg-gray-100 grayscale-[0.2]"
                    alt="Profile"
                  />
                ) : (
                  <img
                    src={logo}
                    className="w-20 h-20 rounded-[24px] object-cover bg-gray-100"
                    alt="Logo"
                  />
                )}
                <div
                  className={`absolute -bottom-2 -right-2 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-tighter ${getStatusColor(booking.status)} shadow-sm border-2 border-white`}
                >
                  {booking.status}
                </div>
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-black text-gray-900">
                    {booking.service.name}
                  </h3>
                  <span className="text-teal-600 font-black text-sm bg-teal-50 px-2 py-0.5 rounded-lg">
                    ₱{booking.totalAmount.toLocaleString()}
                  </span>
                </div>

                <p className="text-gray-500 font-bold text-sm">
                  with {booking?.therapistId?.firstName}{" "}
                  {booking?.therapistId?.lastName}
                </p>

                <div className="flex flex-wrap items-center gap-y-1 gap-x-3 mt-2 text-gray-400">
                  <div className="flex items-center gap-1.5 text-xs font-bold">
                    <Calendar size={14} className="text-gray-300" />
                    {new Date(booking.schedule.date).toLocaleDateString(
                      "en-US",
                      {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      },
                    )}
                  </div>
                  <span className="w-1 h-1 bg-gray-300 rounded-full hidden sm:block"></span>
                  <div className="flex items-center gap-1.5 text-xs font-bold">
                    <Clock size={14} className="text-gray-300" />
                    {booking.schedule.startTime}
                  </div>
                  <span className="w-1 h-1 bg-gray-300 rounded-full hidden sm:block"></span>
                  <div className="flex items-center gap-1.5 text-xs font-bold truncate max-w-[200px]">
                    <MapPin size={14} className="text-gray-300" />
                    {booking.location.address}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Actions */}
            <div className="flex w-full md:w-auto gap-3 shrink-0">
              {booking.status === "completed" &&
                (booking.isReviewed ? (
                  <button
                    onClick={() => toggleExpand(booking._id)}
                    className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-3 rounded-2xl font-black text-sm transition-all ${
                      expandedId === booking._id
                        ? "bg-orange-500 text-white shadow-lg shadow-orange-100"
                        : "bg-orange-50 text-orange-600 hover:bg-orange-100"
                    }`}
                  >
                    <Star
                      size={18}
                      fill={
                        expandedId === booking._id ? "white" : "currentColor"
                      }
                    />
                    <span>{booking.review.rating}.0</span>
                    {expandedId === booking._id ? (
                      <ChevronUp size={16} />
                    ) : (
                      <ChevronDown size={16} />
                    )}
                  </button>
                ) : (
                  <button
                    onClick={() => setSelectedBooking(booking)}
                    className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-orange-50 text-orange-600 px-6 py-3 rounded-2xl font-black text-sm hover:bg-orange-100 transition"
                  >
                    <Star size={18} /> Rate Now
                  </button>
                ))}

              <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-2xl font-black text-sm hover:bg-black transition">
                <RotateCcw size={18} /> Rebook
              </button>
            </div>
          </div>
        </div>

        {/* Expandable Review Section */}
        {expandedId === booking._id && booking.review && (
          <div className="px-6 pb-6 pt-2 animate-in slide-in-from-top-2 duration-300">
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Your Feedback
                </p>
                <p className="text-[10px] font-bold text-slate-400">
                  {new Date(booking.review.createdAt).toLocaleDateString()}
                </p>
              </div>
              <p className="text-slate-700 text-sm font-medium leading-relaxed italic">
                "{booking.review.comment || "No written feedback provided."}"
              </p>
            </div>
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
    </>
  );
};

export default BookingRow;
