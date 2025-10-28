import { MoveRight } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

const Services = () => {
  const navigate = useNavigate();
  return (
    <div id="services" className="w-full">
      <div className="">
        <h2 className="text-3xl md:text-5xl font-medium">Restaurant</h2>
      </div>
      <div className="grid md:grid-cols-8 grid-cols-1 gap-8 mt-8">
        <div className="lg:pr-20 md:col-span-3">
          <div className="space-y-5">
            <p className="text-base lg:text-lg">
              Experience the finest culinary delights at Hotel Mount View's
              restaurant, where we blend authentic Nepali flavors with
              international cuisine. Enjoy your meal with breathtaking views of
              the Annapurna mountain range
            </p>
            <img
              src="../restaurant1.png"
              alt="Spa treatments"
              className="w-full h-80 md:h-[25rem] object-cover"
            />
            <h2 className="uppercase text-lg font-semibold">
              Lavish breakfast experience
            </h2>
            <p className="text-base">
              Start your day with a lavish breakfast or brunch featuring fresh
              fruits, bread, eggs, local delicacies, and hot beverages.
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-4 md:col-span-3">
          <img
            src="../restaurant2.png"
            alt="Fitness center"
            className="w-full h-80 md:h-[40rem] object-cover"
          />
          <h2 className="uppercase text-lg font-semibold">
            Elegant group dining
          </h2>
          <p className="text-base">
            Enjoy memorable meals at our beautifully set tables, ideal for
            family gatherings or special celebrations with attentive service.
          </p>
        </div>
        <div className="flex flex-col gap-4 md:col-span-2">
          <img
            src="../restaurant3.png"
            alt="Aromatherapy"
            className="w-full h-80 md:h-[30rem] object-cover"
          />
          <h2 className="uppercase text-lg font-semibold">
            Vibrant cocktail bar
          </h2>
          <p className="text-base">
            Unwind in our stylish bar with a range of colorful cocktails,
            mocktails, and premium beverages crafted by expert mixologists.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Services;
