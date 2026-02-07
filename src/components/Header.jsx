import React from 'react'
import { FaShieldAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <nav className="bg-[#0b1f3a] text-gray-200 p-5">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <FaShieldAlt className="text-4xl" />
          <span className="text-white font-semibold text-3xl">
            Disaster Support & Rescue System
          </span>
        </div>

        <Link to="/login">
          <button className=" bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition">
            Login
          </button>
        </Link>
      </div>
    </nav>
  )
}

export default Header