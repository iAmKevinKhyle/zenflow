import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { addPersonalBlock } from "../../services/therapistServices";

const BlockTimeModal = ({
  isOpen,
  onClose,
  selectedDate,
  prefilledStart,
  onBlockSuccess,
}) => {
  const [startTime, setStartTime] = useState(prefilledStart);
  const [endTime, setEndTime] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Auto-set endTime to 1 hour after start as a default
  useEffect(() => {
    if (prefilledStart) {
      setStartTime(prefilledStart);
      const [hours, minutes] = prefilledStart.split(":").map(Number);
      const end = `${String(hours + 1).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
      setEndTime(end);
    }
  }, [prefilledStart]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // selectedDateString is "2026-05-06"
    const dateObj = new Date(selectedDate);

    // Force to Noon local time
    dateObj.setHours(12, 0, 0, 0);

    try {
      await addPersonalBlock({
        date: dateObj,
        startTime,
        endTime,
      });
      toast.success("Time blocked successfully");
      onBlockSuccess();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to block time");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-6">
      <div className="bg-white w-full max-w-md rounded-[2.5rem] p-10 shadow-2xl animate-in zoom-in-95">
        <h3 className="text-2xl font-black text-slate-900 mb-2">
          Block Personal Time
        </h3>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-8">
          Date: <span className="text-teal-600">{selectedDate}</span>
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-black uppercase text-slate-400 ml-2">
                Start Time
              </label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 font-black mt-2"
              />
            </div>
            <div>
              <label className="text-[10px] font-black uppercase text-slate-400 ml-2">
                End Time
              </label>
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 font-black mt-2"
              />
            </div>
          </div>

          <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100">
            <p className="text-[10px] font-bold text-amber-700 leading-relaxed">
              Blocking this time prevents customers from booking appointments
              during these hours.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-100 text-gray-500 py-4 rounded-2xl font-black text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-[2] bg-slate-900 text-white py-4 rounded-2xl font-black text-sm shadow-lg hover:bg-black transition-all"
            >
              {isSubmitting ? "Blocking..." : "Confirm Block"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BlockTimeModal;
