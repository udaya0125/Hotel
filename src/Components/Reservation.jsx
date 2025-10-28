import React, { useState } from "react";
import Select from "react-select";
import allRooms from "../roomDetails.json";
import DatePicker from "react-date-picker";
import "react-date-picker/dist/DatePicker.css";
import "react-calendar/dist/Calendar.css";

const Reservation = ({ roomid }) => {
  const [checkIn, setCheckIn] = useState(new Date());
  const [checkOut, setCheckOut] = useState(() => {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    return date;
  });
  const [errors, setErrors] = useState({
    checkIn: "",
    checkOut: "",
  });
  const OurRoom = allRooms.find((items) => items.id === roomid);

  const validateDates = () => {
    const newErrors = {
      checkIn: "",
      checkOut: "",
    };
    let isValid = true;

    if (!checkIn) {
      newErrors.checkIn = "Check-in date is required";
      isValid = false;
    }

    if (!checkOut) {
      newErrors.checkOut = "Check-out date is required";
      isValid = false;
    } else if (checkIn && checkOut <= checkIn) {
      newErrors.checkOut = "Check-out must be after check-in";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    if (validateDates()) {
      navigate("/checkout");
    }
  };
  console.log(OurRoom);
  console.log(roomid);
  return (
    <div>
      <div
      //    className="w-full lg:w-[40%] sticky top-4 lg:top-15 right-0 rounded-xl lg:rounded-2xl bg-[#f7f5f1] divide-y-2 divide-gray-400 shadow-lg mt-6 lg:mt-0"
      >
        <div className="p-4 md:p-6 lg:p-8">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold">
            Reservation
          </h2>
        </div>
        <form
          className="p-4 md:p-6 lg:p-7 space-y-4 md:space-y-6 lg:space-y-7"
          onSubmit={handleCheckout}>
          <div className="flex flex-col space-y-1 md:space-y-2">
            <label
              htmlFor="checkin"
              className="text-lg md:text-xl lg:text-2xl font-light">
              Check In
            </label>
            <div
              className={`w-full border-2 ${
                errors.checkIn ? "border-red-500" : "border-gray-600"
              } rounded-2xl py-4 px-4 text-2xl bg-[#ffffff]`}>
              <DatePicker
                onChange={setCheckIn}
                value={checkIn}
                className="w-full text-2xl focus:outline-none"
                clearIcon={null}
                calendarIcon={null}
                minDate={new Date()}
              />
            </div>
            {errors.checkIn && (
              <p className="text-red-500 text-sm">{errors.checkIn}</p>
            )}
          </div>

          <div className="flex flex-col space-y-1 md:space-y-2">
            <label
              htmlFor="checkout"
              className="text-lg md:text-xl lg:text-2xl font-light">
              Check Out
            </label>
            <div
              className={`w-full border-2 ${
                errors.checkOut ? "border-red-500" : "border-gray-600"
              } rounded-2xl py-4 px-4 text-2xl bg-[#ffffff]`}>
              <DatePicker
                onChange={setCheckOut}
                value={checkOut}
                className="w-full text-2xl focus:outline-none"
                clearIcon={null}
                calendarIcon={null}
                minDate={
                  checkIn ? new Date(checkIn.getTime() + 86400000) : new Date()
                }
              />
            </div>
            {errors.checkOut && (
              <p className="text-red-500 text-sm">{errors.checkOut}</p>
            )}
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
                    value: i,
                    label: i.toString(),
                  }))}
                  defaultValue={{ value: 0, label: "0" }}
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

            <div>
              <span className="text-lg md:text-xl lg:text-2xl font-light">
                ${OurRoom.rate} / per room
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="text-lg md:text-xl lg:text-2xl text-white bg-[#ed5b31] w-full md:w-[12rem] py-3 md:py-4 lg:py-5 px-2 rounded-xl md:rounded-2xl lg:rounded-3xl cursor-pointer hover:bg-[#e04b20] transition-colors">
            Check Now
          </button>
        </form>
      </div>
    </div>
  );
};

export default Reservation;
