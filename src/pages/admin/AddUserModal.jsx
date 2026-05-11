import { useState } from "react";
import toast from "react-hot-toast";
import { createNewUser } from "../../services/adminService";
import { Eye, EyeOff, X } from "lucide-react";
import { validateUserRegistration } from "../../utils/validators";

const AddUserModal = ({ isOpen, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    role: "customer",
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    password: "",
    bio: "",
    experience: 0,
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { isValid, errors } = validateUserRegistration(formData);

    if (!isValid) {
      Object.values(errors).forEach((error) => {
        toast.error(error, { duration: 3000 });
      });
      return;
    }

    try {
      const res = await createNewUser(formData);

      if (res.success) {
        toast.success(res.message || "User added successfully");
        onSuccess();
        onClose();
        setFormData({
          role: "customer",
          firstName: "",
          lastName: "",
          email: "",
          phoneNumber: "",
          password: "",
          bio: "",
          experience: 0,
          specialties: [{ name: "General Practice", price: 700 }],
        });
      }
    } catch (err) {
      toast.error(err?.errors?.[0] || "Failed to create user");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-xl rounded-[32px] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 max-h-[90vh] overflow-scroll">
        <form onSubmit={handleSubmit} className="p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              Add New User
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="p-2 hover:bg-slate-100 rounded-full transition"
            >
              <X size={20} />
            </button>
          </div>

          <div className="space-y-4">
            {/* Role Selection */}
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
                Account Role
              </label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full mt-1 p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl font-bold text-slate-700 outline-none focus:border-indigo-500 transition"
              >
                <option value="customer">Customer</option>
                <option value="therapist">Therapist</option>
                <option value="admin">Admin (Internal)</option>
              </select>
            </div>

            {/* Basic Info Fields */}
            <div className="grid grid-cols-2 gap-4">
              <InputField
                label="First Name"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
              />
              <InputField
                label="Last Name"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
              />
            </div>

            <InputField
              label="Email Address"
              name="email"
              type="text"
              value={formData.email}
              onChange={handleChange}
            />
            <InputField
              label="Phone (09xxxxxxxxx)"
              name="phoneNumber"
              maxLength={11}
              value={formData.phoneNumber}
              onChange={handleChange}
            />
            <InputField
              label="Initial Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
            />

            {/* Therapist Specific Fields */}
            {formData.role === "therapist" && (
              <div className="pt-4 mt-4 border-t border-slate-100 space-y-4 animate-in slide-in-from-top-2">
                <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">
                  Therapist Profile Details
                </p>
                <InputField
                  label="Years of Experience"
                  name="experience"
                  type="number"
                  value={formData.experience}
                  onChange={handleChange}
                />
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
                    Short Bio
                  </label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    className="w-full mt-1 p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-sm outline-none focus:border-indigo-500 transition h-24"
                    placeholder="Describe their professional background..."
                  />
                </div>
                <p className="text-[10px] text-slate-400 italic">
                  * Specialties default to General Practice (₱700)
                </p>
              </div>
            )}
          </div>

          <div className="flex gap-3 mt-10">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-4 font-bold text-slate-500 hover:bg-slate-50 rounded-2xl transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-4 bg-indigo-600 text-white font-bold rounded-2xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition"
            >
              Create User
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Reusable Input Sub-component
const InputField = ({ label, type, ...props }) => {
  const [showPassword, setShowPassword] = useState(false);
  return type === "password" ? (
    <div className="space-y-1">
      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">
        {label}
      </label>
      <div className="relative">
        {/* Input */}
        <input
          type={showPassword ? "text" : "password"}
          {...props}
          className="w-full pr-12 p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-sm font-bold text-slate-700 outline-none focus:border-indigo-500 transition"
        />

        {/* Eye Icon */}
        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
        >
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  ) : (
    <div>
      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
        {label}
      </label>
      <input
        {...props}
        className="w-full mt-1 p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-sm font-bold text-slate-700 outline-none focus:border-indigo-500 transition"
      />
    </div>
  );
};

export default AddUserModal;
