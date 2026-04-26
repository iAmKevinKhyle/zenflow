import React, { useState } from "react";
import {
  User,
  MapPin,
  CreditCard,
  Save,
  Plus,
  Trash2,
  Check,
  X,
} from "lucide-react";

const Settings = () => {
  // 1. Profile State
  const [profile, setProfile] = useState({
    firstName: "Juan",
    lastName: "Dela Cruz",
    email: "juan.delacruz@email.com",
    phone: "09123456789",
  });

  // 2. Addresses State
  const [addresses, setAddresses] = useState([
    {
      id: 1,
      label: "Home",
      detail: "Unit 12A, Sun Residences, Quezon City",
      isDefault: true,
    },
  ]);

  // 3. Payment Methods State
  const [payments, setPayments] = useState([
    { id: 1, type: "COS", label: "Cash on Service", isDefault: true },
    { id: 2, type: "Card", label: "Visa ending in 4242", isDefault: false },
  ]);

  const [isProfileSaving, setIsProfileSaving] = useState(false);
  const [isAddressSaving, setIsAddressSaving] = useState(false);
  const [isMethodSaving, setIsMethodSaving] = useState(false);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [showMethodModal, setShowMethodModal] = useState(false);
  const [newAddress, setNewAddress] = useState({
    label: "",
    street: "",
    barangay: "",
    city: "Quezon City",
  });

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setIsProfileSaving(true);
    setTimeout(() => setIsProfileSaving(false), 800); // Simulate API patch
  };

  const handleSaveAddress = (e) => {
    e.preventDefault();
    const details = `${newAddress.street}, ${newAddress.barangay}, ${newAddress.city}`;
    const newData = {
        id: Math.random(),
        label: newAddress.label,
        detail: details,
        isDefault: false
    }

    setAddresses((prev) => [...prev, newData])
    console.log(addresses);

    setIsAddressSaving(true);
    setTimeout(() => {
      setIsAddressSaving(false);
      setShowAddressModal(false);
    }, 800); // Simulate API patch
  };

  const handleSaveMethod = (e) => {
    e.preventDefault();
    setIsMethodSaving(true);
    setTimeout(() => {
      setIsMethodSaving(false);
      setShowMethodModal(false);
    }, 800); // Simulate API patch
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-black text-gray-900 mb-8 tracking-tight">
          Account Settings
        </h1>

        <div className="space-y-8">
          {/* SECTION 1: PERSONAL PROFILE */}
          <section className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-teal-50 text-teal-600 rounded-xl">
                <User size={20} />
              </div>
              <h2 className="text-xl font-bold text-gray-900">
                Personal Information
              </h2>
            </div>

            <form
              onSubmit={handleSaveProfile}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                  First Name
                </label>
                <input
                  type="text"
                  value={profile.firstName}
                  onChange={(e) =>
                    setProfile({ ...profile, firstName: e.target.value })
                  }
                  className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-teal-500 transition"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                  Last Name
                </label>
                <input
                  type="text"
                  value={profile.lastName}
                  onChange={(e) =>
                    setProfile({ ...profile, lastName: e.target.value })
                  }
                  className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) =>
                    setProfile({ ...profile, email: e.target.value })
                  }
                  className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                  Phone Number
                </label>
                <input
                  type="text"
                  value={profile.phone}
                  onChange={(e) =>
                    setProfile({ ...profile, phone: e.target.value })
                  }
                  className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none"
                />
              </div>
              <div className="md:col-span-2 flex justify-end">
                <button
                  type="submit"
                  className="bg-teal-600 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-teal-700 transition"
                >
                  {isProfileSaving ? (
                    "Saving..."
                  ) : (
                    <>
                      <Save size={18} /> Save Changes
                    </>
                  )}
                </button>
              </div>
            </form>
          </section>

          {/* SECTION 2: SERVICE ADDRESSES */}
          <section className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-teal-50 text-teal-600 rounded-xl">
                  <MapPin size={20} />
                </div>
                <h2 className="text-xl font-bold text-gray-900">
                  Saved Addresses
                </h2>
              </div>
              <button
                onClick={() => setShowAddressModal(true)}
                className="text-teal-600 font-bold text-sm flex items-center gap-1 px-2 py-0.5 rounded-2xl cursor-pointer hover:bg-gray-200 transition"
              >
                <Plus size={16} /> Add New
              </button>
            </div>

            <div className="space-y-4">
              {addresses.map((addr) => (
                <div
                  key={addr.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-teal-600 shadow-sm">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-sm">
                        {addr.label}{" "}
                        {addr.isDefault && (
                          <span className="ml-2 text-[8px] bg-teal-100 text-teal-700 px-2 py-0.5 rounded-full uppercase">
                            Default
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-gray-500">{addr.detail}</p>
                    </div>
                  </div>
                  <button className="p-2 text-gray-400 hover:text-red-500 transition">
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 3: PAYMENT METHODS */}
          <section className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-teal-50 text-teal-600 rounded-xl">
                  <CreditCard size={20} />
                </div>
                <h2 className="text-xl font-bold text-gray-900">
                  Payment Methods
                </h2>
              </div>
              <button className="text-teal-600 font-bold text-sm flex items-center gap-1 px-2 py-0.5 rounded-2xl cursor-pointer hover:bg-gray-200 transition">
                <Plus size={16} /> Add Method
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {payments.map((pay) => (
                <div
                  key={pay.id}
                  className={`p-6 rounded-2xl border-2 transition cursor-pointer ${pay.isDefault ? "border-teal-600 bg-teal-50/30" : "border-gray-100 bg-white"}`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div
                      className={`p-2 rounded-lg ${pay.type === "COS" ? "bg-orange-100 text-orange-600" : "bg-blue-100 text-blue-600"}`}
                    >
                      <CreditCard size={20} />
                    </div>
                    {pay.isDefault && (
                      <Check size={16} className="text-teal-600" />
                    )}
                  </div>
                  <p className="font-black text-gray-900">{pay.label}</p>
                  <p className="text-[10px] text-gray-400 uppercase font-bold mt-1">
                    {pay.type === "COS" ? "Cash on Service" : "Linked Card"}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {showAddressModal && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-6 bg-black/50 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-3xl p-8 shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setShowAddressModal(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-900 cursor-pointer"
            >
              <X size={24} />
            </button>

            <h2 className="text-2xl font-black text-gray-900 mb-2">
              Where to?
            </h2>
            <p className="text-sm text-gray-500 mb-8">
              Tell us your home or hotel details.
            </p>

            <form className="space-y-4" onSubmit={handleSaveAddress}>
              <div className="md:col-span-2">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                  Label
                </label>
                <input
                  required
                  type="text"
                  className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-teal-500 transition"
                  placeholder="e.g. Home, Hotel"
                  value={newAddress.label || ""}
                  onChange={(e) =>
                    setNewAddress({
                      ...newAddress,
                      label: e.target.value,
                    })
                  }
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                  Street / Unit / Building
                </label>
                <input
                  required
                  type="text"
                  className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-teal-500 transition"
                  placeholder="e.g. Unit 12A, Sun Residences"
                  value={newAddress.street || ""}
                  onChange={(e) =>
                    setNewAddress({ ...newAddress, street: e.target.value })
                  }
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                    Barangay
                  </label>
                  <input
                    required
                    type="text"
                    className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl outline-none"
                    value={newAddress.barangay || ""}
                    onChange={(e) =>
                      setNewAddress({ ...newAddress, barangay: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                    City
                  </label>
                  <select
                    required
                    value={newAddress.city || ""}
                    onChange={(e) =>
                      setNewAddress({ ...newAddress, city: e.target.value })
                    }
                    className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl outline-none"
                  >
                    <option value="Quezon City">Quezon City</option>
                    <option value="Makati">Makati</option>
                    <option value="Manila">Manila</option>
                    <option value="Pasig">Pasig</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-teal-600 text-white font-bold py-4 rounded-2xl shadow-xl hover:bg-teal-700 transition"
              >
                {isAddressSaving ? "Saving..." : "Save Service Address"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;
