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
  Globe,
  Calendar,
  Key,
  MapPin,
  AlertCircle,
  SaveIcon,
} from "lucide-react";
import logo from "../../assets/zenflow.svg";
import {
  addNewAddress,
  getTherapistProfile,
  removeAddress,
  setDefaultAddress,
  updateTherapistProfile,
  uploadAvatar,
} from "../../services/therapistServices";
import { toast } from "react-hot-toast";
import DocumentVault from "./DocumentVault";
import UploadModal from "./UploadModal";
import AuthenticatedImage from "../../components/AuthenticatedImage";
import { SPECIALTIES } from "../../data/data";
import ChangePasswordForm from "../../components/ChangePasswordForm";
import { validateUserUpdate } from "../../utils/validators";
import Empty from "../../components/Empty";
import ConfirmModal from "../../components/ConfirmModal";
import AddressModal from "../../components/AddressModal";

const TherapistProfile = () => {
  const [isSaving, setIsSaving] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showSecurityModal, setShowSecurityModal] = useState(false);
  const [profileData, setProfileData] = useState({
    // From User Schema
    firstName: "",
    lastName: "",
    phoneNumber: "",
    email: "",
    profileUrl: "",

    // From Therapist Schema
    bio: "",
    experience: 0,
    specialties: [], // Array of { name, price }
    isAcceptingBookings: false,
    governmentIdUrl: "",
    licenseUrl: "",
    isVerified: false,
  });
  const [addresses, setAddresses] = useState([]);
  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [addressError, setAdressError] = useState("");
  const [addressSuccess, setAdressSuccess] = useState("");
  const [actionModalType, setActionModalType] = useState("");
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [isAddressSaving, setIsAddressSaving] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const result = await getTherapistProfile();
        if (result.success) {
          console.log(result);

          // Map the backend data to our local state keys
          setProfileData({
            ...result.data.userId,
            experience: result.data.experience || 0,
            bio: result.data.bio || "",
            specialties: result.data.specialties || [],
            isAcceptingBookings: result.data.isAcceptingBookings || false,
            governmentIdUrl: result.data.governmentIdUrl,
            licenseUrl: result.data.licenseUrl,
            isVerified: result.data.isVerified,
          });

          setAddresses(result.data.userId.addresses || []);
        }
      } catch (error) {
        console.error("Profile Load Error:", error);
        toast.error("Could not load profile details.");
      } finally {
        setFetching(false);
      }
    };

    fetchProfile();
  }, []);

  const addSpecialty = (name) => {
    if (profileData.specialties.some((s) => s.name === name)) return;

    setProfileData((prev) => ({
      ...prev,
      specialties: [...prev.specialties, { name, price: 800 }], // Price starts at 0
    }));
    setIsModalOpen(false);
  };

  const handleSave = async (e) => {
    e.preventDefault();

    // Validation
    if (profileData.specialties.some((s) => s.price <= 0)) {
      return toast.error("Please set a price for all specialties.");
    }

    const { isValid, errors } = validateUserUpdate({
      ...profileData,
      role: "therapist",
    });

    if (!isValid) {
      toast.error(Object.values(errors)[0], { duration: 3000 });
      return;
    }

    setIsSaving(true);
    try {
      const result = await updateTherapistProfile(profileData);
      if (result.success) {
        toast.success("Profile updated successfully!");
      }
    } catch (error) {
      toast.error(error.message || "Failed to update profile.");
    } finally {
      setIsSaving(false);
    }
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

  const toggleDay = (day) => {
    setProfileData((prev) => {
      const exists = prev.availability.find((a) => a.day === day);
      if (exists) {
        return {
          ...prev,
          availability: prev.availability.filter((a) => a.day !== day),
        };
      } else {
        return {
          ...prev,
          availability: [
            ...prev.availability,
            { day, slots: ["09:00", "13:00"] },
          ],
        }; // Default slots
      }
    });
  };

  const toggleSlot = (day, slot) => {
    setProfileData((prev) => ({
      ...prev,
      availability: prev.availability.map((a) =>
        a.day === day
          ? {
              ...a,
              slots: a.slots.includes(slot)
                ? a.slots.filter((s) => s !== slot)
                : [...a.slots, slot],
            }
          : a,
      ),
    }));
  };

  const handleAvatarUpload = async (formData) => {
    const response = await uploadAvatar(formData);
    console.log(response);

    if (response.success) {
      setProfileData({ ...profileData, profileUrl: response.data.profileUrl });
      toast.success("Profile updated!");
    }
  };

  const handleSaveAddress = async (payload) => {
    setIsAddressSaving(true);
    try {
      const res = await addNewAddress(payload);

      if (res.success) {
        setAddresses(res.data);
        setAdressSuccess("New address has been added successfully!");
      }
    } catch (error) {
      setAdressError(error);
    } finally {
      setIsAddressSaving(false);
    }

    setTimeout(() => {
      setAdressSuccess("");
    }, 3000);
  };

  const handleAdressActionClicked = (type, id) => {
    setShowConfirmModal(true);
    setActionModalType(type);
    setSelectedAddressId(id);
  };

  const handleDeleteAddress = async (id) => {
    try {
      const result = await removeAddress(id);

      if (result.success) {
        setAdressSuccess(result.message);
        setAddresses(result.data);
      }
    } catch (err) {
      setAdressError(err.message);
    } finally {
      setLoading(false);
    }

    setTimeout(() => {
      setAdressSuccess("");
    }, 3000);
  };

  const handleDefaultAddress = async (id) => {
    try {
      const result = await setDefaultAddress(id);

      if (result.success) {
        setAdressSuccess(result.message);
        setAddresses(result.data);
      }
    } catch (err) {
      setAdressError(err.message);
    } finally {
      setLoading(false);
    }

    setTimeout(() => {
      setAdressSuccess("");
    }, 3000);
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Header Section */}
        <div className="flex justify-between mb-8 flex-col md:flex-row gap-2">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">
              Public Profile
            </h1>
            <p className="text-gray-500 font-medium">
              Synced with your professional credentials.
            </p>
          </div>
          <div className="flex gap-3 mt-4 flex-1">
            <button
              onClick={(e) => {
                e.preventDefault();
                setShowSecurityModal(true);
              }}
              className="bg-orange-600 flex-1 justify-center text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-orange-700 transition shadow-lg shadow-orange-100 disabled:opacity-50"
            >
              <Key size={18} /> Change Password
            </button>
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="bg-teal-600 flex-1 justify-center text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-teal-700 transition shadow-lg shadow-teal-100 disabled:opacity-50"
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
        </div>

        <div className="space-y-8">
          {/* 1. IDENTITY & ACCOUNT (User Schema) */}
          <section className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="relative group">
                <div className="w-32 h-32 rounded-3xl bg-teal-50 flex items-center justify-center border-4 border-white shadow-sm overflow-hidden">
                  {profileData?.profileUrl ? (
                    <AuthenticatedImage
                      path={`/files/profile/${profileData?.profileUrl.split("/").pop()}`}
                      className="w-full h-full object-cover"
                      alt="Profile picture"
                    />
                  ) : (
                    <User size={48} className="text-teal-200" />
                  )}
                </div>
                <button
                  onClick={() => setIsAvatarModalOpen(true)}
                  className="absolute -bottom-2 -right-2 p-2 bg-white rounded-xl shadow-md text-teal-600 hover:text-teal-700 transition border border-gray-50"
                >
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
                      value={profileData.firstName || ""}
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
                      value={profileData.lastName || ""}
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
                      value={profileData.phoneNumber || ""}
                      onChange={handleChange}
                      maxLength={11}
                      title="Enter a valid PH number (e.g. 09171234567)"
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
                      min={0}
                      value={profileData.experience || 0}
                      onChange={handleChange}
                      className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-teal-500/20 font-bold text-slate-700"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2.1. THERAPIST DETAILS (Therapist Schema) */}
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
                  value={profileData.bio || ""}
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

          {/* 2.2. THERAPIST Addresses */}
          <section className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-4">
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

            {addressError && (
              <div className="bg-red-50 border border-red-100 p-4 rounded-2xl flex items-center gap-3 text-red-600 text-sm font-bold">
                <AlertCircle size={18} /> {addressError}
              </div>
            )}

            {addressSuccess && (
              <div className="bg-green-50 border border-green-100 p-4 rounded-2xl flex items-center gap-3 text-green-600 text-sm font-bold">
                <AlertCircle size={18} /> {addressSuccess}
              </div>
            )}

            <div className="space-y-4 mt-4">
              {addresses.map((addr, i) => (
                <div
                  key={addr._id || i}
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
                      <p className="text-xs text-gray-500">{addr.address}</p>
                    </div>
                  </div>
                  <div>
                    {!addr.isDefault && (
                      <button
                        onClick={() =>
                          handleAdressActionClicked("default", addr._id)
                        }
                        className="p-2 text-gray-400 hover:text-blue-500 transition"
                      >
                        <SaveIcon size={18} />
                      </button>
                    )}

                    <button
                      onClick={() =>
                        handleAdressActionClicked("remove", addr._id)
                      }
                      className="p-2 text-gray-400 hover:text-red-500 transition"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
              {addresses.length === 0 && <Empty />}
            </div>
          </section>

          {/* 3.1. SPECIALTIES & SKILLS */}
          <section className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <Award className="text-teal-600" size={20} />
              <h2 className="text-xl font-bold text-gray-900">
                Expertise Tags
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {/* 1. RENDER EXISTING TAGS */}
              {profileData.specialties.map((spec, index) => (
                <span
                  key={spec.name}
                  className="px-4 py-2 bg-teal-50 text-teal-700 rounded-xl text-sm font-bold flex items-center gap-2"
                >
                  {spec.name}
                  <button onClick={() => removeSpecialty(index)}>
                    <Trash2
                      size={14}
                      className="cursor-pointer opacity-50 hover:opacity-100"
                    />
                  </button>
                </span>
              ))}

              {/* 2. THE ADD BUTTON (Place this right here) */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(!isModalOpen)}
                  className="px-4 py-2 border-2 border-dashed border-gray-200 text-gray-400 rounded-xl text-sm font-bold hover:border-teal-500 hover:text-teal-600 transition flex items-center gap-2"
                >
                  <Plus size={16} /> Add Specialty
                </button>

                {/* 3. THE DROPDOWN MENU */}
                {isModalOpen && (
                  <div className="absolute top-12 left-0 w-64 bg-white shadow-2xl rounded-2xl border border-gray-100 z-50 p-2 animate-in fade-in zoom-in-95">
                    <p className="text-[9px] font-black text-gray-400 uppercase p-2 tracking-widest">
                      Select Specialty
                    </p>
                    <div className="max-h-48 overflow-y-auto custom-scrollbar">
                      {SPECIALTIES.filter(
                        (s) =>
                          !profileData.specialties.some(
                            (existing) => existing.name === s,
                          ),
                      ).map((item) => (
                        <button
                          key={item}
                          type="button"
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

          {/* 3.2. SPECIALTIES & SKILLS */}
          <section className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <BookOpen className="text-teal-600" size={20} />
                <h2 className="text-xl font-bold text-gray-900">
                  Service Menu
                </h2>
              </div>
            </div>

            <div className="space-y-3">
              {profileData.specialties.length > 0 ? (
                profileData.specialties.map((service, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                        <DollarSign
                          size={18}
                          className={`transition-colors ${service.price > 0 ? "text-teal-600" : "text-red-400"}`}
                        />
                      </div>
                      <div>
                        <span className="font-bold text-gray-800 block">
                          {service.name}
                        </span>
                        {service.price === 0 && (
                          <span className="text-[9px] font-black text-red-500 uppercase tracking-tighter animate-pulse">
                            Set your rate
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div
                        className={`flex items-center bg-white border rounded-xl px-3 py-2 transition-all ${
                          service.price > 0
                            ? "border-gray-200 focus-within:border-teal-500"
                            : "border-red-200 bg-red-50/30 focus-within:border-red-500"
                        }`}
                      >
                        <span className="text-xs font-black text-gray-400 mr-2">
                          ₱
                        </span>
                        <input
                          type="number"
                          placeholder="0"
                          value={service.price || ""}
                          onChange={(e) =>
                            handlePriceChange(index, e.target.value)
                          }
                          min={100}
                          onScroll={(e) => e.preventDefault()}
                          className="w-24 outline-none font-black text-slate-700 text-base bg-transparent"
                        />
                      </div>
                      <button
                        onClick={() => removeSpecialty(index)}
                        className="p-2 text-gray-300 hover:text-red-500 transition"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 border-2 border-dashed border-gray-100 rounded-3xl">
                  <p className="text-gray-400 font-bold text-sm">
                    Select specialties above to set your rates.
                  </p>
                </div>
              )}
            </div>
          </section>

          <DocumentVault
            profileData={profileData}
            setProfileData={setProfileData}
          />
        </div>
      </div>

      <UploadModal
        isOpen={isAvatarModalOpen}
        onClose={() => {
          setIsAvatarModalOpen(false);
          setPreviewUrl(null);
        }}
        onUpload={handleAvatarUpload}
      />

      {showSecurityModal && (
        <ChangePasswordForm
          isOpen={showSecurityModal}
          onSuccess={() => {
            toast.success("Password changed successfully!");
            setShowSecurityModal(false);
          }}
          onClose={() => setShowSecurityModal(false)}
        />
      )}

      {showAddressModal && (
        <AddressModal
          setShowAddressModal={setShowAddressModal}
          handleSaveAddress={handleSaveAddress}
          isAddressSaving={isAddressSaving}
        />
      )}

      {showConfirmModal && (
        <ConfirmModal
          title={`${actionModalType} address`}
          message={`Are you sure you want to ${actionModalType === "default" ? "set change default address" : "remove this address"}?`}
          confirmText="Yes"
          cancelText="Cancel"
          loading={loading}
          onCancel={() => {
            setActionModalType("");
            setShowConfirmModal(false);
            setSelectedAddressId("");
          }}
          onConfirm={() => {
            if (actionModalType === "default") {
              handleDefaultAddress(selectedAddressId);
            }

            if (actionModalType === "remove") {
              handleDeleteAddress(selectedAddressId);
            }

            setActionModalType("");
            setShowConfirmModal(false);
            setSelectedAddressId("");
          }}
          variant={actionModalType === "default" ? "primary" : "danger"}
        />
      )}
    </div>
  );
};

export default TherapistProfile;
