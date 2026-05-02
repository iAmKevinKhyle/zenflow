import { Loader } from "lucide-react";
import React from "react";

const Loading = () => {
  return (
    <div className="text-center py-20 bg-white rounded-3xl">
      <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300 animate-spin">
        <Loader size={40} />
      </div>
      <h3 className="text-xl font-bold text-gray-900">Loading..</h3>
      <p className="text-gray-500">
        Something is out there, give me time to find it.
      </p>
    </div>
  );
};

export default Loading;
