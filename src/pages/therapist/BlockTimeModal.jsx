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
  const [startTime, setStartTime] = useState(prefilledStart || "09:00");
  const [endTime, setEndTime] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Helper: Clamps time between 09:00 - 20:00 and locks minutes to :00
  const validateAndFormatStartTime = (timeStr) => {
    if (!timeStr) return "09:00";
    const [hours] = timeStr.split(":").map(Number);
    
    let validatedHour = hours;
    if (hours < 9) validatedHour = 9;
    if (hours > 20) validatedHour = 20;

    return `${String(validatedHour).padStart(2, "0")}:00`;
  };

  // Sync state when prefilledStart changes (e.g. clicking a specific slot)
  useEffect(() => {
    if (prefilledStart) {
      const validated = validateAndFormatStartTime(prefilledStart);
      setStartTime(validated);
    }
  }, [prefilledStart]);

  // Auto-calculate endTime whenever startTime changes
  useEffect(() => {
    if (startTime) {
      const [hours] = startTime.split(":").map(Number);
      // End time is always Start + 1 hour, minutes locked to :00
      const endH = hours + 1;
      setEndTime(`${String(endH).padStart(2, "0")}:00`);
    }
  }, [startTime]);

  const handleTimeChange = (e) => {
    const rawTime = e.target.value;
    // Apply 9am-8pm limit and lock minutes immediately
    const validatedTime = validateAndFormatStartTime(rawTime);
    setStartTime(validatedTime);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const dateObj = new Date(selectedDate);
    dateObj.setHours(12, 0, 0, 0); // Normalized for backend storage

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
      <div className="bg-white w-full max-w-md rounded-[2.5rem] p-10 shadow-2xl animate-in zoom-in-95 duration-200">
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
                onChange={handleTimeChange}
                className="w-full bg-slate-50 border-2 border-transparent focus:border-indigo-500 rounded-2xl py-4 px-6 font-black mt-2 outline-none transition-all"
                min="09:00"
                max="20:00"
              />
              <p className="text-[9px] text-slate-400 mt-1 ml-2 font-bold uppercase">9AM - 8PM ONLY</p>
            </div>
            <div>
              <label className="text-[10px] font-black uppercase text-slate-400 ml-2">
                End Time (1hr)
              </label>
              <input
                type="time"
                value={endTime}
                disabled
                className="w-full bg-slate-100 border-none rounded-2xl py-4 px-6 font-black mt-2 text-slate-400 cursor-not-allowed"
              />
            </div>
          </div>

          <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100 flex gap-3 items-start">
            <p className="text-[10px] text-center font-bold text-amber-700 leading-relaxed tracking-tight">
              Blocking time prevents customers from booking appointments. 
              Minutes are locked to the hour for schedule consistency.
            </p>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-100 text-gray-500 py-4 rounded-2xl font-black text-sm hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-[2] bg-slate-900 text-white py-4 rounded-2xl font-black text-sm shadow-lg hover:bg-black transition-all disabled:opacity-50"
            >
              {isSubmitting ? "Processing..." : "Confirm Block"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BlockTimeModal;