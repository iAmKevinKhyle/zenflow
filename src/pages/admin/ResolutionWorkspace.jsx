import { AlertCircle, Clock, MessageCircle } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { resloveDispute } from "../../services/disputeService";

const ResolutionWorkspace = ({ dispute, onComplete }) => {
  const [adminNotes, setAdminNotes] = useState("");
  const [isResolving, setIsResolving] = useState(false);

  const handleResolve = async (verdict) => {
    if (!adminNotes) return toast.error("Please provide admin remarks.");
    setIsResolving(true);
    try {
      const res = await resloveDispute(dispute._id, { verdict, adminNotes });
      onComplete();
      toast.success(res.message || "Dispute resolved successfully.");
    } catch (err) {
      console.error(err);
      toast.error(err.message);
    } finally {
      setIsResolving(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-10 border border-slate-100 shadow-2xl animate-in fade-in slide-in-from-right-4">
      {dispute.status === "resolved" ? (
        <div className="space-y-4">
          <label className="text-[12px] font-black text-blue-500 uppercase tracking-[0.2em] flex items-center gap-2">
            <MessageCircle size={12} /> Admin Decides to:{" "}
            {dispute.adminDecision.verdict.replace(/_/g, " ")}
          </label>
          <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100">
            <p className="text-sm font-bold text-slate-800 leading-relaxed italic">
              "{dispute.adminDecision.adminNotes}"
            </p>
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-8 mb-10">
            {/* Customer Side */}
            <div className="space-y-4">
              <label className="text-[10px] font-black text-red-500 uppercase tracking-[0.2em] flex items-center gap-2">
                <AlertCircle size={12} /> Customer Complaint
              </label>
              <div className="p-6 bg-red-50/50 rounded-[32px] border border-red-100">
                <p className="text-sm font-bold text-slate-800 leading-relaxed italic">
                  "{dispute.customerReport.description}"
                </p>
              </div>
            </div>

            {/* Therapist Side */}
            <div className="space-y-4">
              <label className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.2em] flex items-center gap-2">
                <Clock size={12} /> Therapist Defense
              </label>
              {dispute.therapistCounter ? (
                <div className="p-6 bg-indigo-50/50 rounded-[32px] border border-indigo-100">
                  <p className="text-sm font-bold text-slate-800 leading-relaxed italic">
                    "{dispute.therapistCounter.description}"
                  </p>
                </div>
              ) : (
                <div className="p-6 bg-slate-50 rounded-[32px] border border-dashed border-slate-200 flex items-center justify-center h-full">
                  <p className="text-[10px] font-black text-slate-400 uppercase">
                    Awaiting Response...
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Admin Notes */}
          <div className="mb-8">
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 ml-2">
              Final Verdict Remarks
            </label>
            <textarea
              className="w-full p-6 bg-slate-50 border border-slate-100 rounded-[32px] outline-none focus:bg-white focus:border-slate-900 transition-all font-medium text-sm"
              rows={3}
              placeholder="Explain the reasoning for this decision..."
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
            />
          </div>

          {/* Decision Buttons */}
          <div className="grid grid-cols-2 gap-4">
            <button
              disabled={isResolving}
              onClick={() => handleResolve("refund_customer")}
              className="p-5 bg-red-600 text-white font-black rounded-2xl hover:bg-red-700 transition-all active:scale-95 flex items-center justify-center gap-2 text-sm uppercase tracking-widest"
            >
              Refund Customer
            </button>
            <button
              disabled={isResolving}
              onClick={() => handleResolve("pay_therapist")}
              className="p-5 bg-slate-900 text-white font-black rounded-2xl hover:bg-black transition-all active:scale-95 flex items-center justify-center gap-2 text-sm uppercase tracking-widest"
            >
              Pay Therapist
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default ResolutionWorkspace;
