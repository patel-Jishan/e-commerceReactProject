import React, { useContext } from "react";
import { ShopContext } from "../Context/ShopContext";

const ShopCategory = ({ category, banner }) => {
  const { all_product, addToCart } = useContext(ShopContext);

  return (
    <div className="w-full bg-gray-50">

      {/* ================= BANNER ================= */}
      {banner && (
        <div className="relative w-full h-[320px] overflow-hidden">
          <img
            src={banner}
            alt="category banner"
            className="w-full h-full object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white uppercase tracking-wide">
              {category}
            </h1>
          </div>
        </div>
      )}

      {/* ================= PRODUCTS ================= */}
      <div className="max-w-7xl mx-auto px-4 py-14">

        <h2 className="text-3xl font-bold text-center mb-10 uppercase tracking-wide">
          {category} Collection
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

          {all_product
            .filter(item => item.category === category)
            .map(item => (
              <div
                key={item.id}
                className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
              >

                {/* Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-64 w-full object-cover transform group-hover:scale-110 transition duration-500"
                  />

                  {/* Sale Badge */}
                  <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    SALE
                  </span>
                </div>

                {/* Content */}
                <div className="p-4 text-center">
                  <h3 className="font-semibold text-lg text-gray-800">
                    {item.name}
                  </h3>

                  <div className="flex justify-center gap-3 mt-2">
                    <span className="text-red-500 font-bold text-lg">
                      ₹{item.new_price}
                    </span>
                    <span className="line-through text-gray-400">
                      ₹{item.old_price}
                    </span>
                  </div>

                  <button
                    onClick={() => addToCart(item.id)}
                    className="mt-4 w-full bg-black text-white py-2 rounded-lg 
                    hover:bg-gray-800 transition-all duration-300 active:scale-95"
                  >
                    Add to Cart
                  </button>
                </div>

              </div>
            ))}
        </div>
      </div>

    </div>
  );
};

export default ShopCategory;
