import React from "react";
import Wrapper from "../Components/Wrapper";
import { Dot } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import allRooms from "../roomDetails.json";

const RoomsDet = () => {
  const features = [
    "Free high-speed Wi-Fi",
    "Air conditioning and heating",
    "Private attached bathroom with hot/cold shower",
    "Flat-screen TV with cable channels",
    "Room service available",
    "Complimentary bottled water and tea/coffee setup",
  ];

  const { room } = useParams();
  const detailsroom = allRooms.find((rooms) => rooms.slug === room);
  const navigate = useNavigate();
  console.log(allRooms);
  console.log(detailsroom)
  console.log(room)

  return (
    <Wrapper>
      <div className="mt-25">
        <div>
          {/* Hero Section */}
          <div
            className="relative w-full h-[300px] md:h-[400px] lg:h-[550px] bg-cover bg-center flex items-center justify-center"
            style={{
              backgroundImage:
                "url('https://images.pexels.com/photos/3201763/pexels-photo-3201763.jpeg')",
            }}>
            <div className="absolute inset-0 bg-black/30 backdrop-blur-sm md:backdrop-blur-lg" />
            <div className="relative space-y-4 md:space-y-6 text-white text-center px-4">
              <h2 className="text-4xl md:text-5xl lg:text-7xl font-semibold drop-shadow-md">
                {detailsroom.name}
              </h2>
              <div className="text-xl md:text-2xl lg:text-3xl uppercase">
                <button
                  onClick={() => navigate("/")}
                  className="cursor-pointer uppercase hover:underline">
                  Home
                </button>
                <span className="px-2">/</span>
                <button
                  onClick={() => navigate("/rooms")}
                  className="cursor-pointer uppercase hover:underline">
                  Rooms
                </button>
                <span className="px-2">/</span>
                {detailsroom.name}
              </div>
            </div>
          </div>

          {/* Room Details Section */}
          <div className="items-start mt-8 md:mt-16 lg:mt-[10rem] gap-6 lg:gap-25">
            <div className="px-4 md:px-8 lg:px-[12rem]">
              <div className="border-2 border-gray-200 grid grid-cols-1 lg:grid-cols-2 rounded-2xl overflow-hidden shadow-lg">
                {/* Room Info */}
                <div className="p-8 space-y-6">
                  <div className="flex justify-between items-center">
                    <h2 className="text-3xl md:text-4xl font-bold">
                      {detailsroom.name}
                    </h2>
                    <span className="text-3xl md:text-4xl">
                      <span className="text-red-500">${detailsroom.rate}/</span>
                      <span>night</span>
                    </span>
                  </div>

                  <div className="text-xl md:text-2xl text-gray-600">
                    <span className="space-x-5">
                      <span>{detailsroom.area} sq.ft</span>
                      <span>|</span>
                      <span>{detailsroom.bed_size} Bed</span>
                      <span>|</span>
                      <span>
                        Up to {detailsroom.guest} Guest
                        {detailsroom.guest > 1 ? "s" : ""}
                      </span>
                    </span>
                  </div>

                  <div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                      Room Features
                    </h2>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-lg md:text-xl font-light text-gray-700">
                      {features.map((feat, idx) => (
                        <li key={idx} className="flex items-start">
                          <Dot
                            className="text-red-600 shrink-0 mt-1"
                            size={28}
                          />
                          <span className="ml-2">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to={`/rooms/details/${detailsroom.slug}`}
                    className="text-lg md:text-xl flex justify-center items-center text-white bg-[#ed5b31] hover:bg-[#d14a28] transition-colors w-full md:w-[12rem] py-3 md:py-4 px-2 rounded-xl md:rounded-2xl cursor-pointer">
                    Book Now
                  </Link>
                </div>

                {/* Room Image */}
                <div className="lg:col-span-1 order-first lg:order-last">
                  <img
                    src={detailsroom.images[0]}
                    alt={detailsroom.name}
                    className="w-full h-full object-cover max-h-[500px] lg:max-h-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

export default RoomsDet;
