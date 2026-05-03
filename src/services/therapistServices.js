import api from "../api/axios";

export const registerTherapist = async (therapistData) => {
  try {
    const payload = {
      ...therapistData,
      role: "therapist",
      phoneNumber: "0" + therapistData.phoneNumber,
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
    const response = await api.get('/therapist/profile');

    return response.data; // Expecting { success: true, data: { firstName, bio, ... } }
  } catch (error) {
    throw error.response?.data || { message: "Failed to load profile" };
  }
};

export const updateTherapistProfile = async (profileData) => {
  try {
    const response = await api.patch('/therapist/profile', profileData);

    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Failed to update profile" };
  }
};

export const getAllTherapistByParams = () => {};
export const getTherapistById = () => {};
