import React, { useContext, useState } from "react";
import { ShopContext } from "../Context/ShopContext";

const ProductDisplay = ({ product }) => {
  const [size, setSize] = useState("M");
  const { addToCart } = useContext(ShopContext);

  if (!product) return null;

  const sizes = ["S", "M", "L", "XL"];

  return (
    <div className="max-w-7xl mx-auto px-4 mt-14">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

        {/* ================= LEFT IMAGE ================= */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-[450px] object-contain rounded-lg"
          />
        </div>

        {/* ================= RIGHT CONTENT ================= */}
        <div className="space-y-6">

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            {product.name}
          </h1>

          {/* PRICE */}
          <div className="flex items-center gap-4">
            <span className="text-3xl font-bold text-red-500">
              ₹{product.new_price}
            </span>
            <span className="text-lg text-gray-400 line-through">
              ₹{product.old_price}
            </span>
            <span className="text-green-600 text-sm font-semibold">
              (30% OFF)
            </span>
          </div>

          {/* DESCRIPTION */}
          <p className="text-gray-600 leading-relaxed">
            Premium quality product with modern design, comfortable fabric,
            and long-lasting durability. Perfect for daily and casual wear.
          </p>

          {/* SIZE SELECTOR */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Select Size</h3>
            <div className="flex gap-3">
              {sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`px-4 py-2 border rounded-lg font-semibold transition-all
                    ${
                      size === s
                        ? "bg-black text-white"
                        : "bg-white text-black hover:bg-gray-100"
                    }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-4 mt-6">

            <button
              onClick={() => addToCart(product.id)}
              className="flex-1 bg-black text-white py-3 rounded-lg
              hover:bg-gray-800 transition active:scale-95"
            >
              Add to Cart
            </button>

            <button
              className="flex-1 border border-black text-black py-3 rounded-lg
              hover:bg-black hover:text-white transition active:scale-95"
            >
              Buy Now
            </button>

          </div>

          {/* DELIVERY INFO */}
          <div className="border-t pt-4 text-sm text-gray-600 space-y-1">
            <p>🚚 Free Delivery</p>
            <p>🔁 7 Days Return Policy</p>
            <p>💳 Secure Payments</p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDisplay;
