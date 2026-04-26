import {
  Calendar,
  Clock,
  MapPin,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";
import logo from "../assets/zenflow.svg";
import { Link } from "react-router-dom";

const BookingCard = ({ booking }) => {
  const [imgSrc, setImgSrc] = useState(booking.image);

  return (
    <div
      className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-6 items-center"
    >
      <img
        src={imgSrc}
        alt=""
        className="w-24 h-24 rounded-2xl object-cover"
        onError={(e) => {
            setImgSrc(logo);
            e.target.onerror = null;
        }}
      />
      <div className="flex-1 space-y-2 text-center md:text-left">
        <div className="flex flex-col md:flex-row md:items-center gap-2">
          <span
            className={`inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
              booking.status === "Upcoming"
                ? "bg-teal-100 text-teal-700"
                : "bg-gray-100 text-gray-500"
            }`}
          >
            {booking.status}
          </span>
          <span className="text-xs text-gray-400 font-bold">
            ID: {booking.id}
          </span>
        </div>
        <h3 className="text-lg font-bold text-gray-900">{booking.therapist}</h3>
        <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <Calendar size={14} /> {booking.date}
          </div>
          <div className="flex items-center gap-1">
            <Clock size={14} /> {booking.time}
          </div>
        </div>
      </div>
      <div className="flex gap-2">
        {booking.status === "Upcoming" ? (
          <Link to={`/booking/${booking.id}`} className="px-6 py-3 bg-gray-900 text-white rounded-xl font-bold text-sm hover:bg-gray-800 transition">
            View Details
          </Link>
        ) : (
          <Link to={`/therapist/${booking.therapistId}`} className="px-6 py-3 border border-teal-600 text-teal-600 rounded-xl font-bold text-sm hover:bg-teal-50 transition">
            Rebook
          </Link>
        )}
      </div>
    </div>
  );
};

export default BookingCard;
