import React from "react";
import { MdHome, MdPeople } from "react-icons/md";
import { FaShieldAlt } from "react-icons/fa";
import { CiWarning } from "react-icons/ci";
import { FaUser } from "react-icons/fa";
import { Link } from "react-router-dom";

const AdminAside = () => {
    return (
        <div>
            <nav className="aside-bar bg-[#0b1f3a] text-indigo-50 min-h-screen sticky top-0 flex flex-col justify-between">
                <div className="flex flex-col">
                    <div className="flex items-center gap-3 p-5">
                        <FaShieldAlt className="text-5xl" />
                        <span className="text-white font-semibold text-2xl">DSRS</span>
                    </div>
                    <div className="ps-7 flex gap-3">
                        <span className="font-bold">Admin</span> Portal
                    </div>
                </div>
                <ul className="aside-list text-lg gap-10">
                    <Link to={"/admin"} className="cursor-pointer">
                        <li>
                            <span>
                                <MdHome />
                            </span>
                            Dashboard
                        </li>
                    </Link>
                    <Link to={"/admin/users"} className="cursor-pointer">
                        <li>
                            <span>
                                <MdPeople />
                            </span>
                            User Management
                        </li>
                    </Link>
                    <Link to={"/admin/alerts"} className="cursor-pointer">
                        <li>
                            <span>
                                <CiWarning />
                            </span>
                            Alert Management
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

export default AdminAside;
