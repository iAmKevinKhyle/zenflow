import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  Eye,
  EyeOff,
  Loader2,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../../services/customerService";
import StatusModal from "../../components/StatusModal";
import { validateUserRegistration } from "../../utils/validators";

const RegisterCustomer = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState([]);
  const [showStatusModal, setShowStatusModal] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [signUpInfo, setSignUpInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors([]);

    const payload = {
      ...signUpInfo,
      role: "customer",
    };

    const { isValid, errors } = validateUserRegistration(payload);

    if (!isValid) {
      setErrors(Object.values(errors))
      setLoading(false);
      setStep(1);
      return;
    }

    try {
      const result = await registerUser(payload);
      if (result.success) {
        setShowStatusModal({
          type: "success",
          title: "Registered Successfully!",
          message: `You can now logged in!`,
        });
      }
    } catch (err) {
      // If Joi returns an array of errors, or backend returns a single message
      const errorData = err.errors || [err.message];
      setErrors(errorData);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Left Sidebar - Kept same as your design */}
      <div className="hidden md:flex justify-center md:w-1/2 bg-teal-900 p-16 flex-col gap-10 text-white relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-5xl font-black leading-tight mb-6">
            Relaxation Brought <br /> Directly to You
          </h1>
          <p className="text-teal-100 text-lg max-w-md leading-relaxed">
            Book certified massage therapists and premium spa treatments.
          </p>
        </div>
        <div className="relative z-10 space-y-6">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-teal-800 rounded-lg text-teal-400">
              <CheckCircle2 size={20} />
            </div>
            <span className="font-bold">Verified Pros</span>
          </div>
        </div>
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-teal-800 rounded-full opacity-50"></div>
      </div>

      {/* Right Form Section */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">
              Create Account
            </h2>
            <p className="text-gray-500 mt-2 font-medium">
              Join ZenFlow for a premium spa experience at home.
            </p>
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

          <form onSubmit={handleSubmit} className="space-y-4">
            {step === 1 ? (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                      First Name
                    </label>
                    <input
                      required
                      type="text"
                      value={signUpInfo.firstName}
                      onChange={(e) =>
                        setSignUpInfo({
                          ...signUpInfo,
                          firstName: e.target.value,
                        })
                      }
                      className="w-full p-4 bg-white border border-gray-100 rounded-2xl outline-none shadow-sm focus:ring-2 focus:ring-teal-500/20"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                      Last Name
                    </label>
                    <input
                      required
                      type="text"
                      value={signUpInfo.lastName}
                      onChange={(e) =>
                        setSignUpInfo({
                          ...signUpInfo,
                          lastName: e.target.value,
                        })
                      }
                      className="w-full p-4 bg-white border border-gray-100 rounded-2xl outline-none shadow-sm focus:ring-2 focus:ring-teal-500/20"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                    Phone Number
                  </label>
                  <input
                    required
                    type="text"
                    value={signUpInfo.phoneNumber}
                    maxLength={11}
                    onChange={(e) =>
                      setSignUpInfo({
                        ...signUpInfo,
                        phoneNumber: e.target.value,
                      })
                    }
                    className="w-full p-4 bg-white border border-gray-100 rounded-2xl outline-none shadow-sm focus:ring-2 focus:ring-teal-500/20"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-full bg-gray-900 text-white py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-black transition-all"
                >
                  Next Step <ArrowRight size={18} />
                </button>
              </>
            ) : (
              <>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                    Email
                  </label>
                  <input
                    required
                    type="email"
                    value={signUpInfo.email}
                    onChange={(e) =>
                      setSignUpInfo({ ...signUpInfo, email: e.target.value })
                    }
                    className="w-full p-4 bg-white border border-gray-100 rounded-2xl outline-none shadow-sm focus:ring-2 focus:ring-teal-500/20"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                    Password
                  </label>
                  <div className="relative">
                    {/* Input */}
                    <input
                      type={showPassword ? "text" : "password"}
                      value={signUpInfo.password}
                      onChange={(e) =>
                        setSignUpInfo({
                          ...signUpInfo,
                          password: e.target.value,
                        })
                      }
                      placeholder="••••••••"
                      className="w-full p-4 pr-12 bg-white border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-teal-500 shadow-sm transition"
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
                <div className="flex gap-3">
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => setStep(1)}
                    className="p-4 bg-gray-100 rounded-2xl text-gray-600 hover:bg-gray-200"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 bg-teal-600 text-white py-4 rounded-2xl font-black shadow-lg shadow-teal-100 hover:bg-teal-700 disabled:opacity-70 flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <Loader2 className="animate-spin" size={20} />
                    ) : (
                      "Complete Registration"
                    )}
                  </button>
                </div>
              </>
            )}
          </form>

          <div className="pt-6 text-center border-t border-gray-100">
            <p className="text-sm font-medium text-gray-500">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-teal-600 font-bold hover:underline"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>

      {showStatusModal && (
        <StatusModal
          type={showStatusModal.type}
          title={showStatusModal.title}
          message={showStatusModal.message}
          onClose={() => {
            setShowStatusModal(null);
            if (showStatusModal.type === "success") navigate("/login");
          }}
        />
      )}
    </div>
  );
};

export default RegisterCustomer;
