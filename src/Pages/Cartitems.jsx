import React, { useContext, useState } from 'react'
import { ShopContext } from '../Context/ShopContext.js'

const Cartitems = () => {
  const { all_product, cartItems, removeFromCart } = useContext(ShopContext)

  const [promo, setPromo] = useState('')
  const [discount, setDiscount] = useState(0)

  const isCartEmpty = all_product.every(
    (product) => cartItems[product.id] === 0
  )

  /* CALCULATE SUBTOTAL */
  const subtotal = all_product.reduce((acc, product) => {
    return acc + product.new_price * cartItems[product.id]
  }, 0)

  /* APPLY PROMO */
  const applyPromo = () => {
    if (promo === 'SAVE10') {
      setDiscount(0.1) // 10% discount
    } else {
      setDiscount(0)
      alert('Invalid Promo Code')
    }
  }

  const discountAmount = subtotal * discount
  const total = subtotal - discountAmount

  return (
    <div className="max-w-7xl mx-auto px-4 mt-16">

      <h1 className="text-3xl font-bold mb-8 text-center">
        Shopping Cart
      </h1>

      {/* EMPTY CART */}
      {isCartEmpty && (
        <p className="text-center text-gray-500">
          Your cart is empty
        </p>
      )}

      {/* HEADER */}
      {!isCartEmpty && (
        <div className="hidden md:grid grid-cols-6 gap-4 text-gray-600 font-semibold border-b pb-4">
          <p>Product</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
      )}

      {/* CART ITEMS */}
      {all_product.map((product) => {
        if (cartItems[product.id] > 0) {
          return (
            <div
              key={product.id}
              className="grid grid-cols-1 md:grid-cols-6 gap-4 items-center py-6 border-b"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-24 h-28 object-cover rounded-lg mx-auto md:mx-0"
              />

              <p className="font-medium text-center md:text-left">
                {product.name}
              </p>

              <p className="text-center md:text-left">
                ₹{product.new_price}
              </p>

              <p className="text-center md:text-left">
                {cartItems[product.id]}
              </p>

              <p className="font-semibold text-center md:text-left">
                ₹{product.new_price * cartItems[product.id]}
              </p>

              <button
                onClick={() => removeFromCart(product.id)}
                className="text-red-500 font-semibold hover:text-red-700 transition text-center md:text-left"
              >
                Remove
              </button>
            </div>
          )
        }
        return null
      })}

      {/* PROMO + TOTAL */}
      {!isCartEmpty && (
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* PROMO CODE */}
          <div className="border rounded-xl p-6">
            <h2 className="text-xl font-semibold mb-4">
              Promo Code
            </h2>

            <div className="flex gap-3">
              <input
                type="text"
                placeholder="Enter promo code"
                value={promo}
                onChange={(e) => setPromo(e.target.value)}
                className="flex-1 border px-4 py-2 rounded-lg outline-none"
              />
              <button
                onClick={applyPromo}
                className="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition"
              >
                Apply
              </button>
            </div>

            <p className="text-sm text-gray-500 mt-2">
              Use <b>SAVE10</b> to get 10% off
            </p>
          </div>

          {/* CART TOTAL */}
          <div className="border rounded-xl p-6">
            <h2 className="text-xl font-semibold mb-4">
              Cart Total
            </h2>

            <div className="space-y-3 text-gray-700">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>

              <div className="flex justify-between">
                <span>Discount</span>
                <span>- ₹{discountAmount.toFixed(2)}</span>
              </div>

              <hr />

              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>

            <button className="w-full mt-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
              Proceed to Checkout
            </button>
          </div>

        </div>
      )}

    </div>
  )
}

export default Cartitems
