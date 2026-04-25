import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Calendar, Clock, MapPin, CreditCard, ChevronRight, ShieldCheck, X } from 'lucide-react';

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [address, setAddress] = useState({ street: '', barangay: '', city: 'Quezon City', notes: '' });

  const { bookingDetails } = location.state || {
    bookingDetails: { therapistName: "Maria Santos", specialty: "Swedish Massage", date: "2026-04-28", time: "02:00 PM", price: 800, image: "https://images.unsplash.com/photo-1596178065887-11386141a130?w=400" }
  };

  const handleFinalSubmit = (e) => {
    e.preventDefault();
    // Simulate saving address and booking
    navigate('/success', { state: { ...bookingDetails, address } });
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-black text-gray-900 mb-8 tracking-tight">Confirm Your Booking</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Summary Column */}
          <div className="md:col-span-2 space-y-6">
             <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Calendar size={20} className="text-teal-600" />
                Appointment Details
              </h2>
              
              <div className="flex gap-4 mb-6">
                <img 
                  src={bookingDetails.image} 
                  alt="" 
                  className="w-20 h-20 rounded-2xl object-cover"
                />
                <div>
                  <h3 className="font-bold text-gray-900">{bookingDetails.therapistName}</h3>
                  <p className="text-sm text-gray-500">{bookingDetails.specialty}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-gray-50 pt-6">
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Date</p>
                  <p className="font-semibold text-gray-800">{bookingDetails.date}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Time</p>
                  <p className="font-semibold text-gray-800">{bookingDetails.time}</p>
                </div>
              </div>
            </div>
             
             <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <MapPin size={20} className="text-teal-600" />
                  Service Location
                </h2>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Please provide the exact address where you would like the service to be conducted. Our therapists travel directly to you.
                </p>
             </div>
          </div>

          {/* Payment Column */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-3xl p-6 shadow-xl border border-teal-50 sticky top-24">
              <h2 className="text-lg font-bold text-gray-900 mb-6 uppercase text-[10px] tracking-widest text-gray-400">Bill Summary</h2>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-600 text-sm font-medium">
                  <span>Service Rate</span>
                  <span>₱{bookingDetails.price}</span>
                </div>
                <div className="flex justify-between text-gray-600 text-sm font-medium">
                  <span>Platform Fee</span>
                  <span>₱50</span>
                </div>
                <div className="pt-4 border-t border-gray-100 flex justify-between font-black text-xl text-teal-600">
                  <span>Total</span>
                  <span>₱{bookingDetails.price + 50}</span>
                </div>
              </div>

              <button 
                onClick={() => setShowAddressModal(true)}
                className="w-full bg-teal-600 text-white font-bold py-4 rounded-2xl shadow-lg hover:bg-teal-700 transition flex items-center justify-center gap-2"
              >
                Confirm & Pay
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* --- SERVICE ADDRESS MODAL --- */}
      {showAddressModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/50 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-3xl p-8 shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button 
              onClick={() => setShowAddressModal(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-900"
            >
              <X size={24} />
            </button>
            
            <h2 className="text-2xl font-black text-gray-900 mb-2">Where to?</h2>
            <p className="text-sm text-gray-500 mb-8">Tell us your home or hotel details.</p>

            <form onSubmit={handleFinalSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Street / Unit / Building</label>
                <input 
                  required 
                  type="text" 
                  className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-teal-500 transition"
                  placeholder="e.g. Unit 12A, Sun Residences"
                  onChange={(e) => setAddress({...address, street: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Barangay</label>
                  <input 
                    required 
                    type="text" 
                    className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl outline-none"
                    onChange={(e) => setAddress({...address, barangay: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">City</label>
                  <select className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl outline-none">
                    <option>Quezon City</option>
                    <option>Makati</option>
                    <option>Manila</option>
                    <option>Pasig</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Special Instructions</label>
                <textarea 
                  className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl outline-none h-24 resize-none"
                  placeholder="e.g. Gate code is 1234, or call upon arrival"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-teal-600 text-white font-bold py-4 rounded-2xl shadow-xl hover:bg-teal-700 transition"
              >
                Confirm Booking Now
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;