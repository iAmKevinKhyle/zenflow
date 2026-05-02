import React, { useState } from "react";
import { X, AlertCircle, ChevronDown } from "lucide-react";

const DecisionModal = ({
  type = "approve",
  onConfirm,
  onCancel,
  loading,
  title = ["Approve Application", "Reject Application"],
  options = [
    [
      "Documents Verified",
      "Background Check Passed",
      "Credentials Validated",
      "Other",
    ],
    [
      "Invalid Documents",
      "Expired License",
      "Incomplete Profile",
      "Experience Mismatch",
      "Other",
    ],
  ],
}) => {
  const [reason, setReason] = useState("");
  const [customNote, setCustomNote] = useState("");

  const handleConfirm = () => {
    // If 'Other' is selected, use the customNote. Otherwise, use the dropdown reason.
    const finalNote = reason === "Other" ? customNote : reason;
    onConfirm(finalNote);
  };

  title = type === "approve" ? title[0] : title[1];
  options = type === "approve" ? options[0] : options[1];

  const isInvalid = !reason || (reason === "Other" && !customNote.trim());

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-[440px] bg-white rounded-[32px] shadow-2xl border border-slate-100 overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-slate-50">
          <div className="flex items-center gap-3">
            <div
              className={`p-2 rounded-xl ${type === "approve" ? "bg-indigo-50 text-indigo-600" : "bg-red-50 text-red-600"}`}
            >
              <AlertCircle size={20} />
            </div>
            <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest">
              {title}
            </h2>
          </div>
          <button
            onClick={onCancel}
            className="text-slate-400 hover:text-slate-600"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="px-8 py-6 space-y-4">
          <p className="text-sm text-slate-500 font-medium leading-relaxed">
            Please select a reason for this decision. This note will be recorded
            in the system.
          </p>

          {/* Reason Select */}
          <div className="relative">
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full appearance-none bg-slate-50 border border-slate-200 text-slate-700 py-3 px-4 pr-10 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
            >
              <option value="" disabled>
                Select a reason...
              </option>
              {options.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-slate-400">
              <ChevronDown size={18} />
            </div>
          </div>

          {/* Conditional Textarea */}
          {reason === "Other" && (
            <textarea
              autoFocus
              placeholder="Enter custom notes here..."
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-slate-700 py-3 px-4 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium h-24 resize-none animate-in slide-in-from-top-2"
            />
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-8 py-6 bg-slate-50/50">
          <button
            onClick={onCancel}
            className="px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-slate-400"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={loading || isInvalid}
            className={`px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-white rounded-2xl shadow-lg transition-all active:scale-[0.98] disabled:opacity-40 disabled:grayscale ${
              type === "approve"
                ? "bg-indigo-600 shadow-indigo-100"
                : "bg-red-600 shadow-red-100"
            }`}
          >
            {loading ? "Processing..." : `Confirm ${type}`}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DecisionModal;
