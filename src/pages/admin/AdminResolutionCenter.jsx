import React, { useState, useEffect } from "react";
import { Gavel, Clock, ChevronRight, Scale, AlertCircle } from "lucide-react";
import axios from "axios";
import { getAllDispute } from "../../services/disputeService";
import ResolutionWorkspace from "./ResolutionWorkspace";

const AdminResolutionCenter = () => {
  const [disputes, setDisputes] = useState([]);
  const [selectedDispute, setSelectedDispute] = useState(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("waiting_for_counter,under_review");

  useEffect(() => {
    fetchDisputes();
    setSelectedDispute(null)
  }, [status]);
  
  const fetchDisputes = async () => {
    try {
      const res = await getAllDispute(status);
      
      setDisputes(res.data || []);
    } catch (err) {
      console.error("Fetch Error", err);
    } finally {
      setLoading(false);
    }
  };

  const statusColors = {
    waiting_for_counter: "bg-amber-50 text-amber-600 border-amber-100",
    under_review: "bg-indigo-50 text-indigo-600 border-indigo-100",
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">
            Resolution Center
          </h1>
          <p className="text-gray-500 font-medium">Pending Disputes & Claims</p>
        </div>

        <div className="flex bg-white p-1 rounded-2xl border border-gray-200 shadow-sm">
          {["waiting_for_counter,under_review", "resolved"].map((tab) => (
            <button
              key={tab}
              onClick={() => setStatus(tab)}
              className={`px-6 py-2 rounded-xl text-xs font-bold transition-all capitalize ${
                status === tab
                  ? "bg-teal-600 text-white shadow-md"
                  : "text-gray-500 hover:bg-gray-50"
              }`}
            >
              {tab === "resolved" ? "resolved" : "wating & under review"}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Dispute List */}
        <div className="lg:col-span-1 space-y-4">
          {disputes.map((dispute) => (
            <button
              key={dispute._id}
              onClick={() => setSelectedDispute(dispute)}
              className={`w-full text-left p-6 rounded-2xl border transition-all cursor-pointer ${
                selectedDispute?._id === dispute._id
                  ? "bg-white border-slate-900 shadow-xl"
                  : "bg-slate-50 border-transparent hover:bg-white hover:border-slate-200"
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <span
                  className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${statusColors[dispute.status]}`}
                >
                  {dispute.status.replace(/_/g, " ")}
                </span>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  #{dispute.bookingId.toString().slice(-6)}
                </span>
              </div>
              <h3 className="font-black text-slate-900 mb-1">
                {dispute.customerReport.reason}
              </h3>
              <p className="text-xs font-bold text-slate-400 truncate">
                Customer: {dispute.customerId.firstName || "No Name"}
              </p>
            </button>
          ))}
        </div>

        {/* Resolution Workspace */}
        <div className="lg:col-span-2">
          {selectedDispute ? (
            <ResolutionWorkspace
              dispute={selectedDispute}
              onComplete={() => {
                setSelectedDispute(null);
                fetchDisputes();
              }}
            />
          ) : (
            <div className="h-full flex flex-col items-center justify-center p-12 border-2 border-dashed border-slate-100 rounded-[48px] text-slate-300">
              <Gavel size={48} className="mb-4 opacity-20" />
              <p className="font-black uppercase tracking-widest text-sm">
                Select a case to review
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminResolutionCenter;
