import { useState } from "react";
import { Mail, ArrowRight, CheckCircle2, ChevronLeft } from "lucide-react";
import { Link } from "react-router-dom";

const RegisterCustomer = () => {
  const [step, setStep] = useState(1);
  const [signUpInfo, setSignUpInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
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
              Create Account
            </h2>
            <p className="text-gray-500 mt-2 font-medium">
              Join ZenFlow for a premium spa experience at home.
            </p>
          </div>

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
                      value={signUpInfo.firstName}
                      onChange={(e) =>
                        setSignUpInfo({
                          ...signUpInfo,
                          firstName: e.target.value,
                        })
                      }
                      className="w-full p-4 bg-white border border-gray-100 rounded-2xl outline-none shadow-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                      Last Name
                    </label>
                    <input
                      type="text"
                      value={signUpInfo.lastName}
                      onChange={(e) =>
                        setSignUpInfo({
                          ...signUpInfo,
                          lastName: e.target.value,
                        })
                      }
                      className="w-full p-4 bg-white border border-gray-100 rounded-2xl outline-none shadow-sm"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    value={signUpInfo.phone}
                    onChange={(e) =>
                      setSignUpInfo({
                        ...signUpInfo,
                        phone: e.target.value,
                      })
                    }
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
                    Email
                  </label>
                  <input
                    type="email"
                    value={signUpInfo.email}
                    onChange={(e) =>
                      setSignUpInfo({
                        ...signUpInfo,
                        email: e.target.value,
                      })
                    }
                    className="w-full p-4 bg-white border border-gray-100 rounded-2xl outline-none shadow-sm appearance-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                    Password
                  </label>
                  <input
                    type="password"
                    value={signUpInfo.password}
                    placeholder=""
                    onChange={(e) =>
                      setSignUpInfo({
                        ...signUpInfo,
                        password: e.target.value,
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

          <div className="pt-6 text-center border-t border-gray-100">
            <p className="text-center text-sm font-medium text-gray-500">
              Already have an account?{" "}
              <Link
                to={"/login"}
                className="text-teal-600 font-bold hover:underline"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterCustomer;
