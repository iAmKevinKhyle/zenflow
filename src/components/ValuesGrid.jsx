import React from "react";

const ValuesGrid = ({ value }) => {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition border border-gray-100">
      <div className="mb-6">{value.icon}</div>
      <h4 className="text-xl font-bold mb-3 text-gray-800">{value.title}</h4>
      <p className="text-gray-500 leading-relaxed text-sm">{value.desc}</p>
    </div>
  );
};

export default ValuesGrid;
