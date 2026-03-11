import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
// import offerPht from "../assets/offer.png";
import { TbWorld } from "react-icons/tb";
import { MdComputer } from "react-icons/md";
import { IoIosSettings } from "react-icons/io";
import { MdSupportAgent } from "react-icons/md";
import { Link } from "react-router-dom";

const OurServices = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      once: false,
      mirror: false,
      offset: 120,
    });
  }, []);

  const data = [
    {
      id: "01",
      title: "Custom Software Development",
      icon: MdComputer,
      description:
        "We develop customized software solutions using PHP, Laravel, COBOL, Visual FoxPro, dBase III, and JavaScript — designed to meet your business needs and enhance operational efficiency.",
    },
    {
      id: "02",
      title: "Web Application Development",
      icon: TbWorld,
      description:
        "Our team builds secure and responsive web applications that combine modern frameworks with powerful backend systems to ensure seamless performance and user experience.",
    },
    {
      id: "03",
      title: "Legacy System Modernization",
      icon: IoIosSettings,
      description:
        "We specialize in maintaining, upgrading, and integrating legacy platforms like COBOL, Visual FoxPro, and dBase III, ensuring they remain efficient, compatible, and aligned with today’s business demands.",
    },
    {
      id: "04",
      title: "IT Consultancy & Support",
      icon: MdSupportAgent,
      description:
        "Our experienced consultants provide expert guidance to optimize your IT infrastructure, streamline processes, and help you make strategic technology decisions for sustainable growth.",
    },
  ];

  return (
    <div>
      <div className="container mx-auto px-4 py-[60px] sm:py-[80px] lg:py-[100px]">
        {/* Heading Section - centered */}
        <div
          data-aos="fade-up"
          className="text-center mx-auto mb-[40px] sm:mb-[50px]"
        >
          <h2 className="text-[14px] sm:text-[16px] lg:text-[18px] font-semibold tracking-wide uppercase text-[#F2F0EF]">
            What We Offer
          </h2>

          {/* Decorative divider */}
          <div className="flex items-center justify-center gap-3 mt-3">
            <span className="w-10 h-px bg-[#FFCC01]/30" />
            <span className="w-2 h-2 rounded-full bg-[#FFCC01]" />
            <span className="w-10 h-px bg-[#FFCC01]/30" />
          </div>

          <h2 className="text-[24px] sm:text-[32px] lg:text-[48px] font-bold leading-[1.2] pt-[15px] sm:pt-[20px] text-[#F2F0EF] mx-auto max-w-[280px] sm:max-w-[450px] lg:max-w-[650px]">
            We Deliver Smart and Scalable Solutions
          </h2>

          <p className="text-[13px] sm:text-[15px] lg:text-[17px] text-[#F2F0EF] pt-[15px] sm:pt-[20px] leading-relaxed mx-auto max-w-[300px] sm:max-w-[550px] lg:max-w-[800px]">
            At Right Management Consultancy, we blend innovation with experience
            to deliver tailored software and IT solutions. From modern web
            applications to legacy system management, we empower your business
            with reliable technology.
          </p>
        </div>

        {/* Cards Grid */}
        <div
          data-aos="fade-up"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8"
        >
          {data.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center sm:items-start text-center sm:text-left gap-3 p-4 sm:p-5 lg:p-6 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-500 group w-full"
              >
                {/* Icon */}
                <div className="text-[#e21e28] text-3xl sm:text-4xl">
                  <IconComponent />
                </div>

                {/* Text */}
                <div className="flex flex-col gap-1">
                  <p className="text-[#F2F0EF] font-bold text-[14px] sm:text-[15px] lg:text-base">
                    {item.title}
                  </p>
                  <p className="font-semibold text-[#b7b7b7] text-[13px] sm:text-[14px] lg:text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Button */}
        <div
          data-aos="fade-up"
          className="flex justify-center mt-[30px] sm:mt-[40px]"
        >
          <button className="relative overflow-hidden bg-[#e21e28] text-white font-semibold py-2.5 sm:py-3 px-6 sm:px-8 text-[14px] sm:text-[15px] lg:text-base rounded-md group transition-all duration-500 cursor-pointer">
            <span className="absolute inset-0 bg-[#ffcc01] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"></span>
            <span className="relative z-10 group-hover:text-black transition-colors duration-500">
              <Link to="/more-offer">See More Services</Link>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default OurServices;
