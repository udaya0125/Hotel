import React, { useState } from "react";
import alltours from "../tour.json"; // ✅ your JSON file
import Wrapper from "../Components/Wrapper";
import { Link } from "react-router-dom";

const ITEMS_PER_PAGE = 9;

const TourDetails = () => {
  const [tours, setTours] = useState(alltours);
  const [searchterm, setSearchTerm] = useState("");
  // const tours = alltours; // If you later fetch from an API, replace this line with state + useEffect.
  const [currentPage, setCurrentPage] = useState(1);
  const [dayFiltervalue, setDayFilterValue] = useState("");
  const handleSearhChange = (e) => {
    setSearchTerm(e.target.value);
    let filtered = [...alltours];
    filtered = alltours.filter((items) =>
      items.name.toLowerCase().includes(e.target.value.toLowerCase())
    );
    setTours(filtered);
  };
  const handleChange = (e) => {
    setDayFilterValue(e.target.value);
    // const ourTours=[...tours]
    // console.log(ourTours)
    console.log(dayFiltervalue);
    let filtered = [...alltours];
    if (e.target.value === "1") {
      // setTours(alltours)
      filtered = alltours.filter((items) => items.day === 1);
      // console.log(filtered)
      // setTours( filtered)
    } else if (e.target.value === "2-5") {
      // setTours(alltours)
      filtered = alltours.filter((items) => items.day > 1 && items.day <= 5);
    } else if (e.target.value === "6+") {
      filtered = alltours.filter((items) => items.day > 5);
    }

    setTours(filtered);

    console.log(tours);
  };
  console.log(dayFiltervalue);

  // --- Pagination helpers --------------------------------------------------
  const totalPages = Math.ceil(tours.length / ITEMS_PER_PAGE);
  const indexOfLastItem = currentPage * ITEMS_PER_PAGE;
  const indexOfFirstItem = indexOfLastItem - ITEMS_PER_PAGE;
  const currentTours = tours.slice(indexOfFirstItem, indexOfLastItem);

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    // Optional: scroll up to the top of the list whenever page changes
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Dynamically create an array of page numbers [1, 2, 3, ...]
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);
  console.log(currentTours);
  return (
    <Wrapper>
      <div className="mt-25 px-10">
        <div className="bg-[#f7f7f7] min-h-screen py-10 px-4  md:px-20">
          {/* Page Title */}
          <h1 className="text-4xl font-bold mb-10 text-center">
            All Tour Packages
          </h1>

          {/* Search & Filters (wire these up later if you wish) */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
            <input
              type="text"
              onChange={handleSearhChange}
              value={searchterm}
              placeholder="Search tours..."
              className="w-full md:w-1/3 p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select
              value={dayFiltervalue}
              onChange={handleChange}
              className="w-full md:w-1/4 p-3 rounded-xl border">
              <option value="">All Durations</option>
              <option value="1">1 Day</option>
              <option value="2-5">2-5 Days</option>
              <option value="6+">6+ Days</option>
            </select>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentTours.map((tour) => (
              <div
                key={tour.id}
                className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img
                  src={tour.images[0]}
                  alt={tour.name}
                  className="w-full h-56 object-cover"
                />
                <div className="p-6 space-y-2">
                  <h2 className="text-2xl font-semibold">{tour.name}</h2>
                  <p className="text-lg text-gray-600">
                    {tour.price} • {tour.duration}
                  </p>
                  <ul className="text-sm text-gray-500 space-y-1 mt-2">
                    {tour.highlights.map((item, idx) => (
                      <li key={idx}>• {item}</li>
                    ))}
                  </ul>
                  <Link
                    to={`/tour/${tour.slug}`}
                    className="shrink-0 px-8 py-3 bg-gradient-to-r from-orange-600 to-orange-400 hover:from-orange-500 hover:to-orange-300 shadow-2xl transition-all  font-semibold inline-flex items-center gap-2 mt-10 rounded-2xl">
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex justify-center mt-12">
              <nav
                className="inline-flex rounded-lg shadow-sm"
                aria-label="Pagination">
                {/* Previous button */}
                <button
                  onClick={() => goToPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`px-4 py-2 rounded-l-lg border border-gray-300 bg-white hover:bg-gray-100 md:px-6 disabled:opacity-50 disabled:cursor-not-allowed`}>
                  Prev
                </button>

                {/* Page numbers (hidden on small screens) */}
                <div className="hidden md:flex">
                  {pageNumbers.map((num) => (
                    <button
                      key={num}
                      onClick={() => goToPage(num)}
                      className={`px-4 py-2 border-t border-b border-gray-300 bg-white hover:bg-gray-100 md:px-6 ${
                        num === currentPage ? "text-white bg-blue-600" : ""
                      }`}>
                      {num}
                    </button>
                  ))}
                </div>

                {/* Next button */}
                <button
                  onClick={() => goToPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`px-4 py-2 rounded-r-lg border border-gray-300 bg-white hover:bg-gray-100 md:px-6 disabled:opacity-50 disabled:cursor-not-allowed`}>
                  Next
                </button>
              </nav>
            </div>
          )}
        </div>
      </div>
    </Wrapper>
  );
};

export default TourDetails;
