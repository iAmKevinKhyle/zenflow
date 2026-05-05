import React, { useEffect, useState } from "react";
import {
  Search,
  Filter,
  MoreVertical,
  UserMinus,
  Mail,
  MapPin,
  ChevronLeft,
  ChevronRight,
  UserKey,
  User,
  UserCheck,
  UserPlus,
} from "lucide-react";
import DataTable from "../../components/DataTable";
import axios from "axios";
import {
  activateUser,
  fetchUsers,
  suspendUser,
} from "../../services/adminService";
import dayjs from "dayjs";
import UserDetails from "./UserDetails";
import { useNavigate } from "react-router-dom";
import ConfirmModal from "../../components/ConfirmModal";
import StatusModal from "../../components/StatusModal";
import AddUserModal from "./AddUserModal";

const UsersPage = () => {
  const [filterRole, setFilterRole] = useState("all");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showSuspendModal, setShowSuspendModal] = useState(false);
  const [showActivateModal, setShowActivateModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState({});
  const [selectedUserToSuspend, setSelectedUserToSuspend] = useState(null);
  const [selectedUserToActivate, setSelectedUserToActivate] = useState(null);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [pagination, setPagination] = useState({
    total: 1,
    page: 1,
    pages: 1,
    hasNextPage: false,
    hasPrevPage: false,
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    const loadData = async () => {
      const res = await fetchUsers({
        page: pagination.page,
        role: filterRole,
        search: search,
      });

      setUsers(res.data);
      setPagination(res.pagination);
      setLoading(false);
    };

    loadData();
  }, [
    filterRole,
    pagination.page,
    debouncedSearch,
    selectedUserToSuspend,
    selectedUserToActivate,
  ]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  const userColumns = [
    {
      key: "name",
      label: "User Details",
      render: (user) => (
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center text-teal-600 font-bold uppercase">
            {`${user?.firstName?.charAt(0) || "?"}${user?.lastName?.charAt(0) || "?"}`}
          </div>
          <div>
            <p className="font-bold text-gray-900">{`${user?.firstName || "No Name"} ${user?.lastName || ""}`}</p>
            <p className="text-xs text-gray-400 max-w-[175px] truncate">{user.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: "role",
      label: "Role",
      render: (user) => {
        const roleStyles = {
          admin: "bg-red-100 text-red-700",
          therapist: "bg-purple-100 text-purple-700",
          customer: "bg-blue-100 text-blue-700",
        };

        const role = user.role?.toLowerCase();

        return (
          <span
            className={`text-xs font-bold px-2 py-1 rounded capitalize ${
              roleStyles[role] || "bg-gray-100 text-gray-700"
            }`}
          >
            {user.role}
          </span>
        );
      },
    },
    {
      key: "adresss",
      label: "Address",
      width: "400px",
      render: (user) => {
        return user?.addresses[0]?.address || "No Provided Address";
      },
    },
    {
      key: "status",
      label: "Status",
      render: (user) => {
        const statusStyles = {
          active: "bg-green-100 text-green-700",
          suspended: "bg-orange-100 text-orange-700",
          pending_verification: "bg-blue-100 text-blue-700",
          rejected: "bg-red-100 text-red-700",
        };

        const status = user.status?.toLowerCase();

        return (
          <span
            className={`text-xs font-bold px-2 py-1 rounded capitalize ${
              statusStyles[status] || "bg-gray-100 text-gray-700"
            }`}
          >
            {user.status === "pending_verification"
              ? "pending verification"
              : user.status}
          </span>
        );
      },
    },
    {
      key: "joined",
      label: "Joined",
      render: (user) => {
        const formatted = dayjs(user?.createdAt)?.format("MMM D, YYYY");

        return formatted;
      },
    },
    {
      key: "actions",
      label: "Actions",
      maxWidth: "350px",
      render: (user) => (
        <>
          {user.role !== "admin" ? (
            <div className="flex justify-center gap-2">
              {/* View Profile */}
              <button
                onClick={() => handleViewUser(user._id)}
                className="flex uppercase gap-1 cursor-pointer p-2 text-cyan-600 bg-cyan-100 hover:scale-100 scale-90 rounded-lg transition"
                title="View Profile"
              >
                <User size={18} /> <span className="text-xs">View profile</span>
              </button>

              {/* Suspend User */}
              {user.status === "active" && (
                <button
                  onClick={() => handleSuspendUser(user._id, user.firstName)}
                  className="flex uppercase gap-1 cursor-pointer p-2 text-red-600 bg-red-100 hover:scale-100 scale-90 rounded-lg transition"
                  title="Suspend User"
                >
                  <UserMinus size={18} />{" "}
                  <span className="text-xs">suspend user</span>
                </button>
              )}

              {user.status === "pending_verification" && (
                <button
                  onClick={() => handleVerification(user._id)}
                  className="flex uppercase gap-1 cursor-pointer p-2 text-orange-600 bg-orange-100 hover:scale-100 scale-90 rounded-lg transition"
                  title="Suspend User"
                >
                  <UserCheck size={18} />{" "}
                  <span className="text-xs">Verify</span>
                </button>
              )}

              {/* Activate User */}
              {user.status === "suspended" && (
                <button
                  onClick={() => handleActivateUser(user._id, user.firstName)}
                  className="flex uppercase gap-1 cursor-pointer p-2 text-green-600 bg-green-100 hover:scale-100 scale-90 rounded-lg transition"
                  title="Suspend User"
                >
                  <UserKey size={18} />{" "}
                  <span className="text-xs">activate user</span>
                </button>
              )}
            </div>
          ) : (
            <div className="flex justify-center gap-2">
              <button
                onClick={() => handleViewUser(user._id)}
                className="flex uppercase gap-1 cursor-pointer p-2 text-cyan-600 bg-cyan-100 hover:scale-100 scale-90 rounded-lg transition"
                title="View Profile"
              >
                <User size={18} /> <span className="text-xs">View profile</span>
              </button>
            </div>
          )}
        </>
      ),
    },
  ];

  const handleViewUser = (id) => {
    navigate(`/admin/${id}/details`);
  };

  const handleSuspendUser = (id, name = "Unknown User") => {
    setSelectedUserToSuspend({ id, name });
    setShowSuspendModal(true);
  };

  const handleActivateUser = (id, name = "Unknown User") => {
    setSelectedUserToActivate({ id, name });
    setShowActivateModal(true);
  };

  const handleVerification = (id) => {
    navigate(`/admin/verify/${id}`);
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header & Controls */}
        <div className="flex flex-col gap-8 mb-10">
          {/* Top Row: Title and Add Button */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl font-black text-gray-900 tracking-tight">
                User Management
              </h1>
              <p className="text-gray-500 font-medium">
                View and manage all registered accounts on the platform.
              </p>
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-teal-600 text-white rounded-2xl font-bold shadow-lg shadow-teal-100 hover:bg-teal-700 transition"
            >
              <UserPlus size={20} />
              <span>Add New User</span>
            </button>
          </div>

          {/* Bottom Row: Search and Filters */}
          <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search by name or email"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-teal-500 transition shadow-sm"
              />
            </div>

            {/* Role Filters */}
            <div className="flex overflow-x-auto no-scrollbar bg-white p-1 rounded-2xl border border-gray-200 shadow-sm">
              {["all", "admin", "customer", "therapist"].map((role) => (
                <button
                  key={role}
                  onClick={() => setFilterRole(role)}
                  className={`flex-1 sm:flex-none px-6 py-2 rounded-xl text-xs font-bold transition-all capitalize whitespace-nowrap ${
                    filterRole === role
                      ? "bg-teal-600 text-white shadow-md"
                      : "text-gray-500 hover:bg-gray-50"
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Users Table Card */}
        <DataTable
          columns={userColumns}
          data={users}
          pagination={pagination}
          onPageChange={(page) => {
            setPagination((prev) => ({ ...prev, page }));
          }}
          loading={loading}
        />
      </div>

      {showSuspendModal && (
        <ConfirmModal
          title="suspend account"
          message="Are you sure you want to suspend this account?"
          confirmText="Yes"
          cancelText="Cancel"
          loading={loading}
          onCancel={() => {
            setSelectedUserToSuspend(null);
            setShowSuspendModal(false);
          }}
          onConfirm={async () => {
            const res = await suspendUser(selectedUserToSuspend.id);

            setShowSuccess(res);
            setSelectedUserToSuspend(null);
            setShowSuspendModal(false);
          }}
          variant="primary"
        />
      )}

      {showActivateModal && (
        <ConfirmModal
          title="activate account"
          message="Are you sure you want to activate this account?"
          confirmText="Yes"
          cancelText="Cancel"
          loading={loading}
          onCancel={() => {
            setSelectedUserToActivate(null);
            setShowActivateModal(false);
          }}
          onConfirm={async () => {
            const res = await activateUser(selectedUserToActivate.id);

            setShowSuccess(res);
            setSelectedUserToActivate(null);
            setShowActivateModal(false);
          }}
          variant="primary"
        />
      )}

      {showSuccess.success && (
        <StatusModal
          type={showSuccess.success ? "success" : "warning"}
          title="Action Completed"
          message={showSuccess.message}
          buttonText="Close"
          onClose={() => setShowSuccess({})}
        />
      )}

      <AddUserModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={async () => {
          await fetchUsers({
            page: pagination.page,
            role: filterRole,
            search: search,
          });
        }}
      />
    </div>
  );
};

export default UsersPage;
