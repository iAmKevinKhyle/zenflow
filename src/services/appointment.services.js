import { TODAYS_APPOINTMENT } from "../data/data";

export const getAllAppointments = async (id) => {
  const data = TODAYS_APPOINTMENT.filter((a) => a.therapistId === id);

  if (data.length <= 0) {
    return { status: 404 };
  }

  return {
    status: 200,
    data: data
  };
};