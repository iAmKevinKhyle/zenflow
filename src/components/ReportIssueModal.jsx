import React, { useState } from "react";
import { X, AlertTriangle, Loader2, Info, Send } from "lucide-react";
import axios from "axios";
import { reportBooking } from "../services/disputeService";

const ReportIssueModal = ({ booking, setShowDisputeModal, onSuccess }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    reason: "",
    description: "",
  });

  const onFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const reportData = {
        reason: formData.reason,
        description: formData.description,
      };
      // POST to the controller we created earlier
      await reportBooking(booking._id, reportData);

      // Execute success callback (usually a refresh of the parent data)
      if (onSuccess) onSuccess();
      setShowDisputeModal(false);
    } catch (err) {
      console.error("Dispute Error:", err);
      // Optional: Insert your system's toast notification here
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClasses =
    "w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none transition-all font-medium text-slate-700 focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-500/10 text-sm";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md rounded-[32px] p-8 shadow-2xl relative animate-in fade-in zoom-in duration-200 border border-slate-100 max-h-[90vh] overflow-y-auto no-scrollbar">
        {/* Close Button */}
        <button
          onClick={() => {
            setShowDisputeModal(false);
          }}
          className="absolute top-6 right-6 text-slate-400 hover:text-slate-900 transition-colors p-2 hover:bg-slate-50 rounded-full"
        >
          <X size={20} />
        </button>

        {/* Header Section */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-red-50 text-red-600 rounded-xl">
            <AlertTriangle size={20} />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              Report Issue
            </h2>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-0.5">
              Ref: #{booking?._id?.toString()?.slice(-6)?.toUpperCase()}
            </p>
          </div>
        </div>

        {/* Informational Warning */}
        <div className="flex gap-3 p-4 bg-amber-50 border border-amber-100 rounded-2xl mb-6">
          <Info size={16} className="text-amber-600 shrink-0 mt-0.5" />
          <p className="text-[11px] font-bold text-amber-800 leading-relaxed">
            By filing this report, the payment will remain locked. A 24-hour
            response window will be granted to the therapist before
            administrative review.
          </p>
        </div>

        <form className="space-y-5" onSubmit={onFormSubmit}>
          <InputWrapper label="Primary Concern">
            <select
              required
              className={inputClasses}
              value={formData.reason}
              onChange={(e) =>
                setFormData({ ...formData, reason: e.target.value })
              }
            >
              <option value="" disabled>
                Select a reason...
              </option>
              <option value="No-show">Therapist did not show up</option>
              <option value="Incomplete Service">
                Service was not finished
              </option>
              <option value="Unprofessional Conduct">
                Unprofessional behavior
              </option>
              <option value="Poor Quality">Quality issues</option>
              <option value="Other">Other reason</option>
            </select>
          </InputWrapper>

          <InputWrapper label="Full Narrative">
            <textarea
              required
              minLength={20}
              rows={4}
              className={`${inputClasses} resize-none no-scrollbar`}
              placeholder="Provide specific details about the incident..."
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />
            <div className="flex justify-between items-center mt-2 px-1">
              <p className="text-[9px] font-bold text-slate-400 uppercase">
                {formData.description.length < 20
                  ? "Min. 20 characters required"
                  : "Ready to submit"}
              </p>
              <p className="text-[9px] font-bold text-slate-400">
                {formData.description.length} chars
              </p>
            </div>
          </InputWrapper>

          <button
            type="submit"
            disabled={
              isSubmitting ||
              !formData.reason ||
              formData.description.length < 20
            }
            className="w-full bg-red-600 text-white font-black py-4 rounded-2xl shadow-xl shadow-red-200 hover:bg-red-700 transition-all active:scale-95 disabled:opacity-50 mt-4 flex justify-center items-center gap-2"
          >
            {isSubmitting ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <Send size={18} />
            )}
            {isSubmitting ? "Processing..." : "Submit Dispute"}
          </button>
        </form>
      </div>
    </div>
  );
};

// Reusable InputWrapper matching your AddressModal
const InputWrapper = ({ label, children }) => (
  <div>
    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1.5 ml-1">
      {label}
    </label>
    {children}
  </div>
);

export default ReportIssueModal;
