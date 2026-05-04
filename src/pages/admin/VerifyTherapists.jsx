import React, { useEffect, useState } from "react";
import {
  CheckCircle,
  XCircle,
  FileText,
  ExternalLink,
  User,
  ShieldCheck,
  AlertCircle,
  Award,
  Mail,
  Briefcase,
  Star,
  MapPin,
  Phone,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { fetchUser, verifyTherapist } from "../../services/adminService";
import logo from "../../assets/zenflow.svg";
import { baseURL } from "../../api/axios";
import AuthenticatedImage from "../../components/AuthenticatedImage";
import { openAuthenticatedFile } from "../../utils/fileDownloader";
import DecisionModal from "../../components/DecisionModal";
import StatusModal from "../../components/StatusModal";

const VerifyTherapists = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedTherapist, setSelectedTherapist] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showStatusModal, setShowStatusModal] = useState(null);
  const [modalType, setModalType] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      const res = await fetchUser(id);

      setSelectedTherapist({
        userId: res.data._id,
        profileId: res.profile._id,
        ...res.data,
        ...res.profile,
      });
      setLoading(false);
    };

    loadData();
  }, [id]);

  const handleFinalAction = async (adminNotes) => {
    setLoading(true);
    try {
      // Calls the service function we created earlier
      await verifyTherapist(selectedTherapist.userId, modalType, adminNotes);

      setModalType(null);
      setShowStatusModal({
        type: "success",
        title:
          modalType === "approve"
            ? "Therapist Approved"
            : "Application Rejected",
        message: `The therapist has been notified and their status is now updated to ${modalType}.`,
      });
    } catch (err) {
      setShowStatusModal({
        type: "warning",
        title: "Action Failed",
        message:
          err.message ||
          "Something went wrong during the verification process.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20 font-sans">
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Navigation */}
        <div className="mb-8">
          <Link
            to="/admin/applications"
            className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest flex items-center gap-2 hover:opacity-70 transition"
          >
            <span className="text-base">←</span> Back to Applications
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT: Applicant Identity Profile */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100 text-center">
              {selectedTherapist?.profileUrl ? (
                <AuthenticatedImage
                  path={`/files/profile/${selectedTherapist?.profileUrl.split("/").pop()}`}
                  className="w-28 h-28 rounded-3xl mx-auto mb-4 object-cover shadow-md"
                />
              ) : (
                <img
                  src={logo}
                  className="w-28 h-28 rounded-3xl mx-auto mb-4 object-cover shadow-md"
                  alt="Profile"
                />
              )}

              <h2 className="text-2xl font-black text-slate-900 leading-tight">
                {selectedTherapist?.firstName || "No Name"}{" "}
                {selectedTherapist?.lastName || ""}
              </h2>
              <div className="flex flex-wrap justify-center gap-1 mt-3 mb-6">
                {selectedTherapist?.specialties?.map((s, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-slate-100 text-[9px] font-bold text-slate-500 uppercase tracking-tighter rounded-full"
                  >
                    {`[ ${s?.name} - ${s?.price} ]`}
                  </span>
                ))}
                {selectedTherapist?.specialties?.length <= 0 && (
                  <span
                    className="px-3 py-1 bg-slate-100 text-[9px] font-bold text-slate-500 uppercase tracking-tighter rounded-full"
                  >
                    General Practice 
                  </span>
                )}
              </div>

              <div className="space-y-3 text-left">
                <div className="p-4 bg-slate-50 rounded-2xl flex items-center gap-3">
                  <Briefcase size={16} className="text-slate-400" />
                  <div>
                    <p className="text-[9px] font-bold text-slate-400 uppercase">
                      Experience
                    </p>
                    <p className="text-xs font-bold text-slate-700">
                      {selectedTherapist?.experience} Years Professional
                    </p>
                  </div>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl flex items-center gap-3">
                  <Mail size={16} className="text-slate-400" />
                  <div className="overflow-hidden">
                    <p className="text-[9px] font-bold text-slate-400 uppercase">
                      Email
                    </p>
                    <p className="text-xs font-bold text-slate-700 truncate">
                      {selectedTherapist?.email || "Not Provided"}
                    </p>
                  </div>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl flex items-center gap-3">
                  <Phone size={16} className="text-slate-400" />
                  <div>
                    <p className="text-[9px] font-bold text-slate-400 uppercase">
                      Contact
                    </p>
                    <p className="text-xs font-bold text-slate-700">
                      {selectedTherapist?.phoneNumber || "Not Provided"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bio Section */}
            <div className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
                Professional Bio
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed italic">
                "{selectedTherapist?.bio || "No biography provided."}"
              </p>
            </div>
          </div>

          {/* RIGHT: Document Review & Approval Actions */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <ShieldCheck size={24} className="text-indigo-600" />
                Verification Documents
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Government ID Card */}
                <div className="p-6 bg-slate-50 rounded-[24px] border border-slate-100 flex flex-col justify-between h-full">
                  <div className="flex items-start justify-between mb-6">
                    <div className="p-3 bg-white rounded-2xl shadow-sm text-indigo-600">
                      <User size={24} />
                    </div>
                    <span className="text-[10px] font-black uppercase text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                      Required
                    </span>
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">
                      Government Issued ID
                    </p>
                    <p className="text-xs text-slate-500 mb-4">
                      Official identification for identity verification.
                    </p>
                    <button
                      onClick={() =>
                        openAuthenticatedFile(
                          `${baseURL}/files/document/${selectedTherapist?.governmentIdUrl?.split("/").pop()}`,
                          `document-${selectedTherapist?.firstName?.toLowerCase() || "noname"}-${new Date().getTime()}`,
                        )
                      }
                      title={
                        selectedTherapist?.governmentIdUrl
                          ? "View Document"
                          : "No Document Provided"
                      }
                      disabled={
                        selectedTherapist?.governmentIdUrl ? false : true
                      }
                      className={`${selectedTherapist?.governmentIdUrl ? "hover:bg-indigo-50 hover:text-indigo-600" : "opacity-50 cursor-not-allowed"} w-full flex items-center justify-center gap-2 py-3 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 transition shadow-sm`}
                    >
                      {selectedTherapist?.governmentIdUrl
                        ? "Verify Document"
                        : "No Document Provided"}{" "}
                      <ExternalLink size={14} />
                    </button>
                  </div>
                </div>

                {/* Professional License Card */}
                <div className="p-6 bg-slate-50 rounded-[24px] border border-slate-100 flex flex-col justify-between h-full">
                  <div className="flex items-start justify-between mb-6">
                    <div className="p-3 bg-white rounded-2xl shadow-sm text-indigo-600">
                      <Award size={24} />
                    </div>
                    <span className="text-[10px] font-black uppercase text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                      Required
                    </span>
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">
                      Medical/Practice License
                    </p>
                    <p className="text-xs text-slate-500 mb-4">
                      Validation of professional credentials and specialty.
                    </p>
                    <button
                      onClick={() =>
                        openAuthenticatedFile(
                          `${baseURL}/files/document/${selectedTherapist.licenseUrl?.split("/").pop()}`,
                          `license-${selectedTherapist?.firstName?.toLowerCase() || "noname"}-${new Date().getTime()}`,
                        )
                      }
                      title={
                        selectedTherapist?.governmentIdUrl
                          ? "View License"
                          : "No License Provided"
                      }
                      disabled={
                        selectedTherapist?.governmentIdUrl ? false : true
                      }
                      className={`${selectedTherapist?.governmentIdUrl ? "hover:bg-indigo-50 hover:text-indigo-600" : "opacity-50 cursor-not-allowed"} w-full flex items-center justify-center gap-2 py-3 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 transition shadow-sm`}
                    >
                      {selectedTherapist?.governmentIdUrl
                        ? "Verify License"
                        : "No License Provided"}{" "}
                      <ExternalLink size={14} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-12 flex flex-col sm:flex-row gap-4 pt-8 border-t border-slate-50">
                <button
                  disabled={selectedTherapist?.governmentIdUrl ? false : true}
                  onClick={() => setModalType("approve")}
                  className={`${selectedTherapist?.governmentIdUrl ? "hover:bg-indigo-700 transition active:scale-[0.98]" : "opacity-50 cursor-not-allowed"} flex-1 py-4 bg-indigo-600 text-white rounded-[20px] font-bold text-sm shadow-xl shadow-indigo-100 flex items-center justify-center gap-2`}
                >
                  <CheckCircle size={20} /> Approve Application
                </button>

                <button
                  disabled={
                    selectedTherapist?.status === "rejected" ? true : false
                  }
                  onClick={() => setModalType("reject")}
                  className={`${selectedTherapist?.status !== "rejected" ? "hover:bg-red-700 transition active:scale-[0.98]" : "opacity-50 cursor-not-allowed"} flex-1 py-4 bg-red-600 text-white rounded-[20px] font-bold text-sm shadow-xl shadow-red-100 flex items-center justify-center gap-2`}
                >
                  <XCircle size={20} /> Reject Application
                </button>
              </div>
              <p className="text-center text-[9px] text-slate-400 font-bold uppercase tracking-[0.2em] mt-8">
                Confirming approval will grant therapist system access
                immediately.
              </p>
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
            if (showStatusModal.type === "success")
              navigate("/admin/applications");
          }}
        />
      )}

      {modalType && (
        <DecisionModal
          type={modalType}
          loading={loading}
          onConfirm={handleFinalAction}
          onCancel={() => setModalType(null)}
        />
      )}
    </div>
  );
};

export default VerifyTherapists;
