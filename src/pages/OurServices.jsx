import React from "react";
import Wrapper from "../Components/Wrapper";
import * as icons from 'lucide-react';
import allservices from "../services.json";

const OurServices = () => {
  
  return (
    <Wrapper>
      <div className="mt-25">
        <div className="bg-gray-50  py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h1 className="text-7xl font-extrabold text-gray-900 mb-4">
              Our Services
            </h1>
            <p className="text-2xl text-gray-700">
              We offer a range of exceptional services to make your stay
              comfortable and memorable.
            </p>
          </div>
          <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-3 sm:grid-cols-2 grid-cols-1">
            {allservices.map((service, idx) => {
              const IconComponent = icons[service.icon];
              return(
              <div
                key={idx}
                className="bg-white rounded-2xl shadow hover:shadow-xl transition-shadow p-8 flex flex-col items-center text-center">
                <IconComponent size={40} className="text-blue-600" />
                <h2 className="text-3xl font-semibold text-gray-900 mt-4 mb-2">
                  {service.title}
                </h2>
                <p className="text-gray-600 text-xl">{service.description}</p>
              </div>
              )
            })}
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

export default OurServices;
