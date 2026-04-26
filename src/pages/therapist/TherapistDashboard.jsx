import React from 'react';
import { Calendar, Clock, MapPin, Wallet, Star, ChevronRight, User } from 'lucide-react';

const TherapistDashboard = () => {
  const appointments = [
    {
      id: "BK-9921",
      customer: "Juan Dela Cruz",
      time: "02:00 PM",
      date: "Today",
      address: "Unit 12A, Sun Residences, QC",
      payment: "COS", // Cash on Service
      amount: 850,
      status: "Upcoming"
    },
    {
      id: "BK-9925",
      customer: "Sarah G.",
      time: "05:00 PM",
      date: "Today",
      address: "BGC, Taguig City",
      payment: "Prepaid",
      amount: 1200,
      status: "Upcoming"
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Therapist Stats Banner */}
      <div className="bg-teal-900 text-white pt-16 pb-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <p className="text-teal-300 text-xs font-bold uppercase tracking-widest mb-2">Today's Earnings</p>
            <h1 className="text-4xl font-black">₱2,050</h1>
          </div>
          <div className="flex gap-8">
            <div>
              <p className="text-teal-300 text-xs font-bold uppercase tracking-widest mb-2">Rating</p>
              <div className="flex items-center gap-1">
                <Star size={18} className="fill-orange-400 text-orange-400" />
                <span className="text-xl font-bold">4.9</span>
              </div>
            </div>
            <div>
              <p className="text-teal-300 text-xs font-bold uppercase tracking-widest mb-2">Status</p>
              <span className="bg-teal-800 px-3 py-1 rounded-full text-xs font-bold border border-teal-700">Active Now</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 -mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Feed: Today's Schedule */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Today's Route</h2>
            
            <div className="space-y-4">
              {appointments.map((apt) => (
                <div key={apt.id} className="group p-6 bg-gray-50 rounded-2xl border border-transparent hover:border-teal-500 transition cursor-pointer">
                  <div className="flex flex-col md:flex-row justify-between gap-4">
                    <div className="flex gap-4">
                      <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-teal-600 font-bold shadow-sm">
                        {apt.time.split(':')[0]}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 text-lg">{apt.customer}</h3>
                        <div className="flex items-center gap-2 text-gray-500 text-sm mt-1">
                          <MapPin size={14} /> {apt.address}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-gray-900 text-lg">₱{apt.amount}</p>
                      <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-md ${
                        apt.payment === 'COS' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'
                      }`}>
                        {apt.payment}
                      </span>
                    </div>
                  </div>
                  <div className="mt-6 flex gap-2">
                    <button className="flex-1 bg-teal-600 text-white py-3 rounded-xl font-bold text-sm hover:bg-teal-700 transition">
                      Start Navigation
                    </button>
                    <button className="px-6 py-3 bg-white border border-gray-200 text-gray-600 rounded-xl font-bold text-sm hover:bg-gray-50 transition">
                      Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar: Availability & Insights */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Wallet size={18} className="text-teal-600" />
              Payout Summary
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Collected Cash (COS)</span>
                <span className="font-bold text-gray-900">₱850</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Online Payments</span>
                <span className="font-bold text-gray-900">₱1,200</span>
              </div>
              <div className="pt-4 border-t border-gray-100 flex justify-between font-bold">
                <span>Total for Payout</span>
                <span className="text-teal-600">₱2,050</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
             <h3 className="font-bold text-gray-900 mb-4">Availability</h3>
             <p className="text-xs text-gray-500 mb-4">You are currently visible to customers in **Quezon City**.</p>
             <button className="w-full py-3 bg-red-50 text-red-600 rounded-xl font-bold text-sm hover:bg-red-100 transition">
               Go Offline
             </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default TherapistDashboard;