import { ChevronDown, MoveRight } from "lucide-react";
import React, { useState } from "react";
import Select from "react-select";
import DatePicker from "react-date-picker";
import "react-date-picker/dist/DatePicker.css";
import "react-calendar/dist/Calendar.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Booking = () => {
  const [checkIn, setCheckIn] = useState(new Date());
  const [checkOut, setCheckOut] = useState(null);
  const [guests, setGuests] = useState(null);

  const handleSubmit = (e) => {
    // For the button outside the form, we need to handle both cases
    if (e && e.preventDefault) {
      e.preventDefault();
    }

    // Validation
    if (!checkOut) {
      toast.error("Please select check-out date", {
        position: "top-center",
        autoClose: 3000,
      });
      return;
    }

    if (!guests) {
      toast.error("Please select number of guests", {
        position: "top-center",
        autoClose: 3000,
      });
      return;
    }

    console.log({ checkIn, checkOut, guests });

    toast.success("Booked successfully!", {
      position: "top-center",
      autoClose: 3000,
    });

    // Reset form
    setCheckIn(new Date());
    setCheckOut(null);
    setGuests(null);
  };

  return (
    <div
      id="booking"
      className="-mx-5 md:-mx-10 md:h-[550px] h-auto bg-[#292929]">
      <ToastContainer />
      <div className="flex justify-center h-full flex-col space-y-10 text-white items-center">
        <h2 className="text-white text-4xl md:text-7xl text-center">
          Plan Your Getaway Today
        </h2>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col md:flex-row gap-10 md:gap-30 mt-6 w-full justify-center">
          {/* Check-in */}
          <div className="flex flex-col">
            <label htmlFor="checkin" className="text-2xl mb-1">
              Check-In
            </label>
            <div className="relative w-full">
              <DatePicker
                onChange={setCheckIn}
                value={checkIn}
                format="y-MM-dd"
                calendarIcon={null}
                clearIcon={null}
                className="w-[200px] text-2xl p-3 border-b-2 border-white text-blue-500 bg-transparent"
              />
              <ChevronDown
                size={20}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white"
              />
            </div>
          </div>

          {/* Check-out */}
          <div className="flex flex-col">
            <label htmlFor="checkout" className="text-2xl">
              Check-Out
            </label>
            <div className="relative w-full">
              <DatePicker
                onChange={setCheckOut}
                value={checkOut}
                format="y-MM-dd"
                calendarIcon={null}
                clearIcon={null}
                className="w-[200px] p-3 border-b-2 text-2xl border-white text-blue-500 bg-transparent"
                minDate={checkIn}
              />
              <ChevronDown
                size={20}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white"
              />
            </div>
          </div>

          {/* Guests */}
          <div className="flex flex-col">
            <label className="text-2xl">Number of Guests</label>
            <div className="relative w-full">
              <Select
                inputId="number"
                name="numberofguests"
                className="react-select-container p-2 w-full"
                classNamePrefix="react-select"
                options={Array.from({ length: 20 }, (_, i) => ({
                  value: i + 1,
                  label: `${i + 1} ${i === 0 ? "guest" : "guests"}`,
                }))}
                placeholder="Select..."
                value={guests}
                onChange={setGuests}
                styles={{
                  control: (base) => ({
                    ...base,
                    backgroundColor: "transparent",
                    border: "none",
                    borderBottom: "2px solid white",
                    borderRadius: 0,
                    boxShadow: "none",
                    minHeight: "auto",
                  }),
                  input: (base) => ({
                    ...base,
                    color: "white",
                    padding: "0.75rem 1rem",
                  }),
                  dropdownIndicator: (base) => ({
                    ...base,
                    color: "white",
                    padding: 0,
                  }),
                  indicatorSeparator: () => ({}),
                  singleValue: (base) => ({
                    ...base,
                    color: "white",
                  }),
                  placeholder: (base) => ({
                    ...base,
                    color: "white",
                    opacity: 0.7,
                  }),
                  menu: (base) => ({
                    ...base,
                    marginTop: 0,
                  }),
                  option: (base, { isFocused }) => ({
                    ...base,
                    backgroundColor: isFocused ? "#e2e8f0" : "white",
                    color: "black",
                  }),
                }}
                theme={(theme) => ({
                  ...theme,
                  colors: {
                    ...theme.colors,
                    primary: "#2563eb",
                  },
                })}
              />
            </div>
          </div>

          {/* Submit button for mobile */}
          <div className="md:hidden">
            <button
              type="submit"
              className="mt-6 px-8 py-3 text-2xl bg-gradient-to-r from-orange-600 to-orange-400 hover:from-orange-500 hover:to-orange-300 shadow-2xl transition-all font-semibold inline-flex items-center gap-2 rounded-2xl">
              Book Now
              <MoveRight size={30} className="md:h-11" />
            </button>
          </div>
        </form>

        {/* Submit button for desktop */}
        <button
          type="button"
          onClick={handleSubmit}
          className="hidden md:inline-flex shrink-0 px-8 py-3 text-2xl md:text-4xl bg-gradient-to-r from-orange-600 to-orange-400 hover:from-orange-500 hover:to-orange-300 shadow-2xl transition-all font-semibold items-center gap-2 rounded-2xl">
          Book Now
          <MoveRight size={30} className="md:h-11" />
        </button>
      </div>
    </div>
  );
};

export default Booking;
