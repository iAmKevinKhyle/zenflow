import { User } from "lucide-react";
import { useState } from "react";

const UploadModal = ({ isOpen, onClose, onUpload }) => {
  const [previewUrl, setPreviewUrl] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  if (!isOpen) return null;

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file)); // Create local URL for preview
    }
  };

  const handleConfirm = async () => {
    if (!selectedFile) return;
    setIsUploading(true);

    const formData = new FormData();
    formData.append("image", selectedFile);

    try {
      await onUpload(formData);
      onClose();
    } catch (error) {
      console.error("Upload failed", error);
    } finally {
      setIsUploading(false);
      setPreviewUrl(null);
      setSelectedFile(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white p-8 rounded-[2.5rem] max-w-sm w-full shadow-2xl">
        <h3 className="text-xl font-black mb-6">Update Profile Picture</h3>

        <div className="w-48 h-48 mx-auto bg-gray-50 rounded-3xl overflow-hidden border-4 border-gray-100 mb-6 flex items-center justify-center">
          {previewUrl ? (
            <img
              src={previewUrl}
              className="w-full h-full object-cover"
              alt="Preview"
            />
          ) : (
            <User size={64} className="text-gray-200" />
          )}
        </div>

        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
          id="avatar-input"
        />

        <div className="space-y-3">
          <label
            htmlFor="avatar-input"
            className="block w-full text-center py-3 bg-teal-50 text-teal-600 rounded-2xl font-bold cursor-pointer hover:bg-teal-100 transition"
          >
            Select Image
          </label>

          <button
            disabled={!selectedFile || isUploading}
            onClick={handleConfirm}
            className="w-full py-3 bg-gray-900 text-white rounded-2xl font-bold disabled:opacity-50"
          >
            {isUploading ? "Uploading..." : "Save Changes"}
          </button>

          <button
            onClick={onClose}
            className="w-full py-2 text-gray-400 font-bold text-sm"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default UploadModal;
