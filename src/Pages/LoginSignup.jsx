import React from 'react'

const LoginSignup = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        
        <h1 className="text-3xl font-bold text-center mb-6">
          Sign Up
        </h1>

        {/* INPUT FIELDS */}
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Enter Your Name"
            className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-red-400"
          />
          <input
            type="email"
            placeholder="Enter Email Address"
            className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-red-400"
          />
          <input
            type="password"
            placeholder="Enter Your Password"
            className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-red-400"
          />
        </div>

        {/* BUTTON */}
        <button className="w-full mt-6 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-full font-semibold hover:scale-105 transition">
          Continue
        </button>

        {/* LOGIN TEXT */}
        <p className="text-center mt-4 text-gray-600">
          Already have an account?{' '}
          <span className="text-red-500 font-semibold cursor-pointer hover:underline">
            Login here
          </span>
        </p>

        {/* TERMS */}
        <div className="flex items-start gap-2 mt-4 text-sm text-gray-500">
          <input type="checkbox" className="mt-1 accent-red-500" />
          <p>
            By continuing, I agree to the{' '}
            <span className="text-red-500 cursor-pointer hover:underline">
              Terms of Use
            </span>{' '}
            &{' '}
            <span className="text-red-500 cursor-pointer hover:underline">
              Privacy Policy
            </span>.
          </p>
        </div>

      </div>
    </div>
  )
}

export default LoginSignup
