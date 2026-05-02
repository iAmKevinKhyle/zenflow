import { AlertCircle, X } from "lucide-react";

export default function ConfirmModal({
  title = "Confirm Action",
  message = "Are you sure?",
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
  loading = false,
  variant = "danger"
}) {
  const variantStyles = {
    danger: "bg-red-600 hover:bg-red-700 shadow-red-100",
    primary: "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-100"
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-100 bg-white rounded-4xl shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-slate-50">
          <div className="flex items-center gap-3">
            <div
              className={`p-2 rounded-xl ${variant === "danger" ? "bg-red-50 text-red-600" : "bg-indigo-50 text-indigo-600"}`}
            >
              <AlertCircle size={20} />
            </div>
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-widest">
              {title}
            </h2>
          </div>

          <button
            onClick={onCancel}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-xl transition-all"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="px-8 py-8">
          <p className="text-sm text-slate-600 leading-relaxed font-medium text-center">
            {message}
          </p>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-8 py-6 bg-slate-50/50">
          <button
            onClick={onCancel}
            className="px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-slate-700 transition-all"
          >
            {cancelText}
          </button>

          <button
            onClick={onConfirm}
            disabled={loading}
            className={`px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-white rounded-2xl shadow-lg transition-all active:scale-[0.98] disabled:opacity-50 ${variantStyles[variant]}`}
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Processing</span>
              </div>
            ) : (
              confirmText
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
