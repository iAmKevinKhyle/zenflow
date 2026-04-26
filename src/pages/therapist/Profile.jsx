import React, { useState } from 'react';
import { 
  User, Camera, Award, BookOpen, 
  Plus, Trash2, Save, CheckCircle, 
  Map, DollarSign 
} from 'lucide-react';

import logo from "../../assets/zenflow.svg"

const TherapistProfile = () => {
  // Mock Initial State
  const [profile, setProfile] = useState({
    name: "Maria Santos",
    bio: "Certified massage therapist with 5+ years of experience in luxury spa resorts. I specialize in pain management and deep relaxation techniques.",
    specialties: ["Swedish", "Deep Tissue", "Prenatal"],
    experience: "5 Years",
    location: "Quezon City / Manila",
  });

  const [services, setServices] = useState([
    { id: 1, name: "Swedish Massage", duration: "60 mins", price: 800 },
    { id: 2, name: "Deep Tissue", duration: "90 mins", price: 1200 },
  ]);

  const [isSaving, setIsSaving] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => setIsSaving(false), 1000);
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Public Profile</h1>
            <p className="text-gray-500">This information will be visible to potential customers.</p>
          </div>
          <button 
            onClick={handleSave}
            className="bg-teal-600 text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-teal-700 transition shadow-lg shadow-teal-100"
          >
            {isSaving ? "Updating..." : <><Save size={18}/> Save Profile</>}
          </button>
        </div>

        <div className="space-y-8">
          
          {/* 1. IDENTITY & PHOTO */}
          <section className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="relative group">
                <img 
                  src={"https://images.unsplash.com/photo-1596178065887-11386141a130?w=400" || logo} 
                  alt="Profile" 
                  className="w-32 h-32 rounded-3xl object-cover ring-4 ring-teal-50"
                  onError={(e) => {
                    e.target.src = logo;
                    e.target.onerror = null
                  }}
                />
                <button className="absolute -bottom-2 -right-2 p-2 bg-white rounded-xl shadow-md text-teal-600 hover:text-teal-700 transition">
                  <Camera size={20} />
                </button>
              </div>
              
              <div className="flex-1 w-full space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Full Name</label>
                    <input 
                      type="text" 
                      value={profile.name}
                      className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-teal-500 transition"
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Service Area</label>
                    <input 
                      type="text" 
                      value={profile.location}
                      className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none"
                      onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Professional Bio</label>
                  <textarea 
                    rows="3"
                    className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none resize-none"
                    value={profile.bio}
                    onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                  ></textarea>
                </div>
              </div>
            </div>
          </section>

          {/* 2. SPECIALTIES & SKILLS */}
          <section className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <Award className="text-teal-600" size={20} />
              <h2 className="text-xl font-bold text-gray-900">Expertise Tags</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {profile.specialties.map(tag => (
                <span key={tag} className="px-4 py-2 bg-teal-50 text-teal-700 rounded-xl text-sm font-bold flex items-center gap-2">
                  {tag} <Trash2 size={14} className="cursor-pointer opacity-50 hover:opacity-100" />
                </span>
              ))}
              <button className="px-4 py-2 border-2 border-dashed border-gray-200 text-gray-400 rounded-xl text-sm font-bold hover:border-teal-500 hover:text-teal-600 transition">
                + Add Skill
              </button>
            </div>
          </section>

          {/* 3. SERVICE MENU (PRICING) */}
          <section className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <BookOpen className="text-teal-600" size={20} />
                <h2 className="text-xl font-bold text-gray-900">Service Menu</h2>
              </div>
              <button className="text-teal-600 font-bold text-sm">+ Add Service</button>
            </div>
            
            <div className="space-y-4">
              {services.map(service => (
                <div key={service.id} className="flex items-center justify-between p-6 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="flex gap-4 items-center">
                    <div className="p-3 bg-white rounded-xl shadow-sm">
                      <DollarSign size={20} className="text-teal-600" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{service.name}</p>
                      <p className="text-xs text-gray-500">{service.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="font-black text-gray-900 text-lg">₱{service.price}</span>
                    <button className="p-2 text-gray-400 hover:text-red-500 transition"><Trash2 size={18}/></button>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};

export default TherapistProfile;