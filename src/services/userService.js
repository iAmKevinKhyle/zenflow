import api from "../api/axios";

export const fetchUsers = async (page = 1, role = "all", search = "") => {
  const res = await api.get(
    `/users?${role === "all" ? "" : `role=${role}&`}page=${page}${search.length > 0 ? `&search=${search}` : ""}`,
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

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));