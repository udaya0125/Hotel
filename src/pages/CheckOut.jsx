import React, { useState, useEffect } from "react";
import allRooms from "../roomDetails.json";
import Select from "react-select";
import Wrapper from "../Components/Wrapper";
// import { useParams } from "react-router-dom";

const CheckOut = () => {

  const countries = [
    { value: 'us', label: 'United States' },
    { value: 'ca', label: 'Canada' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'au', label: 'Australia' },
    { value: 'in', label: 'India' },
    { value: 'jp', label: 'Japan' },
    { value: 'de', label: 'Germany' },
  ];

  const regionsByCountry = {
    us: [
      { value: 'al', label: 'Alabama' },
      { value: 'ak', label: 'Alaska' },
      { value: 'az', label: 'Arizona' },
      { value: 'ca', label: 'California' },
      { value: 'ny', label: 'New York' },
      { value: 'tx', label: 'Texas' },
      { value: 'fl', label: 'Florida' },
    ],
    ca: [
      { value: 'on', label: 'Ontario' },
      { value: 'qc', label: 'Quebec' },
      { value: 'bc', label: 'British Columbia' },
    ],
    uk: [
      { value: 'eng', label: 'England' },
      { value: 'sct', label: 'Scotland' },
      { value: 'wls', label: 'Wales' },
    ],
 
  };

  const cities = [
    { value: "new-york", label: "New York" },
    { value: "los-angeles", label: "Los Angeles" },
    { value: "chicago", label: "Chicago" },
    { value: "houston", label: "Houston" },
    { value: "phoenix", label: "Phoenix" },
    { value: "philadelphia", label: "Philadelphia" },
    { value: "san-antonio", label: "San Antonio" },
  ];
//   const { room } = useParams();
//   const detailsroom = allRooms.find((rooms) => rooms.slug === room);
  

  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [availableRegions, setAvailableRegions] = useState([]);


  useEffect(() => {
    if (selectedCountry) {
      setAvailableRegions(regionsByCountry[selectedCountry.value] || []);
    } else {
      setAvailableRegions([]);
    }
    setSelectedRegion(null); 
  }, [selectedCountry]);

  return (
    <Wrapper>
      <div className="w-full mt-25">
        <div>
          <div
            className="relative w-full h-[300px] md:h-[400px] lg:h-[550px] bg-cover bg-center flex items-center justify-center"
            style={{
              backgroundImage:
                "url('https://images.pexels.com/photos/3201763/pexels-photo-3201763.jpeg')",
            }}
          >
            <div className="absolute inset-0 bg-black/30 backdrop-blur-sm md:backdrop-blur-lg" />
            <div className="relative space-y-4 md:space-y-6 text-white text-center px-4">
              <h2 className="text-4xl md:text-5xl lg:text-7xl font-semibold drop-shadow-md">
                Checkout
              </h2>
              <div className="text-2xl md:text-2xl lg:text-3xl ">
                <button className="cursor-pointer uppercase">home</button>
                <span className="px-2">/</span>
                <button className="cursor-pointer uppercase">Checkout</button>
              </div>
            </div>
          </div>
          <div className="px-4 md:px-8 lg:px-[12rem] flex flex-col lg:flex-row items-start mt-8 md:mt-16 lg:mt-[10rem] gap-6 lg:gap-25">
            <div className="flex flex-col w-full md:w-[60%]">
              <div className="space-y-15">
                <div className="border-2 p-9 space-y-8 border-gray-600 rounded-2xl">
                  <div>
                    <h2 className="text-3xl font-bold">New Customer</h2>
                  </div>
                  <div className="space-y-6">
                    <h2 className="text-3xl font-semibold">Checkout Options</h2>
                    <div className="flex items-center space-x-6">
                      <label className="flex items-center space-x-2 text-2xl font-semibold">
                        <input
                          type="radio"
                          name="accountType"
                          value="register"
                          className="w-5 h-5 accent-[#ed5b31]"
                        />
                        <span>Register Account</span>
                      </label>

                      <label className="flex items-center space-x-2 text-2xl font-semibold">
                        <input
                          type="radio"
                          name="accountType"
                          value="guest"
                          className="w-5 h-5 accent-[#ed5b31]"
                        />
                        <span>Guest Account</span>
                      </label>
                    </div>
                    <p className="text-3xl font-medium text-gray-500">
                      By creating an account you will be able to shop faster, be
                      up to date on an order's status,and keep track of the
                      orders you have previously made.
                    </p>
                  </div>
                  <button className="text-3xl bg-[#ed5b31] px-5 py-4 rounded-2xl shadow-2xl hover:shadow-none text-white hover:bg-white hover:border border-[#ed5b31] hover:text-[#ed5b31]">
                    Continue
                  </button>
                  <div className="space-y-6">
                    <h2 className="text-3xl font-semibold">
                      Returning Customer
                    </h2>

                    <form className="flex flex-col gap-8">
                      <label className="text-2xl font-semibold ">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        placeholder="Enter your email address"
                        className="w-full px-4 text-2xl py-6 border-2 border-gray-600 rounded-2xl"
                      />
                      <label className="text-2xl font-semibold ">
                        Password
                      </label>
                      <input
                        type="password"
                        name="password"
                        placeholder="Enter your password"
                        className="w-full px-4 py-6 text-2xl border-2 border-gray-600 rounded-2xl"
                      />
                    </form>
                  </div>
                  <div className="space-x-6">
                    <button className="text-3xl cursor-pointer bg-[#ed5b31] px-5 py-4 rounded-2xl shadow-2xl hover:shadow-none text-white hover:bg-white hover:border border-[#ed5b31] hover:text-[#ed5b31]">
                      Login
                    </button>
                    <button className="text-3xl font-semibold underline cursor-pointer">
                      Forget Password?{" "}
                    </button>
                  </div>
                </div>
                <div className="border-2 p-9 space-y-8 border-gray-600 rounded-2xl">
                  <div>
                    <h2 className="text-3xl font-bold">Billing Details</h2>
                  </div>
                  <div className="space-y-6">
                    <h2 className="text-3xl font-semibold">Checkout Options</h2>
                    <div className="flex items-center space-x-6">
                      <label className="flex items-center space-x-2 text-2xl font-semibold">
                        <input
                          type="radio"
                          name="accountType"
                          value="register"
                          className="w-5 h-5 accent-[#ed5b31]"
                        />
                        <span>I want to use an existing address</span>
                      </label>

                      <label className="flex items-center space-x-2 text-2xl font-semibold">
                        <input
                          type="radio"
                          name="accountType"
                          value="guest"
                          className="w-5 h-5 accent-[#ed5b31]"
                        />
                        <span>I want to use new address</span>
                      </label>
                    </div>
                    <form className="space-y-8">
                      <div className="flex gap-4">
                        <div className="flex-1">
                          <label className="text-2xl font-semibold">
                            First Name*
                          </label>
                          <input
                            type="text"
                            className="px-4 py-5 w-full rounded-2xl border border-gray-600"
                          />
                        </div>
                        <div className="flex-1">
                          <label className="text-2xl font-semibold">
                            Last Name*
                          </label>
                          <input
                            type="text"
                            className="px-4 py-5 w-full rounded-2xl  border border-gray-600"
                          />
                        </div>
                      </div>
                      <label className="text-2xl font-semibold">Address</label>
                      <input
                        type="text"
                        className="px-4 py-5 w-full rounded-2xl border border-gray-600"
                      />
                      <div className="flex gap-4">
                        <div className="flex-1">
                          <label className="text-2xl font-semibold">
                            City
                          </label>
                          <Select
                            options={cities}
                            className="mt-1"
                            placeholder="Select a city..."
                            styles={{
                              control: (base) => ({
                                ...base,
                                padding: "0.75rem",
                                borderRadius: "1rem",
                                borderColor: "#4b5563",
                                fontSize: "1.5rem",
                              }),
                              option: (base) => ({
                                ...base,
                                fontSize: "1.25rem",
                              }),
                            }}
                          />
                        </div>
                        <div className="flex-1">
                          <label className="text-2xl font-semibold">
                            Post Code
                          </label>
                          <input
                            type="text"
                            className="px-4 py-5 w-full rounded-2xl border border-gray-600"
                          />
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <div className="flex-1">
                          <label className="text-2xl font-semibold">
                            Country*
                          </label>
                          <Select
                            options={countries}
                            value={selectedCountry}
                            onChange={setSelectedCountry}
                            className="mt-1"
                            placeholder="Select a country..."
                            styles={{
                              control: (base) => ({
                                ...base,
                                padding: "0.75rem",
                                borderRadius: "1rem",
                                borderColor: "#4b5563",
                                fontSize: "1.5rem",
                              }),
                              option: (base) => ({
                                ...base,
                                fontSize: "1.25rem",
                              }),
                            }}
                            required
                          />
                        </div>
                        <div className="flex-1">
                          <label className="text-2xl font-semibold">
                            Region State
                          </label>
                          <Select
                            options={availableRegions}
                            value={selectedRegion}
                            onChange={setSelectedRegion}
                            className="mt-1"
                            placeholder={selectedCountry ? "Select a region..." : "Select country first"}
                            styles={{
                              control: (base) => ({
                                ...base,
                                padding: "0.75rem",
                                borderRadius: "1rem",
                                borderColor: "#4b5563",
                                fontSize: "1.5rem",
                              }),
                              option: (base) => ({
                                ...base,
                                fontSize: "1.25rem",
                              }),
                            }}
                            isDisabled={!selectedCountry}
                          />
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-[40%] sticky top-4 lg:top-15 right-0 rounded-xl lg:rounded-2xl bg-[#f7f5f1] divide-y-2 divide-gray-400 shadow-lg mt-6 lg:mt-0">
              <div className="p-4 md:p-6 lg:p-8">
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold">
                  Reservation
                </h2>
              </div>
              <form className="p-4 md:p-6 lg:p-7 space-y-4 md:space-y-6 lg:space-y-7">
                <div className="flex flex-col space-y-1 md:space-y-2">
                  <label
                    htmlFor="checkin"
                    className="text-lg md:text-xl lg:text-2xl font-light">
                    Check In
                  </label>
                  <input
                    id="checkin"
                    name="checkin"
                    type="date"
                    className="w-full py-3 md:py-4 lg:py-5 px-3 bg-white border border-gray-400 rounded-xl lg:rounded-2xl"
                  />
                </div>

                <div className="flex flex-col space-y-1 md:space-y-2">
                  <label
                    htmlFor="checkout"
                    className="text-lg md:text-xl lg:text-2xl font-light">
                    Check Out
                  </label>
                  <input
                    id="checkout"
                    name="checkout"
                    type="date"
                    className="w-full py-3 md:py-4 lg:py-5 px-3 bg-white border border-gray-400 rounded-xl lg:rounded-2xl"
                  />
                </div>

                <div className="flex flex-col space-y-1 md:space-y-2">
                  <label
                    htmlFor="room"
                    className="text-lg md:text-xl lg:text-2xl font-light">
                    Room
                  </label>
                  <div className="relative">
                    <Select
                      id="room"
                      name="room"
                      options={Array.from({ length: 4 }, (_, i) => ({
                        value: i + 1,
                        label: (i + 1).toString(),
                      }))}
                      defaultValue={{ value: 1, label: "1" }}
                      className="w-full text-base md:text-lg lg:text-xl"
                      classNamePrefix="select"
                      styles={{
                        control: (base) => ({
                          ...base,
                          height: "50px",
                          minHeight: "50px",
                          borderRadius: "0.75rem",
                          borderColor: "#b8b8b8",
                          fontSize: "1rem",
                          paddingLeft: "0.75rem",
                          "@media (min-width: 768px)": {
                            height: "55px",
                            minHeight: "55px",
                            fontSize: "1.125rem",
                          },
                          "@media (min-width: 1024px)": {
                            height: "60px",
                            minHeight: "60px",
                            fontSize: "1.25rem",
                          },
                        }),
                        dropdownIndicator: (base) => ({
                          ...base,
                          color: "#6b7280",
                        }),
                        option: (base) => ({
                          ...base,
                          fontSize: "1rem",
                          "@media (min-width: 768px)": {
                            fontSize: "1.125rem",
                          },
                          "@media (min-width: 1024px)": {
                            fontSize: "1.25rem",
                          },
                        }),
                      }}
                      components={{
                        IndicatorSeparator: () => null,
                      }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 md:gap-6">
                  <div className="flex flex-col space-y-1 md:space-y-2">
                    <label
                      htmlFor="adult"
                      className="text-lg md:text-xl lg:text-2xl font-light">
                      Adult
                    </label>
                    <div className="relative">
                      <Select
                        id="adult"
                        name="adult"
                        options={Array.from({ length: 4 }, (_, i) => ({
                          value: i + 1,
                          label: (i + 1).toString(),
                        }))}
                        defaultValue={{ value: 1, label: "1" }}
                        className="w-full text-base md:text-lg lg:text-xl"
                        classNamePrefix="select"
                        styles={{
                          control: (base) => ({
                            ...base,
                            height: "50px",
                            minHeight: "50px",
                            borderRadius: "0.75rem",
                            borderColor: "#b8b8b8",
                            fontSize: "1rem",
                            paddingLeft: "0.75rem",
                            "@media (min-width: 768px)": {
                              height: "55px",
                              minHeight: "55px",
                              fontSize: "1.125rem",
                            },
                            "@media (min-width: 1024px)": {
                              height: "60px",
                              minHeight: "60px",
                              fontSize: "1.25rem",
                            },
                          }),
                          dropdownIndicator: (base) => ({
                            ...base,
                            color: "#6b7280",
                          }),
                        }}
                        components={{
                          IndicatorSeparator: () => null,
                        }}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col space-y-1 md:space-y-2">
                    <label
                      htmlFor="children"
                      className="text-lg md:text-xl lg:text-2xl font-light">
                      Children
                    </label>
                    <div className="relative">
                      <Select
                        id="children"
                        name="children"
                        options={Array.from({ length: 4 }, (_, i) => ({
                          value: i + 1,
                          label: (i + 1).toString(),
                        }))}
                        defaultValue={{ value: 1, label: "1" }}
                        className="w-full text-base md:text-lg lg:text-xl"
                        classNamePrefix="select"
                        styles={{
                          control: (base) => ({
                            ...base,
                            height: "50px",
                            minHeight: "50px",
                            borderRadius: "0.75rem",
                            borderColor: "#b8b8b8",
                            fontSize: "1rem",
                            paddingLeft: "0.75rem",
                            "@media (min-width: 768px)": {
                              height: "55px",
                              minHeight: "55px",
                              fontSize: "1.125rem",
                            },
                            "@media (min-width: 1024px)": {
                              height: "60px",
                              minHeight: "60px",
                              fontSize: "1.25rem",
                            },
                          }),
                          dropdownIndicator: (base) => ({
                            ...base,
                            color: "#6b7280",
                          }),
                        }}
                        components={{
                          IndicatorSeparator: () => null,
                        }}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex flex-col space-y-3 md:space-y-4 lg:space-y-5">
                  <h2 className="text-xl md:text-2xl lg:text-3xl font-bold">
                    Extra services
                  </h2>
                  <fieldset className="flex flex-col gap-2 md:gap-3 lg:gap-4 pl-1">
                    <label className="flex items-center space-x-2 md:space-x-3 text-base md:text-lg lg:text-xl font-light">
                      <input
                        type="checkbox"
                        name="extras"
                        value="Air Conditioner"
                        className="h-4 w-4 md:h-5 md:w-5 lg:h-6 lg:w-6 accent-amber-500 rounded-md border-gray-400"
                      />
                      <span>Air Conditioner</span>
                    </label>
                    <label className="flex items-center space-x-2 md:space-x-3 text-base md:text-lg lg:text-xl font-light">
                      <input
                        type="checkbox"
                        name="extras"
                        value="Free Internet"
                        className="h-4 w-4 md:h-5 md:w-5 lg:h-6 lg:w-6 accent-amber-500 rounded-md border-gray-400"
                      />
                      <span>Free Internet</span>
                    </label>
                    <label className="flex items-center space-x-2 md:space-x-3 text-base md:text-lg lg:text-xl font-light">
                      <input
                        type="checkbox"
                        name="extras"
                        value="LCD Television "
                        className="h-4 w-4 md:h-5 md:w-5 lg:h-6 lg:w-6 accent-amber-500 rounded-md border-gray-400"
                      />
                      <span>LCD Television </span>
                    </label>
                    <label className="flex items-center space-x-2 md:space-x-3 text-base md:text-lg lg:text-xl font-light">
                      <input
                        type="checkbox"
                        name="extras"
                        value="Microwave"
                        className="h-4 w-4 md:h-5 md:w-5 lg:h-6 lg:w-6 accent-amber-500 rounded-md border-gray-400"
                      />
                      <span>Microwave </span>
                    </label>
                  </fieldset>
                </div>

                <div className="space-y-2 md:space-y-3 lg:space-y-4">
                  <h2 className="text-xl md:text-2xl lg:text-3xl font-bold">
                    Your Price
                  </h2>
                  <span className="text-lg md:text-xl lg:text-2xl font-light">
                    $ 320 / per room
                  </span>
                </div>

                <button
                className="text-lg md:text-xl lg:text-2xl text-white bg-[#ed5b31] w-full md:w-[12rem] py-3 md:py-4 lg:py-5 px-2 rounded-xl md:rounded-2xl lg:rounded-3xl cursor-pointer">
                  Check Now
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

export default CheckOut;