import React from "react";
import Wrapper from "../Components/Wrapper";
import { CheckCircle } from "lucide-react";

const chooseus = [
  {
    list: [
      "Unmatched Comfort & Cleanliness: Our rooms are designed for your relaxation and maintained to the highest standards.",
      "Friendly & Professional Staff: From check-in to check-out, our dedicated team is here to serve with a smile.",
      "Personalized Tour Packages: Explore the best attractions, local traditions, and natural beauty — all tailored to your interest and schedule.",
      "Central & Convenient Location: Whether you're here for business or leisure, our location puts everything within easy reach.",
      "Great Value for Money: Enjoy top-tier service and facilities without stretching your budget.",
    ],
  },
];
const ourservice = [
  {
    Accommodation: [
      "Comfortable rooms with modern amenities (AC, Wi-Fi, TV, Hot Water)",
      "Daily housekeeping",
      "Room service",
      "Family suites and deluxe options",
    ],
    Dining: [
      "In-house restaurant with local and international cuisine",
      "Complimentary breakfast",
      "Special dietary options on request",
      "Rooftop or garden dining experience",
    ],
    Tours: [
      "Customized tour packages (city tours, cultural heritage, nature treks, etc.)",
      "Group and private tour arrangements",
      "Professional tour guides",
      "Pick-up and drop-off service from hotel to tourist destinations",
    ],
    Transport: [
      "Airport pick-up and drop-off",
      "Local taxi and shuttle service",
      "Vehicle rental (car, bike, jeep for tour purposes)",
    ],
    Guest: [
      "24/7 front desk and concierge",
      "Free high-speed Wi-Fi throughout the property",
      "Luggage storage",
      "Travel desk for ticketing and tour information",
    ],
    Adventure: [
      "Hiking and trekking assistance",
      "Village tours and cultural experiences",
      "Nature photography trips",
      "Adventure sports coordination (rafting, paragliding, etc.)",
    ],
    Relaxation: [
      "Spa and massage",
      "Yoga and meditation area",
      "Garden or lounge area for relaxation",
      "Fully Equipped Gym",
    ],
  },
];

const AboutUs = () => {
  return (
    <Wrapper>
      <div className="mt-24 px-4 md:px-14">
        <div
          className="relative w-full h-[300px] md:h-[400px] lg:h-[560px] bg-cover bg-center flex items-center justify-center [clip-path:polygon(100%_0,100%_100%,50%_87%,0_100%,0_0)]"
          style={{
            backgroundImage:
              "url('https://images.pexels.com/photos/1367272/pexels-photo-1367272.jpeg')",
          }}>
          <div className="absolute inset-0 bg-blue-600/55 backdrop-blur-sm" />
          <div className="relative space-y-4 md:space-y-6 text-white text-center px-4">
            <h2 className="text-4xl uppercase md:text-5xl lg:text-7xl font-bold drop-shadow-md">
              About Us
            </h2>
            <div className="text-lg md:text-xl lg:text-2xl flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-amber-600 px-6 py-3 rounded-xl hover:bg-amber-700 transition font-semibold">
                Contact Us
              </button>
              <button className="bg-blue-700 px-6 py-3 rounded-xl hover:bg-blue-800 transition font-semibold">
                +9822225411654
              </button>
            </div>
          </div>
        </div>

        <div className="px-4 md:px-11 mt-14 grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
              About Our Hotel
            </h2>
            <p className="text-lg md:text-xl leading-relaxed text-gray-700">
              Welcome to our hotel — where luxury meets comfort, and every guest
              is treated like family. Ideally located in the heart of the city,
              our hotel is more than just a place to rest — it’s a destination
              designed for unforgettable experiences.
              <br />
              <br />
              Our beautifully appointed rooms feature modern amenities and all
              the comforts of home. From spotless cleanliness to thoughtful
              details, every corner of our hotel reflects our commitment to
              excellence.
              <br />
              <br />
              What truly sets us apart is our dedication to personalized
              service. Our friendly staff is available 24/7 to meet your needs
              and make your stay seamless and enjoyable.
              <br />
              <br />
              We also offer exclusive tour packages tailored to showcase the
              beauty and culture of the region. Choose us for your next
              adventure and discover comfort, care, and unforgettable moments.
            </p>
          </div>
          <div>
            <img
              src="https://images.pexels.com/photos/70441/pexels-photo-70441.jpeg"
              alt="Hotel"
              className="rounded-2xl shadow-lg w-full h-auto lg:h-[40rem] object-cover"
            />
          </div>
        </div>

        <div className="mt-20 px-4 md:px-11">
          <div className="p-10 bg-gray-600 rounded-2xl shadow-2xl [clip-path:polygon(59%_6%,100%_0,100%_100%,0_100%,0_0)] text-white">
            <div className="divide-y-2 divide-gray-400">
              <div>
                <h3 className="text-4xl font-bold mb-8">Why Choose Us?</h3>
                <ul className="space-y-6">
                  {chooseus[0].list.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-4 text-xl md:text-2xl leading-snug">
                      <CheckCircle className="w-6 h-6 mt-1  text-orange-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-5">
                <h2 className="text-4xl font-bold mb-8">Our Services</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {ourservice.flatMap((our) =>
                    Object.entries(our).map(([category, services], index) => (
                      <div key={index} className="space-y-4">
                        <h4 className="text-2xl font-semibold mb-4">
                          {category}
                        </h4>
                        <ul className="space-y-2 text-lg md:text-xl">
                          {services.map((service, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <CheckCircle className="w-5 h-5 mt-1 text-orange-600" />
                              <span>{service}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

export default AboutUs;
