import React, { useEffect } from "react";
import NavBar from "../Components/NavBar";
import Hero from "../Components/Hero";
import About from "../Components/About";
import Rooms from "../Components/Rooms";
import Services from "../Components/Services";
import Packages from "../Components/Packages";
import Booking from "../Components/Booking";
import SocialMedia from "../Components/SocialMedia";
import Footer from "../Components/Footer";
import Wrapper from "../Components/Wrapper";
import { useLocation } from "react-router-dom";

const Home = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };
  const location=useLocation()
    useEffect(() => {
    const params = new URLSearchParams(location.search);
    const scrollTo = params.get('scrollTo');

    if (scrollTo) {
      const section = document.getElementById(scrollTo);
      if (section) {
        setTimeout(() => {
          section.scrollIntoView({ behavior: 'smooth' });
        }, 100); 
      }
    }
  }, [location]);
  return (
    <Wrapper>
    <div className=" w-full px-4 md:px-6 lg:px-8 flex flex-col gap-16">
      
      {/* <NavBar /> */}
      <Hero />
      <About />
      <Rooms />
      <Services />
      <Packages />
      {/* <Booking /> */}
      {/* <SocialMedia /> */}
      {/* <Footer /> */}
      
    </div>
    </Wrapper>
  );
};

export default Home;
