import api from "../api/axios";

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

export const getTopUpRequest = async (id) => {
  try {
    const response = await api.get(`/admin/topup/${id}`);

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

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
