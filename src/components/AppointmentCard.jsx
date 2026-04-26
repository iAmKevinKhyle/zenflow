import React from "react";
import { 
  MapPin, Navigation2,
} from 'lucide-react';

const AppointmentCard = ({ apt }) => {
  return (
    <div
      className="relative p-6 bg-gray-50 rounded-2xl border-2 border-transparent hover:border-teal-100 transition-all"
    >
      <div className="flex flex-col md:flex-row justify-between gap-6">
        <div className="flex gap-4">
          {/* Time Block */}
          <div className="flex flex-col items-center justify-center w-20 h-20 bg-white rounded-2xl shadow-sm border border-gray-100">
            <span className="text-xs font-black text-teal-600 uppercase">
              PM
            </span>
            <span className="text-2xl font-black text-gray-900">
              {apt.time.split(":")[0]}
            </span>
          </div>

          <div>
            <h3 className="font-black text-gray-900 text-xl">{apt.customer}</h3>
            <p className="text-sm text-gray-500 font-medium mb-2">{apt.type}</p>
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <MapPin size={14} className="text-teal-500" />
              <span className="truncate max-w-[200px]">{apt.address}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-end justify-between">
          <div className="text-right">
            <p className="font-black text-gray-900 text-xl">₱{apt.amount}</p>
            <span
              className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
                apt.payment === "COS"
                  ? "bg-orange-100 text-orange-700"
                  : "bg-blue-100 text-blue-700"
              }`}
            >
              {apt.payment}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <button className="flex-1 bg-gray-900 text-white py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-black transition">
          <Navigation2 size={16} /> Open Maps
        </button>
        <button className="px-6 py-4 bg-white border border-gray-200 text-gray-600 rounded-xl font-bold text-sm hover:bg-teal-50 hover:text-teal-600 transition">
          Check-in
        </button>
      </div>
    </div>
  );
};

export default AppointmentCard;
