import React, { useState } from 'react';
import { 
  Search, Filter, MoreVertical, ShieldCheck, 
  UserMinus, Mail, MapPin, ChevronLeft, ChevronRight 
} from 'lucide-react';

const UsersPage = () => {
  const [filterRole, setFilterRole] = useState('All');

  const users = [
    { id: "USR-001", name: "Juan Dela Cruz", email: "juan@example.com", role: "Customer", location: "Quezon City", status: "Active", joined: "Jan 12, 2026" },
    { id: "USR-002", name: "Maria Santos", email: "maria.pro@gmail.com", role: "Therapist", location: "Manila", status: "Verified", joined: "Feb 05, 2026" },
    { id: "USR-003", name: "Pedro Penduko", email: "pedro@pndk.ph", role: "Customer", location: "Taguig", status: "Suspended", joined: "Mar 20, 2026" },
    // Add more mock users as needed
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        
        {/* Header & Controls */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">User Management</h1>
            <p className="text-gray-500 font-medium">View and manage all registered accounts on the platform.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Search by name, email, or ID..."
                className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-teal-500 transition shadow-sm"
              />
            </div>
            <div className="flex bg-white p-1 rounded-2xl border border-gray-200 shadow-sm">
              {['All', 'Customer', 'Therapist'].map((role) => (
                <button
                  key={role}
                  onClick={() => setFilterRole(role)}
                  className={`px-6 py-2 rounded-xl text-xs font-bold transition-all ${
                    filterRole === role ? 'bg-teal-600 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  {role}s
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Users Table Card */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">User Details</th>
                  <th className="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Role</th>
                  <th className="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Location</th>
                  <th className="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
                  <th className="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Joined</th>
                  <th className="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50/50 transition">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center text-teal-600 font-bold">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-gray-900">{user.name}</p>
                          <p className="text-xs text-gray-400 flex items-center gap-1">
                            <Mail size={12} /> {user.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className={`text-[10px] font-black uppercase px-2 py-1 rounded ${
                        user.role === 'Therapist' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <p className="text-sm text-gray-600 font-medium flex items-center gap-1">
                        <MapPin size={14} className="text-gray-300" /> {user.location}
                      </p>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${
                          user.status === 'Active' || user.status === 'Verified' ? 'bg-green-500' : 'bg-red-500'
                        }`}></div>
                        <span className="text-sm font-bold text-gray-700">{user.status}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-sm text-gray-400 font-medium">{user.joined}</td>
                    <td className="px-8 py-6">
                      <div className="flex justify-center gap-2">
                        <button className="p-2 bg-gray-50 text-gray-400 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition" title="View Profile">
                          <ShieldCheck size={18} />
                        </button>
                        <button className="p-2 bg-gray-50 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition" title="Suspend User">
                          <UserMinus size={18} />
                        </button>
                        <button className="p-2 bg-gray-50 text-gray-400 hover:text-gray-900 rounded-lg transition">
                          <MoreVertical size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="p-6 border-t border-gray-50 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Showing 1-3 of 1,240 Users</p>
            <div className="flex gap-2">
              <button className="p-2 border border-gray-200 rounded-xl text-gray-400 hover:bg-gray-50 transition">
                <ChevronLeft size={20} />
              </button>
              <button className="p-2 border border-gray-200 rounded-xl text-gray-400 hover:bg-gray-50 transition">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default UsersPage;