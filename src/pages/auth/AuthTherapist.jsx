import React, { useState } from "react";
import {
  Mail,
  Lock,
  User,
  Briefcase,
  Award,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
} from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../../assets/zenflow-transparent.svg";

const AuthTherapist = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [step, setStep] = useState(1); // For registration steps
  const [therapistInfo, setTherapistInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
    specialty: "Swedish Massage",
    exp: 0,
  });
  const [loginInfo, setLoginInfo] = useState({
    email: "",
    password: ""
  })

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* LEFT SIDE: BRANDING/MARKETING */}
      <div className="hidden md:flex justify-center md:w-1/2 bg-teal-900 p-16 flex-col gap-10 text-white relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-5xl font-black leading-tight mb-6">
            Grow your wellness <br /> business with us.
          </h1>
          <p className="text-teal-100 text-lg max-w-md leading-relaxed">
            Join the Philippines' leading network of professional home-service
            therapists. Set your own schedule, prices, and keep 100% of your
            cash tips.
          </p>
        </div>

        <div className="relative z-10 space-y-6">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-teal-800 rounded-lg text-teal-400">
              <CheckCircle2 size={20} />
            </div>
            <span className="font-bold">Weekly Payouts</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="p-2 bg-teal-800 rounded-lg text-teal-400">
              <CheckCircle2 size={20} />
            </div>
            <span className="font-bold">Flexible Service Locations</span>
          </div>
        </div>

        {/* Decorative Circle */}
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-teal-800 rounded-full opacity-50"></div>
      </div>

      {/* RIGHT SIDE: FORMS */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">
              {isLogin ? "Therapist Login" : "Join the Pro Team"}
            </h2>
            <p className="text-gray-500 mt-2 font-medium">
              {isLogin
                ? "Welcome back! Ready for your next session?"
                : "Let's get your professional profile started."}
            </p>
          </div>

          {isLogin ? (
            /* --- LOGIN FORM --- */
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
                    onChange={(e) => setLoginInfo({ ...loginInfo, email: e.target.value })}
                    placeholder="name@pro-massage.com"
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
                    onChange={(e) => setLoginInfo({ ...loginInfo, password: e.target.value })}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-teal-500 shadow-sm transition"
                  />
                </div>
              </div>
              <button className="w-full bg-teal-600 text-white py-4 rounded-2xl font-black shadow-lg shadow-teal-100 hover:bg-teal-700 transition">
                Login to Dashboard
              </button>
            </form>
          ) : (
            /* --- REGISTER FORM (Multi-step) --- */
            <form className="space-y-4">
              {step === 1 ? (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                        First Name
                      </label>
                      <input
                        type="text"
                        value={therapistInfo.firstName}
                        onChange={(e) => setTherapistInfo({ ...therapistInfo, firstName: e.target.value })}
                        className="w-full p-4 bg-white border border-gray-100 rounded-2xl outline-none shadow-sm"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                        Last Name
                      </label>
                      <input
                        type="text"
                        value={therapistInfo.lastName}
                        onChange={(e) => setTherapistInfo({ ...therapistInfo, lastName: e.target.value })}
                        className="w-full p-4 bg-white border border-gray-100 rounded-2xl outline-none shadow-sm"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                      Work Email
                    </label>
                    <input
                      type="email"
                      value={therapistInfo.email}
                      onChange={(e) => setTherapistInfo({ ...therapistInfo, email: e.target.value })}
                      className="w-full p-4 bg-white border border-gray-100 rounded-2xl outline-none shadow-sm"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="w-full bg-gray-900 text-white py-4 rounded-2xl font-black flex items-center justify-center gap-2"
                  >
                    Next Step <ArrowRight size={18} />
                  </button>
                </>
              ) : (
                <>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                      Primary Specialty
                    </label>
                    <select
                      value={therapistInfo.specialty}
                      onChange={(e) =>
                        setTherapistInfo({
                          ...therapistInfo,
                          specialty: e.target.value,
                        })
                      }
                      className="w-full p-4 bg-white border border-gray-100 rounded-2xl outline-none shadow-sm appearance-none"
                    >
                      <option>Swedish Massage</option>
                      <option>Deep Tissue</option>
                      <option>Shiatsu</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                      Years of Experience
                    </label>
                    <input
                      type="number"
                      value={therapistInfo.exp}
                      placeholder="e.g. 5"
                      onChange={(e) =>
                        setTherapistInfo({
                          ...therapistInfo,
                          exp: e.target.value,
                        })
                      }
                      className="w-full p-4 bg-white border border-gray-100 rounded-2xl outline-none shadow-sm"
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="p-4 bg-gray-100 rounded-2xl text-gray-600"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button className="flex-1 bg-teal-600 text-white py-4 rounded-2xl font-black shadow-lg shadow-teal-100">
                      Submit Application
                    </button>
                  </div>
                </>
              )}
            </form>
          )}

          <div className="pt-6 text-center border-t border-gray-100">
            <button
              onClick={() => {
                setIsLogin(!isLogin);
                setStep(1);
              }}
              className="text-sm font-bold text-teal-600 hover:underline"
            >
              {isLogin
                ? "Don't have a Pro account? Apply Now"
                : "Already a Pro? Login here"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthTherapist;
