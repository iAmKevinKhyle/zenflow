import api from "../api/axios";

export const fetchUsers = async ({
  page = 1,
  role = "all",
  search = "",
  status = "",
}) => {
  const res = await api.get(
    `/users?${role === "all" ? "" : `role=${role}&`}page=${page}${search.length > 0 ? `&search=${search}` : ""}${status.length > 0 ? `&status=${status}` : ""}`,
  );

  return res.data;
};

export const fetchUser = async (id) => {
  const res = await api.get(`/users/${id}`);

  return res.data;
};

export const suspendUser = async (id) => {
  const res = await api.patch(`/users/suspend/${id}`);

  return res.data;
};

export const activateUser = async (id) => {
  const res = await api.patch(`/users/activate/${id}`);

  return res.data;
};

export const verifyTherapist = async (id, decision, notes = "") => {
  try {
    const response = await api.patch(`/admin/verify/${id}`, {
      status: decision,
      adminNotes: notes
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
