import React from "react";
// import jishan from "../../assets/images/jishan.jpeg";
import jishan from "../assets/jishan.jpeg"

const Hero = () => {
  return (
   <section className="w-full bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 py-16">

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">

        {/* Left Side */}
        <div className="hero-left space-y-4">
          <h2 className="text-lg font-semibold text-gray-600">
            Best Deals! Best Prices!
          </h2>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            New Collections <br /> For Everyone
          </h1>

          <button className="mt-6 flex items-center gap-3 bg-black text-white px-6 py-3 rounded-full hover:bg-gray-800 transition">
            Latest Collections
            <img
              src="https://cdn-icons-png.flaticon.com/512/271/271228.png"
              alt="arrow"
              className="w-4 invert"
            />
          </button>
        </div>

        {/* Right Side */}
        <div className="hero-right mt-10 md:mt-0">
          <img
            src={jishan}
            alt="hero"
            className="w-[300px] md:w-[250px] rounded-lg shadow-lg"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;
