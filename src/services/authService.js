import api from "../api/axios";

export const login = async (email, password) => {
  try {
    const response = await api.post("/auth/sign-in", { email, password });

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const changePasswordService = async (passwordData) => {
  try {
    const response = await api.patch("/auth/change-password", passwordData);
    return response.data;
  } catch (error) {
    // Standardizing the error message for the UI
    const message = error.response?.data?.message || "Something went wrong. Please try again.";
    throw new Error(message);
  }
};