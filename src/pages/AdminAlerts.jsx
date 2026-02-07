import React, { useEffect, useState } from "react";
import AdminAside from "../components/AdminAside";
import { FaShieldAlt, FaTrash } from "react-icons/fa";
import { MdOutlineAccessTime } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";
import {
    getAllReportsApi,
    deleteReportApi,
    updateReportStatusApi,
} from "../services/allApis";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const AdminAlerts = () => {
    const navigate = useNavigate();
    const [allAlerts, setAllAlerts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [filterStatus, setFilterStatus] = useState("all");
    const [filterSeverity, setFilterSeverity] = useState("all");

    useEffect(() => {
        const userType = localStorage.getItem("userType");
        if (userType !== "admin") {
            toast.error("Access denied. Admin privileges required.");
            navigate("/overview");
            return;
        }
        fetchAllAlerts();
    }, []);

    const fetchAllAlerts = async () => {
        const token = localStorage.getItem("token");
        if (!token) {
            navigate("/login");
            return;
        }

        const reqHeader = {
            Authorization: `Bearer ${token}`,
        };

        try {
            setLoading(true);
            const result = await getAllReportsApi(reqHeader);
            if (result.status === 200) {
                setAllAlerts(result.data.reports);
            }
        } catch (error) {
            console.log(error);
            if (error.response?.status === 403) {
                toast.error("Access denied. Admin privileges required.");
                navigate("/overview");
            } else {
                toast.error("Failed to fetch alerts");
            }
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteAlert = async (alertId, alertType) => {
        if (
            !window.confirm(
                `Are you sure you want to delete this ${alertType} alert? This action cannot be undone.`
            )
        ) {
            return;
        }

        const token = localStorage.getItem("token");
        const reqHeader = {
            Authorization: `Bearer ${token}`,
        };

        try {
            const result = await deleteReportApi(alertId, reqHeader);
            if (result.status === 200) {
                toast.success("Alert deleted successfully");
                fetchAllAlerts();
            }
        } catch (error) {
            console.log(error);
            toast.error("Failed to delete alert");
        }
    };

    const handleStatusUpdate = async (reportId, newStatus) => {
        const token = localStorage.getItem("token");
        const reqHeader = {
            Authorization: `Bearer ${token}`,
        };

        try {
            const result = await updateReportStatusApi(
                reportId,
                { status: newStatus },
                reqHeader
            );
            if (result.status === 200) {
                toast.success(`Alert status updated to ${newStatus}`);
                fetchAllAlerts();
            }
        } catch (error) {
            console.log(error);
            toast.error("Failed to update status");
        }
    };

    const formatTimeAgo = (date) => {
        const now = new Date();
        const created = new Date(date);
        const diff = Math.floor((now - created) / 1000 / 60);
        if (diff < 60) return `${diff} minutes ago`;
        const hours = Math.floor(diff / 60);
        if (hours < 24) return `${hours} hours ago`;
        const days = Math.floor(hours / 24);
        return `${days} days ago`;
    };

    const filteredAlerts = allAlerts.filter((alert) => {
        const statusMatch =
            filterStatus === "all" || alert.status === filterStatus;
        const severityMatch =
            filterSeverity === "all" || alert.severity === filterSeverity;
        return statusMatch && severityMatch;
    });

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
                            <h1 className="text-4xl">Alert Management</h1>
                            <p className="text-lg">Manage all system alerts and reports</p>
                        </div>

                        {/* Filters */}
                        <div className="mt-6 flex gap-4">
                            <div className="flex flex-col gap-1">
                                <label className="text-sm font-semibold">Filter by Status:</label>
                                <select
                                    value={filterStatus}
                                    onChange={(e) => setFilterStatus(e.target.value)}
                                    className="border border-gray-300 rounded-xl p-2"
                                >
                                    <option value="all">All Status</option>
                                    <option value="Active">Active</option>
                                    <option value="Resolved">Resolved</option>
                                </select>
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="text-sm font-semibold">Filter by Severity:</label>
                                <select
                                    value={filterSeverity}
                                    onChange={(e) => setFilterSeverity(e.target.value)}
                                    className="border border-gray-300 rounded-xl p-2"
                                >
                                    <option value="all">All Severity</option>
                                    <option value="Low">Low</option>
                                    <option value="Medium">Medium</option>
                                    <option value="High">High</option>
                                </select>
                            </div>
                        </div>

                        {loading ? (
                            <div className="text-center py-10">
                                <p className="text-lg">Loading alerts...</p>
                            </div>
                        ) : (
                            <div className="flex flex-col gap-5 mt-6">
                                {filteredAlerts.length === 0 ? (
                                    <div className="border border-gray-200 rounded-2xl shadow p-8 bg-white">
                                        <p className="text-center text-gray-500">No alerts found</p>
                                    </div>
                                ) : (
                                    filteredAlerts.map((alert) => (
                                        <div
                                            key={alert._id}
                                            className="border border-gray-200 rounded-2xl shadow p-6 bg-white hover:shadow-xl transition"
                                        >
                                            <div className="grid grid-cols-12 gap-4">
                                                {/* Alert Severity Indicator */}
                                                <div className="flex items-center justify-center">
                                                    <div
                                                        className={`w-12 h-12 rounded-full ${alert.severity === "High"
                                                                ? "bg-red-800"
                                                                : alert.severity === "Medium"
                                                                    ? "bg-orange-600"
                                                                    : "bg-green-600"
                                                            }`}
                                                    ></div>
                                                </div>

                                                {/* Alert Details */}
                                                <div className="col-span-7">
                                                    <div className="flex items-center gap-3 mb-2">
                                                        <h2 className="text-xl font-semibold capitalize">
                                                            {alert.type}
                                                        </h2>
                                                        <span
                                                            className={`px-3 py-1 rounded-xl text-sm text-white ${alert.severity === "High"
                                                                    ? "bg-red-500"
                                                                    : alert.severity === "Medium"
                                                                        ? "bg-orange-500"
                                                                        : "bg-green-500"
                                                                }`}
                                                        >
                                                            {alert.severity}
                                                        </span>
                                                        <span
                                                            className={`px-3 py-1 rounded-xl text-sm ${alert.status === "Active"
                                                                    ? "bg-yellow-200 text-yellow-800"
                                                                    : "bg-green-200 text-green-800"
                                                                }`}
                                                        >
                                                            {alert.status}
                                                        </span>
                                                    </div>

                                                    <div className="flex items-center gap-2 mb-2">
                                                        <IoLocationOutline className="text-gray-600" />
                                                        <p className="text-base text-gray-700">
                                                            {alert.location}
                                                        </p>
                                                    </div>

                                                    <p className="text-sm text-gray-600 mt-2">
                                                        {alert.description}
                                                    </p>

                                                    <div className="flex items-center gap-2 mt-3 text-sm text-gray-500">
                                                        <MdOutlineAccessTime />
                                                        <span>{formatTimeAgo(alert.createdAt)}</span>
                                                    </div>
                                                </div>

                                                {/* Admin Actions */}
                                                <div className="col-span-4 flex flex-col gap-2 justify-center">
                                                    <p className="text-sm font-semibold mb-1">
                                                        Admin Actions:
                                                    </p>
                                                    <div className="flex gap-2">
                                                        <button
                                                            onClick={() =>
                                                                handleStatusUpdate(alert._id, "Active")
                                                            }
                                                            disabled={alert.status === "Active"}
                                                            className={`flex-1 py-2 px-3 rounded-xl text-sm transition ${alert.status === "Active"
                                                                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                                                    : "bg-yellow-500 text-white hover:bg-yellow-600"
                                                                }`}
                                                        >
                                                            Active
                                                        </button>
                                                        <button
                                                            onClick={() =>
                                                                handleStatusUpdate(alert._id, "Resolved")
                                                            }
                                                            disabled={alert.status === "Resolved"}
                                                            className={`flex-1 py-2 px-3 rounded-xl text-sm transition ${alert.status === "Resolved"
                                                                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                                                    : "bg-green-600 text-white hover:bg-green-700"
                                                                }`}
                                                        >
                                                            Resolved
                                                        </button>
                                                    </div>
                                                    <button
                                                        onClick={() =>
                                                            handleDeleteAlert(alert._id, alert.type)
                                                        }
                                                        className="bg-red-600 text-white py-2 px-3 rounded-xl hover:bg-red-700 transition flex items-center justify-center gap-1"
                                                    >
                                                        <FaTrash /> Delete Alert
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminAlerts;
