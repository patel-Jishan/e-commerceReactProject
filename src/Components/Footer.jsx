import React from "react";

const Footer = () => {
  return (
    <footer className="w-full bg-gray-900 text-gray-300 px-6 py-12">
      
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">

        {/* ABOUT */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">About</h3>
          <p className="text-sm leading-relaxed">
            We are a modern ecommerce platform offering the best fashion products
            with quality and affordable prices.
          </p>
        </div>

        {/* PRODUCTS */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Products</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Women</li>
            <li className="hover:text-white cursor-pointer">Men</li>
            <li className="hover:text-white cursor-pointer">Kids</li>
            <li className="hover:text-white cursor-pointer">New Arrivals</li>
          </ul>
        </div>

        {/* OFFICES */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Offices</h3>
          <ul className="space-y-2 text-sm">
            <li>India</li>
            <li>USA</li>
            <li>UK</li>
            <li>Australia</li>
          </ul>
        </div>

        {/* COMPANY */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Careers</li>
            <li className="hover:text-white cursor-pointer">Blog</li>
            <li className="hover:text-white cursor-pointer">Affiliate</li>
            <li className="hover:text-white cursor-pointer">Press</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li>Email: support@shop.com</li>
            <li>Phone: +91 98765 43210</li>
            <li>Hours: 9AM – 6PM</li>
          </ul>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} ShopEase. All Rights Reserved.
      </div>

    </footer>
  );
};

export default Footer;
