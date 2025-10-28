import { MoveRight } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();
  return (
    <div id="about" className="w-full">
      <div className="flex justify-center items-center">
        <h2 className="text-2xl md:text-4xl leading-relaxed md:leading-snug text-center">
          <span className="block">Hotel Mount View is a serene retreat</span>
          <span className="block">in the heart of Pokhara, where the</span>
          <span className="block">majestic Annapurna range meets</span>
          <span className="block">warm Nepalese hospitality and</span>
          <span className="block">unparalleled comfort</span>
        </h2>
      </div>

      <div className="mt-10 md:mt-20  mx-auto">
        <h2 className="text-3xl md:text-5xl font-medium">
          Where Mountains Meet Serenity
        </h2>

        <div className="md:flex mt-8 gap-8">
          <div className="md:flex items-start w-full md:w-[60%] gap-6">
            <div className="md:w-1/2 mb-6 md:mb-0">
              <img
                src="../hotel1.png"
                alt="Hotel view 1"
                className="w-full h-80 md:h-[450px] object-cover"
              />
            </div>
            <div className="md:w-1/2">
              <img
                src="../hotel2.png"
                alt="Hotel view 2"
                className="w-full h-80 md:h-[330px] object-cover"
              />
            </div>
          </div>

          <div className="w-full md:w-[40%] mt-8 md:mt-0">
            <h2 className="text-base md:text-lg lg:text-xl font-base leading-relaxed mb-6">
              Situated in the heart of the township of Pokhara, one of the most
              coveted destinations for the globetrotters, Hotel Mount View
              Pokhara is a newly established hotel facilitated with all kinds of
              hospitality services of international standard with local
              touch.This hotel is a close proximity of famous Phewa lake that
              serves as a mirror to the snow-capped majestic Fish
              Tail(Machhapuchhre) and Dhaulagiri Mountains.
            </h2>
            <button
              onClick={() => {
                navigate("/aboutus");
                window.scrollTo(0, 0);
              }}
              className="flex items-center gap-2 text-xl md:text-lg lg:text-2xl font-semibold hover:opacity-80 transition-opacity">
              <span>Discover More</span>
              <MoveRight size={30} className="md:h-6 md:w-6 lg:h-8 lg:w-8" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
