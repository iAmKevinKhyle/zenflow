import React, { useEffect, useState } from "react";
import {
  X,
  ShieldCheck,
  Loader2,
  Info,
  Gavel,
  AlertTriangle,
} from "lucide-react";
import axios from "axios";
import { counterDispute, getDispute } from "../services/disputeService";
import toast from "react-hot-toast";

const CounterClaimModal = ({ booking, setShowCounterModal, onSuccess }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [description, setDescription] = useState("");
  const [dispute, setDispute] = useState(null);

  useEffect(() => {
    const fetchDisputeData = async () => {
      try {
        setIsSubmitting(true);

        const res = await getDispute(booking._id);

        console.log(res);

        setDispute(res.data);
      } catch (error) {
        console.error(error);
        toast.error("Failed to load dispute.");
      } finally {
        setIsSubmitting(false);
      }
    };

    fetchDisputeData();
  }, [booking._id]);

  const onFormSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);

    try {
      await counterDispute(dispute._id, {
        description,
      });

      if (onSuccess) onSuccess();

      setShowCounterModal(false);
    } catch (err) {
      console.error("Counter-Claim Error:", err.message);
      toast.error(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClasses =
    "w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none transition-all font-medium text-slate-700 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 text-sm";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md rounded-[32px] p-8 shadow-2xl relative animate-in fade-in zoom-in duration-200 border border-slate-100 max-h-[90vh] overflow-y-auto no-scrollbar">
        {/* Close Button */}
        <button
          onClick={() => setShowCounterModal(false)}
          className="absolute top-6 right-6 text-slate-400 hover:text-slate-900 transition-colors p-2 hover:bg-slate-50 rounded-full"
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
            <ShieldCheck size={20} />
          </div>

          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              Counter-Claim
            </h2>

            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-0.5">
              Case Ref: #{booking?._id.toString().slice(-6).toUpperCase()}
            </p>
          </div>
        </div>

        {/* Loading */}
        {isSubmitting && !dispute ? (
          <div className="flex justify-center py-10">
            <Loader2 className="animate-spin text-indigo-600" />
          </div>
        ) : (
          <>
            {/* Customer Report */}
            <div className="mb-6 border border-red-100 bg-red-50 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle size={16} className="text-red-500" />

                <h3 className="text-sm font-black text-red-700 uppercase tracking-wide">
                  Customer Report
                </h3>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-wide text-slate-400 mb-1">
                    Reason
                  </p>

                  <p className="text-xs font-bold text-slate-700">
                    {dispute?.customerReport?.reason || "N/A"}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] font-black uppercase tracking-wide text-slate-400 mb-1">
                    Description
                  </p>

                  <p className="text-[12px] italic leading-relaxed text-slate-700 whitespace-pre-wrap">
                    "
                    {dispute?.customerReport?.description ||
                      "No description provided."}
                    "
                  </p>
                </div>

                <div>
                  <p className="text-[10px] font-black uppercase tracking-wide text-slate-400 mb-1">
                    Submitted
                  </p>

                  <p className="text-[12px] font-semibold text-slate-500">
                    {dispute?.customerReport?.createdAt
                      ? new Date(
                          dispute.customerReport.createdAt,
                        ).toLocaleString()
                      : "N/A"}
                  </p>
                </div>
              </div>
            </div>

            {/* Info Box */}
            <div className="flex gap-3 p-4 bg-slate-50 border border-slate-100 rounded-2xl mb-6">
              <Info size={12} className="text-slate-400 shrink-0 mt-0.5" />

              <p className="text-[10px] font-bold text-slate-600 leading-relaxed">
                Provide your side of the story. Mention if the customer was
                present, if the service was completed, or any other relevant
                details for the Admin.
              </p>
            </div>

            {/* Form */}
            <form className="space-y-5" onSubmit={onFormSubmit}>
              <InputWrapper label="Your Defense / Explanation">
                <textarea
                  required
                  minLength={30}
                  rows={5}
                  className={`${inputClasses} resize-none no-scrollbar`}
                  placeholder="e.g., I arrived on time but the customer was not responsive to calls..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />

                <div className="flex justify-between items-center mt-2 px-1">
                  <p className="text-[9px] font-bold text-slate-400 uppercase">
                    {description.length < 30
                      ? "Min. 30 characters required"
                      : "Ready for review"}
                  </p>

                  <p className="text-[9px] font-bold text-slate-400">
                    {description.length} chars
                  </p>
                </div>
              </InputWrapper>

              <button
                type="submit"
                disabled={isSubmitting || description.length < 30}
                className="w-full bg-indigo-600 text-white font-black py-4 rounded-2xl shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all active:scale-95 disabled:opacity-50 mt-4 flex justify-center items-center gap-2"
              >
                {isSubmitting ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <Gavel size={18} />
                )}

                {isSubmitting ? "Loading..." : "Submit Counter-Claim"}
              </button>
            </form>
          </>
        )}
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

export default CounterClaimModal;
