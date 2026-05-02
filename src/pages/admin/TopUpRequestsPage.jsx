import React, { useEffect, useState } from "react";
import {
  Search,
  CheckCircle,
  XCircle,
  Eye,
  ChevronLeft,
  ChevronRight,
  PhilippinePeso,
  NotepadText,
} from "lucide-react";
import { getAllTopUpRequests } from "../../services/topUpServices";
import DataTable from "../../components/DataTable";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";

const TopUpRequestsPage = () => {
  const [requests, setRequests] = useState([]);
  const [filterStatus, setFilterStatus] = useState("pending");
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    total: 1,
    page: 1,
    pages: 1,
    hasNextPage: false,
    hasPrevPage: false,
  });
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    const loadData = async () => {
      const res = await getAllTopUpRequests({
        page: pagination.page,
        status: filterStatus === "all" ? "" : filterStatus,
      });

      setRequests(res.data);
      setPagination(res.pagination);
      setLoading(false);
    };

    loadData();
  }, [filterStatus, pagination.page]);

  const requestColumns = [
    {
      key: "customer",
      label: "Customer",
      render: (req) =>
        `${req?.customerId?.firstName} ${req?.customerId?.lastName}`,
    },
    {
      key: "amount",
      label: "Amount",
      render: (req) => {
        return (
          <div className="flex align-middle">
            <PhilippinePeso size={16} />
            <span>{req?.amount || "0"}</span>
          </div>
        );
      },
    },
    {
      key: "status",
      label: "status",
      render: (req) => {
        const statusStyles = {
          approved: "bg-green-100 text-green-700",
          rejected: "bg-red-100 text-red-700",
          pending: "bg-blue-100 text-blue-700",
        };

        const status = req.status?.toLowerCase();

        return (
          <span
            className={`text-xs font-bold px-2 py-1 rounded capitalize ${
              statusStyles[status] || "bg-gray-100 text-gray-700"
            }`}
          >
            {req?.status}
          </span>
        );
      },
    },
    {
      key: "referenceNumber",
      label: "Reference",
    },
    {
      key: "date",
      label: "Date",
      render: (req) => {
        const formatted = dayjs(req?.createdAt)?.format("MMM D, YYYY");

        return formatted;
      },
    },
    {
      key: "actions",
      label: "Actions",
      render: (req) => (
        <div className="flex justify-center gap-2">
          <button
            onClick={() => handleViewRequest(req._id)}
            className="flex uppercase gap-1 cursor-pointer p-2 text-cyan-600 bg-cyan-100 hover:scale-100 scale-90 rounded-lg transition"
            title="View Request"
          >
            <NotepadText size={18} />{" "}
            <span className="text-xs">View Request</span>
          </button>
        </div>
      ),
    },
  ];

  const handleViewRequest = (id) => {
    navigate(`/admin/topup/${id}`);
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">
              Top-Up Requests
            </h1>
            <p className="text-gray-500 font-medium">
              Review and manage customer wallet top-up requests.
            </p>
          </div>

          <div className="flex bg-white p-1 rounded-2xl border border-gray-200 shadow-sm">
            {["all", "pending", "approved", "rejected"].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-6 py-2 rounded-xl text-xs capitalize font-bold transition-all ${
                  filterStatus === status
                    ? "bg-teal-600 text-white shadow-md"
                    : "text-gray-500 hover:bg-gray-50"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <DataTable
          columns={requestColumns}
          data={requests}
          pagination={pagination}
          onPageChange={async (page) => {
            const res = await getAllTopUpRequests({
              page,
              status: filterStatus,
            });

            setRequests(res.data);
            setPagination(res.pagination);
          }}
          loading={loading}
        />
      </div>
    </div>
  );
};

export default TopUpRequestsPage;
