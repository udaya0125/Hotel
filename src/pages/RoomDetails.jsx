import React, { useState } from "react";
import allRooms from "../roomDetails.json";
import { useNavigate, useParams } from "react-router-dom";
import Wrapper from "../Components/Wrapper";
import { Asterisk, ChevronDown, Dot } from "lucide-react";
import Reservation from "../Components/Reservation";

const RoomDetails = () => {
  const rules = [
    "No smoking inside the room",
    "Check-in: after 2:00pm",
    "Late checkout: additional charge—50% of the room rate",
    "Checkout: before 11:00am",
    "No pets",
    "Identification document is required for hotel registration",
  ];
  

  const { room } = useParams();
  const detailsroom = allRooms.find((rooms) => rooms.slug === room);
  const [mainDisplayImage, setMainDisplayImage] = useState(
    detailsroom.images[0]
  );
  const navigate = useNavigate();
  console.log(RoomDetails.id)
  console.log(RoomDetails)
  console.log(detailsroom.id)

  return (
    <Wrapper>
      <div className="mt-6 md:mt-25">
        <div className="">
          <div
            className="relative w-full h-[300px] md:h-[400px] lg:h-[550px] bg-cover bg-center flex items-center justify-center [clip-path:polygon(100%_0,100%_100%,50%_87%,0_100%,0_0)]"
            style={{
              backgroundImage:
                "url('https://images.pexels.com/photos/3201763/pexels-photo-3201763.jpeg')",
            }}>
            <div className="absolute inset-0 bg-black/30 backdrop-blur-sm md:backdrop-blur-lg" />
            <div className="relative space-y-4 md:space-y-6 text-white text-center px-4">
              <h2 className="text-4xl md:text-5xl lg:text-7xl font-semibold drop-shadow-md">
                Room Details
              </h2>
              <div className="text-xl md:text-2xl lg:text-3xl uppercase">
                <button 
                  onClick={() => navigate("/")}
                  className="cursor-pointer uppercase hover:underline"
                >
                  home
                </button>
                <span className="px-2">/</span>
                Room Details
              </div>
            </div>
          </div>

          <div className="px-4 md:px-8 lg:px-[12rem] flex flex-col lg:flex-row items-start mt-8 md:mt-16 lg:mt-[10rem] gap-6 lg:gap-25">
            <div className="flex flex-col w-full lg:w-[60%] gap-8 md:gap-12 lg:gap-20">
              <img
                src={mainDisplayImage}
                alt={detailsroom.name}
                className="w-full h-auto rounded-xl lg:rounded-2xl"
              />

              <div className="grid grid-cols-4 gap-6">
                {detailsroom.images.slice(1, 5).map((image, index) => (
                  <img
                    key={index}
                    onClick={() => setMainDisplayImage(image)}
                    src={image}
                    alt={`Room view ${index + 1}`}
                    className="w-full h-[175px] col-span-1 rounded-2xl cursor-pointer hover:opacity-90 transition-opacity"
                  />
                ))}
              </div>

              <div className="space-y-7">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">{detailsroom.name}</h2>
                <span className="font-light text-xl md:text-2xl lg:text-3xl">
                  {detailsroom.description}
                </span>
              </div>

              <div className="space-y-4 md:space-y-7 divide-y-2 divide-gray-200">
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold">
                  Amenities
                </h2>
                <ul className="space-y-2 text-lg md:text-xl lg:text-2xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 font-light text-gray-700 pt-4">
                  {detailsroom.amenities.map((amenity, index) => (
                    <li key={index} className="flex items-start py-1">
                      <span className="mr-2 mt-1">*</span>
                      {amenity}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 md:space-y-7 divide-y-2 divide-gray-200">
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold">
                  Rules & Regulations
                </h2>
                <ul className="space-y-2 text-lg md:text-xl lg:text-2xl font-light text-gray-700 pt-4">
                  {rules.map((rule, i) => (
                    <li key={rule + i} className="flex items-start py-1">
                      <span className="mr-2">*</span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 md:space-y-7">
                <div>
                  <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold">
                    Add a Review
                  </h2>
                </div>
                <span className="text-lg md:text-xl lg:text-2xl font-light leading-relaxed">
                  Share your experience with us—tell future guests what you
                  loved and how we can make every stay even better!
                </span>
                <form className="flex flex-col space-y-4 md:space-y-6 mt-2 md:mt-4">
                  <div className="flex flex-col space-y-1 md:space-y-2">
                    <label
                      htmlFor="name"
                      className="text-lg md:text-xl font-medium">
                      Your Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      className="w-full rounded-full bg-[#f7f5f1] border border-gray-300 py-3 md:py-4 lg:py-6 px-4 md:px-5 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                    />
                  </div>
                  <div className="flex flex-col space-y-1 md:space-y-2">
                    <label
                      htmlFor="email"
                      className="text-lg md:text-xl font-medium">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className="w-full rounded-full bg-[#f7f5f1] border border-gray-300 py-3 md:py-4 lg:py-6 px-4 md:px-5 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                    />
                  </div>
                  <div className="flex flex-col space-y-1 md:space-y-2">
                    <label
                      htmlFor="message"
                      className="text-lg md:text-xl font-medium">
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      className="w-full rounded-3xl bg-[#f7f5f1] border border-gray-300 py-3 md:py-4 lg:py-6 px-4 md:px-5 resize-y focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                    />
                  </div>
                  <div className="space-y-1 md:space-y-2">
                    <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold">
                      Rating
                    </h2>
                    <div className="flex gap-1 text-2xl">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span key={star} className="cursor-pointer">⭐</span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="shrink-0 self-start px-8 py-3 text-2xl md:text-4xl bg-gradient-to-r from-orange-600 to-orange-400 hover:from-orange-500 hover:to-orange-300 shadow-2xl transition-all font-semibold inline-flex items-center gap-2 mt-10 rounded-2xl">
                    Submit Review
                  </button>
                </form>
              </div>
            </div>
            <div className="w-full lg:w-[40%] sticky top-4 lg:top-15 right-0 rounded-xl lg:rounded-2xl bg-[#f7f5f1] divide-y-2 divide-gray-400 shadow-lg mt-6 lg:mt-0">
              <Reservation roomid={detailsroom.id}/>
            </div>
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

export default RoomDetails;