import { useEffect, useState } from "react";
import { getAllPayoutRequests } from "../../services/adminService";
import { NotepadText, PhilippinePeso } from "lucide-react";
import DataTable from "../../components/DataTable";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";

const PayoutRequestsPage = () => {
  const [requests, setRequests] = useState([]);
  const [filterStatus, setFilterStatus] = useState("pending");
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    total: 1,
    page: 1,
    pages: 1,
  });
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    const loadData = async () => {
      const res = await getAllPayoutRequests({
        page: pagination.page,
        status: filterStatus === "all" ? "" : filterStatus,
      });

      setRequests(res.data);
      setPagination(res.pagination);
      setLoading(false);
    };
    loadData();
  }, [filterStatus, pagination.page]);

  const payoutColumns = [
    {
      key: "therapist",
      label: "Therapist",
      render: (req) => `${req?.userId?.firstName} ${req?.userId?.lastName}`,
    },
    {
      key: "amount",
      label: "Amount",
      render: (req) => (
        <div className="flex items-center font-bold text-red-600">
          <PhilippinePeso size={16} />
          <span>{req?.amount?.toLocaleString()}</span>
        </div>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (req) => {
        const statusStyles = {
          completed: "bg-green-100 text-green-700",
          rejected: "bg-red-100 text-red-700",
          pending: "bg-blue-100 text-blue-700",
        };
        const status = req.status?.toLowerCase();
        return (
          <span
            className={`text-xs font-bold px-2 py-1 rounded capitalize ${statusStyles[status] || "bg-gray-100 text-gray-700"}`}
          >
            {req?.status}
          </span>
        );
      },
    },
    {
      key: "externalRef",
      label: "Payment Info",
      render: (req) => (
        <span className="font-mono text-[10px]">{req.externalRef}</span>
      ),
    },
    {
      key: "date",
      label: "Requested Date",
      render: (req) => dayjs(req?.createdAt)?.format("MMM D, YYYY"),
    },
    {
      key: "actions",
      label: "Actions",
      render: (req) => (
        <>
          {req.status === "pending" ? (
            <button
              onClick={() => navigate(`/admin/payout/${req._id}`)}
              className="flex uppercase gap-1 p-2 text-indigo-600 bg-indigo-100 rounded-lg transition hover:scale-105"
            >
              <NotepadText size={18} />{" "}
              <span className="text-xs">Process Payout</span>
            </button>
          ) : (
            <button
              onClick={() => navigate(`/admin/payout/${req._id}`)}
              className="flex uppercase gap-1 p-2 text-indigo-600 bg-indigo-100 rounded-lg transition hover:scale-105"
            >
              <NotepadText size={18} />{" "}
              <span className="text-xs">View Details</span>
            </button>
          )}
        </>
      ),
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">
              Payout Requests
            </h1>
            <p className="text-gray-500 font-medium">
              Review and process therapist withdrawal requests.
            </p>
          </div>

          <div className="flex bg-white p-1 rounded-2xl border border-gray-200 shadow-sm">
            {["all", "pending", "completed", "rejected"].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-6 py-2 rounded-xl text-xs capitalize font-bold transition-all ${
                  filterStatus === status
                    ? "bg-indigo-600 text-white shadow-md"
                    : "text-gray-500 hover:bg-gray-50"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <DataTable
          columns={payoutColumns}
          data={requests}
          pagination={pagination}
          loading={loading}
        />
      </div>
    </div>
  );
};

export default PayoutRequestsPage;
