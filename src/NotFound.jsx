import { Home, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const NotFound = ({
  message = "The page you are looking for doesn't exist or has been moved to a quieter location. Let's get you back to relaxation.",
}) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 text-center">
      {/* Decorative Icon */}
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-teal-200 blur-3xl opacity-30 rounded-full"></div>
        <h1 className="text-9xl font-black text-teal-600/20 relative">404</h1>
      </div>

      <h2 className="text-3xl font-bold text-gray-800 mb-4">
        Oops! This page is at the spa.
      </h2>
      <p className="text-gray-600 max-w-md mb-10 text-lg">{message}</p>

      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-teal-600 text-teal-600 font-bold rounded-xl hover:bg-teal-50 transition"
        >
          <ArrowLeft size={20} />
          Go Back
        </button>

        <button
          onClick={() => navigate("/")}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-teal-600 text-white font-bold rounded-xl hover:bg-teal-700 transition shadow-lg shadow-teal-200"
        >
          <Home size={20} />
          Return Home
        </button>
      </div>
    </div>
  );
};

export default NotFound;
