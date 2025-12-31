import React from 'react'

const NewsLetter = () => {
  return (
    <div className="w-full px-6 py-16 bg-gray-100">
      
      <div className="max-w-3xl mx-auto text-center space-y-4">
        
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
          Get Exclusive Offers On Your Email
        </h1>

        <p className="text-gray-600 text-lg">
          Subscribe to our newsletter and stay updated
        </p>

        {/* Input + Button */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <input
            type="email"
            placeholder="Your Email id"
            className="w-full sm:w-2/3 px-5 py-3 rounded-full border border-gray-300 outline-none focus:ring-2 focus:ring-red-400"
          />
          <button className="px-8 py-3 bg-red-500 text-white rounded-full font-semibold hover:bg-red-600 transition">
            Subscribe
          </button>
        </div>

      </div>
      
    </div>
  )
}

export default NewsLetter
