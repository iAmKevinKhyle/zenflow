import React, { useState } from "react";
import { X, Upload, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import axios from "axios"; // or your preferred api instance
import { requestTopUp } from "../../services/customerService";
import toast from "react-hot-toast";

const TopUpModal = ({ onClose, onRefresh }) => {
  const [formData, setFormData] = useState({
    amount: "",
    referenceNumber: "",
  });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = new FormData();
    data.append("amount", formData.amount);
    data.append("referenceNumber", formData.referenceNumber);
    data.append("proofImage", file);

    try {
      const res = await requestTopUp(data);

      if (res.success) {
        toast.success(
          res?.message ||
            "Please wait for admin approval. Your wallet will update shortly.",
        );

        onRefresh?.();
        onClose();
      }
    } catch (err) {
      toast.error(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-6">
      <div className="bg-white rounded-[40px] w-full max-w-lg overflow-hidden relative shadow-2xl">
        {/* Header */}
        <div className="p-8 pb-4 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-black text-gray-900 tracking-tight">
              Top Up Wallet
            </h2>
            <p className="text-sm text-gray-500 font-medium">
              Send payment via GCash/Maya and upload proof.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition text-gray-400"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 pt-4 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase text-gray-400 ml-1">
                Amount (₱)
              </label>
              <input
                required
                type="number"
                placeholder="0.00"
                className="w-full bg-gray-50 border-none rounded-2xl p-4 font-bold text-gray-900 focus:ring-2 focus:ring-teal-500 transition"
                value={formData.amount}
                onChange={(e) =>
                  setFormData({ ...formData, amount: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black uppercase text-gray-400 ml-1">
                Ref Number
              </label>
              <input
                required
                type="text"
                placeholder="13-digit code"
                className="w-full bg-gray-50 border-none rounded-2xl p-4 font-bold text-gray-900 focus:ring-2 focus:ring-teal-500 transition"
                value={formData.referenceNumber}
                onChange={(e) =>
                  setFormData({ ...formData, referenceNumber: e.target.value })
                }
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black uppercase text-gray-400 ml-1">
              Proof of Payment
            </label>
            <div
              className={`relative border-2 border-dashed rounded-[32px] transition-all flex flex-col items-center justify-center p-8 ${
                preview
                  ? "border-teal-500 bg-teal-50/30"
                  : "border-gray-200 hover:border-teal-300 bg-gray-50"
              }`}
            >
              {preview ? (
                <div className="relative w-full aspect-video rounded-2xl overflow-hidden">
                  <img
                    src={preview}
                    alt="Proof"
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setFile(null);
                      setPreview(null);
                    }}
                    className="absolute top-2 right-2 bg-black/50 p-2 rounded-full text-white hover:bg-black transition"
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <>
                  <div className="p-4 bg-white rounded-2xl shadow-sm text-teal-600 mb-3">
                    <Upload size={24} />
                  </div>
                  <p className="text-sm font-bold text-gray-700">
                    Click to upload screenshot
                  </p>
                  <p className="text-xs text-gray-400 mt-1 font-medium">
                    JPG, PNG up to 5MB
                  </p>
                  <input
                    required
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                </>
              )}
            </div>
          </div>

          <button
            disabled={loading || !file}
            type="submit"
            className="w-full bg-teal-600 text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-teal-100 hover:bg-teal-700 transition disabled:opacity-50 disabled:bg-gray-300 disabled:shadow-none flex items-center justify-center gap-3"
          >
            {loading ? <Loader2 className="animate-spin" /> : "Submit Proof"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default TopUpModal;
