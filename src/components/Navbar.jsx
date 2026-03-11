import React, { useState } from "react";
import logo from "../assets/logo.png";

const leftLinks = ["Home", "About", "Services"];
const rightLinks = ["Portfolio", "Contact", "Book a Meeting"];
const allLinks = [...leftLinks, ...rightLinks];

const Navbar = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="bg-[#171717] rounded-[50px] px-2 py-2 container font-poppins">
        {/* Main row */}
        <div className="flex items-center justify-between">
          {/* Left links — hidden on mobile */}
          <div className="hidden md:flex items-center gap-1">
            {leftLinks.map((label, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`text-[20px] font-medium px-5 py-[20px] rounded-full transition-all duration-200 cursor-pointer ${
                  activeIndex === i
                    ? "bg-[#E21E28] text-white font-semibold"
                    : "text-white/60 hover:text-white hover:bg-white/10"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Logo */}
          <div className="px-3">
            {/* Replace below with:  */}
            <img src={logo} alt="Logo" className="h-auto w-[250px]" />
          </div>

          {/* Right links — hidden on mobile */}
          <div className="hidden md:flex items-center gap-1">
            {rightLinks.map((label, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i + leftLinks.length)}
                className={`text-[20px] font-medium px-5 py-3 rounded-full transition-all duration-200 cursor-pointer ${
                  activeIndex === i + leftLinks.length
                    ? "bg-[#E21E28] text-white font-semibold"
                    : "text-white/60 hover:text-white hover:bg-white/10"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Hamburger — visible on mobile only */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col justify-center gap-[5px] px-4 py-3 rounded-full hover:bg-white/10 transition-all duration-200"
            aria-label="Toggle menu"
          >
            <span
              className={`block w-5 h-0.5 bg-white rounded transition-all duration-300 origin-center ${
                menuOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`block w-5 h-0.5 bg-white rounded transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-5 h-0.5 bg-white rounded transition-all duration-300 origin-center ${
                menuOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div className="md:hidden flex flex-col gap-1 mt-2 pt-3 border-t border-white/10 px-1 pb-1">
            {allLinks.map((label, i) => (
              <button
                key={i}
                onClick={() => {
                  setActiveIndex(i);
                  setMenuOpen(false);
                }}
                className={`text-sm font-medium text-left px-5 py-3 rounded-2xl transition-all duration-200 ${
                  activeIndex === i
                    ? "bg-[#E21E28] text-white font-semibold"
                    : "text-white/60 hover:text-white hover:bg-white/10"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Navbar;
