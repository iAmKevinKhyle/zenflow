import { useEffect, useState } from 'react';
import { 
  Calendar, Clock, Wallet, Star, 
  ChevronRight, Play, CheckCircle,
  Power
} from 'lucide-react';
import AppointmentCard from '../../components/AppointmentCard';
import { getAllAppointments } from '../../services/appointment.services';
import DashboardSkeleton from '../../components/DashboardSkeleton';
import NotFound from '../../NotFound';

const TherapistDashboard = () => {
  const id = 1;
  const [isOnline, setIsOnline] = useState(true);
  const [status, setStatus] = useState(null);
  const [todaysAppointments, setTodaysAppointments] = useState([])

  useEffect(() => {
    const loadData = async ()  => {
      const apt = await getAllAppointments(id);

      setStatus(apt.status)
      setTodaysAppointments(apt.data)
    }

    loadData()
  }, [id])

  if(!status) return <DashboardSkeleton />

  if (status === 404) return <NotFound />

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* 1. STATUS & QUICK STATS BAR */}
      <div className={`${isOnline ? 'bg-teal-900' : 'bg-gray-800'} text-white pt-16 pb-12 px-6 transition-colors duration-500`}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <p className="text-teal-300 text-xs font-bold uppercase tracking-widest mb-2">Welcome Back,</p>
              <h1 className="text-4xl font-black tracking-tight">Maria Santos</h1>
            </div>
            
            {/* Online/Offline Toggle */}
            <button 
              onClick={() => setIsOnline(!isOnline)}
              className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-bold transition-all ${
                isOnline 
                ? 'bg-teal-500 shadow-lg shadow-teal-500/20 text-white' 
                : 'bg-gray-700 text-gray-400'
              }`}
            >
              <Power size={20} />
              {isOnline ? "You are Online" : "Go Online"}
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
            <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
              <p className="text-teal-400 text-[10px] font-bold uppercase mb-1">Today's Total</p>
              <p className="text-2xl font-black">₱2,050</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
              <p className="text-teal-400 text-[10px] font-bold uppercase mb-1">Bookings</p>
              <p className="text-2xl font-black">2</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
              <p className="text-teal-400 text-[10px] font-bold uppercase mb-1">Rating</p>
              <p className="text-2xl font-black flex items-center gap-1">4.9 <Star size={18} className="fill-orange-400 text-orange-400 border-none"/></p>
            </div>
            <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
              <p className="text-teal-400 text-[10px] font-bold uppercase mb-1">Avg. Response</p>
              <p className="text-2xl font-black">4m</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 -mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* 2. MAIN SCHEDULE (Left Column) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Upcoming Route</h2>
              <span className="text-xs font-bold text-teal-600 bg-teal-50 px-3 py-1 rounded-full uppercase tracking-widest">Today</span>
            </div>

            <div className="space-y-4">
              {todaysAppointments.map((apt) => (
                <AppointmentCard key={apt.id} apt={apt} />
              ))}
            </div>
          </div>
        </div>

        {/* 3. WALLET & SETTINGS (Right Column) */}
        <div className="space-y-6">
          {/* Payout Card */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Wallet size={18} className="text-teal-600" />
              Wallet Balance
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Available for Payout</p>
                  <p className="text-3xl font-black text-gray-900">₱4,120.00</p>
                </div>
              </div>
              <button className="w-full bg-teal-600 text-white py-4 rounded-2xl font-black text-sm shadow-lg shadow-teal-100 hover:bg-teal-700 transition">
                Withdraw to GCash
              </button>
            </div>
          </div>

          {/* Quick Notice */}
          <div className="bg-orange-50 rounded-3xl p-6 border border-orange-100">
             <h4 className="flex items-center gap-2 text-orange-800 font-bold text-sm mb-2">
               <Clock size={16} /> Reminder
             </h4>
             <p className="text-xs text-orange-700 leading-relaxed font-medium">
               Please remember to ask for **Cash on Service** payment from Mr. Dela Cruz after the session.
             </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default TherapistDashboard;