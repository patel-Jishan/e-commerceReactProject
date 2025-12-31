import { useState } from "react";
import all_product from "../assets/all_product";
import { ShopContext } from "./ShopContext";

const getDefaultCart = () => {
  let cart = {};
  all_product.forEach(item => {
    cart[item.id] = 0;
  });
  return cart;
};

const ShopContextProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(getDefaultCart());

  const addToCart = (id) => {
    setCartItems(prev => ({ ...prev, [id]: prev[id] + 1 }));
  };

  const removeFromCart = (id) => {
    setCartItems(prev => ({ ...prev, [id]: prev[id] - 1 }));
  };

  return (
    <ShopContext.Provider value={{ all_product, cartItems, addToCart, removeFromCart }}>
      {children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
