import React, { useState } from "react";
import { AlignLeft, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

const NavBar = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const scroll = (section) => {
    const sectionId = section;
    const scrollSection = document.getElementById(sectionId);

    if (window.location.pathname === "/") {
      if (scrollSection) {
        scrollSection.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate(`/?scrollTo=${sectionId}`);
    }
  };

  return (
    <div className="w-full ">
      <header className="fixed w-full bg-white top-0 left-0 z-40  py-3 md:py-4 shadow-md">
        <nav className="flex items-center justify-between max-w-7xl mx-auto">
          {/* Left Side - Menu Button */}
          <div className="flex items-center w-1/3">
            <button
              className="flex items-center gap-2 hover:bg-gray-100 rounded-lg p-2 transition-all"
              onClick={() => setOpen(true)}
              aria-label="Open menu">
              <AlignLeft className="w-6 h-6 md:w-8 md:h-8" />
              <span className="text-xl md:text-2xl font-medium hidden sm:block">
                Menu
              </span>
            </button>
          </div>

          {/* Center - Logo */}
          <div className="w-1/3 flex justify-center">
            {/* Replace the src with your actual logo image path */}
            <img
              src="../Logo.png"
              alt="Logo"
              className="h-10 md:h-14 w-auto"
            />
          </div>

          {/* Right Side - Book Now */}
          <div className="w-1/3 flex justify-end">
            <button
              onClick={() => scroll("booking")}
              className="bg-black hover:bg-gray-800 cursor-pointer text-white px-4 py-2 md:px-6 md:py-3 rounded-full text-sm md:text-lg font-medium transition-all shadow-lg hover:shadow-xl">
              Book Now
            </button>
          </div>
        </nav>
      </header>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-45 bg-black/40 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Mobile Menu */}
      <aside
        className={`fixed left-0 top-0 z-50 h-full w-64 bg-neutral-900/95 text-white shadow-xl transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}>
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-700">
          <h3 className="text-2xl font-bold">Menu</h3>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="p-2 hover:bg-white/10 rounded-full">
            <X size={24} />
          </button>
        </div>

        <ul className="mt-6 space-y-2 px-6">
          {[
            "home",
            "about",
            "room",
            "services",
            "package",
            "gallery",
            "contact",
          ].map((item) => (
            <li key={item}>
              <button
                type="button"
                className="block w-full text-left py-3 px-4 rounded-lg hover:bg-white/10 transition-all capitalize text-lg"
                onClick={() => scroll(item)}>
                {item === "contact" ? "Contact Us" : item}
              </button>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
};

export default NavBar;
