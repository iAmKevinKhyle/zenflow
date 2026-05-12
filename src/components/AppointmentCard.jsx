import dayjs from "dayjs";
import {
  MapPin,
  Check,
  Phone,
  Navigation,
  X,
  ShieldCheck,
  Info,
} from "lucide-react";
import { useState } from "react";
import ConfirmModal from "./ConfirmModal";
import CounterClaimModal from "./CounterClaimModal";
import toast from "react-hot-toast";

const AppointmentCard = ({
  apt,
  onAccept,
  onReject,
  onCancel,
  onCounter,
  loading,
}) => {
  const [showBookingUpdateConfirm, setShowBookingUpdateConfirm] =
    useState(false);
  const [showCounterModal, setShowCounterModal] = useState(false);
  const [actionType, setActionType] = useState("");
  const [selectedId, setSelectedId] = useState("");

  // Construct Google Maps URL: https://www.google.com/maps/dir/?api=1&destination=lat,lng
  // Note: MongoDB coordinates are [lng, lat], so we reverse them for Google
  const handleRouteClick = () => {
    if (apt.location?.coordinates) {
      const [lng, lat] = apt.location.coordinates;
      const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
      window.open(url, "_blank");
    }
  };

  const handlePhoneClick = () => {
    window.open(`tel:${apt.customerId?.phoneNumber}`, "_self");
  };

  const handleActionClick = (id, action) => {
    setActionType(action);
    setSelectedId(id);
    if (action === "counter") {
      setShowCounterModal(true);
    } else {
      setShowBookingUpdateConfirm(true);
    }
  };

  const handleConfirmClick = () => {
    if (actionType === "accept") {
      onAccept(selectedId);
    } else if (actionType === "cancel") {
      onCancel(selectedId);
    } else if (actionType === "reject") {
      onReject(selectedId);
    }

    setActionType("");
    setSelectedId("");
    setShowBookingUpdateConfirm(false);
  };

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 hover:shadow-md transition-all">
      <div className="flex justify-between items-start mb-4">
        <div className="flex gap-4">
          <div className="w-12 h-12 bg-teal-50 rounded-full overflow-hidden border-2 border-white shadow-sm">
            <img
              src={
                apt.customerId?.profilePic ||
                "https://ui-avatars.com/api/?name=User"
              }
              alt="Customer"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h4 className="font-black text-gray-900 leading-none mb-1">
              {apt.customerId?.firstName} {apt.customerId?.lastName}
            </h4>
            <p className="text-[10px] font-bold text-teal-600 uppercase tracking-widest">
              {apt.service.name} • 60 mins
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="font-black text-gray-900">₱{apt.totalAmount}</p>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tight">
            {`${apt.schedule.startTime} - ${dayjs(apt.schedule.date).format("MM/DD/YYYY")}`}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-4 p-3 bg-gray-50 rounded-xl">
        <MapPin size={14} className="text-gray-400" />
        <p className="text-xs font-medium text-gray-600 truncate">
          {apt.location.address}
        </p>
      </div>

      <div>
        <div className="flex gap-2">
          {apt.status === "pending" && (
            <>
              <button
                onClick={() => handleActionClick(apt._id, "accept")}
                className="flex-1 bg-teal-600 text-white py-3 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-teal-700 shadow-sm"
              >
                <Check size={14} /> Accept
              </button>
              <button
                onClick={() => handleActionClick(apt._id, "reject")}
                className="flex-1 bg-gray-600 text-white py-3 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-gray-700 shadow-sm"
              >
                <X size={14} /> Reject
              </button>
            </>
          )}

          {apt.status === "confirmed" && (
            <>
              <button
                onClick={handleRouteClick}
                className="flex-1 bg-slate-900 text-white py-3 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-black shadow-sm"
              >
                <Navigation size={14} /> Map
              </button>
              <button
                onClick={() => handleActionClick(apt._id, "cancel")}
                className="flex-1 bg-red-600 text-white py-3 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-red-700 shadow-sm"
              >
                <X size={14} /> Cancel
              </button>
            </>
          )}

          {apt.status === "disputed" && (
            <button
              onClick={() => handleActionClick(apt._id, "counter")}
              className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-blue-700 shadow-sm"
            >
              <ShieldCheck size={14} />
              Submit Counter
            </button>
          )}

          {apt.status === "under_review" && (
            <div className="flex-1 opacity-50 bg-blue-600 text-white py-3 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 shadow-sm">
              <ShieldCheck size={14} />
              Already submitted
            </div>
          )}

          <button
            onClick={handlePhoneClick}
            className="px-4 py-3 bg-white border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 transition-all"
          >
            <Phone size={14} />
          </button>
        </div>

        {apt.status === "under_review" && (
          <div className="flex gap-3 p-4 mt-4 bg-blue-100 border border-slate-100 rounded-2xl mb-6">
            <Info size={16} className="text-blue-700 shrink-0 mt-0.5" />

            <p className="text-[10px] font-bold text-blue-700 leading-relaxed">
              This dispute is currently under review by the ZenFlow staff. Our
              team may contact you through phone call, email, or in-app
              communication if additional information or clarification is needed
              regarding this case. Please keep your lines open and monitor your
              notifications for updates.
            </p>
          </div>
        )}
      </div>

      {showBookingUpdateConfirm && (
        <ConfirmModal
          title={actionType + " booking?"}
          message={`Are you sure you want to ${actionType} this booking?`}
          confirmText={`Yes, ${actionType}`}
          cancelText="Cancel"
          loading={loading}
          onCancel={() => {
            setShowBookingUpdateConfirm(false);
            setActionType("");
            setSelectedId("");
          }}
          onConfirm={handleConfirmClick}
          variant={actionType === "accept" ? "primary" : "danger"}
        />
      )}

      {showCounterModal && (
        <CounterClaimModal
          booking={apt}
          onSuccess={() => {
            toast.success("Counter dispute submitted successfully.");
          }}
          setShowCounterModal={setShowCounterModal}
        />
      )}
    </div>
  );
};

export default AppointmentCard;
