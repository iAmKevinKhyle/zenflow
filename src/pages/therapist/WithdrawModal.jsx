import toast from "react-hot-toast";
import { requestWithdrawal } from "../../services/therapistServices";
import { useState } from "react";

const WithdrawModal = ({ isOpen, onClose, balance, onRefresh }) => {
  const [formData, setFormData] = useState({
    amount: "",
    accountName: "",
    accountNumber: "",
    bankName: "BDO Unibank", // Default value
    branch: "",
    payoutMethod: "Bank Transfer",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const numericAmount = parseFloat(formData.amount);

    if (numericAmount <= 0 || numericAmount > balance) {
      return toast.error("Invalid amount");
    }

    setIsSubmitting(true);
    try {
      const payload = {
        amount: numericAmount,
        bankDetails: {
          accountName: formData.accountName,
          accountNumber: formData.accountNumber,
          bankName: formData.bankName,
          branch: formData.branch,
          payoutMethod: formData.payoutMethod,
        },
      };

      const res = await requestWithdrawal(payload);
      
      if (res.success) {
        toast.success(res?.message || "Withdrawal request submitted!", { duration: 3000 });
        onClose();
        onRefresh();
      }
    } catch (err) {
      toast.error(err?.message || "Submission failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-lg rounded-[2.5rem] p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-black text-slate-900">Withdraw Funds</h3>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Amount Field */}
          <div>
            <label className="text-[10px] font-black uppercase text-slate-400 ml-2">
              Amount (Available: ₱{balance.toLocaleString()})
            </label>
            <input
              type="number"
              required
              className="w-full bg-slate-50 border-none rounded-2xl py-3 px-5 font-black text-lg mt-1"
              value={formData.amount}
              onChange={(e) =>
                setFormData({ ...formData, amount: e.target.value })
              }
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Account Name */}
            <div>
              <label className="text-[10px] font-black uppercase text-slate-400 ml-2">
                Account Name
              </label>
              <input
                type="text"
                required
                className="w-full bg-slate-50 border-none rounded-xl py-3 px-5 font-bold text-sm mt-1"
                placeholder="Juan Q. Dela Cruz"
                value={formData.accountName}
                onChange={(e) =>
                  setFormData({ ...formData, accountName: e.target.value })
                }
              />
            </div>

            {/* Account Number */}
            <div>
              <label className="text-[10px] font-black uppercase text-slate-400 ml-2">
                Account Number
              </label>
              <input
                type="text"
                required
                className="w-full bg-slate-50 border-none rounded-xl py-3 px-5 font-bold text-sm mt-1"
                placeholder="001234567890"
                value={formData.accountNumber}
                onChange={(e) =>
                  setFormData({ ...formData, accountNumber: e.target.value })
                }
              />
            </div>
          </div>

          {/* Bank Selection */}
          <div>
            <label className="text-[10px] font-black uppercase text-slate-400 ml-2">
              Bank Name
            </label>
            <select
              className="w-full bg-slate-50 border-none rounded-xl py-3 px-5 font-bold text-sm mt-1"
              value={formData.bankName}
              onChange={(e) =>
                setFormData({ ...formData, bankName: e.target.value })
              }
            >
              <option>BDO Unibank</option>
              <option>BPI</option>
              <option>Metrobank</option>
              <option>GCash</option>
              <option>Maya</option>
            </select>
          </div>

          {/* Branch Information */}
          <div>
            <label className="text-[10px] font-black uppercase text-slate-400 ml-2">
              Branch (Optional)
            </label>
            <input
              type="text"
              className="w-full bg-slate-50 border-none rounded-xl py-3 px-5 font-bold text-sm mt-1"
              placeholder="e.g. SM Dasmariñas"
              value={formData.branch}
              onChange={(e) =>
                setFormData({ ...formData, branch: e.target.value })
              }
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-teal-600 text-white py-4 rounded-2xl font-black text-sm shadow-lg hover:bg-teal-700 transition-all mt-4"
          >
            {isSubmitting ? "Processing..." : "Submit Payout Request"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default WithdrawModal;
