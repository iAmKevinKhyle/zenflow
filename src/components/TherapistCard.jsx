import { Star, MapPin, Clock, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import AuthenticatedImage from "../components/AuthenticatedImage";
import { baseURL } from "../api/axios";
import logo from "../assets/zenflow.svg";

const TherapistCard = ({ therapist }) => {
  // Extracting data from the populated schema
  const { userId, specialties, experience, ratingAverage, _id } = therapist;

  const mapSpecalty = (specialties) => {
    let spc = "";
    if (specialties?.length > 0) {
      specialties.forEach((s) => {
        spc += s.name + " | ";
      });
      return spc.slice(0, spc.lastIndexOf("|")).trim();
    }
    return "General Practice";
  };

  const getDefaultAddress = (addresses) => {
    if (addresses.length <= 0) {
      return "Location on Request";
    }

    if (addresses.length === 1) {
      return addresses[0]?.address?.split(",").pop();
    }

    return addresses
      .find((a) => a.isDefault)
      ?.address?.split(",")
      .pop();
  };

  // Handling the possibility of multiple specialties
  // const primarySpecialty = specialties?.[0]?.name || "General Practice";
  const primarySpecialty = mapSpecalty(specialties);
  const primarySpecialtyPrice = specialties?.[0]?.price || "...";

  return (
    <div className="bg-white rounded-[32px] shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300 border border-slate-100 overflow-hidden group">
      {/* Image Section */}
      <div className="relative h-56 bg-slate-100 overflow-hidden">
        {userId?.profileUrl ? (
          <img
            src={`${baseURL}/public/avatar/${userId?.profileUrl?.split("/").pop()}`}
            alt={`${userId?.firstName} ${userId?.lastName}`}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            onError={(e) => {
              e.target.src = logo;
              e.target.onerror = null;
            }}
          />
        ) : (
          <img
            src={logo}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            alt="Profile"
          />
        )}

        {/* Floating Badges */}
        <div className="absolute top-4 left-4">
          {therapist.isVerified && (
            <div className="bg-white/90 backdrop-blur-md p-2 rounded-xl text-indigo-600 shadow-sm border border-white">
              <ShieldCheck size={18} />
            </div>
          )}
        </div>

        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-2xl flex items-center gap-1.5 text-sm font-black text-slate-900 shadow-sm border border-white">
          <Star
            size={14}
            className="fill-amber-400 text-amber-400 border-none"
          />
          {ratingAverage?.toFixed(1)}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-xl font-black text-slate-900 leading-tight truncate">
            {userId?.firstName || "No Name"} {userId?.lastName}
          </h3>
          <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-[0.15em] mt-1">
            {primarySpecialty}
          </p>
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-3 text-slate-500">
            <div className="p-1.5 bg-slate-50 rounded-lg">
              <Clock size={14} className="text-slate-400" />
            </div>
            <span className="text-xs font-bold">
              {experience} Years Professional Experience
            </span>
          </div>
          <div className="flex items-center gap-3 text-slate-500">
            <div className="p-1.5 bg-slate-50 rounded-lg">
              <MapPin size={14} className="text-slate-400" />
            </div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">
              {getDefaultAddress(userId?.addresses)}
            </span>
          </div>
        </div>

        <div className="pt-5 border-t border-slate-50 flex items-center justify-between">
          <div>
            <span className="text-[9px] text-slate-400 block font-bold uppercase tracking-widest">
              Price
            </span>
            <span className="text-xl font-black text-slate-900">
              ₱{primarySpecialtyPrice}
            </span>
          </div>

          <Link
            to={`/therapist/${userId._id}`}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl text-xs font-bold uppercase tracking-widest transition-all shadow-lg shadow-indigo-100 active:scale-95"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TherapistCard;
