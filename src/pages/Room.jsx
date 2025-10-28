import React, { useState, useMemo } from "react";
import allRooms from "../roomDetails.json";
import Wrapper from "../Components/Wrapper";
import { Link } from "react-router-dom";

const ITEMS_PER_PAGE = 9;

const Room = () => {
  /* ------------------------------ search / filter ------------------------------ */
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");

  const filteredRooms = useMemo(() => {
    return allRooms.filter((r) => {
      const matchesName = r.name.toLowerCase().includes(search.toLowerCase());
      const matchesType =
        type === "All" || r.type?.toLowerCase() === type.toLowerCase();
      return matchesName && matchesType;
    });
  }, [search, type]);

  /* ------------------------------ pagination ----------------------------------- */
  const [page, setPage] = useState(1);
  const pageCount = Math.max(
    1,
    Math.ceil(filteredRooms.length / ITEMS_PER_PAGE)
  );

  // keep page valid if filters shrink the list
  if (page > pageCount) setPage(pageCount);

  const start = (page - 1) * ITEMS_PER_PAGE;
  const paginatedRooms = filteredRooms.slice(start, start + ITEMS_PER_PAGE);

  const jumpTo = (newPage) =>
    setPage(Math.min(Math.max(newPage, 1), pageCount));

  /* ---------------------------------- UI --------------------------------------- */

  const handleTypeChange = (e) => {
    setType(e.target.value);
    jumpTo(1);
  };

  return (
    <Wrapper>
      <div className="bg-gray-100 min-h-screen py-10 px-4 md:px-20">
        <h1 className="text-4xl font-bold mb-10 text-center">All Rooms</h1>

        {/* ---------------- search & type filter ---------------- */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <input
            type="text"
            placeholder="Search rooms..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              jumpTo(1);
            }}
            className="w-full md:w-1/3 p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={type}
            onChange={handleTypeChange}
            className="w-full md:w-1/4 p-3 rounded-xl border">
            <option value="All">All Types</option>
            <option value="Single">Single</option>
            <option value="Double">Double</option>
            <option value="Family">Family</option>
          </select>
        </div>

        {/* ------------------------ grid ------------------------ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {paginatedRooms.length > 0 ? (
            paginatedRooms.map((room) => (
              <div
                key={room.id}
                className="bg-white shadow-lg rounded-2xl overflow-hidden">
                <img
                  src={room.images[0]}
                  alt={room.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h2 className="text-2xl font-semibold mb-2">{room.name}</h2>
                  <p className="text-lg text-gray-600 mb-3">
                    ${room.rate} / night
                  </p>
                  <ul className="text-sm text-gray-500 space-y-1 mb-4">
                    {room.amenities.slice(0, 4).map((feat, idx) => (
                      <li key={idx}>• {feat}</li>
                    ))}
                  </ul>
                  <Link
                    to={`/rooms/details/${room.slug}`}
                    className="shrink-7 px-8 py-3 text-2xl bg-gradient-to-r from-orange-600 to-orange-400 hover:from-orange-500 hover:to-orange-300 shadow-2xl transition-all  font-semibold inline-flex items-center gap-2 mt-10 rounded-2xl">
                    Book Now
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-10">
              <p className="text-xl text-gray-500">
                No rooms found matching your criteria
              </p>
            </div>
          )}
        </div>

        {/* ---------------------- paginator ---------------------- */}
        {pageCount > 1 && (
          <div className="flex flex-wrap justify-center gap-2 mt-10">
            {/* Prev */}
            <button
              onClick={() => jumpTo(page - 1)}
              disabled={page === 1}
              className="px-4 py-2 rounded-lg border disabled:opacity-40">
              Prev
            </button>

            {/* numbered pages (hidden on very small screens) */}
            <div className="hidden sm:flex">
              {Array.from({ length: pageCount }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => jumpTo(p)}
                  className={`mx-1 px-3 py-2 rounded-lg border
                    ${
                      p === page
                        ? "bg-blue-600 text-white"
                        : "hover:bg-blue-100"
                    }`}>
                  {p}
                </button>
              ))}
            </div>

            {/* Next */}
            <button
              onClick={() => jumpTo(page + 1)}
              disabled={page === pageCount}
              className="px-4 py-2 rounded-lg border disabled:opacity-40">
              Next
            </button>
          </div>
        )}
      </div>
    </Wrapper>
  );
};

export default Room;
