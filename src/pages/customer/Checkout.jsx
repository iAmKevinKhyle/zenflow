import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Calendar,
  MapPin,
  ChevronRight,
  X,
  Wallet,
  AlertCircle,
  Loader2,
} from "lucide-react";
import {
  addNewAddress,
  createBooking,
  getMyProfile,
} from "../../services/customerService";
import AddressModal from "../../components/AddressModal";
import AuthenticatedImage from "../../components/AuthenticatedImage";
import toast from "react-hot-toast";
import logo from "../../assets/zenflow.svg";

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // State
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { bookingDetails } = location.state || {};

  useEffect(() => {
    if (!bookingDetails) {
      navigate("/catalog");
      return;
    }

    const loadUser = async () => {
      try {
        const response = await getMyProfile(); // Fetches user schema (walletBalance, addresses)
        setUser(response.data);

        // Auto-load default address
        const defaultAddr =
          response.data.addresses?.find((a) => a.isDefault) ||
          response.data.addresses?.[0];
        if (defaultAddr) {
          setSelectedAddress(defaultAddr);
        } else {
          setShowAddressModal(true); // Auto-show if empty
        }
      } catch (err) {
        console.error("Failed to load user profile", err);
      } finally {
        setLoading(false);
      }
    };
    loadUser();
  }, [bookingDetails, navigate]);

  const handleSaveAddress = async (payload) => {
    try {
      // Logic to save address to backend
      const response = await addNewAddress(payload);
      setUser(response.data);
      setSelectedAddress(payload);
      setShowAddressModal(false);
    } catch (err) {
      toast.error("Failed to save address. Please try again.");
    }
  };

  const handleFinalSubmit = async () => {
    if (!selectedAddress) return setShowAddressModal(true);

    setIsSubmitting(true);
    try {
      const payload = {
        therapistId: bookingDetails.therapistId,
        service: bookingDetails.service,
        schedule: {
          date: bookingDetails.date,
          startTime: bookingDetails.time,
        },
        location: {
          address: selectedAddress.address,
          coordinates: selectedAddress.coordinates,
        },
        totalAmount: bookingDetails.service.price + 50, // Price + Fee
      };

      const result = await createBooking(payload);
      if (result.success) {
        navigate("/success", { state: { booking: result.data } });
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Booking failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-teal-600" />
      </div>
    );

  const totalCost = bookingDetails.service.price + 50;
  const hasEnoughBalance = user.walletBalance >= totalCost;

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-black text-gray-900 mb-8 tracking-tight">
          Confirm Your Booking
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Appointment Summary */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Calendar size={20} className="text-teal-600" />
                Appointment Details
              </h2>
              <div className="flex gap-4 mb-6">
                {bookingDetails.image ? (
                  <AuthenticatedImage
                    path={`/files/profile/${bookingDetails.image.split("/").pop()}`}
                    className="w-20 h-20 rounded-2xl object-cover bg-teal-50"
                    alt="Profile picture"
                  />
                ) : (
                  <img
                    src={logo}
                    className="w-20 h-20 rounded-2xl object-cover bg-teal-50"
                    alt="Profile"
                  />
                )}
                <div>
                  <h3 className="font-bold text-gray-900">
                    {bookingDetails.therapistName}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {bookingDetails.service.name}
                  </p>
                  <p className="text-teal-600 font-bold">
                    ₱{bookingDetails.service.price}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 border-t border-gray-50 pt-6">
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                    Date
                  </p>
                  <p className="font-bold text-gray-800">
                    {new Date(bookingDetails.date).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                    Arrival Time
                  </p>
                  <p className="font-bold text-gray-800">
                    {bookingDetails.time}
                  </p>
                </div>
              </div>
            </div>

            {/* Address Selection */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <MapPin size={20} className="text-teal-600" />
                  Service Location
                </h2>
                <button
                  onClick={() => setShowAddressModal(true)}
                  className="text-xs font-bold text-teal-600 hover:underline"
                >
                  {selectedAddress ? "Change" : "Add Address"}
                </button>
              </div>

              {selectedAddress ? (
                <div className="p-4 bg-teal-50/50 rounded-2xl border border-teal-100">
                  <p className="text-[10px] font-black text-teal-600 uppercase mb-1">
                    {selectedAddress.label}
                  </p>
                  <p className="text-sm font-medium text-gray-700">
                    {selectedAddress.address}
                  </p>
                </div>
              ) : (
                <div className="p-8 text-center border-2 border-dashed border-gray-100 rounded-2xl">
                  <p className="text-sm text-gray-400 mb-4">
                    No service address selected
                  </p>
                  <button
                    onClick={() => setShowAddressModal(true)}
                    className="bg-gray-900 text-white px-6 py-2 rounded-xl text-sm font-bold"
                  >
                    Add Address
                  </button>
                </div>
              )}
            </div>

            {/* Wallet Card */}
            <div
              className={`rounded-3xl p-6 border ${hasEnoughBalance ? "bg-white border-gray-100" : "bg-red-50 border-red-100"}`}
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2 rounded-xl ${hasEnoughBalance ? "bg-teal-50 text-teal-600" : "bg-red-100 text-red-600"}`}
                  >
                    <Wallet size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                      Your Balance
                    </p>
                    <p className="text-xl font-black text-gray-900">
                      ₱{user?.walletBalance?.toLocaleString() || 0}
                    </p>
                  </div>
                </div>
                {!hasEnoughBalance && (
                  <div className="flex items-center gap-2 text-red-600">
                    <AlertCircle size={16} />
                    <span className="text-xs font-bold">
                      Insufficient Funds
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Payment Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-teal-50 sticky top-24">
              <h2 className="text-lg font-bold text-gray-900 mb-6 uppercase text-[10px] tracking-widest">
                Payment Details
              </h2>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-500 text-sm font-bold">
                  <span>Service Fee</span>
                  <span>₱{bookingDetails.service.price}</span>
                </div>
                <div className="flex justify-between text-gray-500 text-sm font-bold">
                  <span>Transport Fee</span>
                  <span>₱50</span>
                </div>
                <div className="pt-4 border-t border-gray-100 flex justify-between font-black text-2xl text-teal-600">
                  <span>Total</span>
                  <span>₱{totalCost}</span>
                </div>
              </div>

              <button
                disabled={!hasEnoughBalance || !selectedAddress || isSubmitting}
                onClick={handleFinalSubmit}
                className="w-full bg-teal-600 disabled:bg-gray-200 disabled:text-gray-400 text-white font-black py-4 rounded-2xl shadow-xl shadow-teal-100 hover:bg-teal-700 transition flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <Loader2 className="animate-spin" size={20} />
                ) : (
                  "Pay with Wallet"
                )}
                {!isSubmitting && <ChevronRight size={18} />}
              </button>

              {!hasEnoughBalance && (
                <button
                  onClick={() => navigate("/dashboard")}
                  className="w-full mt-4 text-teal-600 text-sm font-bold hover:underline"
                >
                  Top up your wallet
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {showAddressModal && (
        <AddressModal
          setShowAddressModal={setShowAddressModal}
          handleSaveAddress={handleSaveAddress}
          isAddressSaving={false}
        />
      )}
    </div>
  );
};

export default Checkout;
