import React from "react";
// import exclusive from "../../assets/exclusive.jpg"; // make sure image exists
import exclusive from "../assets/exclusive.jpg"
const Offers = () => {
  return (
    <div className="w-full py-16 px-6 bg-gradient-to-r from-pink-100 to-red-100">
      <div className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-10">

        {/* LEFT CONTENT */}
        <div className="text-center md:text-left space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
            Exclusive
          </h1>
          <h1 className="text-4xl md:text-5xl font-bold text-red-500">
            Offers For You
          </h1>
          <p className="text-gray-600 text-lg">
            ONLY ON BEST SELLERS PRODUCTS
          </p>
          <button className="mt-4 px-8 py-3 bg-red-500 text-white rounded-full font-semibold hover:bg-red-600 transition">
            Check Now
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full md:w-1/2 flex justify-center">
        <img
  src={exclusive}
  alt="Exclusive Offer"
  className="w-72 md:w-96 object-contain mix-blend-multiply"
/>

        </div>

      </div>
    </div>
  );
};

export default Offers;
