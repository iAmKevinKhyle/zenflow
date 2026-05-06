import api from "../api/axios";

export const login = async (email, password, role) => {
  try {
    const response = await api.post("/auth/sign-in", { email, password, role });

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
    const message =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Something went wrong. Please try again.";
    throw new Error(message);
  }
};
