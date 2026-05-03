import React, { useState, useEffect } from "react";
import {
  User,
  Camera,
  Award,
  BookOpen,
  Trash2,
  Save,
  DollarSign,
  Plus,
} from "lucide-react";
import logo from "../../assets/zenflow.svg";

const TherapistProfile = () => {
  const [isSaving, setIsSaving] = useState(false);
  const [fetching, setFetching] = useState(true);

  // ALIGNED WITH MONGOOSE SCHEMA
  const [profileData, setProfileData] = useState({
    // From User Schema
    firstName: "",
    lastName: "",
    phoneNumber: "",
    email: "",

    // From Therapist Schema
    bio: "",
    experience: 0,
    specialties: [], // Array of { name, price }
    isAcceptingBookings: false,
  });

  // 1. Define a Master List of services your platform supports
  const MASTER_SPECIALTIES = [
    "Swedish Massage",
    "Deep Tissue",
    "Shiatsu",
    "Thai Massage",
    "Hot Stone",
    "Prenatal Massage",
    "Foot Reflexology",
    "Sports Massage",
  ];

  // ... inside the component
  const [isModalOpen, setIsModalOpen] = useState(false);

  const addSpecialty = (name) => {
    // Prevent duplicates
    if (profileData.specialties.some((s) => s.name === name)) return;

    setProfileData((prev) => ({
      ...prev,
      specialties: [...prev.specialties, { name, price: 800 }], // Default platform price
    }));
    setIsModalOpen(false);
  };

  // Handle Input Changes for Top-Level Fields
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle Specialty Pricing Changes
  const handlePriceChange = (index, newPrice) => {
    const updatedSpecialties = [...profileData.specialties];
    updatedSpecialties[index].price = Number(newPrice);
    setProfileData({ ...profileData, specialties: updatedSpecialties });
  };

  const removeSpecialty = (index) => {
    setProfileData({
      ...profileData,
      specialties: profileData.specialties.filter((_, i) => i !== index),
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);

    // This payload is now ready for your backend
    console.log("Payload to Backend:", profileData);

    setTimeout(() => setIsSaving(false), 1000);
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Header Section */}
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">
              Public Profile
            </h1>
            <p className="text-gray-500 font-medium">
              Synced with your professional credentials.
            </p>
          </div>
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="bg-teal-600 text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-teal-700 transition shadow-lg shadow-teal-100 disabled:opacity-50"
          >
            {isSaving ? (
              "Updating..."
            ) : (
              <>
                <Save size={18} /> Save Profile
              </>
            )}
          </button>
        </div>

        <div className="space-y-8">
          {/* 1. IDENTITY & ACCOUNT (User Schema) */}
          <section className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="relative group">
                <div className="w-32 h-32 rounded-3xl bg-teal-50 flex items-center justify-center border-4 border-white shadow-sm overflow-hidden">
                  <User size={48} className="text-teal-200" />
                </div>
                <button className="absolute -bottom-2 -right-2 p-2 bg-white rounded-xl shadow-md text-teal-600 hover:text-teal-700 transition border border-gray-50">
                  <Camera size={20} />
                </button>
              </div>

              <div className="flex-1 w-full space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 ml-1">
                      First Name
                    </label>
                    <input
                      name="firstName"
                      type="text"
                      value={profileData.firstName}
                      onChange={handleChange}
                      placeholder="e.g., Maria"
                      className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-teal-500/20 font-bold text-slate-700"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 ml-1">
                      Last Name
                    </label>
                    <input
                      name="lastName"
                      type="text"
                      value={profileData.lastName}
                      onChange={handleChange}
                      placeholder="e.g., Santos"
                      className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-teal-500/20 font-bold text-slate-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 ml-1">
                      Phone Number
                    </label>
                    <input
                      name="phoneNumber"
                      type="tel"
                      value={profileData.phoneNumber}
                      onChange={handleChange}
                      placeholder="0917XXXXXXX"
                      className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-teal-500/20 font-bold text-slate-700"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 ml-1">
                      Experience (Years)
                    </label>
                    <input
                      name="experience"
                      type="number"
                      value={profileData.experience}
                      onChange={handleChange}
                      className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-teal-500/20 font-bold text-slate-700"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. THERAPIST DETAILS (Therapist Schema) */}
          <section className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 ml-1">
                  Professional Bio
                </label>
                <textarea
                  name="bio"
                  rows="4"
                  maxLength="500"
                  value={profileData.bio}
                  onChange={handleChange}
                  placeholder="Describe your expertise and style..."
                  className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-teal-500/20 resize-none font-medium text-slate-600"
                />
                <p className="text-[10px] text-right text-gray-400 font-bold">
                  {profileData.bio.length}/500
                </p>
              </div>
            </div>
          </section>

          {/* 3. SPECIALTIES & SKILLS */}
          <section className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <Award className="text-teal-600" size={20} />
                <h2 className="text-xl font-bold text-gray-900">
                  Expertise Tags
                </h2>
              </div>
              <span className="text-[10px] font-black text-teal-600 bg-teal-50 px-2 py-1 rounded-lg uppercase">
                {profileData.specialties.length} Active
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {profileData.specialties.map((spec, index) => (
                <span
                  key={spec.name}
                  className="group px-4 py-2 bg-slate-50 text-slate-700 border border-slate-100 rounded-xl text-sm font-bold flex items-center gap-2 transition-all hover:bg-red-50 hover:text-red-600 hover:border-red-100"
                >
                  {spec.name}
                  <button onClick={() => removeSpecialty(index)}>
                    <Trash2
                      size={14}
                      className="opacity-40 group-hover:opacity-100"
                    />
                  </button>
                </span>
              ))}

              {/* Dynamic Add Button */}
              <div className="relative">
                <button
                  onClick={() => setIsModalOpen(!isModalOpen)}
                  className="px-4 py-2 border-2 border-dashed border-gray-200 text-gray-400 rounded-xl text-sm font-bold hover:border-teal-500 hover:text-teal-600 transition flex items-center gap-2"
                >
                  <Plus size={16} /> Add Specialty
                </button>

                {/* Simple Dropdown Selection (The "Mini Modal") */}
                {isModalOpen && (
                  <div className="absolute top-12 left-0 w-64 bg-white shadow-2xl rounded-2xl border border-gray-100 z-50 p-2 animate-in fade-in zoom-in-95">
                    <p className="text-[9px] font-black text-gray-400 uppercase p-2 tracking-widest">
                      Select Specialty
                    </p>
                    <div className="max-h-48 overflow-y-auto custom-scrollbar">
                      {MASTER_SPECIALTIES.filter(
                        (s) =>
                          !profileData.specialties.some(
                            (existing) => existing.name === s,
                          ),
                      ).map((item) => (
                        <button
                          key={item}
                          onClick={() => addSpecialty(item)}
                          className="w-full text-left px-4 py-3 text-sm font-bold text-slate-600 hover:bg-teal-50 hover:text-teal-600 rounded-xl transition"
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TherapistProfile;
