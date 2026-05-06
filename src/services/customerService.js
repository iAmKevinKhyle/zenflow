import { data } from "react-router-dom";
import api from "../api/axios";

export const fetchTopTherapist = async () => {
  try {
    const response = await api.get(`/public/top/therapist`);

    return response.data.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const fetchAllTherapist = async ({
  page,
  search,
  specialty,
  maxPrice,
  sort,
}) => {
  try {
    let query = `${search ? `&search=${search}` : ""}`;
    query += `${sort ? `&sort=${sort}` : ""}`;
    query += `${specialty ? `&specialty=${specialty}` : ""}`;
    query += `${maxPrice ? `&maxPrice=${maxPrice}` : ""}`;
    const res = await api.get(`/users/catalog?page=${page}${query}`);

    return res.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const registerUser = async (userData) => {
  try {
    const response = await api.post("/auth/sign-up", userData);

    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Network Error" };
  }
};

export const getMyProfile = async () => {
  try {
    const response = await api.get(`/customer/profile`);

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const updateMyProfile = async ({
  firstName,
  lastName,
  email,
  phoneNumber,
}) => {
  try {
    const response = await api.patch(`/customer/profile`, {
      firstName,
      lastName,
      email,
      phoneNumber,
    });

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const addNewAddress = async ({ label, address, coordinates }) => {
  try {
    const response = await api.post(`/customer/addresses`, {
      label,
      address,
      coordinates,
    });

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const setDefaultAddress = async (id) => {
  try {
    const response = await api.patch(`/customer/addresses/${id}/default`);

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const removeAddress = async (id) => {
  try {
    const response = await api.delete(`/customer/addresses/${id}`);

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getBookingDetails = async (therapistId) => {
  const response = await api.get(`/customer/therapist-details/${therapistId}`);
  return response.data;
};

export const createBooking = async (bookingData) => {
  // bookingData includes: therapistId, service, schedule (date/time), location, totalAmount
  const response = await api.post("/customer/bookings", bookingData);

  return response.data;
};

export const getDashboardOverview = async () => {
  try {
    const response = await api.get("/customer/overview");
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const requestTopUp = async (data) => {  
  try {
    const response = await api.post("/customer/topup", data, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getMyTransactions = async (currentPage, limit) => {
  try {
    const response = await api.get(
      `/customer/transactions?page=${currentPage}&limit=${limit}`,
    );

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getMyBookingHistory = async (currentPage, limit = 8) => {
  try {
    const response = await api.get(
      `/customer/bookings/history?page=${currentPage}&limit=${limit}`,
    );

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const handleBooking = async (id, endpoint) => {
  try {
    const response = await api.patch(`/customer/bookings/${id}/${endpoint}`);

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const upsertReview = async (data) => {
  try {
    const response = await api.post(`/customer/reviews`, data);

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const uploadAvatar = async (formData) => {
  try {
    const response = await api.post("/users/upload-avatar", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Failed" };
  }
};