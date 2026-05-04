import { useState, useMemo, useEffect } from "react";
import { Filter, Search, SlidersHorizontal } from "lucide-react";

import TherapistCard from "../../components/TherapistCard";
import { fetchAllTherapist } from "../../services/customerService";

import { SPECIALTIES } from "../../data/data";
import { useDebounce } from "../../hook/useDebounce";
import toast from "react-hot-toast";

const Catalog = () => {
  // Filters & Pagination State
  const [therapists, setTherapists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  // Existing Filter States
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");
  const [maxPrice, setMaxPrice] = useState(5000);
  const [sortBy, setSortBy] = useState("Recommended");

  const filters = useMemo(
    () => ({
      searchTerm,
      selectedSpecialty,
      maxPrice,
      sortBy,
    }),
    [searchTerm, selectedSpecialty, maxPrice, sortBy],
  );

  const debouncedFilters = useDebounce(filters, 500);

  const maxPriceLimit = 5000;
  const maxPriceMin = 500;

  // useEffect(() => {
  //   const loadData = async () => {
  //     setLoading(true);
  //     try {
  //       const response = await fetchAllTherapist({
  //         page: currentPage,
  //         search: searchTerm,
  //         specialty: selectedSpecialty === "All" ? "" : selectedSpecialty,
  //         maxPrice: maxPrice,
  //         sort: sortBy,
  //       });

  //       // Mapping logic to bridge the gap between backend and frontend
  //       if (response.success) {
  //         const normalizedData = response.data.map((profile) => ({
  //           ...profile,
  //           id: profile._id,
  //           // Extracting user details for easier access in the Card component
  //           firstName: profile.userId?.firstName || "Therapist",
  //           lastName: profile.userId?.lastName || "",
  //           profileUrl: profile.userId?.profileUrl,
  //           email: profile.userId?.email,
  //           // Finding the lowest price among specialties for the "Starting at" display
  //           startingPrice:
  //             profile.specialties?.length > 0
  //               ? Math.min(...profile.specialties.map((s) => s.price))
  //               : 0,
  //         }));

  //         setTherapists(normalizedData);
  //         setTotalPages(response.pagination.pages);
  //         setTotalCount(response.pagination.total);
  //       }
  //     } catch (error) {
  //       console.error("Failed to fetch therapists:", error);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   loadData();
  // }, [currentPage, searchTerm, selectedSpecialty, maxPrice, sortBy]);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const response = await fetchAllTherapist({
          page: currentPage,
          search: debouncedFilters.searchTerm,
          specialty:
            debouncedFilters.selectedSpecialty === "All"
              ? ""
              : debouncedFilters.selectedSpecialty,
          maxPrice: debouncedFilters.maxPrice,
          sort: debouncedFilters.sortBy,
        });

        if (response.success) {
          const normalizedData = response.data.map((profile) => ({
            ...profile,
            id: profile._id,
            firstName: profile.userId?.firstName || "Therapist",
            lastName: profile.userId?.lastName || "",
            profileUrl: profile.userId?.profileUrl,
            email: profile.userId?.email,
            startingPrice:
              profile.specialties?.length > 0
                ? Math.min(...profile.specialties.map((s) => s.price))
                : 0,
          }));

          setTherapists(normalizedData);
          setTotalPages(response.pagination.pages);
          setTotalCount(response.pagination.total);
        }
      } catch (error) {
        console.error("Failed to fetch therapists:", error);
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [currentPage, debouncedFilters]);

  // Reset to page 1 when filters change
  // useEffect(() => {
  //   setCurrentPage(1);
  // }, [searchTerm, selectedSpecialty, maxPrice, sortBy]);

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedFilters]);

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-white border-b border-gray-200 py-10 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-6 tracking-tight">
            Find Your Therapist
          </h1>
          <div className="max-w-2xl mx-auto relative">
            <Search
              className="absolute left-4 top-3.5 text-gray-400"
              size={20}
            />
            <input
              type="text"
              value={searchTerm}
              placeholder="Search by name or location..."
              className="w-full pl-12 pr-4 py-4 bg-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 space-y-8">
          <div>
            <div className="flex items-center gap-2 mb-4 text-gray-900 font-bold uppercase text-[10px] tracking-widest">
              <Filter size={14} />
              Specialty
            </div>
            <div className="flex flex-wrap md:flex-col gap-2">
              {["All", ...SPECIALTIES].map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedSpecialty(s)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium text-left transition ${selectedSpecialty === s ? "bg-teal-600 text-white shadow-lg shadow-teal-100" : "bg-white text-gray-600 hover:bg-teal-50"}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-gray-900 font-bold uppercase text-[10px] tracking-widest">
                <SlidersHorizontal size={14} />
                Max Price
              </div>
              <span className="text-teal-600 font-bold text-sm">
                ₱{maxPrice}
              </span>
            </div>
            <input
              type="range"
              min={maxPriceMin}
              max={maxPriceLimit}
              step="100"
              value={maxPrice}
              onChange={(e) => setMaxPrice(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
            />
            <div className="flex justify-between text-[10px] font-bold text-gray-400 mt-2 uppercase">
              <span>₱{maxPriceMin}</span>
              <span>₱{maxPriceLimit}</span>
            </div>
          </div>
        </aside>

        {/* Results Grid */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-500 text-sm italic">
              {loading
                ? "Refreshing..."
                : `Showing ${therapists.length} of ${totalCount} therapists`}
            </p>

            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400 font-bold uppercase">
                Sort:
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-sm font-bold text-teal-600 outline-none cursor-pointer"
              >
                <option>Recommended</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Highest Rated</option>
                <option>Experience</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 opacity-50">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="h-60 bg-gray-200 rounded-2xl animate-pulse"
                ></div>
              ))}
            </div>
          ) : (
            <>
              {therapists.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                    {therapists.map((therapist) => (
                      <TherapistCard key={therapist.id} therapist={therapist} />
                    ))}
                  </div>

                  <div className="mt-12 flex justify-center items-center gap-2">
                    <button
                      onClick={() =>
                        setCurrentPage((prev) => Math.max(prev - 1, 1))
                      }
                      disabled={currentPage === 1}
                      className="px-4 py-2 border border-gray-200 rounded-xl bg-white text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-teal-50 hover:text-teal-600 transition"
                    >
                      Previous
                    </button>

                    {[...Array(totalPages)].map((_, index) => (
                      <button
                        key={index + 1}
                        onClick={() => setCurrentPage(index + 1)}
                        className={`w-10 h-10 rounded-xl font-bold transition ${
                          currentPage === index + 1
                            ? "bg-teal-600 text-white shadow-lg shadow-teal-100"
                            : "bg-white text-gray-600 border border-gray-100 hover:bg-teal-50"
                        }`}
                      >
                        {index + 1}
                      </button>
                    ))}

                    <button
                      onClick={() =>
                        setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                      }
                      disabled={currentPage === totalPages}
                      className="px-4 py-2 border border-gray-200 rounded-xl bg-white text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-teal-50 hover:text-teal-600 transition"
                    >
                      Next
                    </button>
                  </div>
                </>
              ) : (
                <div className="bg-white rounded-3xl p-20 text-center border-2 border-dashed border-gray-100">
                  <p className="text-gray-400 text-lg mb-4">
                    No match found for your filters.
                  </p>
                  <button
                    onClick={() => {
                      setSearchTerm("");
                      setSelectedSpecialty("All");
                      setMaxPrice(2500);
                      setSortBy("Recommended");
                    }}
                    className="bg-teal-50 text-teal-600 px-6 py-2 rounded-xl font-bold hover:bg-teal-100 transition"
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Catalog;
