import React, { useEffect, useState } from "react";
import {
  Wallet,
  Hash,
  Calendar,
  User,
  CheckCircle,
  XCircle,
  ChevronLeft,
  Image as ImageIcon,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  getTopUpRequest,
  processTopUpRequest,
} from "../../services/topUpServices";
import AuthenticatedImage from "../../components/AuthenticatedImage";
import ConfirmModal from "../../components/ConfirmModal";
import Loading from "../../components/Loading";
import Empty from "../../components/Empty";
import StatusModal from "../../components/StatusModal";

const TopUpDetails = () => {
  const [modalType, setModalType] = useState(null);
  const { id } = useParams();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showStatusModal, setShowStatusModal] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    const loadData = async () => {
      const res = await getTopUpRequest(id);

      setRequest(res.data);
      setLoading(false);
    };

    loadData();
  }, [id]);

  if (loading) {
    return <Loading />;
  }

  if (!request) {
    return <Empty />;
  }

  const statusStyles = {
    pending: "bg-amber-50 text-amber-700 border-amber-100",
    approved: "bg-emerald-50 text-emerald-700 border-emerald-100",
    rejected: "bg-red-50 text-red-700 border-red-100",
  };

  const handleFinalDecision = async (requestId, type) => {
    setLoading(true);
    try {
      await processTopUpRequest(requestId, type);

      setModalType(null);
      setShowStatusModal({
        type: "success",
        title: modalType === "approve" ? "Top-Up Approved" : "Request Rejected",
        message: `The customer has been notified about their ${modalType} request.`,
      });
    } catch (err) {
      setShowStatusModal({
        type: "warning",
        title: "Action Failed",
        message: err.message || "Something went wrong during the process.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Header & Navigation */}
        <div className="flex items-center justify-between mb-8">
          <Link
            to="/admin/topup"
            className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest flex items-center gap-2"
          >
            <ChevronLeft size={16} /> Back to Requests
          </Link>
          <span
            className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border ${statusStyles[request.status]}`}
          >
            {request.status}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT: Transaction Summary */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100">
              <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-6">
                <Wallet size={32} />
              </div>

              <h2 className="text-3xl font-black text-slate-900 mb-1">
                ${request.amount.toLocaleString()}
              </h2>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-8">
                Requested Amount
              </p>

              <div className="space-y-4 border-t border-slate-50 pt-8">
                <div className="flex items-center gap-4">
                  <div className="p-2.5 bg-slate-50 rounded-xl text-slate-400">
                    <User size={18} />
                  </div>
                  <div>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tight">
                      Customer
                    </p>
                    <p className="text-sm font-bold text-slate-700">
                      {request.customerId.firstName}{" "}
                      {request.customerId.lastName}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-2.5 bg-slate-50 rounded-xl text-slate-400">
                    <Hash size={18} />
                  </div>
                  <div>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tight">
                      Reference Number
                    </p>
                    <p className="text-sm font-mono font-bold text-slate-700 uppercase">
                      {request.referenceNumber}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-2.5 bg-slate-50 rounded-xl text-slate-400">
                    <Calendar size={18} />
                  </div>
                  <div>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tight">
                      Request Date
                    </p>
                    <p className="text-sm font-bold text-slate-700">
                      {new Date(request.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Section (Only if Pending) */}
            {request.status === "pending" && (
              <div className="space-y-3">
                <button
                  onClick={() => setModalType("approve")}
                  className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-sm shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition flex items-center justify-center gap-2"
                >
                  <CheckCircle size={18} /> Approve Top-Up
                </button>
                <button
                  onClick={() => setModalType("reject")}
                  className="w-full py-4 bg-white border-2 border-red-50 text-red-500 rounded-2xl font-bold text-sm hover:bg-red-50 transition flex items-center justify-center gap-2"
                >
                  <XCircle size={18} /> Reject Request
                </button>
              </div>
            )}
          </div>

          {/* RIGHT: Proof of Payment Image */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-[32px] p-4 shadow-sm border border-slate-100 h-full min-h-[500px] flex flex-col">
              <div className="px-4 py-4 border-b border-slate-50 mb-4 flex items-center justify-between">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <ImageIcon size={16} /> Proof of Payment
                </h3>
              </div>

              <div className="flex-1 bg-slate-50 rounded-[24px] overflow-hidden flex items-center justify-center relative">
                {request.proofImageUrl ? (
                  <AuthenticatedImage
                    path={`/files/payment/${request.proofImageUrl.split("/").pop()}`}
                    className="max-w-full max-h-[600px] object-contain"
                    alt="Payment Proof"
                  />
                ) : (
                  <div className="text-center">
                    <ImageIcon
                      size={48}
                      className="text-slate-200 mx-auto mb-2"
                    />
                    <p className="text-sm font-bold text-slate-300 uppercase tracking-widest">
                      No Proof Provided
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {showStatusModal && (
        <StatusModal
          type={showStatusModal.type}
          title={showStatusModal.title}
          message={showStatusModal.message}
          onClose={() => {
            setShowStatusModal(null);
            if (showStatusModal.type === "success") navigate("/admin/topup");
          }}
        />
      )}

      {modalType && (
        <ConfirmModal
          title={modalType === "approve" ? "Approve request" : "reject request"}
          message={`Are you sure you want to ${modalType} this request?`}
          confirmText="Confirm"
          cancelText="Cancel"
          loading={loading}
          onCancel={() => setModalType(null)}
          onConfirm={async () => {
            handleFinalDecision(request._id, modalType);
            setModalType(null);
          }}
          variant={modalType === "approve" ? "primary" : "danger"}
        />
      )}
    </div>
  );
};

export default TopUpDetails;
