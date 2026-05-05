import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  getPayoutRequest,
  processPayoutRequest,
} from "../../services/adminService";
import Loading from "../../components/Loading";
import Empty from "../../components/Empty";
import toast from "react-hot-toast";
import {
  ArrowUpRight,
  Building2,
  Calendar,
  CheckCircle,
  ChevronLeft,
  ShieldCheck,
  User,
  XCircle,
} from "lucide-react";
import ConfirmModal from "../../components/ConfirmModal";

const PayoutDetails = () => {
  const { id } = useParams();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modalType, setModalType] = useState(null);
  const [adminRef, setAdminRef] = useState(""); // For the bank receipt
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      const res = await getPayoutRequest(id);
      setRequest(res.data);
      setLoading(false);
    };
    loadData();
  }, [id]);

  if (loading) return <Loading />;
  if (!request) return <Empty />;

  const handleProcess = async (type) => {
    setLoading(true);
    try {
      const res = await processPayoutRequest(id, {
        status: type === "approve" ? "completed" : "rejected",
        externalRef: type === "approve" ? adminRef : undefined,
      });

      if (res.success) {
        toast.success(res.message);
        navigate("/admin/payout");
      }
    } catch (err) {
      console.log(err);

      toast.error(err.message || "Process failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <Link
            to="/admin/payout"
            className="text-[10px] font-bold text-indigo-600 uppercase flex items-center gap-2"
          >
            <ChevronLeft size={16} /> Back to Payouts
          </Link>
          <span
            className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase border ${
              request.status === "pending"
                ? "bg-amber-50 text-amber-700 border-amber-100"
                : "bg-emerald-50 text-emerald-700 border-emerald-100"
            }`}
          >
            {request.status}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT: Summary */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100">
              <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center text-red-600 mb-6">
                <ArrowUpRight size={32} />
              </div>
              <h2 className="text-3xl font-black text-slate-900 mb-1">
                ₱{request.amount.toLocaleString()}
              </h2>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-8">
                Withdrawal Amount
              </p>

              <div className="space-y-4 border-t border-slate-50 pt-8">
                <DetailRow
                  icon={<User size={18} />}
                  label="Therapist"
                  value={`${request?.userId?.firstName || "?"} ${request?.userId?.lastName || "?"}`}
                />
                <DetailRow
                  icon={<Calendar size={18} />}
                  label="Request Date"
                  value={new Date(request.createdAt).toLocaleString()}
                />
              </div>
            </div>

            {request.status === "pending" && (
              <div className="space-y-3">
                <button
                  onClick={() => setModalType("approve")}
                  disabled={!adminRef}
                  className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-sm disabled:opacity-50 transition flex items-center justify-center gap-2"
                >
                  <CheckCircle size={18} /> Approve & Mark Paid
                </button>
                <button
                  onClick={() => setModalType("reject")}
                  className="w-full py-4 bg-white border-2 border-red-50 text-red-500 rounded-2xl font-bold text-sm hover:bg-red-50 transition flex items-center justify-center gap-2"
                >
                  <XCircle size={18} /> Reject Payout
                </button>
              </div>
            )}
          </div>

          {/* RIGHT: Bank Details & Verification */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100 h-full flex flex-col">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2 mb-8">
                <Building2 size={16} /> Destination Account Info
              </h3>

              {/* Bank Details Card */}
              <div className="bg-slate-50 rounded-3xl p-8 mb-8 border border-slate-100">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase mb-1">
                      Bank Name
                    </p>
                    <p className="text-xl font-bold text-indigo-900">
                      
                      {request.externalRef.split("-")[1] || "**** ***"}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase mb-1">
                      Account Number
                    </p>
                    <p className="text-xl font-mono font-bold text-slate-700 tracking-wider">
                      **** **** {request.externalRef.split("-")[2] || "****"}
                    </p>
                  </div>
                </div>
              </div>

              {request.status === "pending" && (
                <div className="mt-auto bg-indigo-50/50 p-6 rounded-3xl border border-indigo-100">
                  <p className="text-sm font-bold text-indigo-900 mb-4 flex items-center gap-2">
                    <ShieldCheck size={18} /> Verification Required
                  </p>
                  <p className="text-xs text-indigo-600 mb-6 leading-relaxed">
                    Please manually transfer the amount to the therapist's bank
                    account. Once finished, enter the{" "}
                    <b>Bank Reference Number</b> below to complete this request.
                  </p>
                  <input
                    type="text"
                    placeholder="Enter Bank Transfer Reference Number"
                    className="w-full bg-white border-2 border-indigo-100 rounded-2xl p-4 font-bold text-slate-700 focus:ring-0 focus:border-indigo-500 transition"
                    value={adminRef}
                    onChange={(e) => setAdminRef(e.target.value)}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {modalType && (
        <ConfirmModal
          title={modalType === "approve" ? "Confirm Payout" : "Reject Payout"}
          message={
            modalType === "approve"
              ? `Confirm that you have sent ₱${request.amount} to the therapist.`
              : "Reject this request and return funds to therapist wallet?"
          }
          onConfirm={() => handleProcess(modalType)}
          onCancel={() => setModalType(null)}
          variant={modalType === "approve" ? "primary" : "danger"}
        />
      )}
    </div>
  );
};

const DetailRow = ({ icon, label, value }) => (
  <div className="flex items-center gap-4">
    <div className="p-2.5 bg-slate-50 rounded-xl text-slate-400">{icon}</div>
    <div>
      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tight">
        {label}
      </p>
      <p className="text-sm font-bold text-slate-700">{value}</p>
    </div>
  </div>
);

export default PayoutDetails;
