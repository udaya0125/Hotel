import React, { useEffect, useState } from "react";
import alltours from "../tour.json";
import { useParams } from "react-router-dom";
import Wrapper from "../Components/Wrapper";
import { ChevronLeft, ChevronRight, Grid2X2, X } from "lucide-react";
import DatePicker from "react-date-picker";
import "react-date-picker/dist/DatePicker.css";
import "react-calendar/dist/Calendar.css";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const faqs = [
  {
    question: "What is included in the tour package?",
    answer:
      "Our packages typically include accommodation, meals, transportation, guided tours, and entry fees to major attractions. Check the specific tour for details.",
  },
  {
    question: "Do I need travel insurance?",
    answer:
      "Yes, we strongly recommend travel insurance for all our customers to cover unexpected medical expenses or trip cancellations.",
  },
  {
    question: "Can I customize the itinerary?",
    answer:
      "Yes, we offer custom packages tailored to your needs. Contact our support team for a personalized itinerary.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "Cancellations made 7 days prior to departure are eligible for a full refund. Less than 7 days may incur a partial charge. Terms vary by package.",
  },
  {
    question: "Is there a group discount?",
    answer:
      "Yes! We offer special discounts for groups of 5 or more. Please reach out for a custom quote.",
  },
];

const TourPackageDetails = () => {
  const [openGallery, setOpenGallery] = useState(false);
  const { tours } = useParams();
  const tourdet = alltours.find((tour) => tour.slug === tours);
  const [openIndex, setOpenIndex] = useState(null);
  const [checkIn, setCheckIn] = useState(null);
  const [checkOut, setCheckOut] = useState(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    children: 0,
    adults: 1,
    privateVehicle: false,
    specialMeals: false,
  });
  const [errors, setErrors] = useState({});
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Auto-slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === tourdet.images.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000); // 3 seconds

    return () => clearInterval(interval); // cleanup
  }, [tourdet.images.length]);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
   // end of slide
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10,15}$/.test(formData.phone)) {
      newErrors.phone = "Phone number is invalid";
    }

    if (!checkIn) {
      newErrors.checkIn = "Check-in date is required";
    }

    if (!checkOut) {
      newErrors.checkOut = "Check-out date is required";
    } else if (checkIn && checkOut < checkIn) {
      newErrors.checkOut = "Check-out must be after check-in";
    }

    if (formData.adults < 1) {
      newErrors.adults = "At least one adult is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const resetForm = () => {
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      children: 0,
      adults: 1,
      privateVehicle: false,
      specialMeals: false,
    });
    setCheckIn(null);
    setCheckOut(null);
    setErrors({});
  };

  const handleBooking = () => {
    if (!validateForm()) {
      toast.error("Please fill all required fields", { autoClose: 3000 });
      return;
    }

    toast.info("Booking Pending...", { autoClose: 2000 });

    setTimeout(() => {
      toast.success("Booking Confirmed!");
      resetForm();
    }, 2000);
  };

  return (
    <Wrapper>
      <div className="px-10 mt-25">
        <div className="">
          <div
            className="relative -mx-28 h-[300px] md:h-[400px] lg:h-[550px] bg-cover bg-center flex items-center justify-center [clip-path:polygon(100%_0,100%_100%,50%_87%,0_100%,0_0)]"
            style={{
              backgroundImage:
                "url('https://images.pexels.com/photos/3201763/pexels-photo-3201763.jpeg')",
            }}>
            <div className="absolute inset-0 bg-black/30 backdrop-blur-sm md:backdrop-blur-lg" />
            <div className="relative space-y-4 md:space-y-6 text-white text-center px-4">
              <h2 className="text-4xl md:text-5xl lg:text-7xl font-semibold drop-shadow-md">
                Tours Details
              </h2>
              <div className="text-xl md:text-2xl lg:text-3xl uppercase">
                <button className="cursor-pointer uppercase">home</button>
                <span className="px-2">/</span>
                Tours
              </div>
            </div>
          </div>
          <div className="mt-10 space-y-9 px-25">
            <h2 className="text-6xl font-bold">{tourdet.name}</h2>
            <div className="flex gap-6 ">
              <h3 className="text-xl uppercase   bg-red-600 text-white s px-3 py-4 rounded-2xl">
                {tourdet.difficulty}
              </h3>
              <h3 className="text-xl uppercase   bg-[#4ba7fc] text-white s px-3 py-4 rounded-2xl ">
                {tourdet.duration}
              </h3>
            </div>
            <div className="relative">
              {/* Image Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {/* Main large image */}
                <div className="md:col-span-2">
                  <img
                    src={tourdet.images[1]}
                    alt="Main"
                    className="w-full h-64 md:h-[50rem] object-cover rounded-2xl"
                  />
                </div>

                {/* Right column images */}
                <div className="grid grid-cols-1 gap-4">
                  <img
                    src={tourdet.images[0]}
                    alt="Top Right"
                    className="w-full h-[25rem] object-cover rounded-2xl"
                  />
                  <div className="relative">
                    <img
                      src={tourdet.images[2]}
                      alt="Bottom Right"
                      className="w-full h-[24rem] object-cover rounded-2xl"
                    />
                    <span
                      onClick={() => setOpenGallery(true)}
                      className="absolute right-6 top-3/4 font-medium z-10 text-4xl py-4 px-4 flex items-center gap-2 bg-white/90 rounded-full shadow cursor-pointer">
                      <Grid2X2 size={40} />
                      Gallery
                    </span>
                  </div>
                </div>
              </div>

              {/* Popup Gallery Overlay */}
              {openGallery && (
                <div className="fixed inset-0 flex justify-center items-center backdrop-blur-sm bg-opacity-95 z-50 rounded-2xl shadow-lg p-6 transition-all duration-300 overflow-auto">
                  <div className="flex flex-col  w-full  md:w-[1200px]">
                  <div className="flex   justify-between items-center mb-6">
                    <h2 className="text-4xl font-semibold">Gallery</h2>
                    <button
                      onClick={() => setOpenGallery(false)}
                      className="text-3xl p-2 rounded-full hover:bg-gray-200">
                      <X size={32} />
                    </button>
                  </div>

                  {/* Image Slider */}
                  <div className="relative flex justify-center items-center">
                    {/* Left Button */}
                    <button
                      onClick={() =>
                        setCurrentImageIndex((prev) =>
                          prev === 0 ? tourdet.images.length - 1 : prev - 1
                        )
                      }
                      className="absolute left-0 z-10 bg-white/80 p-2 rounded-full hover:bg-gray-200">
                      <ChevronLeft size={32} />
                    </button>

                    {/* Current Image */}
                    <img
                      src={tourdet.images[currentImageIndex]}
                      alt={`Slide ${currentImageIndex}`}
                      className="w-full h-[42rem] object-cover rounded-2xl"
                    />

                    {/* Right Button */}
                    <button
                      onClick={() =>
                        setCurrentImageIndex((prev) =>
                          prev === tourdet.images.length - 1 ? 0 : prev + 1
                        )
                      }
                      className="absolute right-0 z-10 bg-white/80 p-2 rounded-full hover:bg-gray-200">
                      <ChevronRight size={32} />
                    </button>
                  </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className=" px-25 flex flex-col lg:flex-row items-start gap-10">
            <div className="w-[70%] ">
              <div className="bg-gray-200/50 rounded-2xl text-black p-6 space-y-5">
                <div className="divide-y-2 divide-gray-300 space-y-8">
                  {/* Overview */}
                  <div className="space-y-4 pb-5">
                    <h2 className="text-4xl font-semibold">Overview</h2>
                    <p className="text-2xl font-medium">{tourdet.overview}</p>
                  </div>

                  {/* Highlights of Tours */}
                  <div className="space-y-4 pt-5 pb-5">
                    <h2 className="text-4xl font-semibold">
                      Highlights of Tours
                    </h2>
                    <ul className="text-2xl grid grid-cols-1 sm:grid-cols-2 gap-4 list-disc pl-8">
                      {tourdet?.highlights?.map((highlight, index) => (
                        <li key={index}>{highlight}</li>
                      ))}
                    </ul>
                  </div>

                  {/* What's Included */}
                  <div className="space-y-4 pt-5 pb-5">
                    <h2 className="text-4xl font-semibold">What's Included</h2>
                    <ul className="text-2xl grid grid-cols-1 sm:grid-cols-2 gap-4 list-disc pl-8">
                      {tourdet?.whats_included?.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Additional Information */}
                  <div className="space-y-4 pt-5 pb-5">
                    <h2 className="text-4xl font-semibold">
                      Additional Information
                    </h2>
                    <ul className="text-2xl grid grid-cols-1 sm:grid-cols-2 gap-4 list-disc pl-8">
                      {tourdet?.additional_information?.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Cancellation Policy */}
                  <div className="space-y-4 pt-5">
                    <h2 className="text-4xl font-semibold">
                      Cancellation Policy
                    </h2>
                    <ul className="text-2xl grid grid-cols-1 sm:grid-cols-2 gap-4 list-disc pl-8">
                      {tourdet?.cancellation_policy?.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-gray-200/50  rounded-2xl  p-6 space-y-9 mt-10">
                <div className="space-y-4">
                  <h2 className="text-4xl font-semibold">What to Expect</h2>
                  <ul className="space-y-6 ">
                    {tourdet.what_to_expect?.map((item, index) => (
                      <li key={index} className="pt-6">
                        <h3 className="text-2xl font-bold">
                          Day {item.day}: {item.title}
                        </h3>
                        <p className="text-xl mt-2">{item.description}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-gray-100 py-12 px-4 md:px-20 rounded-2xl mt-10">
                <h2 className="text-4xl font-bold text-center mb-10">
                  Frequently Asked Questions
                </h2>
                <div className="max-w-4xl mx-auto space-y-4">
                  {faqs.map((faq, index) => (
                    <div
                      key={index}
                      className="bg-white shadow-md rounded-xl overflow-hidden transition-all duration-300">
                      <button
                        onClick={() => toggleFAQ(index)}
                        className="w-full text-left px-6 py-4 font-medium text-3xl hover:bg-gray-50 flex justify-between items-center">
                        {faq.question}
                        <span>{openIndex === index ? "-" : "+"}</span>
                      </button>
                      {openIndex === index && (
                        <div className="px-6 pb-4 text-xl font-light text-gray-700 transition-all duration-300">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="w-[35%] sticky top-20 p-6 bg-[#f6f5f1] rounded-2xl shadow-md">
              <ToastContainer position="top-center" />
              <h2 className="text-4xl px-8 font-semibold">Booking</h2>
              <div className="px-8 mt-6">
                <form
                  className="space-y-7"
                  onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label htmlFor="firstName" className="text-2xl font-medium">
                      First Name:
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      id="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="Enter your first name"
                      className={`w-full border-2 ${
                        errors.firstName ? "border-red-500" : "border-gray-600"
                      } rounded-2xl py-4 px-4 text-2xl`}
                    />
                    {errors.firstName && (
                      <p className="text-red-500 text-xl mt-1">
                        {errors.firstName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="lastName" className="text-2xl font-medium">
                      Last Name:
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      id="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Enter your last name"
                      className={`w-full border-2 ${
                        errors.lastName ? "border-red-500" : "border-gray-600"
                      } rounded-2xl py-4 px-4 text-2xl`}
                    />
                    {errors.lastName && (
                      <p className="text-red-500 text-xl mt-1">
                        {errors.lastName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="text-2xl font-medium">
                      Email Address:
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your Email"
                      className={`w-full border-2 ${
                        errors.email ? "border-red-500" : "border-gray-600"
                      } rounded-2xl py-4 px-4 text-2xl`}
                    />
                    {errors.email && (
                      <p className="text-red-500 text-xl mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="text-2xl font-medium">
                      Phone:
                    </label>
                    <input
                      type="text"
                      name="phone"
                      id="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                      className={`w-full border-2 ${
                        errors.phone ? "border-red-500" : "border-gray-600"
                      } rounded-2xl py-4 px-4 text-2xl`}
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-xl mt-1">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-row gap-6">
                    <div className="flex flex-col w-full">
                      <label className="text-2xl font-medium mb-1">
                        Check In:
                      </label>
                      <div
                        className={`w-full border-2 ${
                          errors.checkIn ? "border-red-500" : "border-gray-600"
                        } rounded-2xl py-4 px-4 text-2xl`}>
                        <DatePicker
                          onChange={setCheckIn}
                          value={checkIn}
                          className="w-full text-2xl focus:outline-none"
                          clearIcon={null}
                          calendarIcon={null}
                        />
                      </div>
                      {errors.checkIn && (
                        <p className="text-red-500 text-xl mt-1">
                          {errors.checkIn}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col w-full">
                      <label className="text-2xl font-medium mb-1">
                        Checkout:
                      </label>
                      <div
                        className={`w-full border-2 ${
                          errors.checkOut ? "border-red-500" : "border-gray-600"
                        } rounded-2xl py-4 px-4 text-2xl`}>
                        <DatePicker
                          onChange={setCheckOut}
                          value={checkOut}
                          className="w-full text-2xl focus:outline-none"
                          clearIcon={null}
                          calendarIcon={null}
                        />
                      </div>
                      {errors.checkOut && (
                        <p className="text-red-500 text-xl mt-1">
                          {errors.checkOut}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-7 mt-6">
                    <h2 className="text-5xl font-medium">Extra</h2>
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        id="vehical"
                        name="privateVehicle"
                        checked={formData.privateVehicle}
                        onChange={handleChange}
                        className="w-5 h-5 accent-blue-600"
                      />
                      <label htmlFor="vehical" className="text-2xl font-medium">
                        Private Vehicle
                      </label>
                    </div>
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        id="meals"
                        name="specialMeals"
                        checked={formData.specialMeals}
                        onChange={handleChange}
                        className="w-5 h-5 accent-blue-600"
                      />
                      <label htmlFor="meals" className="text-2xl font-medium">
                        Special Meals
                      </label>
                    </div>
                  </div>

                  <div className="flex flex-col space-y-10 mt-10">
                    <div className="flex items-center flex-row">
                      <input
                        type="number"
                        name="children"
                        min={0}
                        max={5}
                        value={formData.children}
                        onChange={handleChange}
                        className="w-20 border border-gray-600 rounded-2xl py-4 px-4 text-2xl"
                      />
                      <label className="text-2xl font-medium px-4 mb-1">
                        Children
                      </label>
                    </div>
                    <div className="flex items-center flex-row">
                      <input
                        type="number"
                        name="adults"
                        min={1}
                        max={10}
                        value={formData.adults}
                        onChange={handleChange}
                        className={`w-20 border ${
                          errors.adults ? "border-red-500" : "border-gray-600"
                        } rounded-2xl py-4 px-4 text-2xl`}
                      />
                      <label className="text-2xl font-medium px-4 mb-1">
                        Adult
                      </label>
                      {errors.adults && (
                        <p className="text-red-500 text-xl ml-2">
                          {errors.adults}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-10 flex gap-4 items-center">
                    <h2 className="text-4xl">Total = </h2>
                    <span className="text-4xl font-bold text-[#02aa91]">
                      {tourdet.price}
                    </span>
                  </div>

                  <div className="flex flex-col gap-4 mt-6">
                    <button
                      onClick={handleBooking}
                      className="w-full bg-[#02aa91] hover:bg-[#018f7a] transition-all duration-300 text-white text-2xl py-4 font-semibold rounded-2xl">
                      Book Now
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

export default TourPackageDetails;
