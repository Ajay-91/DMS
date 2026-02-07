import React, { useEffect, useState, useContext } from "react";
import { MdHome } from "react-icons/md";
import { FaShieldAlt } from "react-icons/fa";
import { CiWarning } from "react-icons/ci";
import { FaBell } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import { Link } from "react-router-dom";
import { authContext } from "../context/AuthContext";

const Aside = () => {
  const { userType } = useContext(authContext);
  const role = userType || "citizen"; // Default to citizen if not set
  return (
    <div>
      <nav className="aside-bar bg-[#0b1f3a] text-indigo-50 min-h-screen sticky top-0 flex  flex-col justify-between">
        <div className="flex flex-col">
          <div className="flex items-center gap-3 p-5">
            <FaShieldAlt className="text-5xl" />
            <span className="text-white font-semibold text-2xl">DSRS</span>
          </div>
          <div className="ps-7 flex gap-3">
            <span className="font-bold">{role}</span> Portal
          </div>
        </div>
        <ul className="aside-list text-lg gap-10">
          <Link to={"/overview"} className="cursor-pointer">
            <li>
              <span>
                <MdHome />
              </span>
              Overview
            </li>
          </Link>
          <Link to={"/report"} className="cursor-pointer">
            <li>
              <span>
                <CiWarning />
              </span>
              {
                role === "citizen" ? "Report Emergency" : "Alert Manager"
              }
            </li>
          </Link>
          <Link to={"/alert"} className="cursor-pointer">
            <li>
              <span>
                <FaBell />
              </span>
              Alerts
            </li>
          </Link>
        </ul>
        <div>
          <Link
            to={"/profile"}
            className="flex items-center gap-3 p-5 cursor-pointer"
          >
            <span>
              <FaUser className="text-xl" />
            </span>
            <p className="text-white font-semibold text-2xl">Profile</p>
          </Link>
        </div>
      </nav>
    </div>
  );
};

export default Aside;
