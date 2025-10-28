import { MoveRight } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

const Packages = () => {
  const navigate = useNavigate();

  return (
    <div id="package" className="w-full">
      <div className="flex flex-col gap-4  mx-auto  ">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium">
          Adventure Tours in Pokhara
        </h2>
        <p className="text-lg font-medium">
          Beyond relaxation, we offer guided tours to explore the island's
          hidden gems.
          <br />
          For adventurous souls, we provide surfing lessons suitable for all
          skill levels.
        </p>
        <button
          onClick={() => navigate("/tour")}
          className="shrink-0 uppercase py-3 text-xl md:text-2xl font-medium inline-flex items-center gap-2 hover:gap-4 transition-all"
        >
          Discover More
          <MoveRight size={35} className="md:h-6 md:w-6 lg:h-8 lg:w-8" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-8 gap-6 mt-8  mx-auto">
        {/* Boating Card */}
        <div className="lg:pr-12 md:col-span-1 lg:col-span-2">
          <div className="flex flex-col gap-3 h-full">
            <img
              src="../boating.png"
              alt="Island tour"
              className="w-full h-64 md:h-80 lg:h-[24rem] object-cover rounded-lg"
            />
            <h2 className="uppercase text-lg font-semibold">
              Boating in Fewa Lake
            </h2>
            <p className="text-base">
              Enjoy a serene boating experience on the picturesque Fewa Lake,
              surrounded by stunning mountain views.
            </p>
          </div>
        </div>

        {/* Paragliding Card */}
        <div className="flex flex-col gap-3 md:col-span-1 lg:col-span-3">
          <img
            src="../paragliding.png"
            alt="Paragliding adventure"
            className="w-full h-64 md:h-80 lg:h-[30rem] object-cover rounded-lg"
          />
          <h2 className="uppercase text-lg font-semibold">
            Paragliding in Pokhara
          </h2>
          <p className="text-base">
            Soar above the beautiful landscapes of Pokhara and experience the
            thrill of flying with professional guides.
          </p>
        </div>

        {/* Annapurna Card */}
        <div className="flex flex-col gap-3 md:col-span-1 lg:col-span-3">
          <img
            src="/annapurna.png"
            alt="Annapurna view from Pokhara"
            className="w-full h-64 md:h-80 lg:h-[30rem] object-cover rounded-lg"
          />
          <h2 className="uppercase text-lg font-semibold">
            ANNAPURNA VIEW FROM POKHARA
          </h2>
          <p className="text-base">
            Immerse yourself in the breathtaking views of the Annapurna mountain
            range as seen from the beautiful city of Pokhara, Nepal's premier
            tourist destination.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Packages;