import React from "react";
import { Link } from "react-router-dom";

const Item = (props) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 hover:scale-105 transition cursor-pointer">
      <Link to={`/product/${props.id}`}>
      <img onClick={window.scrollTo(0,0)}
  src={props.image}
  alt={props.name}
  className="w-full h-[220px] object-contain bg-gray-100 rounded-lg"
/>
</Link >


      <p className="mt-3 text-gray-800 font-medium">
        {props.name}
      </p>

      <div className="flex items-center gap-3 mt-2">
        <div className="text-lg font-semibold text-black">
          ₹{props.new_price}
        </div>
        <div className="text-sm text-gray-500 line-through">
          ₹{props.old_price}
        </div>
      </div>

    </div>
  );
};

export default Item;
