import { Loader } from "lucide-react";
import React from "react";

const Loading = ({
  title = "Loading...",
  message = "Something is out there, give me time to find it.",
}) => {
  return (
    <div className="text-center py-20 bg-white rounded-3xl">
      <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300 animate-spin">
        <Loader size={40} />
      </div>
      <h3 className="text-xl font-bold text-gray-900">{title}</h3>
      <p className="text-gray-500">{message}</p>
    </div>
  );
};

export default Loading;
