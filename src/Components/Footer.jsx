import React from "react";
import { MoveRight } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="bg-[#292929] text-white py-12 px-4 mt-15 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between gap-10">
          {/* Logo Section */}
          <div className="flex justify-center lg:justify-start">
            <img 
              src="../Logo.png" 
              alt="Company Logo" 
              className="h-20 w-auto object-contain"
              loading="lazy"
            />
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-10 md:gap-16">
            <div className="flex flex-col items-center sm:items-start gap-3">
              <h3 className="text-lg font-semibold mb-1">Services</h3>
              <a href="#accommodation" className="hover:text-gray-300 transition-colors">
                Accommodation
              </a>
              <a href="#relocation" className="hover:text-gray-300 transition-colors">
                Relocation Services
              </a>
              <a href="#tours" className="hover:text-gray-300 transition-colors">
                Tour Packages
              </a>
            </div>
            
            <div className="flex flex-col items-center sm:items-start gap-3">
              <h3 className="text-lg font-semibold mb-1">Company</h3>
              <a href="#about" className="hover:text-gray-300 transition-colors">
                About
              </a>
              <a href="#contact" className="hover:text-gray-300 transition-colors">
                Connect with us
              </a>
              <a href="#privacy" className="hover:text-gray-300 transition-colors">
                Privacy Policy
              </a>
              <a href="#terms" className="hover:text-gray-300 transition-colors">
                Terms & Conditions
              </a>
            </div>
          </div>
          <div className="w-full lg:w-[30rem] h-64 lg:h-80">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d53472.268529622415!2d83.959406!3d28.207775!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3995951c0eed05e1%3A0x2797a7347f94ca8c!2sHotel%20Mount%20View%20Pokhara!5e1!3m2!1sen!2snp!4v1754476259849!5m2!1sen!2snp"
              width="100%"
              height="100%"
              className="rounded-lg shadow-lg"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              aria-label="Company location on Google Maps"
              title="Google Maps Location"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;