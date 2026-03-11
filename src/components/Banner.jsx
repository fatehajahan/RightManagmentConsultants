import React from "react";
import ban1 from "../assets/ban1.png";
import { Link } from "react-router-dom";

const Banner = () => {
  return (
    <>
      <section
        style={{ fontFamily: "'Poppins', sans-serif" }}
        className="pt-[50px] pb-16"
      >
        <div className="container">
          {/* Top image badge */}
          <div className="flex justify-center mb-6">
            <img
              src={ban1}
              alt="Right Management"
              className="md:h-auto h-10 w-auto object-contain"
            />
          </div>

          {/* Main heading */}
          <h1
            className="font-bold text-4xl sm:text-5xl md:text-6xl lg:text-[72px] leading-[100%] text-center max-w-4xl mx-auto"
            style={{
              background: "linear-gradient(90deg, #E21E28, #FFCC01)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Right Management Consultants
          </h1>

          {/* Subheading */}
          <p className="text-gray-500 text-sm sm:text-base font-medium text-center max-w-2xl mx-auto mt-5 leading-relaxed">
            Empowering your business with expert solutions and strategic
            insights. Pioneer software developer in Bangladesh Post Office since
            2007.
          </p>

          {/* Decorative divider */}
          <div className="flex items-center justify-center gap-3 mt-7">
            <span className="w-10 h-px bg-[#E21E28]/30" />
            <span className="w-2 h-2 rounded-full bg-[#E21E28]" />
            <span className="w-10 h-px bg-[#E21E28]/30" />
          </div>

          {/* Hero image */}
          <button className="relative overflow-hidden bg-[#e21e28] text-white font-semibold mt-[25px] py-3 px-8 rounded-md group transition-all duration-500 cursor-pointer">
            <span className="absolute inset-0 bg-[#ffcc01] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"></span>
            <span className="relative z-10 group-hover:text-black transition-colors duration-500">
              <Link to="/learn-more-about-us">Book A Meeting</Link>
            </span>
          </button>
        </div>
      </section>
    </>
  );
};

export default Banner;
