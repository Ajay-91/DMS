import React from "react";
import { FaShieldAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#0b1f3a] text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between gap-8">
        <div className="max-w-md">
          <div className="flex items-center gap-3 mb-4">
            <FaShieldAlt className="text-4xl" />
            <h2 className="text-white text-xl font-semibold">
              Disaster Support & Rescue System
            </h2>
          </div>

          <p className="text-sm">
            Building reliable digital infrastructure for disaster preparedness
            and response.
          </p>
        </div>

        <div className="flex gap-8 text-sm text-gray-300">
          <span className="hover:text-white cursor-pointer">About</span>
          <span className="hover:text-white cursor-pointer">Contact</span>
          <span className="hover:text-white cursor-pointer">Support</span>
        </div>
      </div>

      <hr className="text-gray-600" />

      <div className="text-center text-sm text-gray-400 py-4">
        © 2025 Disaster Support & Rescue System. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
