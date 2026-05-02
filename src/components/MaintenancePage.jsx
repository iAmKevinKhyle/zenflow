import React from 'react';
import { Settings, Hammer, Clock, ShieldCheck } from 'lucide-react';

const MaintenancePage = ({ message }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="max-w-xl w-full text-center space-y-8 animate-in fade-in zoom-in duration-500">
        
        {/* Animated Icon Cluster */}
        <div className="relative inline-block">
          <div className="w-32 h-32 bg-indigo-50 rounded-[40px] flex items-center justify-center text-indigo-600 relative z-10">
            <Hammer size={48} className="animate-bounce" />
          </div>
          <div className="absolute -top-4 -right-4 w-12 h-12 bg-white rounded-2xl shadow-lg flex items-center justify-center text-amber-500 animate-pulse">
            <Settings size={24} />
          </div>
          <div className="absolute -bottom-2 -left-6 w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
            <Clock size={20} />
          </div>
        </div>

        {/* Content */}
        <div className="space-y-4">
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">
            System Upgrading
          </h1>
          <p className="text-slate-500 font-medium leading-relaxed max-w-sm mx-auto">
            {message || "We're currently performing scheduled maintenance to improve your experience. We'll be back online shortly."}
          </p>
        </div>

        {/* Footer Info */}
        <div className="pt-10 flex flex-col items-center gap-6">
          <div className="px-6 py-3 bg-white border border-slate-100 rounded-3xl shadow-sm flex items-center gap-3">
            <div className="w-2 h-2 bg-amber-500 rounded-full animate-ping" />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
              Estimated Runtime: 30-60 Mins
            </span>
          </div>
          
          <div className="flex items-center gap-2 text-slate-400 opacity-60">
            <ShieldCheck size={16} />
            <span className="text-[9px] font-bold uppercase tracking-widest">
              Secure System Updates in Progress
            </span>
          </div>
        </div>

        {/* Secret Admin Link (Optional) */}
        <div className="pt-8">
          <a 
            href="/auth/admin" 
            className="text-[10px] font-bold text-slate-300 uppercase tracking-widest hover:text-indigo-400 transition-colors"
          >
            Administrator Login
          </a>
        </div>
      </div>
    </div>
  );
};

export default MaintenancePage;