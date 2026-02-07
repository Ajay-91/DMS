import React, { useEffect, useState, useContext } from "react";
import AdminAside from "../components/AdminAside";
import { FaShieldAlt, FaUsers, FaExclamationTriangle } from "react-icons/fa";
import { MdPeople } from "react-icons/md";
import { getAllReportsApi, getUserStatsApi } from "../services/allApis";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { authContext } from "../context/AuthContext";

const AdminDashboard = () => {
    const navigate = useNavigate();
    const { token, userType } = useContext(authContext);
    const [stats, setStats] = useState({
        totalUsers: 0,
        citizens: 0,
        volunteers: 0,
        admins: 0,
    });
    const [reportStats, setReportStats] = useState({
        total: 0,
        active: 0,
        resolved: 0,
    });

    useEffect(() => {
        // Check if user is admin
        if (!token || userType !== "admin") {
            toast.error("Access denied. Admin login required.");
            navigate("/overview");
            return;
        }
        fetchStats();
    }, [token, userType]);

    const fetchStats = async () => {
        const reqHeader = {
            Authorization: `Bearer ${token}`,
        };

        try {
            // Fetch user stats
            const userStatsResult = await getUserStatsApi(reqHeader);
            if (userStatsResult.status === 200) {
                setStats(userStatsResult.data);
            }

            // Fetch report stats
            const reportsResult = await getAllReportsApi(reqHeader);
            if (reportsResult.status === 200) {
                const reports = reportsResult.data.reports;
                setReportStats({
                    total: reports.length,
                    active: reports.filter((r) => r.status === "Active").length,
                    resolved: reports.filter((r) => r.status === "Resolved").length,
                });
            }
        } catch (error) {
            console.log(error);
            if (error.response?.status === 403) {
                toast.error("Access denied. Admin login required.");
                navigate("/overview");
            } else {
                toast.error("Failed to fetch statistics");
            }
        }
    };

    return (
        <div className="grid grid-cols-6 h-screen overflow-hidden">
            <aside className="col-span-1">
                <AdminAside />
            </aside>

            <div className="col-span-5 flex flex-col h-screen">
                <header className="h-20 sticky top-0 flex items-center px-5 border-b border-gray-300 bg-white shrink-0">
                    <div className="flex items-center gap-3">
                        <FaShieldAlt className="text-4xl" />
                        <span className="font-semibold text-3xl">
                            Disaster Support & Rescue System - Admin Panel
                        </span>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto bg-gray-100 p-6">
                    <div className="p-5">
                        <div className="flex flex-col gap-2">
                            <h1 className="text-4xl">Admin Dashboard</h1>
                            <p className="text-lg">System overview and statistics</p>
                        </div>

                        {/* User Statistics */}
                        <div className="mt-10">
                            <h2 className="text-2xl font-semibold mb-4">User Statistics</h2>
                            <div className="grid grid-cols-4 gap-8">
                                <div className="flex flex-col gap-3 border border-gray-200 rounded-2xl shadow p-5 py-10 hover:shadow-xl transition bg-white">
                                    <div className="flex items-center gap-2">
                                        <FaUsers className="text-2xl text-blue-600" />
                                        <h1 className="text-base">Total Users</h1>
                                    </div>
                                    <span className="text-5xl">{stats.totalUsers}</span>
                                    <p className="text-sm text-gray-500">Registered users</p>
                                </div>
                                <div className="flex flex-col gap-3 border border-gray-200 rounded-2xl shadow p-5 py-10 hover:shadow-xl transition bg-white">
                                    <div className="flex items-center gap-2">
                                        <MdPeople className="text-2xl text-indigo-600" />
                                        <h1 className="text-base">Citizens</h1>
                                    </div>
                                    <span className="text-5xl">{stats.citizens}</span>
                                    <p className="text-sm text-gray-500">Regular users</p>
                                </div>
                                <div className="flex flex-col gap-3 border border-gray-200 rounded-2xl shadow p-5 py-10 hover:shadow-xl transition bg-white">
                                    <div className="flex items-center gap-2">
                                        <MdPeople className="text-2xl text-green-600" />
                                        <h1 className="text-base">Volunteers</h1>
                                    </div>
                                    <span className="text-5xl">{stats.volunteers}</span>
                                    <p className="text-sm text-gray-500">Active volunteers</p>
                                </div>
                                <div className="flex flex-col gap-3 border border-gray-200 rounded-2xl shadow p-5 py-10 hover:shadow-xl transition bg-white">
                                    <div className="flex items-center gap-2">
                                        <MdPeople className="text-2xl text-red-600" />
                                        <h1 className="text-base">Admins</h1>
                                    </div>
                                    <span className="text-5xl">{stats.admins}</span>
                                    <p className="text-sm text-gray-500">System administrators</p>
                                </div>
                            </div>
                        </div>

                        {/* Alert Statistics */}
                        <div className="mt-10">
                            <h2 className="text-2xl font-semibold mb-4">Alert Statistics</h2>
                            <div className="grid grid-cols-3 gap-8">
                                <div className="flex flex-col gap-3 border border-gray-200 rounded-2xl shadow p-5 py-10 hover:shadow-xl transition bg-white">
                                    <div className="flex items-center gap-2">
                                        <FaExclamationTriangle className="text-2xl text-gray-600" />
                                        <h1 className="text-base">Total Alerts</h1>
                                    </div>
                                    <span className="text-5xl">{reportStats.total}</span>
                                    <p className="text-sm text-gray-500">All-time reports</p>
                                </div>
                                <div className="flex flex-col gap-3 border border-gray-200 rounded-2xl shadow p-5 py-10 hover:shadow-xl transition bg-white">
                                    <div className="flex items-center gap-2">
                                        <FaExclamationTriangle className="text-2xl text-yellow-600" />
                                        <h1 className="text-base">Active Alerts</h1>
                                    </div>
                                    <span className="text-5xl">{reportStats.active}</span>
                                    <p className="text-sm text-gray-500">Ongoing emergencies</p>
                                </div>
                                <div className="flex flex-col gap-3 border border-gray-200 rounded-2xl shadow p-5 py-10 hover:shadow-xl transition bg-white">
                                    <div className="flex items-center gap-2">
                                        <FaExclamationTriangle className="text-2xl text-green-600" />
                                        <h1 className="text-base">Resolved</h1>
                                    </div>
                                    <span className="text-5xl">{reportStats.resolved}</span>
                                    <p className="text-sm text-gray-500">Closed incidents</p>
                                </div>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="mt-10">
                            <h2 className="text-2xl font-semibold mb-4">Quick Actions</h2>
                            <div className="grid grid-cols-2 gap-5">
                                <button
                                    onClick={() => navigate("/admin/users")}
                                    className="border border-gray-200 rounded-2xl shadow p-6 hover:shadow-xl transition bg-white text-left"
                                >
                                    <h3 className="text-xl font-semibold mb-2">
                                        Manage Users
                                    </h3>
                                    <p className="text-gray-600">
                                        View, edit, and delete user accounts
                                    </p>
                                </button>
                                <button
                                    onClick={() => navigate("/admin/alerts")}
                                    className="border border-gray-200 rounded-2xl shadow p-6 hover:shadow-xl transition bg-white text-left"
                                >
                                    <h3 className="text-xl font-semibold mb-2">
                                        Manage Alerts
                                    </h3>
                                    <p className="text-gray-600">
                                        Review and manage all system alerts
                                    </p>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
