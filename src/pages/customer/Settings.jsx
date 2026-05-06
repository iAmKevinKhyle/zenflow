import React, { useEffect, useState } from "react";
import {
  User,
  MapPin,
  CreditCard,
  Save,
  Plus,
  Trash2,
  Check,
  X,
  AlertCircle,
  SaveIcon,
  Camera,
} from "lucide-react";
import {
  addNewAddress,
  getMyProfile,
  removeAddress,
  setDefaultAddress,
  updateMyProfile,
  uploadAvatar,
} from "../../services/customerService";
import AddressModal from "../../components/AddressModal";
import Empty from "../../components/Empty";
import ConfirmModal from "../../components/ConfirmModal";
import ChangePasswordForm from "../../components/ChangePasswordForm";
import toast from "react-hot-toast/headless";
import UploadModal from "../therapist/UploadModal";
import AuthenticatedImage from "../../components/AuthenticatedImage";
import { validateUserUpdate } from "../../utils/validators";

const Settings = () => {
  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
  });
  const [addresses, setAddresses] = useState([]);
  const [profileError, setProfileError] = useState("");
  const [profileSuccess, setProfileSuccess] = useState("");
  const [addressError, setAdressError] = useState("");
  const [addressSuccess, setAdressSuccess] = useState("");
  const [position, setPosition] = useState({ latitude: null, longitude: null });
  const [error, setError] = useState(null);

  const [isProfileSaving, setIsProfileSaving] = useState(false);
  const [isAddressSaving, setIsAddressSaving] = useState(false);
  const [isMethodSaving, setIsMethodSaving] = useState(false);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [actionModalType, setActionModalType] = useState("");
  const [loading, setLoading] = useState(true);
  const [showSecurityModal, setShowSecurityModal] = useState(false);
  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    setLoading(true);
    try {
      const res = await getMyProfile();

      setProfile(res.data);
      setAddresses(res.data.addresses);
    } catch (error) {
      setProfileError("Failed to fetch profile");
      setAdressError("Failed to fetch addresses");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setIsProfileSaving(true);

    const { isValid, errors } = validateUserUpdate(profile);

    if (!isValid) {
      setProfileError(Object.values(errors)[0]);

      setTimeout(() => {
        setProfileError("");
      }, 5000);
      return;
    }

    try {
      const res = await updateMyProfile(profile);

      if (res.success) {
        setProfileSuccess(res.message);
      }
    } catch (error) {
      setProfileError(error);
    } finally {
      setIsProfileSaving(false);
    }

    setTimeout(() => {
      setProfileSuccess("");
    }, 3000);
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

  const handleAvatarUpload = async (formData) => {
    const response = await uploadAvatar(formData);

    if (response.success) {
      setProfile({ ...profile, profileUrl: response.data.profileUrl });
      toast.success("Profile updated!");
    }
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
            <div className="flex justify-between items-start flex-col-reverse sm:flex-row gap-3 mb-4">
              <div className="relative group">
                <div className="w-32 h-32 rounded-3xl bg-teal-50 flex items-center justify-center border-4 border-white shadow-sm overflow-hidden">
                  {profile?.profileUrl ? (
                    <AuthenticatedImage
                      path={`/files/profile/${profile?.profileUrl.split("/").pop()}`}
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
              <h2 className="text-xl font-bold text-gray-900">
                Personal Information
              </h2>
            </div>

            {profileError && (
              <div className="bg-red-50 border border-red-100 p-4 rounded-2xl flex items-center gap-3 text-red-600 text-sm font-bold">
                <AlertCircle size={18} /> {profileError}
              </div>
            )}

            {profileSuccess && (
              <div className="bg-green-50 border border-green-100 p-4 rounded-2xl flex items-center gap-3 text-green-600 text-sm font-bold">
                <AlertCircle size={18} /> {profileSuccess}
              </div>
            )}

            <form
              onSubmit={handleSaveProfile}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4"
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
                  value={profile.phoneNumber}
                  maxLength={11}
                  onChange={(e) =>
                    setProfile({ ...profile, phoneNumber: e.target.value })
                  }
                  className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none"
                />
              </div>
              <div className="md:col-span-2 flex flex-col sm:flex-row justify-between gap-2">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    setShowSecurityModal(true);
                  }}
                  className="bg-orange-600 justify-center text-center text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-orange-700 transition"
                >
                  <Save size={18} /> Change Password
                </button>
                <button
                  type="submit"
                  className="bg-teal-600 justify-center text-center text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-teal-700 transition"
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
                  {!addr.isDefault && (
                    <div>
                      <button
                        onClick={() =>
                          handleAdressActionClicked("default", addr._id)
                        }
                        className="p-2 text-gray-400 hover:text-blue-500 transition"
                      >
                        <SaveIcon size={18} />
                      </button>

                      <button
                        onClick={() =>
                          handleAdressActionClicked("remove", addr._id)
                        }
                        className="p-2 text-gray-400 hover:text-red-500 transition"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  )}
                </div>
              ))}
              {addresses.length === 0 && <Empty />}
            </div>
          </section>
        </div>
      </div>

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

      <UploadModal
        isOpen={isAvatarModalOpen}
        onClose={() => {
          setIsAvatarModalOpen(false);
          setPreviewUrl(null);
        }}
        onUpload={handleAvatarUpload}
      />
    </div>
  );
};

export default Settings;
