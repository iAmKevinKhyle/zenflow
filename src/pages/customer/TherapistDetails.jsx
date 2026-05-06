import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Shield, Star, Clock, MapPin, CheckCircle, User } from "lucide-react";
import Empty from "../../components/Empty";
import Loading from "../../components/Loading";
import { getBookingDetails } from "../../services/customerService";
import AuthenticatedImage from "../../components/AuthenticatedImage";
import logo from "../../assets/zenflow.svg";

const TherapistDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedDateIndex, setSelectedDateIndex] = useState(0);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const data = await getBookingDetails(id);

        if (data.success) {
          setDetails(data);
          // Auto-select the first service if available
          if (data.therapist.specialties?.length > 0) {
            setSelectedService(data.therapist.specialties[0]);
          }
        }
      } catch (err) {
        console.error("Error loading therapist details:", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) return <Loading />;
  if (!details)
    return (
      <Empty
        title="Therapist not found."
        message="Hmm, where this you pick up this id?"
      />
    );

  const { therapist, scheduleMatrix } = details;
  const user = therapist.userId;
  const currentDay = scheduleMatrix[selectedDateIndex];

  const handleConfirmBooking = () => {
    navigate("/checkout", {
      state: {
        bookingDetails: {
          therapistId: user._id,
          therapistName: `${user.firstName} ${user.lastName}`,
          service: selectedService,
          date: currentDay.date,
          time: selectedTime,
          image: user.profileUrl,
        },
      },
    });
  };

  return (
    <div className="bg-white min-h-screen pb-20">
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
            <div className="w-full md:w-64 h-80 bg-teal-50 rounded-3xl overflow-hidden shadow-lg border-4 border-white">
              {user.profileUrl ? (
                <AuthenticatedImage
                  path={`/files/profile/${user.profileUrl.split("/").pop()}`}
                  className="w-full h-full object-cover"
                  alt="Profile picture"
                />
              ) : (
                <img src={logo} className="w-full h-full flex object-cover" alt="Profile" />
              )}
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-2 text-teal-600 font-bold text-sm mb-2">
                <Shield size={16} /> Verified Professional
              </div>
              <h1 className="text-4xl font-black text-gray-900 mb-2">
                {user.firstName} {user.lastName}
              </h1>
              <p className="text-xl text-gray-600 mb-4">
                {selectedService?.name || "Therapist"}
              </p>

              <div className="flex flex-wrap gap-4 items-center text-sm">
                <div className="flex items-center gap-1 bg-teal-50 text-teal-700 px-3 py-1 rounded-full font-bold">
                  <Star size={14} className="fill-teal-700" />
                  {therapist.ratingAverage} (New)
                </div>
                <div className="flex items-center gap-1 text-gray-500 font-medium">
                  <Clock size={16} /> {therapist.experience} Years Exp.
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Services Offered
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {therapist.specialties.map((s) => (
                <button
                  key={s._id}
                  onClick={() => setSelectedService(s)}
                  className={`p-4 rounded-2xl border-2 text-left transition ${selectedService?.name === s.name ? "border-teal-600 bg-teal-50" : "border-gray-100 bg-white"}`}
                >
                  <p className="font-bold text-gray-900">{s.name}</p>
                  <p className="text-teal-600 font-black">₱{s.price}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-100 pt-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">About</h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              {therapist.bio || "Experience professional wellness."}
            </p>
          </div>
        </div>

        {/* RIGHT: Booking Card */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-gray-100 rounded-3xl shadow-2xl p-8 sticky top-24">
            <h3 className="font-black text-gray-900 mb-6 uppercase tracking-tighter text-lg">
              Book Appointment
            </h3>

            <div className="space-y-6">
              {/* DATE STRIP */}
              <div>
                <label className="block text-[10px] font-black uppercase text-gray-400 mb-3 tracking-widest">
                  Select Date
                </label>
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                  {scheduleMatrix.map((day, idx) => (
                    <button
                    key={day.date}
                    onClick={() => {
                        console.log(day.date, day.displayDate);
                        setSelectedDateIndex(idx);
                        setSelectedTime(null);
                      }}
                      className={`flex-shrink-0 w-14 py-3 rounded-2xl flex flex-col items-center transition ${selectedDateIndex === idx ? "bg-teal-600 text-white" : "bg-gray-50 text-gray-400"}`}
                    >
                      <span className="text-[10px] font-bold uppercase">
                        {day.displayDate.split(",")[0]}
                      </span>
                      <span className="text-lg font-black">
                        {day.displayDate.split(" ")[2]}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* TIME GRID */}
              <div>
                <label className="block text-[10px] font-black uppercase text-gray-400 mb-3 tracking-widest">
                  Available Time
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {currentDay.slots.map((slot) => (
                    <button
                      key={slot.time}
                      disabled={!slot.isAvailable}
                      onClick={() => setSelectedTime(slot.time)}
                      className={`py-3 rounded-xl text-xs font-black transition ${
                        !slot.isAvailable
                          ? "bg-gray-50 text-gray-200 cursor-not-allowed border-none"
                          : selectedTime === slot.time
                            ? "bg-slate-900 text-white shadow-lg"
                            : "bg-white text-gray-600 border border-gray-100 hover:border-teal-500 hover:text-teal-600"
                      }`}
                    >
                      {slot.time}
                    </button>
                  ))}
                </div>
              </div>

              <button
                disabled={!selectedTime || !selectedService}
                onClick={handleConfirmBooking}
                className="w-full bg-teal-600 disabled:bg-gray-100 disabled:text-gray-400 text-white font-black py-4 rounded-2xl shadow-xl shadow-teal-100 hover:bg-teal-700 transition"
              >
                Continue to Checkout
              </button>
              <div className="text-xs text-teal-700 text-center bg-teal-100 p-2 rounded-md">Note: You can only pick 2 hours after the currect time to give the therapist a travel time.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TherapistDetails;
