import { CheckCircle2, Info, AlertCircle, ArrowRight } from "lucide-react";

const StatusModal = ({
  type = "success", // success, info, warning
  title,
  message,
  onClose,
  buttonText = "Got it",
}) => {
  const configs = {
    success: {
      icon: <CheckCircle2 size={32} />,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
      button: "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-100",
    },
    info: {
      icon: <Info size={32} />,
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
      button: "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-100",
    },
    warning: {
      icon: <AlertCircle size={32} />,
      color: "text-amber-600",
      bgColor: "bg-amber-50",
      button: "bg-amber-600 hover:bg-amber-700 shadow-amber-100",
    },
  };

  const config = configs[type];

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-300">
      <div className="w-full max-w-95 bg-white rounded-[40px] shadow-2xl border border-slate-100 overflow-hidden animate-in slide-in-from-bottom-8 duration-300">
        <div className="p-10 text-center">
          {/* Centered Icon with Pulse Effect */}
          <div
            className={`mx-auto w-20 h-20 rounded-[30px] ${config.bgColor} ${config.color} flex items-center justify-center mb-6`}
          >
            {config.icon}
          </div>

          <h2 className="text-lg font-bold text-slate-900 uppercase tracking-widest mb-3">
            {title}
          </h2>

          <p className="text-sm text-slate-500 leading-relaxed px-2">
            {message}
          </p>
        </div>

        {/* Action Area */}
        <div className="px-10 pb-10">
          <button
            onClick={onClose}
            className={`w-full py-4 text-xs font-bold uppercase tracking-[0.2em] text-white rounded-3xl shadow-lg transition-all active:scale-[0.95] flex items-center justify-center gap-2 ${config.button}`}
          >
            {buttonText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default StatusModal;