import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { CheckCircle2, Home, Calendar, ClipboardCheck, MapPin } from 'lucide-react';

const Success = () => {
  const location = useLocation();
  const details = location.state;

  return (
    <div className="bg-white min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-md w-full text-center">
        <div className="inline-flex items-center justify-center w-24 h-24 bg-teal-50 text-teal-600 rounded-full mb-8 animate-bounce">
          <CheckCircle2 size={48} />
        </div>
        
        <h1 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">Booking Confirmed!</h1>
        <p className="text-gray-500 mb-10 leading-relaxed">
          Your appointment with <span className="font-bold text-gray-900">{details?.therapistName || "the therapist"}</span> has been scheduled. A confirmation email has been sent to you.
        </p>

        <div className="bg-gray-50 rounded-3xl p-6 text-left space-y-4 mb-10 border border-gray-100">
           <div className="flex items-center gap-4">
              <Calendar className="text-teal-600" size={20} />
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase">Date & Time</p>
                <p className="text-sm font-bold text-gray-800">{details?.date} at {details?.time}</p>
              </div>
           </div>
           <div className="flex items-center gap-4">
              <MapPin className="text-teal-600" size={20} />
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase">Address</p>
                <p className="text-sm font-bold text-gray-800">{details?.address?.street}, {details?.address?.barangay}</p>
              </div>
           </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Link 
            to="/dashboard" 
            className="flex items-center justify-center gap-2 bg-gray-900 text-white py-4 rounded-2xl font-bold hover:bg-gray-800 transition shadow-lg"
          >
            <ClipboardCheck size={18} />
            My Bookings
          </Link>
          <Link 
            to="/" 
            className="flex items-center justify-center gap-2 bg-white border border-gray-200 text-gray-600 py-4 rounded-2xl font-bold hover:bg-gray-50 transition"
          >
            <Home size={18} />
            Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Success;