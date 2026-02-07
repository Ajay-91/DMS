import React, { useEffect, useState } from "react";
import Aside from "../components/Aside";
import { FaShieldAlt } from "react-icons/fa";
import { MdOutlineAccessTime } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";
import { getAllReportsApi, getUserReportsApi } from "../services/allApis";
import { useNavigate } from "react-router-dom";

const Overview = () => {
  const navigate = useNavigate();
  const [allReports, setAllReports] = useState([]);
  const [userReports, setUserReports] = useState([]);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    try {
      const allReportsResult = await getAllReportsApi(reqHeader);
      const userReportsResult = await getUserReportsApi(reqHeader);

      if (allReportsResult.status === 200) {
        setAllReports(allReportsResult.data.reports);
      }
      if (userReportsResult.status === 200) {
        setUserReports(userReportsResult.data.reports);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const activeAlerts = allReports.filter((each) => each.status === "Active");
  const resolvedIncidents = allReports.filter((each) => each.status === "Resolved");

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
          <div className="p-5">
            <div className="flex flex-col gap-2">
              <h1 className="text-4xl">System Overview</h1>
              <p className="text-lg">
                Live snapshot of ongoing emergency activity in your area
              </p>
            </div>
            <div className="py-10 grid grid-cols-4 gap-8">
              <div className="flex flex-col gap-3 border border-gray-200 rounded-2xl shadow p-5 py-10 hover:shadow-xl transition">
                <h1 className="text-base">Active Alerts</h1>
                <span className="text-5xl">{activeAlerts.length}</span>
                <p className="text-sm text-gray-500">
                  Ongoing emergencies in your region
                </p>
              </div>
              <div className="flex flex-col gap-3 border border-gray-200 rounded-2xl shadow p-5 py-10 hover:shadow-xl transition">
                <h1 className="text-base">Your Reports</h1>
                <span className="text-5xl">{userReports.length}</span>
                <p className="text-sm text-gray-500">
                  Submitted by you
                </p>
              </div>
              <div className="flex flex-col gap-3 border border-gray-200 rounded-2xl shadow p-5 py-10 hover:shadow-xl transition">
                <h1 className="text-base">Resolved Incidents</h1>
                <span className="text-5xl">{resolvedIncidents.length}</span>
                <p className="text-sm text-gray-500">
                  Closed incidents
                </p>
              </div>
              <div className="flex flex-col gap-3 border border-gray-200 rounded-2xl shadow p-5 py-10 hover:shadow-xl transition">
                <h1 className="text-base">Emergency Updates</h1>
                <span className="text-5xl">{allReports.length}</span>
                <p className="text-sm text-gray-500">Total reports</p>
              </div>
            </div>

            <div className="flex flex-col gap-3 border border-gray-200 rounded-2xl shadow p-8  ">
              <div className="flex justify-between">
                <h1>Recent Alerts</h1>
                <p>Last 24 hours</p>
              </div>
              {activeAlerts.slice(0, 5).map((report, index) => (
                <div key={index} className="rounded-2xl p-4 bg-gray-50 grid grid-cols-12 hover:bg-gray-100">
                  <div className="flex items-center justify-center">
                    <div className={`w-10 h-10 rounded ${report.severity === 'High' ? 'bg-red-800' :
                      report.severity === 'Medium' ? 'bg-orange-600' :
                        'bg-green-600'
                      }`}></div>
                  </div>
                  <div className="col-span-9">
                    <div className="flex items-center gap-3">
                      <h1 className="font-semibold capitalize">{report.type}</h1>
                      <span className={`p-1 px-2 rounded-xl text-sm ${report.severity === 'High' ? 'bg-red-500' :
                        report.severity === 'Medium' ? 'bg-orange-500' :
                          'bg-green-500'
                        }`}>
                        {report.severity}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <IoLocationOutline />
                      <p className="text-base">{report.location}</p>
                    </div>
                  </div>
                  <div className="col-span-2 flex gap-2 items-center">
                    <MdOutlineAccessTime />
                    {formatTimeAgo(report.createdAt)}
                  </div>
                </div>
              ))}
              {activeAlerts.length === 0 && (
                <p className="text-gray-500 text-center py-5">No active alerts at the moment</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;
