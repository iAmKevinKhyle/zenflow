import React from "react";
import { useLocation, Link, Navigate } from "react-router-dom";
import { 
  CheckCircle2, 
  Calendar, 
  MapPin, 
  Home, 
  ClipboardCheck, 
  ArrowRight,
  ShieldCheck
} from "lucide-react";

const Success = () => {
  const location = useLocation();
  const details = location.state?.booking;

  // Guard clause if user tries to access success page directly
  if (!details) {
    return <Navigate to="/" replace />;
  }

  // Format the date for better readability
  const formattedDate = new Date(details.schedule.date).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className="bg-slate-50 min-h-screen flex items-center justify-center px-6 py-12">
      <div className="max-w-xl w-full">
        <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-2xl shadow-slate-200 border border-white text-center">
          
          {/* Success Icon */}
          <div className="inline-flex items-center justify-center w-24 h-24 bg-teal-50 text-teal-600 rounded-full mb-8 relative">
            <CheckCircle2 size={48} className="relative z-10" />
            <div className="absolute inset-0 bg-teal-100 rounded-full animate-ping opacity-20"></div>
          </div>
          
          <h1 className="text-4xl font-black text-slate-900 mb-3 tracking-tight">
            Booking Confirmed!
          </h1>
          <p className="text-slate-500 mb-10 leading-relaxed max-w-sm mx-auto">
            Your payment is secured and your therapist has been notified of your request.
          </p>

          {/* Info Card */}
          <div className="bg-slate-50 rounded-[32px] p-6 text-left space-y-6 mb-10 border border-slate-100">
             <div className="flex items-start gap-4">
                <div className="p-2 bg-white rounded-xl shadow-sm text-teal-600">
                  <Calendar size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Schedule</p>
                  <p className="text-sm font-bold text-slate-800">{formattedDate}</p>
                  <p className="text-sm font-medium text-teal-600">{details.schedule.startTime}</p>
                </div>
             </div>

             <div className="flex items-start gap-4">
                <div className="p-2 bg-white rounded-xl shadow-sm text-teal-600">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Service Location</p>
                  <p className="text-sm font-bold text-slate-800 leading-tight">
                    {details.location.address}
                  </p>
                </div>
             </div>
          </div>

          {/* Trust Badge / Next Step */}
          <div className="flex items-center gap-3 justify-center mb-10 p-4 rounded-2xl bg-teal-50/50 border border-teal-100">
            <ShieldCheck size={18} className="text-teal-600" />
            <p className="text-xs font-bold text-teal-800">Funds are held safely until the service is completed.</p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              to="/dashboard" 
              className="flex-1 flex items-center justify-center gap-2 bg-slate-900 text-white py-5 rounded-[20px] font-black hover:bg-black transition-all shadow-xl shadow-slate-200 active:scale-95"
            >
              <ClipboardCheck size={18} />
              View Bookings
            </Link>
            <Link 
              to="/" 
              className="flex-1 flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-600 py-5 rounded-[20px] font-bold hover:bg-slate-50 transition-all active:scale-95"
            >
              <Home size={18} />
              Back to Home
            </Link>
          </div>
        </div>
        
        <p className="text-center mt-8 text-slate-400 text-xs font-medium">
          Need help? <Link to="/support" className="text-teal-600 font-bold hover:underline">Contact Support</Link>
        </p>
      </div>
    </div>
  );
};

export default Success;