import { MOCK_THERAPISTS, THERAPIST_AVAILABILITY } from "../data/data";

// This simulates your future Node.js / MongoDB endpoint
export const getAllTherapistByParams = async (params) => {
  let { page, limit, specialty, search, maxPrice, sortBy } = params;

  // 1. Simulate network delay (500ms)
  await new Promise((resolve) => setTimeout(resolve, 500));

  // 2. Filter data (This would be your MongoDB .find() query)
  let filtered = MOCK_THERAPISTS.filter((t) => {
    const matchesSearch =
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.location.toLowerCase().includes(search.toLowerCase());
    const matchesSpecialty = specialty === "All" || t.specialty === specialty;
    const matchesPrice = t.price <= maxPrice;
    return matchesSearch && matchesSpecialty && matchesPrice;
  });

  // 3. Sort data (This would be your MongoDB .sort() query)
  if (sortBy === "Price: Low to High")
    filtered.sort((a, b) => a.price - b.price);
  if (sortBy === "Price: High to Low")
    filtered.sort((a, b) => b.price - a.price);
  if (sortBy === "Highest Rated") filtered.sort((a, b) => b.rating - a.rating);
  if (sortBy === "Experience") filtered.sort((a, b) => b.experience - a.experience);

  // 4. Slice data for the specific page
  const start = (page - 1) * limit;
  const paginatedResults = filtered.slice(start, start + limit);

  return {
    data: paginatedResults,
    totalCount: filtered.length,
    totalPages: Math.ceil(filtered.length / limit),
  };
};

export const getTherapistById = async (id) => {
  const therapist = MOCK_THERAPISTS.filter((t) => t.id === parseInt(id));
  const slots = THERAPIST_AVAILABILITY[id];

  if (therapist.length <= 0) {
    return { status: 404 };
  }

  return {
    status: 200,
    data: {
      therapist: therapist[0],
      timeslots: slots,
    },
  };
};
