import React from 'react';
import { 
  Users, UserCheck, ShieldAlert, TrendingUp, 
  Search, MoreHorizontal, Eye, Check, X 
} from 'lucide-react';

const AdminDashboard = () => {
  const stats = [
    { label: "Total Users", value: "1,240", icon: <Users size={20} />, color: "bg-blue-50 text-blue-600" },
    { label: "Pending Therapists", value: "14", icon: <UserCheck size={20} />, color: "bg-orange-50 text-orange-600" },
    { label: "Active Bookings", value: "48", icon: <TrendingUp size={20} />, color: "bg-teal-50 text-teal-600" },
    { label: "Reported Issues", value: "2", icon: <ShieldAlert size={20} />, color: "bg-red-50 text-red-600" },
  ];

  const pendingTherapists = [
    { id: 1, name: "Arnel Pineda", specialty: "Shiatsu", applied: "2 hours ago", status: "Reviewing" },
    { id: 2, name: "Catriona Gray", specialty: "Swedish", applied: "5 hours ago", status: "New" },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">System Overview</h1>
            <p className="text-gray-500 font-medium">Monitoring ZenFlow platform activity.</p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search users or IDs..."
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-teal-500 transition shadow-sm"
            />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-5">
              <div className={`p-4 rounded-2xl ${stat.color}`}>
                {stat.icon}
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
                <p className="text-2xl font-black text-gray-900">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main: Pending Verifications */}
          <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-8 border-b border-gray-50 flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-900">Therapist Applications</h2>
              <button className="text-sm font-bold text-teal-600 hover:underline">View All</button>
            </div>
            
            <div className="divide-y divide-gray-50">
              {pendingTherapists.map((pro) => (
                <div key={pro.id} className="p-6 flex items-center justify-between hover:bg-gray-50/50 transition">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center text-teal-700 font-bold">
                      {pro.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{pro.name}</h4>
                      <p className="text-xs text-gray-500">{pro.specialty} • Applied {pro.applied}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 text-gray-400 hover:text-teal-600 transition"><Eye size={20}/></button>
                    <button className="p-2 text-gray-400 hover:text-green-600 transition"><Check size={20}/></button>
                    <button className="p-2 text-gray-400 hover:text-red-500 transition"><X size={20}/></button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar: Platform Health */}
          <div className="space-y-6">
            <div className="bg-gray-900 rounded-3xl p-8 text-white shadow-xl">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <TrendingUp size={18} className="text-teal-400" />
                Revenue This Month
              </h3>
              <p className="text-4xl font-black mb-2">₱142,500</p>
              <p className="text-xs text-gray-400 font-medium">Platform commission (15%)</p>
              <div className="mt-8 pt-8 border-t border-gray-800 flex justify-between text-sm">
                <span className="text-gray-400">Target</span>
                <span className="font-bold">₱200,000</span>
              </div>
              <div className="w-full bg-gray-800 h-2 rounded-full mt-2 overflow-hidden">
                <div className="bg-teal-500 h-full w-[70%]"></div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full py-3 px-4 bg-gray-50 text-gray-700 rounded-xl font-bold text-xs text-left hover:bg-teal-50 hover:text-teal-600 transition">
                  Broadcast System Message
                </button>
                <button className="w-full py-3 px-4 bg-gray-50 text-gray-700 rounded-xl font-bold text-xs text-left hover:bg-teal-50 hover:text-teal-600 transition">
                  Generate Revenue Report
                </button>
                <button className="w-full py-3 px-4 bg-red-50 text-red-600 rounded-xl font-bold text-xs text-left hover:bg-red-100 transition">
                  Maintenance Mode
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;