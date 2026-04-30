import { useState } from "react";
import {
  Mail,
  Lock,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Activity,
  AlertCircle,
  EyeOff,
  Eye,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import logo from "../../assets/zenflow-transparent.svg";
import { login } from "../../services/authService";
import { useAuth } from "../../context/AuthContext";

const Auth = () => {
  const [loginInfo, setLoginInfo] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const { loginContext } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = await login(loginInfo.email, loginInfo.password);

      console.log(data);

      // Verification logic: Ensure only admins get in
      if (data.user.role === "admin") {
        loginContext(data.user, data.token);
        navigate("/admin/dashboard");
      } else {
        localStorage.clear();
        setError("Unauthorized: You do not have admin privileges.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed. Please try again.",
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      <div className="hidden md:flex justify-center md:w-1/2 bg-slate-900 p-16 flex-col gap-10 text-white relative overflow-hidden">
        {/* Changed background to bg-slate-900 to give it a more "System Command" feel */}

        <div className="relative z-10">
          <h1 className="text-5xl font-black leading-tight mb-6">
            ZenFlow <br />
            <span className="text-teal-500">Command Center</span>
          </h1>
          <p className="text-slate-300 text-lg max-w-md leading-relaxed">
            Secure administrative access for platform oversight. Monitor
            transactions, verify service providers, and manage system-wide
            operations from a single encrypted gateway.
          </p>
        </div>

        <div className="relative z-10 space-y-6">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-slate-800 rounded-lg text-teal-400">
              <ShieldCheck size={20} />
            </div>
            <span className="font-bold">Restricted Access Only</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="p-2 bg-slate-800 rounded-lg text-teal-400">
              <Activity size={20} />
            </div>
            <span className="font-bold">Real-time Platform Monitoring</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="p-2 bg-slate-800 rounded-lg text-teal-400">
              <Lock size={20} />
            </div>
            <span className="font-bold">Encrypted Session</span>
          </div>
        </div>

        {/* Decorative Circle - slightly darker for the admin vibe */}
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-slate-800 rounded-full opacity-40"></div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">
              Admin Dashboard Login
            </h2>
            <p className="text-gray-500 mt-2 font-medium">
              Welcome back admin! Ready to manage?
            </p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {error && (
              <div className="flex items-center gap-3 p-4 text-sm text-red-800 border border-red-100 rounded-xl bg-red-50 animate-in fade-in zoom-in duration-200">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <div>
                  <span className="font-semibold">Access Denied:</span> {error}
                </div>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                Email Address
              </label>
              <div className="relative">
                <Mail
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={18}
                />
                <input
                  type="email"
                  value={loginInfo.email}
                  onChange={(e) =>
                    setLoginInfo({ ...loginInfo, email: e.target.value })
                  }
                  placeholder="name.user@email.com"
                  className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-teal-500 shadow-sm transition"
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                Password
              </label>

              <div className="relative">
                {/* Lock Icon */}
                <Lock
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={18}
                />

                {/* Input */}
                <input
                  type={showPassword ? "text" : "password"}
                  value={loginInfo.password}
                  onChange={(e) =>
                    setLoginInfo({ ...loginInfo, password: e.target.value })
                  }
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-4 bg-white border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-teal-500 shadow-sm transition"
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
            <button
              type="submit"
              className="w-full cursor-pointer bg-teal-600 text-white py-4 rounded-2xl font-black shadow-lg shadow-teal-100 hover:bg-teal-700 transition"
            >
              Login to Dashboard
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Auth;
