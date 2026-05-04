import { useEffect, useState } from "react";
import { X, MapPin, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

const AddressModal = ({
  setShowAddressModal,
  handleSaveAddress,
  isAddressSaving,
}) => {
  const [newAddress, setNewAddress] = useState({
    label: "Home",
    street: "",
    barangay: "",
    city: "Quezon City",
  });
  const [position, setPosition] = useState({ latitude: null, longitude: null });
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      return;
    }

    const handleSuccess = (pos) => {
      const { latitude, longitude } = pos.coords;
      setPosition({ latitude, longitude });
    };

    const handleError = (err) => {
      setError(err.message + ", Coordinates are required");
    };

    navigator.geolocation.getCurrentPosition(handleSuccess, handleError);
  }, []);

  const onFormSubmit = (e) => {
    e.preventDefault();
    setShowAddressModal(false)

    // 1. Construct the full address string from granular inputs
    const fullAddressString = `${newAddress.street}, Brgy. ${newAddress.barangay}, ${newAddress.city}`;

    // 2. Format the data to match your Mongoose schema
    const payload = {
      label: newAddress.label,
      address: fullAddressString,
      coordinates: [position.longitude, position.latitude],
    };    

    handleSaveAddress(payload);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md rounded-[32px] p-8 shadow-2xl relative animate-in fade-in zoom-in duration-200 border border-slate-100">
        <button
          onClick={() => setShowAddressModal(false)}
          className="absolute top-6 right-6 text-slate-400 hover:text-slate-900 transition-colors p-2 hover:bg-slate-50 rounded-full"
        >
          <X size={20} />
        </button>

        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-teal-50 text-teal-600 rounded-xl">
            <MapPin size={20} />
          </div>
          <h2 className="text-2xl font-black text-slate-900">Where to?</h2>
        </div>

        <form className="space-y-5" onSubmit={onFormSubmit}>
          {/* Label Input */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2 ml-1">
              Location Label
            </label>
            <input
              required
              type="text"
              className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all font-bold text-slate-700"
              placeholder="e.g. Home, Office, Hotel"
              value={newAddress.label}
              onChange={(e) =>
                setNewAddress({ ...newAddress, label: e.target.value })
              }
            />
          </div>

          {/* Street Input */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2 ml-1">
              Street / Unit / Building
            </label>
            <input
              required
              type="text"
              className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all font-medium text-slate-600"
              placeholder="Unit 12A, Sun Residences"
              value={newAddress.street}
              onChange={(e) =>
                setNewAddress({ ...newAddress, street: e.target.value })
              }
            />
          </div>

          {/* Barangay & City Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2 ml-1">
                Barangay
              </label>
              <input
                required
                type="text"
                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-teal-500/20 transition-all font-medium"
                placeholder="Brgy. 123"
                value={newAddress.barangay}
                onChange={(e) =>
                  setNewAddress({ ...newAddress, barangay: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2 ml-1">
                City
              </label>
              <select
                required
                value={newAddress.city}
                onChange={(e) =>
                  setNewAddress({ ...newAddress, city: e.target.value })
                }
                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-teal-500/20 transition-all font-bold text-slate-700"
              >
                <option value="Cavite">Cavite</option>
                <option value="Laguna">Laguna</option>
                <option value="Batangas">Batangas</option>
                <option value="Rizal">Rizal</option>
                <option value="Quezon">Quezon</option>
              </select>
            </div>
          </div>
          <div className="mt-4 p-4 bg-slate-50 border border-slate-100 rounded-2xl transition-all">
            <div className="flex items-center gap-3">
              {/* Icon Container */}
              <div
                className={`p-2 rounded-xl ${
                  error
                    ? "bg-red-100 text-red-600"
                    : position.latitude
                      ? "bg-teal-100 text-teal-600"
                      : "bg-indigo-100 text-indigo-600"
                }`}
              >
                {error ? (
                  <AlertCircle size={18} />
                ) : position.latitude ? (
                  <MapPin size={18} className="animate-bounce-slow" />
                ) : (
                  <Loader2 size={18} className="animate-spin" />
                )}
              </div>

              {/* Text Content */}
              <div className="flex-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] mb-0.5">
                  Current Location
                </p>

                {error ? (
                  <p className="text-sm font-bold text-red-600">{error}</p>
                ) : position.latitude ? (
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-black text-slate-900 tracking-tight">
                      {position.latitude.toFixed(4)}°,{" "}
                      {position.longitude.toFixed(4)}°
                    </p>
                    <span className="px-2 py-0.5 bg-teal-50 text-[9px] font-black text-teal-700 rounded-md uppercase">
                      Live
                    </span>
                  </div>
                ) : (
                  <p className="text-sm font-bold text-slate-500 animate-pulse">
                    Fetching GPS coordinates...
                  </p>
                )}
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isAddressSaving || !position.latitude || !position.longitude}
            className="w-full bg-slate-900 text-white font-black py-4 rounded-[20px] shadow-xl shadow-slate-200 hover:bg-black transition-all not-disabled:active:scale-95 disabled:opacity-50 mt-2"
          >
            {isAddressSaving ? "Saving..." : "Confirm Address"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddressModal;
