import React, { useEffect, useState } from "react";

const Hero = () => {
  const master = [
    {
      id: "1",
      img: "../image1.png",
    },
    {
      id: "2",
      img: "../image2.png",
    },
    {
      id: "3",
      img: "../image3.png",
    },
    {
      id: "4",
      img: "/image4.png",
    },
    {
      id: "5",
      img: "../image5.png",
    },
  ];

  const [images, setImages] = useState(master);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div id="home" className="md:-mx-8 md:mt-35 mt-30 ">
      {/* Heading block */}
      <div className="flex flex-col items-center space-y-2 text-center">
        <h2 className="font-semibold text-2xl">Discover a Serene Escape</h2>
        <h1 className="text-5xl font-normal leading-tight">
          <span className="block px-10">Where Nature</span>
          <span>Embraces Luxury</span>
        </h1>
        <h2 className="uppercase text-2xl font-light">Select your Stay</h2>
      </div>

      {/* Mobile view - single image carousel */}
      <div className="md:hidden mt-6 sm:mt-8">
        <div className="w-full h-64 transition-opacity duration-500 overflow-hidden">
          <div 
            className="flex transition-transform duration-500"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {images.map((item) => (
              <div key={item.id} className="w-full flex-shrink-0">
                <img
                  src={item.img}
                  alt={`Nature ${item.id}`}
                  className="w-full h-full object-cover rounded-lg"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop view - grid layout */}
      <div className="hidden md:grid gap-4 md:gap-10 mt-6 sm:mt-8 md:mt-10 grid-cols-1 md:grid-cols-[1fr_2fr_1fr]">
        {images.slice(0, 3).map((item) => (
          <div 
            key={item.id} 
            className="w-full h-64 md:h-96 transition-opacity duration-500"
          >
            <img
              src={item.img}
              alt={`Nature ${item.id}`}
              className="w-full h-full object-cover rounded-lg"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hero;