import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Calendar,
  Clock,
  MapPin,
  CreditCard,
  ChevronLeft,
  MessageCircle,
  Phone,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import logo from "../../assets/zenflow.svg";
import { getBookingById } from "../../services/booking.services";
import NotFound from "../../NotFound";
import BookingDetailsSkeleton from "../../components/BookingDetailsSkeleton";

const BookingDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      const data = await getBookingById(id);      

      setBooking(data);
    };

    loadData();
  }, [id]);

  if (!booking) {
    return <BookingDetailsSkeleton />
  }

  if (booking.status === 404) {
    return <NotFound message={"Cannot found that booking id."} />;
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 py-6 px-6">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-gray-100 rounded-full transition"
          >
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-lg font-bold text-gray-900">
            Booking #{booking.data.id}
          </h1>
          <div className="w-10"></div> {/* Spacer */}
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-8 space-y-6">
        {/* Status Card */}
        <div className="bg-teal-600 rounded-3xl p-8 text-white shadow-lg shadow-teal-100 flex items-center justify-between">
          <div>
            <p className="text-teal-100 text-xs font-bold uppercase tracking-widest mb-1">
              Current Status
            </p>
            <h2 className="text-2xl font-black">Confirmed</h2>
          </div>
          <CheckCircle2 size={40} className="text-teal-200" />
        </div>

        {/* Therapist Contact Card */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-4 mb-6">
            <img
              src={booking.data.therapist?.image}
              alt=""
              className="w-16 h-16 rounded-2xl object-cover"
              onError={(e) => {
                e.target.src = logo;
                e.target.onerror = null;
              }}
            />
            <div>
              <h3 className="font-bold text-gray-900 text-lg">
                {booking.data.therapist?.name}
              </h3>
              <p className="text-sm text-gray-500">
                {booking.data.therapist?.specialty}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 py-3 bg-gray-50 text-gray-700 rounded-xl font-bold text-sm hover:bg-teal-50 hover:text-teal-600 transition">
              <MessageCircle size={18} /> Message
            </button>
            <button className="flex items-center justify-center gap-2 py-3 bg-gray-50 text-gray-700 rounded-xl font-bold text-sm hover:bg-teal-50 hover:text-teal-600 transition">
              <Phone size={18} /> Call
            </button>
          </div>
        </div>

        {/* Schedule & Location */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 space-y-8">
          <div className="flex gap-4">
            <div className="p-3 bg-teal-50 text-teal-600 rounded-xl h-fit">
              <Calendar size={20} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                Schedule
              </p>
              <p className="font-bold text-gray-800">
                {booking.data.date} at {booking.data.time}
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="p-3 bg-teal-50 text-teal-600 rounded-xl h-fit">
              <MapPin size={20} />
            </div>
            <div className="flex-1">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                Service Address
              </p>
              <p className="font-bold text-gray-800 leading-snug">
                {booking.data.address}
              </p>
              <p className="text-xs text-gray-500 mt-2 italic">
                Note: {booking.data.instructions}
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="p-3 bg-teal-50 text-teal-600 rounded-xl h-fit">
              <CreditCard size={20} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                Payment Method
              </p>
              <p className="font-bold text-gray-800">
                {booking.data.payment?.method}
              </p>
              <p className="text-xl font-black text-teal-600 mt-1">
                ₱{booking.data.payment?.total}
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <button className="w-full py-4 text-gray-500 font-bold text-sm hover:text-red-500 transition flex items-center justify-center gap-2">
            <AlertCircle size={16} /> Need to cancel or reschedule?
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingDetails;
