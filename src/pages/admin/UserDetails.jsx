import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Wallet,
  Calendar,
  ChevronLeft,
  ShieldCheck,
  AlertTriangle,
  Clock,
  Frown,
  Loader,
} from "lucide-react";
import api, { baseURL } from "../../api/axios";
import { fetchUser } from "../../services/userService";
import logo from "../../assets/zenflow.svg";

const UserDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const res = await fetchUser(id);

      setUserData(res.data);
      setLoading(false);
    };

    loadData();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center py-20 bg-white rounded-3xl">
        <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300 animate-spin">
          <Loader size={40} />
        </div>
        <h3 className="text-xl font-bold text-gray-900">Loading..</h3>
        <p className="text-gray-500">
          Something is out there, give me time to find it.
        </p>
      </div>
    );
  } 

  if (!userData) {
    return (
      <div className="text-center py-20 bg-white rounded-3xl">
        <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
          <Frown size={40} />
        </div>
        <h3 className="text-xl font-bold text-gray-900">No user found.</h3>
        <p className="text-gray-500">
          Aliens are real i just can't find them, but they are definitely out there.
        </p>
      </div>
    );
  }

  const statusColors = {
    active: "bg-emerald-50 text-emerald-700 border-emerald-100",
    suspended: "bg-red-50 text-red-700 border-red-100",
    pending_verification: "bg-amber-50 text-amber-700 border-amber-100",
    rejected: "bg-slate-100 text-slate-700 border-slate-200",
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6 animate-in fade-in duration-500">
      {/* Header / Breadcrumb */}
      <div className="flex items-center gap-4 mb-2">
        <button
          onClick={() => navigate(-1)}
          className="p-2 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
        >
          <ChevronLeft size={20} className="text-slate-600" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">User Details</h1>
          <p className="text-sm text-slate-500">
            Viewing profile for {userData?.firstName || "No Name"}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm text-center">
            <div className="relative inline-block mb-4">
              {userData.profileUrl ? (
                <img
                  src={`${baseURL}/files/avatar/${userData?.profileUrl?.split("/").pop()}`}
                  alt="Profile"
                  className="w-32 h-32 rounded-3xl object-cover ring-4 ring-slate-50"
                  onError={(e) => {
                    e.target.src = logo;
                    e.target.onerror = null;
                  }}
                />
              ) : (
                <div className="w-32 h-32 rounded-3xl flex items-center justify-center ring-4 ring-slate-50">
                  <img src={logo} alt="default logo" />
                </div>
              )}
              <span
                className={`absolute -bottom-2 -right-2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${statusColors[userData.status]}`}
              >
                {userData.status === "pending_verification"
                  ? "pending"
                  : userData.status}
              </span>
            </div>

            <h2 className="text-xl font-bold text-slate-900 truncate">
              {userData.firstName || "No Name"} {userData.lastName}
            </h2>
            <p className="text-slate-400 text-sm font-medium uppercase tracking-widest mt-1">
              {userData.role}
            </p>

            <div className="mt-8 pt-8 border-t border-slate-50 grid grid-cols-2 gap-4">
              <div className="text-left">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  Balance
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <Wallet size={16} className="text-emerald-500" />
                  <span className="font-bold text-slate-900">
                    ${userData.walletBalance.toFixed(2)}
                  </span>
                </div>
              </div>
              <div className="text-left">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  Joined
                </p>
                <div className="flex items-center gap-2 mt-1 text-slate-600">
                  <Calendar size={16} />
                  <span className="text-sm">
                    {new Date(userData.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="lg:col-span-2 space-y-6">
          {/* Contact Information */}
          <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
            <div className="px-8 py-5 bg-slate-50/50 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Contact Information
              </h3>
            </div>
            <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-indigo-50 rounded-2xl">
                  <Mail size={20} className="text-indigo-600" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Email Address
                  </p>
                  <p className="text-slate-700 font-medium">{userData.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-sky-50 rounded-2xl">
                  <Phone size={20} className="text-sky-600" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Phone Number
                  </p>
                  <p className="text-slate-700 font-medium">
                    {userData.phoneNumber || "Not Provided"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Addresses Section */}
          <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
            <div className="px-8 py-5 bg-slate-50/50 border-b border-slate-100">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Saved Addresses
              </h3>
            </div>
            <div className="p-8 space-y-4">
              {userData.addresses.length > 0 ? (
                userData.addresses.map((addr, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-4 border border-slate-50 rounded-2xl hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-slate-100 rounded-xl">
                        <MapPin size={18} className="text-slate-500" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-sm">
                            {addr.label}
                          </span>
                          {addr.isDefault && (
                            <span className="text-[9px] bg-indigo-600 text-white px-2 py-0.5 rounded-full font-bold uppercase tracking-tighter">
                              Default
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 line-clamp-1">
                          {addr.address}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[9px] text-slate-300 font-mono tracking-tighter">
                        {addr.coordinates[0].toFixed(4)},{" "}
                        {addr.coordinates[1].toFixed(4)}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-400 text-center py-4">
                  No addresses saved for this user.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;
