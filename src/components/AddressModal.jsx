import { useEffect, useState } from "react";
import {
  X,
  MapPin,
  AlertCircle,
  Loader2,
  Info,
  Navigation2,
} from "lucide-react";

const AddressModal = ({
  setShowAddressModal,
  handleSaveAddress,
  isAddressSaving,
}) => {
  const [newAddress, setNewAddress] = useState({
    label: "Home",
    street: "",
    barangay: "",
    city: "Cavite",
  });

  const [position, setPosition] = useState({ latitude: "", longitude: "" });
  const [isManual, setIsManual] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      handleGeoError("Geolocation not supported");
      return;
    }

    const handleSuccess = (pos) => {
      const { latitude, longitude } = pos.coords;
      setPosition({ latitude, longitude });
      setIsFetching(false);
      setError(null);
    };

    const handleError = (err) => {
      handleGeoError(err.message);
    };

    navigator.geolocation.getCurrentPosition(handleSuccess, handleError, {
      timeout: 60000,
    });
  }, []);

  const handleGeoError = (msg) => {
    setError(msg);
    setIsFetching(false);
    setIsManual(true); // Automatically switch to manual if GPS fails
  };

  const onFormSubmit = (e) => {
    e.preventDefault();

    const fullAddressString = `${newAddress.street}, Brgy. ${newAddress.barangay}, ${newAddress.city}`;

    const payload = {
      label: newAddress.label,
      address: fullAddressString,
      coordinates: [
        parseFloat(position.longitude),
        parseFloat(position.latitude),
      ],
    };

    handleSaveAddress(payload);
    setShowAddressModal(false);
  };

  const inputClasses =
    "w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none transition-all font-medium text-slate-700 focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10 text-sm";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md rounded-[32px] p-8 shadow-2xl relative animate-in fade-in zoom-in duration-200 border border-slate-100 max-h-[90vh] overflow-y-auto no-scrollbar">
        {/* Header */}
        <button
          onClick={() => setShowAddressModal(false)}
          className="absolute top-6 right-6 text-slate-400 hover:text-slate-900 transition-colors p-2 hover:bg-slate-50 rounded-full"
        >
          <X size={20} />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-teal-50 text-teal-600 rounded-xl">
            <MapPin size={20} />
          </div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Where to?
          </h2>
        </div>

        <form className="space-y-4" onSubmit={onFormSubmit}>
          {/* Label */}
          <div className="grid grid-cols-2 gap-4">
            <InputWrapper label="Location Label">
              <input
                required
                type="text"
                className={inputClasses}
                placeholder="Home, Office..."
                value={newAddress.label}
                onChange={(e) =>
                  setNewAddress({ ...newAddress, label: e.target.value })
                }
              />
            </InputWrapper>
            <InputWrapper label="City">
              <select
                required
                value={newAddress.city}
                onChange={(e) =>
                  setNewAddress({ ...newAddress, city: e.target.value })
                }
                className={inputClasses}
              >
                {["Cavite", "Laguna", "Batangas", "Rizal", "Quezon"].map(
                  (c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ),
                )}
              </select>
            </InputWrapper>
          </div>

          <InputWrapper label="Street / Unit / Building">
            <input
              required
              type="text"
              className={inputClasses}
              placeholder="Unit 12A, Sun Residences"
              value={newAddress.street}
              onChange={(e) =>
                setNewAddress({ ...newAddress, street: e.target.value })
              }
            />
          </InputWrapper>

          <InputWrapper label="Barangay">
            <input
              required
              type="text"
              className={inputClasses}
              placeholder="Poblacion 1"
              value={newAddress.barangay}
              onChange={(e) =>
                setNewAddress({ ...newAddress, barangay: e.target.value })
              }
            />
          </InputWrapper>

          <hr className="border-slate-100 my-2" />

          {/* COORDINATES SECTION */}
          <div className="space-y-3">
            <div className="flex justify-between items-center px-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                Coordinates
              </label>
              <button
                type="button"
                onClick={() => setIsManual(!isManual)}
                className="text-[10px] font-black text-teal-600 uppercase underline"
              >
                {isManual ? "Use GPS instead" : "Edit Manually"}
              </button>
            </div>

            {isManual ? (
              <div className="space-y-3 animate-in slide-in-from-top-2">
                <div className="grid grid-cols-2 gap-3">
                  <input
                    required
                    type="number"
                    step="any"
                    placeholder="Latitude"
                    className={inputClasses}
                    value={position.latitude}
                    onChange={(e) =>
                      setPosition({ ...position, latitude: e.target.value })
                    }
                  />
                  <input
                    required
                    type="number"
                    step="any"
                    placeholder="Longitude"
                    className={inputClasses}
                    value={position.longitude}
                    onChange={(e) =>
                      setPosition({ ...position, longitude: e.target.value })
                    }
                  />
                </div>
                <div className="flex gap-2 p-3 bg-amber-50 border border-amber-100 rounded-2xl">
                  <Info size={10} className="text-amber-600 shrink-0 mt-0.5" />
                  <p className="text-[10px] font-bold text-amber-800 leading-tight">
                    Right-click your location on{" "}
                    <a
                      href="https://maps.google.com"
                      target="_blank"
                      className="underline"
                    >
                      Google Maps
                    </a>{" "}
                    to copy precise coordinates.
                  </p>
                </div>
              </div>
            ) : (
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex items-center gap-3">
                <div
                  className={`p-2 rounded-xl ${isFetching ? "bg-indigo-100 text-indigo-600" : "bg-teal-100 text-teal-600"}`}
                >
                  {isFetching ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    <Navigation2 size={18} />
                  )}
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    GPS Status
                  </p>
                  <p className="text-sm font-black text-slate-900">
                    {isFetching
                      ? "Locating..."
                      : `${Number(position.latitude).toFixed(5)}, ${Number(position.longitude).toFixed(5)}`}
                  </p>
                </div>
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={isAddressSaving || !position.latitude}
            className="w-full bg-slate-900 text-white font-black py-4 rounded-2xl shadow-xl shadow-slate-200 hover:bg-black transition-all active:scale-95 disabled:opacity-50 mt-4 flex justify-center items-center gap-2"
          >
            {isAddressSaving && <Loader2 size={18} className="animate-spin" />}
            {isAddressSaving ? "Saving..." : "Confirm Address"}
          </button>
        </form>
      </div>
    </div>
  );
};

// Reusable Label Wrapper
const InputWrapper = ({ label, children }) => (
  <div>
    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1.5 ml-1">
      {label}
    </label>
    {children}
  </div>
);

export default AddressModal;
