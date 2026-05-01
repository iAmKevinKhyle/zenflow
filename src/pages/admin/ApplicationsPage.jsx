import React, { useEffect, useState } from "react";
import { Search, CheckCircle2 } from "lucide-react";
import { fetchUsers } from "../../services/userService";
import ApplicationRow from "../../components/ApplicationRow";

const ApplicationsPage = () => {
  const [activeTab, setActiveTab] = useState("pending");
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [pagination, setPagination] = useState({
    total: 1,
    page: 1,
    pages: 1,
    hasNextPage: false,
    hasPrevPage: false,
  });

  useEffect(() => {
    const loadData = async () => {
      const res = await fetchUsers({
        page: pagination.page,
        role: "therapist",
        status: activeTab === "pending" ? "pending_verification" : activeTab,
        search: search,
      });

      setApplications(res.data);
      setPagination(res.pagination);
      setLoading(false);
    };

    loadData();
  }, [activeTab, pagination.page, debouncedSearch]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">
              Therapist Applications
            </h1>
            <p className="text-gray-500 font-medium">
              Review and verify professional credentials.
            </p>
          </div>

          <div className="flex bg-white p-1 rounded-2xl border border-gray-200 shadow-sm">
            {["pending", "rejected"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-xl text-xs font-bold transition-all capitalize ${
                  activeTab === tab
                    ? "bg-teal-600 text-white shadow-md"
                    : "text-gray-500 hover:bg-gray-50"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Search & Bulk Actions */}
        <div className="mb-6 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-teal-500 shadow-sm"
            />
          </div>
        </div>

        {/* Application List */}
        <div className="space-y-4">
          {applications.map((app) => (
            <ApplicationRow key={app._id} app={app} />
          ))}
        </div>

        {/* Empty State Illustration Placeholder */}
        {applications.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-100">
            <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
              <CheckCircle2 size={40} />
            </div>
            <h3 className="text-xl font-bold text-gray-900">All caught up!</h3>
            <p className="text-gray-500">
              There are no {activeTab} applications to review. Looks like no one
              wants to be here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ApplicationsPage;
