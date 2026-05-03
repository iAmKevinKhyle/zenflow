import React, { useState } from "react";
import RegisterTherapist from "./RegisterTherapist";
import LoginTherapist from "./LoginTherapist";
import { CheckCircle2 } from "lucide-react";

const AuthTherapist = () => {
  const [isLogin, setIsLogin] = useState(true);
  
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
            <LoginTherapist />
          ) : (
            <RegisterTherapist setIsLogin={setIsLogin} />
          )}

          <div className="pt-6 text-center border-t border-gray-100">
            <button
              onClick={() => {
                setIsLogin(!isLogin);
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
