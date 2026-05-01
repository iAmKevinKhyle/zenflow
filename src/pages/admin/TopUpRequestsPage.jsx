import React, { useState } from "react";
import {
  Search,
  CheckCircle,
  XCircle,
  Eye,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const TopUpRequestsPage = () => {
  const [filterStatus, setFilterStatus] = useState("all");

  const requests = [
    {
      id: "TRX-001",
      customer: "Juan Dela Cruz",
      amount: 500,
      reference: "GCASH123456",
      status: "pending",
      date: "May 01, 2026",
      proof: "/uploads/sample1.jpg",
    },
    {
      id: "TRX-002",
      customer: "Maria Santos",
      amount: 1000,
      reference: "MAYA654321",
      status: "approved",
      date: "Apr 30, 2026",
      proof: "/uploads/sample2.jpg",
    },
  ];

  const filteredRequests =
    filterStatus === "all"
      ? requests
      : requests.filter((r) => r.status === filterStatus);

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Top-Up Requests</h1>
            <p className="text-gray-500 font-medium">Review and manage customer wallet top-up requests.</p>
          </div>
          
          <div className="flex bg-white p-1 rounded-2xl border border-gray-200 shadow-sm">
            {["all", "pending", "approved", "rejected"].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-6 py-2 rounded-xl text-xs capitalize font-bold transition-all ${
                  filterStatus === status ? 'bg-teal-600 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-4 text-xs text-gray-400">Customer</th>
                  <th className="px-6 py-4 text-xs text-gray-400">Amount</th>
                  <th className="px-6 py-4 text-xs text-gray-400">Reference</th>
                  <th className="px-6 py-4 text-xs text-gray-400">Status</th>
                  <th className="px-6 py-4 text-xs text-gray-400">Date</th>
                  <th className="px-6 py-4 text-xs text-center text-gray-400">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredRequests.map((req) => (
                  <tr key={req.id} className="border-t hover:bg-gray-50">
                    <td className="px-6 py-5 font-medium text-gray-800">
                      {req.customer}
                    </td>

                    <td className="px-6 py-5 font-bold text-teal-600">
                      ₱{req.amount}
                    </td>

                    <td className="px-6 py-5 text-gray-500 text-sm">
                      {req.reference}
                    </td>

                    <td className="px-6 py-5">
                      <span
                        className={`text-xs font-bold px-3 py-1 rounded-full capitalize ${
                          req.status === "approved"
                            ? "bg-green-100 text-green-700"
                            : req.status === "rejected"
                            ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {req.status}
                      </span>
                    </td>

                    <td className="px-6 py-5 text-gray-400 text-sm">
                      {req.date}
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-5">
                      <div className="flex justify-center gap-2">

                        {/* View Proof */}
                        <button
                          className="p-2 bg-gray-50 rounded-lg hover:bg-gray-100"
                          title="View Proof"
                          onClick={() => window.open(req.proof, "_blank")}
                        >
                          <Eye size={18} />
                        </button>

                        {/* Approve */}
                        <button
                          className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100"
                          title="Approve"
                        >
                          <CheckCircle size={18} />
                        </button>

                        {/* Reject */}
                        <button
                          className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"
                          title="Reject"
                        >
                          <XCircle size={18} />
                        </button>

                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="p-5 border-t flex justify-between items-center">
            <p className="text-xs text-gray-400">
              Showing 1-10 of 120 requests
            </p>
            <div className="flex gap-2">
              <button className="p-2 border rounded-lg">
                <ChevronLeft size={18} />
              </button>
              <button className="p-2 border rounded-lg">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopUpRequestsPage;