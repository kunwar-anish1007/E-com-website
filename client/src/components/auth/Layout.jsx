import React from 'react'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row">
      {/* Left Section */}
      <div className="hidden lg:flex flex-col justify-center items-center w-1/2 bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800 text-white p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20 backdrop-blur-sm"></div>
        <div className="relative z-10 text-center">
          <h1 className="text-6xl font-extrabold mb-4 tracking-tight text-white animate-fadeSlideUp">
  Welcome Back
</h1>

          <p className="text-lg text-gray-200 max-w-sm mx-auto leading-relaxed">
            Sign in or create an account to enjoy a smooth shopping experience.
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex justify-center items-center w-full lg:w-1/2 bg-gradient-to-b from-gray-50 to-white">
        <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8 border border-gray-100">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default Layout
