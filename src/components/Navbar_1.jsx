import React from 'react'

const Navbar = () => {
  return (
    <nav className="fixed  bg-pink-500 top-0 w-full z-50 text-white px-6 py-4 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="text-2xl text-black font-bold">iTask</div>
        <ul className="hidden text-white md:flex space-x-6">
          <li><a href="#" className= " hover:text-gray-300">Home</a></li>
          <li><a href="#" className="hover:text-gray-300">Your Tasks</a></li>
        </ul>
      </div>
    </nav>
  )
}


export default Navbar
