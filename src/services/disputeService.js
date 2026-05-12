import api from "../api/axios";

export const reportBooking = async (id, data) => {
  try {
    const response = await api.post(`/disputes/${id}`, data);

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const counterDispute = async (id, data) => {
  try {
    const response = await api.put(`/disputes/${id}/counter`, data);

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getDispute = async (id) => {
  try {
    const response = await api.get(`/disputes/${id}`);

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getAllDispute = async (status) => {
  try {
    const response = await api.get(`/disputes?status=${status}`);

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const resloveDispute = async (id, data) => {
  try {
    const response = await api.post(`/admin/disputes/${id}/resolve`, data);

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
