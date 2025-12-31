import React from "react";
import Item from "../Item";
import data_product from "../../assets/data";

const Popular = () => {
  return (
    <div className="w-full px-6 py-12 bg-gray-50">
      
      {/* Heading */}
      <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-800">
        POPULAR IN Mens
      </h1>

      <hr className="w-24 h-1 bg-red-500 mx-auto my-4 border-none rounded" />

      {/* Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-10">
        {data_product.map((item, i) => (
          <Item
            key={i}
            id={item.id}
            name={item.name}
            image={item.image}
            new_price={item.new_price}
            old_price={item.old_price}
          />
        ))}
      </div>

    </div>
  );
};

export default Popular;
