import React from "react";
import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import WhyChooseUs from "../components/WhyChooseUs";
import OurServices from "../components/OurServices";

const HomePage = () => {
  return (
    <div>
      <Navbar />
      <Banner />
      <div className="bg-[#282828]">
        <WhyChooseUs />
        <OurServices />
      </div>
    </div>
  );
};

export default HomePage;
