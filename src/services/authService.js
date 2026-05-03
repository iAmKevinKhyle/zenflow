import api from "../api/axios";

export const login = async (email, password) => {
  try {
    const response = await api.post("/auth/sign-in", { email, password });

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
