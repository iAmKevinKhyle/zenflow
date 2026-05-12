import api from "../api/axios";

export const registerTherapist = async (therapistData) => {
  try {
    const payload = {
      ...therapistData,
      role: "therapist",
      experience: Number(therapistData.experience), // Ensure it's a number
    };

    const response = await api.post("/auth/sign-up", payload);
    return response.data;
  } catch (error) {
    // Check if the server responded with a 400/500 error
    if (error.response && error.response.data) {
      // Throw the actual data object so the component can access .errors
      throw error.response.data;
    }
    // Fallback for network/timeout errors
    throw { message: "Connection lost. Please try again." };
  }
};

export const getTherapistProfile = async () => {
  try {
    const response = await api.get("/therapist/profile");

    return response.data; // Expecting { success: true, data: { firstName, bio, ... } }
  } catch (error) {
    throw error.response?.data || { message: "Failed to load profile" };
  }
};

export const updateTherapistProfile = async (profileData) => {
  try {
    const response = await api.patch("/therapist/profile", profileData);

    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Failed to update profile" };
  }
};

export const getDashboardStats = async () => {
  try {
    const response = await api.get("/therapist/stats");

    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Failed to get stats" };
  }
};

export const getAllAppointments = async () => {
  try {
    const response = await api.get("/therapist/bookings/upcoming");
    return response.data; // { success: true, data: [...] }
  } catch (error) {
    throw error.response?.data || { message: "Failed to fetch bookings" };
  }
};

export const updateBookingStatus = async (bookingId, status) => {
  try {
    const response = await api.patch(
      `/therapist/bookings/${bookingId}/${status}`,
    );
    console.log(response);

    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Failed to update booking" };
  }
};

export const toggleOnlineStatus = async (isOnline) => {
  try {
    const response = await api.patch("/therapist/profile", {
      isAcceptingBookings: isOnline,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Failed to update status" };
  }
};

export const requestWithdrawal = async (withdrawalData) => {
  try {
    const response = await api.post("/therapist/withdraw", withdrawalData);

    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Failed" };
  }
};

export const getTherapistTransactions = async () => {
  try {
    const response = await api.get("/therapist/transactions");
    return response.data; // { success: true, data: [...] }
  } catch (error) {
    throw error.response?.data || { message: "Failed" };
  }
};

export const getSchedule = async (start, end) => {
  try {
    const response = await api.get(`/schedule?start=${start}&end=${end}`);

    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Failed" };
  }
};

export const addPersonalBlock = async (blockData) => {
  const response = await api.post("/schedule/block", {
    ...blockData,
    type: "personal_block",
  });

  return response.data;
};

export const removeBlock = async (blockId) => {
  const response = await api.delete(`/schedule/${blockId}`);
  return response.data;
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

export const handleBooking = async (id, endpoint) => {
  try {
    const response = await api.patch(`/customer/bookings/${id}/${endpoint}`);

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const uploadOrUpdateDocuments = async (endpoint, data, headers) => {
  try {
    const response = await api.post(endpoint, data, headers);

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const addNewAddress = async ({ label, address, coordinates }) => {
  try {
    const response = await api.post(`/users/addresses`, {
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
    const response = await api.patch(`/users/addresses/${id}/default`);

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const removeAddress = async (id) => {
  try {
    const response = await api.delete(`/users/addresses/${id}`);

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
