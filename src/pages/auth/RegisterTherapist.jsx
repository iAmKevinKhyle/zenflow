import { useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  Check,
  Loader2,
  Sparkles,
  AlertCircle,
  EyeOff,
  Eye,
  Lock,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { registerTherapist } from "../../services/therapistServices";

const RegisterTherapist = ({ setIsLogin }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState([]);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const [therapistInfo, setTherapistInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    experience: 0,
    bio: "",
    specialties: [],
    phoneNumber: "",
  });

  const availableSpecialties = [
    "Swedish Massage",
    "Deep Tissue",
    "Shiatsu",
    "Thai Massage",
    "Hot Stone",
    "Prenatal Massage",
    "Foot Reflexology",
  ];

  const handleToggleSpecialty = (name) => {
    const exists = therapistInfo.specialties.find((s) => s.name === name);
    if (exists) {
      setTherapistInfo({
        ...therapistInfo,
        specialties: therapistInfo.specialties.filter((s) => s.name !== name),
      });
    } else {
      setTherapistInfo({
        ...therapistInfo,
        specialties: [...therapistInfo.specialties, { name, price: 800 }], // Default price
      });
    }
  };

  const handlePriceChange = (name, price) => {
    setTherapistInfo({
      ...therapistInfo,
      specialties: therapistInfo.specialties.map((s) =>
        s.name === name ? { ...s, price: Number(price) } : s,
      ),
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors([]);

    try {
      const result = await registerTherapist(therapistInfo);

      if (result.success) {
        setStep(5);
      }
    } catch (err) {
      if (err.errors) {
        setErrors(err.errors);
      } else {
        setErrors([err.message || "An unexpected error occurred"]);
      }
      setStep(1);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="flex gap-2 mb-8">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-all duration-500 ${step >= i ? "bg-teal-500" : "bg-gray-100"}`}
          />
        ))}
      </div>

      {/* Error Display */}
      {errors.length > 0 && (
        <div className="bg-red-50 border border-red-100 p-4 rounded-2xl">
          {errors.map((err, i) => (
            <p
              key={i}
              className="text-red-600 text-xs font-bold uppercase tracking-tight"
            >
              • {err}
            </p>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* STEP 1: Identity & Contact */}
        {step === 1 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
            <header>
              <h2 className="text-2xl font-black text-gray-900 leading-tight">
                Join the Elite
              </h2>
              <p className="text-sm text-gray-500 font-medium">
                Let's start with your professional contact details.
              </p>
            </header>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                  First Name
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Juan"
                  value={therapistInfo.firstName}
                  onChange={(e) =>
                    setTherapistInfo({
                      ...therapistInfo,
                      firstName: e.target.value,
                    })
                  }
                  className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-teal-500/20 text-sm font-semibold text-slate-700"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                  Last Name
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Luna"
                  value={therapistInfo.lastName}
                  onChange={(e) =>
                    setTherapistInfo({
                      ...therapistInfo,
                      lastName: e.target.value,
                    })
                  }
                  className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-teal-500/20 text-sm font-semibold text-slate-700"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                Email
              </label>
              <input
                required
                type="email"
                placeholder="juan.luna@example.com"
                value={therapistInfo.email}
                onChange={(e) =>
                  setTherapistInfo({ ...therapistInfo, email: e.target.value })
                }
                className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-teal-500/20 text-sm font-semibold text-slate-700"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                Phone Number
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400">
                  +63
                </span>
                <input
                  required
                  type="text"
                  placeholder="9171234567"
                  maxLength={10}
                  value={therapistInfo.phoneNumber}
                  onChange={(e) =>
                    setTherapistInfo({
                      ...therapistInfo,
                      phoneNumber: e.target.value,
                    })
                  }
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-teal-500/20 text-sm font-semibold text-slate-700"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStep(2)}
              className="w-full bg-gray-900 text-white py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-black transition-all shadow-lg shadow-slate-200"
            >
              Next Step <ArrowRight size={18} />
            </button>
          </div>
        )}

        {/* STEP 2: Credentials */}
        {step === 2 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
            <header>
              <h2 className="text-2xl font-black text-gray-900">Expertise</h2>
              <p className="text-sm text-gray-500">
                Secure your account and define your experience.
              </p>
            </header>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                Password
              </label>
              <div className="relative">
                {/* Input */}
                <input
                  type={showPassword ? "text" : "password"}
                  value={therapistInfo.password}
                  onChange={(e) =>
                    setTherapistInfo({
                      ...therapistInfo,
                      password: e.target.value,
                    })
                  }
                  placeholder="••••••••"
                  className="w-full pr-12 p-4 bg-white border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-teal-500 shadow-sm transition"
                />

                {/* Eye Icon */}
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                Years of Experience
              </label>
              <input
                required
                type="number"
                value={therapistInfo.experience}
                onChange={(e) =>
                  setTherapistInfo({
                    ...therapistInfo,
                    experience: e.target.value,
                  })
                }
                className="w-full shadow-sm p-4 bg-white border border-gray-100 rounded-2xl outline-none"
                placeholder="e.g. 5"
              />
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="p-4 bg-gray-100 rounded-2xl text-gray-600 hover:bg-gray-200"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="flex-1 bg-gray-900 text-white py-4 rounded-2xl font-black"
              >
                Next: Specialties
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Specialties & Bio */}
        {step === 3 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
            <header>
              <h2 className="text-2xl font-black text-gray-900">Services</h2>
              <p className="text-sm text-gray-500">
                Select what you offer and set your rates.
              </p>
            </header>
            <div className="grid grid-cols-1 gap-2 max-h-48 overflow-y-auto pr-2">
              {availableSpecialties.map((spec) => {
                const isSelected = therapistInfo.specialties.find(
                  (s) => s.name === spec,
                );
                return (
                  <div
                    key={spec}
                    className={`p-3 rounded-2xl border transition-all ${isSelected ? "border-teal-500 bg-teal-50/50" : "border-gray-100"}`}
                  >
                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => handleToggleSpecialty(spec)}
                        className="flex items-center gap-2 flex-1 text-left"
                      >
                        <div
                          className={`w-5 h-5 rounded-md border flex items-center justify-center ${isSelected ? "bg-teal-600 text-white" : "bg-white"}`}
                        >
                          {isSelected && <Check size={12} />}
                        </div>
                        <span className="text-sm font-bold">{spec}</span>
                      </button>
                      {isSelected && (
                        <div className="flex items-center bg-white rounded-lg px-2 border">
                          <span className="text-[10px] font-bold text-gray-400">
                            ₱
                          </span>
                          <input
                            type="number"
                            className="w-12 p-1 text-sm font-black outline-none"
                            value={isSelected.price}
                            onChange={(e) =>
                              handlePriceChange(spec, e.target.value)
                            }
                          />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                Professional Bio
              </label>
              <textarea
                rows="3"
                value={therapistInfo.bio}
                onChange={(e) =>
                  setTherapistInfo({ ...therapistInfo, bio: e.target.value })
                }
                className="w-full shadow-sm p-4 bg-white border border-gray-100 rounded-2xl outline-none resize-none"
                placeholder="Describe your style..."
              />
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="p-4 bg-gray-100 rounded-2xl text-gray-600"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={() => setStep(4)}
                className="flex-1 bg-gray-900 text-white py-4 rounded-2xl font-black"
              >
                Review Application
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Review & Submit */}
        {step === 4 && (
          <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
            <div className="text-center">
              <div className="inline-flex p-3 bg-teal-100 text-teal-600 rounded-full mb-4">
                <Sparkles size={24} />
              </div>
              <h2 className="text-2xl font-black text-gray-900">
                Ready to Submit?
              </h2>
              <p className="text-sm text-gray-500">
                Quick check of your profile.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-4 space-y-3">
              <div className="flex justify-between border-b pb-2">
                <span className="text-xs font-bold text-gray-400 uppercase">
                  Name
                </span>
                <span className="text-sm font-black">
                  {therapistInfo.firstName || "-"}{" "}
                  {therapistInfo.lastName || "-"}
                </span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-xs font-bold text-gray-400 uppercase">
                  Email
                </span>
                <span className="text-sm font-black">
                  {therapistInfo?.email || "-"}
                </span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-xs font-bold text-gray-400 uppercase">
                  Specialties
                </span>
                <span className="text-sm font-black">
                  {therapistInfo.specialties.length} selected
                </span>
              </div>
              <div className="max-h-20 overflow-y-auto">
                {therapistInfo.specialties.map((s) => (
                  <div
                    key={s.name}
                    className="flex justify-between text-[11px] font-bold text-teal-700"
                  >
                    <span>{s.name}</span>
                    <span>₱{s.price}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="p-4 bg-gray-100 rounded-2xl text-gray-600"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-teal-600 text-white py-4 rounded-2xl font-black shadow-lg shadow-teal-100 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  "Complete Application"
                )}
              </button>
            </div>
          </div>
        )}
      </form>
      
      {/* STEP 5: Success Celebration */}
      {step === 5 && (
        <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500 text-center">
          <div className="w-20 h-20 bg-teal-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check size={40} className="text-teal-600 animate-bounce" />
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl font-black text-gray-900">
              Application Sent!
            </h2>
            <p className="text-gray-500 leading-relaxed max-w-xs mx-auto">
              Your application is under review. Our team will verify your
              credentials and notify you via email shortly.
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">
              What happens next?
            </p>
            <div className="text-left space-y-4">
              <div className="flex items-start gap-3">
                <div className="mt-1 w-2 h-2 rounded-full bg-teal-500" />
                <p className="text-xs font-bold text-gray-700">
                  Login to your account
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 w-2 h-2 rounded-full bg-teal-500" />
                <p className="text-xs font-bold text-gray-700">
                  Go to profile page
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 w-2 h-2 rounded-full bg-teal-500" />
                <p className="text-xs font-bold text-gray-700">
                  Upload you documents and license
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 w-2 h-2 rounded-full bg-teal-500" />
                <p className="text-xs font-bold text-gray-700">
                  Then wait for profile verification (1-2 business days)
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={() => setIsLogin(true)}
            className="w-full bg-teal-600 text-white py-4 rounded-2xl font-black shadow-lg shadow-teal-100 hover:bg-teal-700 transition-all"
          >
            Return to Login
          </button>
        </div>
      )}
    </>
  );
};

export default RegisterTherapist;
