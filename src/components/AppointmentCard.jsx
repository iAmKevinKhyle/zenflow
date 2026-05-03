import dayjs from "dayjs";
import { MapPin, Check, Phone, Navigation } from "lucide-react";

const AppointmentCard = ({ apt, onAccept }) => {
  // Construct Google Maps URL: https://www.google.com/maps/dir/?api=1&destination=lat,lng
  // Note: MongoDB coordinates are [lng, lat], so we reverse them for Google
  const handleRouteClick = () => {
    if (apt.location?.coordinates) {
      const [lng, lat] = apt.location.coordinates;
      const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
      window.open(url, "_blank");
    }
  };

  const handlePhoneClick = () => {
    window.open(`tel:${apt.customerId?.phoneNumber}`, "_self");
  };

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 hover:shadow-md transition-all">
      <div className="flex justify-between items-start mb-4">
        <div className="flex gap-4">
          <div className="w-12 h-12 bg-teal-50 rounded-full overflow-hidden border-2 border-white shadow-sm">
            <img
              src={
                apt.customerId?.profilePic ||
                "https://ui-avatars.com/api/?name=User"
              }
              alt="Customer"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h4 className="font-black text-gray-900 leading-none mb-1">
              {apt.customerId?.firstName} {apt.customerId?.lastName}
            </h4>
            <p className="text-[10px] font-bold text-teal-600 uppercase tracking-widest">
              {apt.service.name} • {apt.service.duration} mins
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="font-black text-gray-900">₱{apt.totalAmount}</p>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tight">
            {`${apt.schedule.startTime} - ${dayjs(apt.schedule.date).format("MM/DD/YYYY")}`}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-4 p-3 bg-gray-50 rounded-xl">
        <MapPin size={14} className="text-gray-400" />
        <p className="text-xs font-medium text-gray-600 truncate">
          {apt.location.address}
        </p>
      </div>

      <div className="flex gap-2">
        {apt.status === "pending" ? (
          <button
            onClick={() => onAccept(apt._id)}
            className="flex-1 bg-teal-600 text-white py-3 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-teal-700 shadow-sm"
          >
            <Check size={14} /> Accept Booking
          </button>
        ) : (
          <button
            onClick={handleRouteClick}
            className="flex-1 bg-slate-900 text-white py-3 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-black shadow-sm"
          >
            <Navigation size={14} /> Open Route
          </button>
        )}

        <button
          onClick={handlePhoneClick}
          className="px-4 py-3 bg-white border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 transition-all"
        >
          <Phone size={14} />
        </button>
      </div>
    </div>
  );
};

export default AppointmentCard;
