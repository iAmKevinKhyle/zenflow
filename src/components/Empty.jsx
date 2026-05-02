import { CircleSlash2 } from "lucide-react";
import React from "react";

const Empty = () => {
  return (
    <div className="text-center bg-white rounded-3xl py-10">
      <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
        <CircleSlash2 size={40} />
      </div>
      <h3 className="text-xl font-bold text-gray-900">No data found.</h3>
      <p className="text-gray-500">It's a little lonely here!</p>
    </div>
  );
};

export default Empty;
