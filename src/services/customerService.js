import api from "../api/axios";

export const fetchTopTherapist = async () => {
  try {
    const response = await api.get(`/public/top/therapist`);

    console.log(response);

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
