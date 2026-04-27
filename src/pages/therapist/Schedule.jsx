import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Plus,
  MoreVertical,
  Calendar as CalendarIcon,
  Filter,
} from "lucide-react";

const Schedule = () => {
  const [selectedDate, setSelectedDate] = useState(26); // Mock selected day (April 26)

  const days = [
    { day: "Mon", date: 20 },
    { day: "Tue", date: 21 },
    { day: "Wed", date: 22 },
    { day: "Thu", date: 23 },
    { day: "Fri", date: 24 },
    { day: "Sat", date: 25 },
    { day: "Sun", date: 26 },
    { day: "Mon", date: 27 },
    { day: "Tue", date: 28 },
  ];

  const timeSlots = [
    { time: "09:00 AM", status: "Available" },
    { time: "10:00 AM", status: "Blocked", reason: "Personal Time" },
    { time: "11:00 AM", status: "Available" },
    {
      time: "02:00 PM",
      status: "Booked",
      customer: "Juan Dela Cruz",
      type: "Swedish",
    },
    { time: "03:00 PM", status: "Available" },
    {
      time: "05:00 PM",
      status: "Booked",
      customer: "Sarah G.",
      type: "Deep Tissue",
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Header & Month Picker */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 text-teal-600 font-black uppercase text-xs tracking-widest mb-1">
              <CalendarIcon size={14} />
              April 2026
            </div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">
              My Schedule
            </h1>
          </div>
          <div className="flex gap-2">
            <button className="p-3 bg-white border border-gray-100 rounded-2xl text-gray-600 hover:bg-gray-100 transition">
              <Filter size={20} />
            </button>
            <button className="bg-gray-900 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-black transition shadow-lg">
              <Plus size={18} /> Block Time
            </button>
          </div>
        </div>

        {/* Horizontal Calendar Strip */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mb-8 overflow-x-auto no-scrollbar">
          <div className="flex justify-between items-center min-w-[600px]">
            {days.map((d, i) => (
              <button
                key={i}
                onClick={() => setSelectedDate(d.date)}
                className={`flex flex-col items-center justify-center w-14 py-4 rounded-2xl transition-all ${
                  selectedDate === d.date
                    ? "bg-teal-600 text-white shadow-lg shadow-teal-100 scale-110"
                    : "bg-transparent text-gray-400 hover:bg-gray-50"
                }`}
              >
                <span className="text-[10px] font-bold uppercase mb-1">
                  {d.day}
                </span>
                <span className="text-lg font-black">{d.date}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Timeline View */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-gray-900 px-2 flex items-center gap-2">
            Timeline <div className="h-px flex-1 bg-gray-200"></div>
          </h2>

          <div className="space-y-3">
            {timeSlots.map((slot, i) => (
              <div key={i} className="flex gap-4 items-start">
                <span className="w-20 pt-4 text-right text-xs font-bold text-gray-400 uppercase tracking-tighter">
                  {slot.time}
                </span>

                {slot.status === "Booked" ? (
                  <div className="flex-1 bg-white border-l-4 border-teal-500 rounded-2xl p-5 shadow-sm flex justify-between items-center">
                    <div>
                      <p className="text-xs font-black text-teal-600 uppercase mb-1">
                        {slot.type} Massage
                      </p>
                      <h4 className="font-bold text-gray-900">
                        {slot.customer}
                      </h4>
                    </div>
                    <button className="p-2 text-gray-300 hover:text-gray-600">
                      <MoreVertical size={20} />
                    </button>
                  </div>
                ) : slot.status === "Blocked" ? (
                  <div className="flex-1 bg-gray-100 border-l-4 border-gray-300 rounded-2xl p-5 flex justify-between items-center">
                    <span className="text-sm font-bold text-gray-400 italic">
                      {slot.reason}
                    </span>
                    <button className="text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-red-500">
                      Unblock
                    </button>
                  </div>
                ) : (
                  <button className="flex-1 border-2 border-dashed border-gray-200 rounded-2xl p-5 text-left group hover:border-teal-300 hover:bg-teal-50/30 transition-all">
                    <span className="text-sm font-bold text-gray-300 group-hover:text-teal-600 flex items-center gap-2">
                      <Plus size={16} /> Mark as unavailable
                    </span>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Schedule;
