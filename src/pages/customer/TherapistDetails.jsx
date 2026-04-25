import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Star,
  Clock,
  MapPin,
  CheckCircle,
  Calendar as CalendarIcon,
  Shield,
} from "lucide-react";

import NotFound from "../../NotFound";
import logo from "../../assets/zenflow.svg";

import { getTherapistById } from "../../services/therapist.services";

const TherapistDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [therapist, setTherapist] = useState({});
  const [timeSlots, setTimeSlots] = useState([]);
  const [status, setStatus] = useState(200);

  useEffect(() => {
    const loadData = async () => {
      const loadTherapistAndTimeSlots = await getTherapistById(id);

      setStatus(loadTherapistAndTimeSlots.status);
      setTherapist(loadTherapistAndTimeSlots.data.therapist);
      setTimeSlots(loadTherapistAndTimeSlots.data.timeslots);
    };

    loadData();
  }, []);

  if (status === 404) {
    return <NotFound />;
  }

  const handleConfirmBooking = () => {
    navigate("/checkout", {
      state: {
        bookingDetails: {
          therapistName: therapist.name,
          specialty: therapist.specialty,
          date: selectedDate,
          time: selectedTime,
          price: therapist.price,
          image: therapist.image,
        },
      },
    });
  };

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Breadcrumb / Back Button */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <button
          onClick={() => navigate(-1)}
          className="text-teal-600 font-bold flex items-center gap-2 hover:underline"
        >
          ← Back to Search
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* LEFT: Profile Info */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <img
              src={therapist.image}
              alt={therapist.name}
              className="w-full md:w-64 h-80 object-cover rounded-3xl shadow-lg border-4 border-white"
              onError={(e) => {
                e.target.src = logo;
              }}
            />
            <div className="flex-1">
              <div className="flex items-center gap-2 text-teal-600 font-bold text-sm mb-2">
                <Shield size={16} />
                Verified Professional
              </div>
              <h1 className="text-4xl font-black text-gray-900 mb-2">
                {therapist.name}
              </h1>
              <p className="text-xl text-gray-600 mb-4">
                {therapist.specialty}
              </p>

              <div className="flex flex-wrap gap-4 items-center text-sm">
                <div className="flex items-center gap-1 bg-teal-50 text-teal-700 px-3 py-1 rounded-full font-bold">
                  <Star size={14} className="fill-teal-700" />
                  {therapist.rating} ({therapist.reviews} reviews)
                </div>
                <div className="flex items-center gap-1 text-gray-500 font-medium">
                  <Clock size={16} /> {therapist.experience} Years Exp.
                </div>
                <div className="flex items-center gap-1 text-gray-500 font-medium">
                  <MapPin size={16} /> {therapist.location}
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              About the Therapist
            </h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              {therapist.bio || <span className="italic">No Description</span>}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-gray-50 rounded-2xl flex items-start gap-3">
              <CheckCircle className="text-teal-600 mt-1" size={20} />
              <div>
                <h4 className="font-bold text-gray-900">Equipment Included</h4>
                <p className="text-sm text-gray-500">
                  Therapist brings clean towels and organic oils.
                </p>
              </div>
            </div>
            <div className="p-4 bg-gray-50 rounded-2xl flex items-start gap-3">
              <CheckCircle className="text-teal-600 mt-1" size={20} />
              <div>
                <h4 className="font-bold text-gray-900">
                  Flexible Rescheduling
                </h4>
                <p className="text-sm text-gray-500">
                  Cancel or move your appointment up to 24h before.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Booking Card (Sticky) */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-gray-100 rounded-3xl shadow-2xl p-8 sticky top-24">
            <div className="flex justify-between items-end mb-8">
              <span className="text-gray-500 text-sm font-bold uppercase tracking-widest">
                Rate
              </span>
              <div className="text-right">
                <span className="text-3xl font-black text-gray-900">
                  ₱{therapist.price}
                </span>
                <span className="text-gray-400 text-sm block">/ session</span>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Select Date
                </label>
                <input
                  type="date"
                  className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-teal-500 outline-none cursor-pointer"
                  onChange={(e) => setSelectedDate(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Available Time
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`py-3 rounded-xl text-sm font-bold transition ${selectedTime === time ? "bg-teal-600 text-white shadow-lg" : "bg-gray-50 text-gray-600 hover:bg-teal-50 hover:text-teal-600 border border-transparent"}`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              <button
                disabled={!selectedDate || !selectedTime}
                onClick={handleConfirmBooking}
                className="w-full bg-teal-600 disabled:bg-gray-200 disabled:cursor-not-allowed text-white font-black py-4 rounded-2xl shadow-xl shadow-teal-100 hover:bg-teal-700 transition transform hover:-translate-y-1 active:scale-95"
              >
                Confirm Booking
              </button>

              <p className="text-[10px] text-center text-gray-400 uppercase font-bold">
                You won't be charged yet
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TherapistDetails;
