import { useState } from "react";
import { Mail, Lock, ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const LoginCustomer = () => {
  const [loginInfo, setLoginInfo] = useState({
    email: "",
    password: "",
  });

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      <div className="hidden md:flex justify-center md:w-1/2 bg-teal-900 p-16 flex-col gap-10 text-white relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-5xl font-black leading-tight mb-6">
            Relaxation Brought <br /> Directly to You
          </h1>
          <p className="text-teal-100 text-lg max-w-md leading-relaxed">
            Book certified massage therapists and premium spa treatments. No
            traffic, no waiting—just pure bliss delivered to your doorstep.
            Experience the ultimate relaxation today.
          </p>
        </div>

        <div className="relative z-10 space-y-6">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-teal-800 rounded-lg text-teal-400">
              <CheckCircle2 size={20} />
            </div>
            <span className="font-bold">Easy Booking</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="p-2 bg-teal-800 rounded-lg text-teal-400">
              <CheckCircle2 size={20} />
            </div>
            <span className="font-bold">Verified Pros</span>
          </div>
        </div>

        {/* Decorative Circle */}
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-teal-800 rounded-full opacity-50"></div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">
              ZenFlow Login
            </h2>
            <p className="text-gray-500 mt-2 font-medium">
              Welcome back! Ready for your next session?
            </p>
          </div>

          <form className="space-y-4">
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
                <Lock
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={18}
                />
                <input
                  type="password"
                  value={loginInfo.password}
                  onChange={(e) =>
                    setLoginInfo({ ...loginInfo, password: e.target.value })
                  }
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-teal-500 shadow-sm transition"
                />
              </div>
            </div>
            <button className="w-full bg-teal-600 text-white py-4 rounded-2xl font-black shadow-lg shadow-teal-100 hover:bg-teal-700 transition">
              Login to Dashboard
            </button>
          </form>

          <div className="pt-6 text-center border-t border-gray-100">
            <p className="text-center text-sm font-medium text-gray-500">
              New to ZenFlow?{" "}
              <Link
                to={"/register"}
                className="text-teal-600 font-bold hover:underline"
              >
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginCustomer;
