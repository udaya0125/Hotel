import { MoveRight } from "lucide-react";
import React, { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import allRooms from "../roomDetails.json";

const Rooms = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const containerRef = useRef(null);
  const navigate = useNavigate();

  // Minimum swipe distance to trigger navigation
  const minSwipeDistance = 50;

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
    setTouchEnd(null); // Reset touchEnd on new touch
  };

  const handleTouchMove = (e) => {
    if (!touchStart) return;
    setTouchEnd(e.targetTouches[0].clientX);
    setIsDragging(true);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      goToNext();
    } else if (isRightSwipe) {
      goToPrev();
    }

    setIsDragging(false);
    setTouchStart(null);
    setTouchEnd(null);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % allRooms.length);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + allRooms.length) % allRooms.length);
  };

  // Auto-advance slides
  useEffect(() => {
    const interval = setInterval(goToNext, 5000);
    return () => clearInterval(interval);
  }, []);

  // Determine visible rooms based on screen size
  const getVisibleRooms = () => {
    if (windowWidth <= 640) { // Mobile
      return [allRooms[currentIndex]];
    } else if (windowWidth <= 1024) { // Tablet
      return [
        allRooms[currentIndex],
        allRooms[(currentIndex + 1) % allRooms.length]
      ];
    } else { // Desktop
      return [
        allRooms[(currentIndex - 1 + allRooms.length) % allRooms.length],
        allRooms[currentIndex],
        allRooms[(currentIndex + 1) % allRooms.length],
      ];
    }
  };

  const visibleRooms = getVisibleRooms();
  const isMobile = windowWidth <= 640;
  const isTablet = windowWidth > 640 && windowWidth <= 1024;

  return (
    <div id="room" className="w-full ">
      <div className="flex flex-col gap-4">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium">
          Accommodation & Rooms
        </h2>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-6 lg:gap-0">
          <p className="text-base md:text-base lg:text-lg ">
            Our hotel offers a wide range of comfortable and spacious Suites &
            Rooms, each designed with modern amenities to ensure a relaxing
            stay.
          </p>

          <button
            onClick={() => navigate("/rooms")}
            className="md:shrink-0 py-2 md:py-3 md:px-6 lg:px-8 text-lg md:text-lg lg:text-xl font-semibold inline-flex items-center  lg:gap-2  transition-all">
            Discover More
            <MoveRight size={24} className="md:h-6 md:w-6 lg:h-8 lg:w-8" />
          </button>
        </div>
      </div>

      <div
        ref={containerRef}
        className={`relative mt-10  mx-auto ${
          isMobile ? "overflow-x-hidden" : 
          isTablet ? "grid grid-cols-2 gap-6" : 
          "grid grid-cols-3 gap-8"
        }`}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}>
        {visibleRooms.map((room, index) => (
          <div
            key={room.slug}
            className={`
              ${isMobile ? "w-full transition-transform duration-300" : ""}
              ${isDragging && isMobile ? "transition-none" : ""}
              ${(isMobile && index === 0) || !isMobile ? "block" : "hidden"}
            `}
            style={{
              transform:
                isMobile && touchEnd
                  ? `translateX(${touchEnd - touchStart}px)`
                  : "translateX(0)",
            }}>
            <Link
              to={`/rooms/${room.slug}`}
              className="overflow-hidden border border-gray-200 rounded-lg block transition-all duration-300 hover:shadow-lg h-full">
              <img
                src={room.images[0]}
                alt={room.name}
                className="w-full h-[20rem] sm:h-[25rem] md:h-[28rem] lg:h-[30rem] object-cover"
                loading="lazy"
              />
              <div className="p-4 space-y-1">
                <div className="flex items-center justify-between">
                  <h3 className="uppercase tracking-wide text-base md:text-lg font-semibold">
                    {room.name}
                  </h3>
                </div>
                <h3 className="text-xl md:text-2xl text-gray-600">
                  {room.area} m², up to {room.guest} guests
                </h3>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Rooms;