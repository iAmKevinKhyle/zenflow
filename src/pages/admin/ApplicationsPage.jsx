import React, { useState } from 'react';
import { 
  Search, Filter, Clock, CheckCircle2, 
  XCircle, ChevronRight, FileText, AlertCircle 
} from 'lucide-react';
import { Link } from 'react-router-dom';

const ApplicationsPage = () => {
  const [activeTab, setActiveTab] = useState('All');

  const applications = [
    { id: "APP-4421", name: "Arnel Pineda", specialty: "Shiatsu", date: "2 hours ago", status: "New", risk: "Low" },
    { id: "APP-4418", name: "Sarah Geronimo", specialty: "Swedish", date: "5 hours ago", status: "New", risk: "Low" },
    { id: "APP-4410", name: "Bamboo Mañalac", specialty: "Deep Tissue", date: "1 day ago", status: "Under Review", risk: "Medium" },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Therapist Applications</h1>
            <p className="text-gray-500 font-medium">Review and verify professional credentials.</p>
          </div>
          
          <div className="flex bg-white p-1 rounded-2xl border border-gray-200 shadow-sm">
            {['All', 'New', 'Under Review', 'Rejected'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === tab ? 'bg-teal-600 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Search & Bulk Actions */}
        <div className="mb-6 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by name or specialty..."
              className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-teal-500 shadow-sm"
            />
          </div>
          <button className="px-6 py-4 bg-white border border-gray-200 rounded-2xl text-gray-600 font-bold text-sm flex items-center gap-2 hover:bg-gray-50 transition">
            <Filter size={18} /> Filters
          </button>
        </div>

        {/* Application List */}
        <div className="space-y-4">
          {applications.map((app) => (
            <div 
              key={app.id} 
              className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md hover:border-teal-100 transition-all group"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 font-black text-xl">
                    {app.name.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-gray-900 text-lg">{app.name}</h3>
                      <span className={`text-[10px] font-black px-2 py-0.5 rounded uppercase ${
                        app.risk === 'Low' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                      }`}>
                        {app.risk} Risk
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 font-medium flex items-center gap-4">
                      <span className="flex items-center gap-1.5"><FileText size={14}/> {app.specialty}</span>
                      <span className="flex items-center gap-1.5"><Clock size={14}/> {app.date}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto">
                  <div className="flex-1 md:text-right px-4">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Current Status</p>
                    <span className="text-sm font-black text-gray-900">{app.status}</span>
                  </div>
                  <Link to={"/admin/verify"} className="p-4 bg-gray-50 text-gray-400 rounded-2xl group-hover:bg-teal-600 group-hover:text-white transition-all cursor-pointer">
                    <ChevronRight size={20} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State Illustration Placeholder */}
        {applications.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-100">
            <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
              <CheckCircle2 size={40} />
            </div>
            <h3 className="text-xl font-bold text-gray-900">All caught up!</h3>
            <p className="text-gray-500">There are no pending applications to review right now.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ApplicationsPage;