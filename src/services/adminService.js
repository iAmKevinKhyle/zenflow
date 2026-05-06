import api from "../api/axios";

export const fetchUsers = async ({
  page = 1,
  role = "all",
  search = "",
  status = "",
}) => {
  const res = await api.get(
    `/admin?${role === "all" ? "" : `role=${role}&`}page=${page}${search.length > 0 ? `&search=${search}` : ""}${status.length > 0 ? `&status=${status}` : ""}`,
  );

  return res.data;
};

export const fetchUser = async (id) => {
  const res = await api.get(`/admin/users/${id}`);

  return res.data;
};

export const suspendUser = async (id) => {
  const res = await api.patch(`/admin/users/suspend/${id}`);

  return res.data;
};

export const activateUser = async (id) => {
  const res = await api.patch(`/admin/users/activate/${id}`);

  return res.data;
};

export const verifyTherapist = async (id, decision, notes = "") => {
  try {
    const response = await api.patch(`/admin/verify/${id}`, {
      status: decision,
      adminNotes: notes,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getAllTopUpRequests = async ({ page = 1, status = "" }) => {
  try {
    const response = await api.get(
      `/admin/topup?page=${page}${status ? `&status=${status}` : ""}`,
    );

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getAllPayoutRequests = async ({ page = 1, status = "" }) => {
  try {
    const response = await api.get(
      `/admin/payout?page=${page}${status ? `&status=${status}` : ""}`,
    );

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getTopUpRequest = async (id) => {
  try {
    const response = await api.get(`/admin/topup/${id}`);

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getPayoutRequest = async (id) => {
  try {
    const response = await api.get(`/admin/payout/${id}`);

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const processTopUpRequest = async (id, type) => {
  try {
    const response = await api.patch(`/admin/topup/${id}`, {
      action: type,
    });

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const processPayoutRequest = async (id, body) => {
  try {
    const response = await api.patch(`/admin/payout/${id}`, body);

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getDashboardStats = async (query) => {
  try {
    const response = await api.get(`/admin/stats${query}`);

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const toggleMaintenanceMode = async (isEnabled, message = "") => {
  try {
    const response = await api.patch("/admin/settings/maintenance", {
      maintenanceMode: isEnabled,
      message: message,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const isMaintenanceMode = async () => {
  try {
    const response = await api.get("/maintenance");    

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const createNewUser = async (userData) => {
  try {
    const response = await api.post("/admin/create-user", userData);

    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Network Error" };
  }
};

export const changePassword = async (passwordData) => {
  try {
    const response = await api.patch("/admin/change-password", passwordData);
    
    return response.data;
  } catch (error) {
    // Standardizing the error message for the UI
    const message = error.response?.data?.message || "Something went wrong. Please try again.";
    throw new Error(message);
  }
};