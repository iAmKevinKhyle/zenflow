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
  page = 1,
  role = "therapist",
  sort = "",
  limit = 6,
}) => {
  try {
    const res = await api.get(
      `/users?${role === "all" ? "" : `role=${role}&`}page=${page}${sort.length > 0 ? `&sort=${sort}` : ""}${limit.length > 0 ? `&limit=${limit}` : ""}`,
    );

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

// customerRouter.post("/addresses", addAddress);
// customerRouter.delete("/addresses/:addressId", removeAddress);
// customerRouter.patch("/addresses/:addressId/default", setDefaultAddress);

export const addNewAddress = async ({
    label,
    address,
    coordinates
  }) => {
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