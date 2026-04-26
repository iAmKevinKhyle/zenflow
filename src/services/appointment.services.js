import { TODAYS_APPOINTMENT } from "../data/data";

export const getAllAppointments = async (id) => {
  const data = TODAYS_APPOINTMENT.filter((a) => a.therapistId === id);

  await delay(2000);

  if (data.length <= 0) {
    return { status: 404 };
  }

  return {
    status: 200,
    data: data
  };
};

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));