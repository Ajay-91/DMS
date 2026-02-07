import React, { useEffect, useState, useContext } from "react";
import Aside from "../components/Aside";
import { FaShieldAlt } from "react-icons/fa";
import { addReportApi, getAllReportsApi, updateReportStatusApi } from "../services/allApis";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { MdOutlineAccessTime } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";
import { authContext } from "../context/AuthContext";

const Report = () => {
  const navigate = useNavigate();
  const { token, userType } = useContext(authContext);

  const [formData, setFormData] = useState({
    type: "",
    location: "",
    severity: "",
    description: "",
  });
  const [allAlerts, setAllAlerts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    // If volunteer, fetch all alerts
    if (userType === "volunteer") {
      fetchAllAlerts();
    }
  }, [token, userType]);

  const fetchAllAlerts = async () => {
    try {
      setLoading(true);
      const reqHeader = {
        Authorization: `Bearer ${token}`,
      };
      const result = await getAllReportsApi(reqHeader);
      if (result.status === 200) {
        setAllAlerts(result.data.reports);
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch alerts");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async () => {
    const { type, location, severity, description } = formData;

    if (!type || !location || !severity || !description) {
      toast.warning("Please fill all required fields");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login to submit a report");
      navigate("/login");
      return;
    }

    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    try {
      const result = await addReportApi(formData, reqHeader);
      if (result.status === 201) {
        toast.success("Report submitted successfully");
        setFormData({ type: "", location: "", severity: "", description: "" });
        navigate("/overview");
      } else {
        toast.error(result.response?.data?.message || "Failed to submit report");
      }
    } catch (error) {
      console.log(error);
      toast.error("An error occurred");
    }
  };

  const handleStatusUpdate = async (reportId, newStatus) => {
    try {
      const reqHeader = {
        Authorization: `Bearer ${token}`,
      };
      const result = await updateReportStatusApi(reportId, { status: newStatus }, reqHeader);
      if (result.status === 200) {
        toast.success(`Alert status updated to ${newStatus}`);
        // Refresh alerts list
        fetchAllAlerts();
      } else {
        toast.error("Failed to update status");
      }
    } catch (error) {
      console.log(error);
      toast.error("An error occurred while updating status");
    }
  };

  const formatTimeAgo = (date) => {
    const now = new Date();
    const created = new Date(date);
    const diff = Math.floor((now - created) / 1000 / 60); // minutes
    if (diff < 60) return `${diff} minutes ago`;
    const hours = Math.floor(diff / 60);
    if (hours < 24) return `${hours} hours ago`;
    const days = Math.floor(hours / 24);
    return `${days} days ago`;
  };

  return (
    <div className="grid grid-cols-6 h-screen overflow-hidden">
      <aside className="col-span-1">
        <Aside />
      </aside>

      <div className="col-span-5 flex flex-col h-screen">
        <header className="h-20 sticky top-0 flex items-center px-5 border-b border-gray-300 bg-white shrink-0">
          <div className="flex items-center gap-3">
            <FaShieldAlt className="text-4xl" />
            <span className="font-semibold text-3xl">
              Disaster Support & Rescue System
            </span>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto bg-gray-100 p-6">
          <div className="p-5 flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <h1 className="text-4xl">
                {userType === "volunteer" ? "Alert Management" : "Report Emergency"}
              </h1>
              <p className="text-lg">
                {userType === "volunteer"
                  ? "Manage and update the status of emergency alerts"
                  : "Report a new disaster or emergency situation in your area"}
              </p>
            </div>

            {userType === "volunteer" ? (
              <div className="flex flex-col gap-5">
                {loading ? (
                  <div className="text-center py-10">
                    <p className="text-lg">Loading alerts...</p>
                  </div>
                ) : allAlerts.length === 0 ? (
                  <div className="border border-gray-200 rounded-2xl shadow p-8">
                    <p className="text-center text-gray-500">No alerts available</p>
                  </div>
                ) : (
                  allAlerts.map((alert) => (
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
                            <p className="text-base text-gray-700">{alert.location}</p>
                          </div>

                          <p className="text-sm text-gray-600 mt-2">
                            {alert.description}
                          </p>

                          <div className="flex items-center gap-2 mt-3 text-sm text-gray-500">
                            <MdOutlineAccessTime />
                            <span>{formatTimeAgo(alert.createdAt)}</span>
                          </div>
                        </div>

                        {/* Status Update Buttons */}
                        <div className="col-span-4 flex flex-col gap-2 justify-center">
                          <p className="text-sm font-semibold mb-1">Task Actions:</p>
                          <button
                            onClick={() => handleStatusUpdate(alert._id, "Active")}
                            disabled={alert.status === "Active" || alert.status === "Resolved"}
                            className={`py-2 px-4 rounded-xl transition ${alert.status === "Active" || alert.status === "Resolved"
                              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                              : "bg-yellow-500 text-white hover:bg-yellow-600"
                              }`}
                          >
                            Accept Task
                          </button>
                          <button
                            onClick={() => handleStatusUpdate(alert._id, "Resolved")}
                            disabled={alert.status === "Resolved" || alert.status !== "Active"}
                            className={`py-2 px-4 rounded-xl transition ${alert.status === "Resolved" || alert.status !== "Active"
                              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                              : "bg-green-600 text-white hover:bg-green-700"
                              }`}
                          >
                            Complete Task
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            ) : (
              // Regular User Report Form
              <div className="flex flex-col gap-5 border border-gray-200 rounded-2xl shadow p-8 w-220">
                <div className="flex flex-col gap-2">
                  <label className="font-semibold" htmlFor="box1">
                    Disaster Type *
                  </label>
                  <select
                    className="bg-gray-200 p-2 text-gray-600 rounded-xl"
                    name="type"
                    id="box1"
                    value={formData.type}
                    onChange={handleInputChange}
                  >
                    <option value="">Select disaster type</option>
                    <option value="fire">Fire</option>
                    <option value="flood">Flood</option>
                    <option value="earthquake">Earthquake</option>
                    <option value="landslide">Landslide</option>
                    <option value="storm">Storm</option>
                    <option value="others">Others</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="font-semibold" htmlFor="box2">
                    Location *
                  </label>
                  <input
                    id="box2"
                    type="text"
                    name="location"
                    placeholder="Enter exact location or address"
                    className="bg-gray-200 p-2 text-gray-600 rounded-xl"
                    value={formData.location}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <p className="font-semibold">Severity Levels *</p>
                  <div className="flex gap-5">
                    <div className="flex gap-1 items-center">
                      <input
                        type="radio"
                        name="severity"
                        id="low"
                        value="Low"
                        checked={formData.severity === "Low"}
                        onChange={handleInputChange}
                      />
                      <label htmlFor="low" className="text-green-600 text-sm">
                        Low
                      </label>
                    </div>
                    <div className="flex gap-1 items-center">
                      <input
                        type="radio"
                        name="severity"
                        id="medium"
                        value="Medium"
                        checked={formData.severity === "Medium"}
                        onChange={handleInputChange}
                      />
                      <label htmlFor="medium" className="text-orange-600 text-sm">
                        Medium
                      </label>
                    </div>
                    <div className="flex gap-1 items-center">
                      <input
                        type="radio"
                        name="severity"
                        id="high"
                        value="High"
                        checked={formData.severity === "High"}
                        onChange={handleInputChange}
                      />
                      <label htmlFor="high" className="text-red-600 text-sm">
                        High
                      </label>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="font-semibold" htmlFor="box4">
                    Description *
                  </label>
                  <textarea
                    className="bg-gray-200 p-2 text-gray-600 rounded-xl"
                    name="description"
                    id="box4"
                    placeholder="Provide detailed information about the emergency..."
                    value={formData.description}
                    onChange={handleInputChange}
                  ></textarea>
                </div>

                <button
                  className="bg-blue-950 text-white p-3 rounded-xl"
                  onClick={handleSubmit}
                >
                  Submit Report
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Report;
