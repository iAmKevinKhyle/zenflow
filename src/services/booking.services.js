import { MOCK_BOOKINGS } from "../data/data";

export const getBookingById = (id) => {
  const booking = MOCK_BOOKINGS.filter((b) => b.id === id);

  if (booking.length <= 0) {
    return {
      status: 404,
    };
  }

  return {
    status: 200,
    data: booking[0],
  };
};
