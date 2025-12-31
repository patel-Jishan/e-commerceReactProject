import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menu, setMenu] = useState("home");

  return (
    <nav className="w-full bg-white shadow-md px-6 py-4 flex items-center justify-between">
      
      {/* Logo */}
      <Link to="/" className="text-2xl font-bold text-gray-800">
        ShopEase
      </Link>

      {/* Menu Links */}
      <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
        
        <li onClick={() => setMenu("home")} className="cursor-pointer">
          <Link to="/" className="hover:text-black">
            Home
          </Link>
          {menu === "home" && <hr className="mt-1 h-[2px] bg-black border-none rounded" />}
        </li>

        <li onClick={() => setMenu("mens")} className="cursor-pointer">
          <Link to="/mens" className="hover:text-black">
            Men
          </Link>
          {menu === "mens" && <hr className="mt-1 h-[2px] bg-black border-none rounded" />}
        </li>

        <li onClick={() => setMenu("womens")} className="cursor-pointer">
          <Link to="/womens" className="hover:text-black">
            Women
          </Link>
          {menu === "womens" && <hr className="mt-1 h-[2px] bg-black border-none rounded" />}
        </li>

        <li onClick={() => setMenu("kids")} className="cursor-pointer">
          <Link to="/kids" className="hover:text-black">
            Kids
          </Link>
          {menu === "kids" && <hr className="mt-1 h-[2px] bg-black border-none rounded" />}
        </li>
      </ul>

      {/* Right Side */}
      <div className="flex items-center gap-6">
        
        {/* Login */}
        <Link to="/login" className="text-gray-700 font-medium hover:text-black">
          Login
        </Link>

        {/* Cart */}
        <Link to="/cart" className="relative cursor-pointer text-xl">
          🛒
          <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
            2
          </span>
        </Link>

      </div>
    </nav>
  );
};

export default Navbar;
 