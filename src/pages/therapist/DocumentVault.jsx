import {
  FileCheck,
  ShieldCheck,
  UploadCloud,
  Eye,
  CheckCircle,
} from "lucide-react";
import api, { baseURL } from "./../../api/axios";
import { useState } from "react";
import { toast } from "react-hot-toast";
import { openAuthenticatedFile } from "../../utils/fileDownloader";
import { uploadOrUpdateDocuments } from "../../services/therapistServices";

const DocumentVault = ({
  profileData,
  setProfileData,
}) => {
  const [uploading, setUploading] = useState({ id: false, license: false });

  const handleFileUpload = async (e, type) => {
    const file = e.target.files[0];
    if (!file) return;

    // 5MB Limit Check
    if (file.size > 5 * 1024 * 1024) {
      return toast.error("File is too large. Max 5MB allowed.");
    }

    // Type Check
    const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];
    if (!allowedTypes.includes(file.type)) {
      return toast.error("Only JPEGs, PNGs, and PDFs are accepted.");
    }

    // Trigger loading for specific button
    setUploading((prev) => ({ ...prev, [type]: true }));

    const formData = new FormData();
    // Match your Multer field names: 'license' or 'id'
    formData.append(type === "license" ? "license" : "id", file);

    try {
      const endpoint =
        type === "license"
          ? "/therapist/upload-license"
          : "/therapist/upload-id";
      const response = await uploadOrUpdateDocuments(endpoint, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (response.success) {
        // Update local state with the new URL returned from the server
        setProfileData((prev) => ({
          ...prev,
          [type === "license" ? "licenseUrl" : "governmentIdUrl"]:
            type === "license" ? response.data.licenseUrl : response.data.governmentIdUrl,
        }));

        toast.success(`${type === "license" ? "License" : "ID"} uploaded!`);
      }
    } catch (error) {
      toast.error("Upload failed. Please try again.");
    } finally {
      setUploading((prev) => ({ ...prev, [type]: false }));
    }
  };

  return (
    <section className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mt-8">
      <div className="flex items-center gap-3 mb-6">
        <ShieldCheck className="text-teal-600" size={24} />
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-gray-900">
              Verification Vault
            </h2>
            {profileData.isVerified ? (
              <span className="px-2 py-1 bg-green-50 text-green-600 text-[9px] font-black rounded-lg flex items-center gap-1">
                <CheckCircle size={10} /> VERIFIED
              </span>
            ) : (
              <span className="px-2 py-1 bg-amber-50 text-amber-600 text-[9px] font-black rounded-lg">
                PENDING REVIEW
              </span>
            )}
          </div>
          <p className="text-xs text-gray-500 font-medium">
            Your documents are encrypted and stored securely.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* GOVERNMENT ID CARD */}
        <div className="group relative p-6 border-2 border-dashed border-gray-100 rounded-3xl hover:border-teal-200 transition-all bg-gray-50/30">
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-4 text-teal-600">
              {profileData.governmentIdUrl ? (
                <FileCheck size={24} />
              ) : (
                <UploadCloud size={24} />
              )}
            </div>
            <h4 className="text-sm font-black text-gray-900 uppercase tracking-tight">
              Government ID
            </h4>
            <p className="text-[10px] text-gray-400 font-bold mb-4">
              Passport, UMID, or Driver's License
            </p>

            {profileData.governmentIdUrl ? (
              <div>
                <p className="mb-2 p-2 bg-gray-100 text-gray-700 text-xs rounded-2xl truncate">
                  {profileData.governmentIdUrl.split("/").pop()}
                </p>
                <div className="flex gap-2 flex-col sm:flex-row">
                  <button
                    type="button"
                    onClick={() =>
                      openAuthenticatedFile(
                        `${baseURL}/files/document/${profileData.governmentIdUrl.split("/").pop()}`,
                        `document-${profileData.firstName?.toLowerCase() || "therapist"}-${new Date().getTime()}`,
                      )
                    }
                    className="px-4 py-2 bg-teal-600 text-white rounded-xl text-[10px] font-black flex items-center gap-2 hover:bg-teal-700 transition-all"
                  >
                    <Eye size={12} /> DOWNLOAD DOCUMENT
                  </button>

                  <label className="cursor-pointer px-6 py-2 bg-white border border-gray-200 rounded-xl text-[10px] font-black text-gray-600 hover:bg-gray-50 transition-all">
                    {uploading.id ? "UPLOADING..." : "UPDATE"}
                    <input
                      type="file"
                      className="hidden"
                      onChange={(e) => handleFileUpload(e, "id")}
                      accept="image/*,.pdf"
                    />
                  </label>
                </div>
              </div>
            ) : (
              <label className="cursor-pointer px-6 py-2 bg-white border border-gray-200 rounded-xl text-[10px] font-black text-gray-600 hover:bg-gray-50 transition-all">
                {uploading.id ? "UPLOADING..." : "SELECT FILE"}
                <input
                  type="file"
                  className="hidden"
                  onChange={(e) => handleFileUpload(e, "id")}
                  accept="image/*,.pdf"
                />
              </label>
            )}
          </div>
        </div>

        {/* PROFESSIONAL LICENSE CARD */}
        <div className="group relative p-6 border-2 border-dashed border-gray-100 rounded-3xl hover:border-teal-200 transition-all bg-gray-50/30">
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-4 text-teal-600">
              {profileData.licenseUrl ? (
                <FileCheck size={24} />
              ) : (
                <UploadCloud size={24} />
              )}
            </div>
            <h4 className="text-sm font-black text-gray-900 uppercase tracking-tight">
              Massage License
            </h4>
            <p className="text-[10px] text-gray-400 font-bold mb-4">
              NCII or DOH Certification
            </p>

            {profileData.licenseUrl ? (
              <div>
                <p className="mb-2 p-2 bg-gray-100 text-gray-700 text-xs rounded-2xl truncate">
                  {profileData.licenseUrl.split("/").pop()}
                </p>
                <div className="flex gap-2 flex-col sm:flex-row">
                  <button
                    type="button"
                    onClick={() =>
                      openAuthenticatedFile(
                        `${baseURL}/files/document/${profileData.licenseUrl.split("/").pop()}`,
                        `license-${profileData.firstName?.toLowerCase() || "therapist"}-${new Date().getTime()}`,
                      )
                    }
                    className="px-4 py-2 bg-teal-600 text-white rounded-xl text-[10px] font-black flex items-center gap-2 hover:bg-teal-700 transition-all"
                  >
                    <Eye size={12} /> DOWNLOAD DOCUMENT
                  </button>
                  <label className="cursor-pointer px-6 py-2 bg-white border border-gray-200 rounded-xl text-[10px] font-black text-gray-600 hover:bg-gray-50 transition-all">
                    {uploading.license ? "UPLOADING..." : "UPDATE"}
                    <input
                      type="file"
                      className="hidden"
                      onChange={(e) => handleFileUpload(e, "license")}
                      accept="image/*,.pdf"
                    />
                  </label>
                </div>
              </div>
            ) : (
              <label className="cursor-pointer px-6 py-2 bg-white border border-gray-200 rounded-xl text-[10px] font-black text-gray-600 hover:bg-gray-50 transition-all">
                {uploading.license ? "UPLOADING..." : "SELECT FILE"}
                <input
                  type="file"
                  className="hidden"
                  onChange={(e) => handleFileUpload(e, "license")}
                  accept="image/*,.pdf"
                />
              </label>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DocumentVault;
