import React, { useEffect, useState } from "react";
import { MdOutlineAccessTime } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";
import Aside from "../components/Aside";
import { FaShieldAlt } from "react-icons/fa";
import { getAllReportsApi } from "../services/allApis";
import { useNavigate } from "react-router-dom";

const Alerts = () => {
  const navigate = useNavigate();
  const [allReports, setAllReports] = useState([]);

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
      const result = await getAllReportsApi(reqHeader);
      if (result.status === 200) {
        setAllReports(result.data.reports);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const activeAlerts = allReports.filter(r => r.status === "Active");
  const resolvedAlerts = allReports.filter(r => r.status === "Resolved");

  const formatDate = (date) => {
    return new Date(date).toLocaleString();
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'High': return 'bg-red-400';
      case 'Medium': return 'bg-orange-400';
      case 'Low': return 'bg-green-400';
      default: return 'bg-gray-400';
    }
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
              <h1 className="text-4xl">Emergency Alerts</h1>
              <p className="text-lg">Active and recent incidents</p>
            </div>

            <div>
              <h1 className="mb-4">Active Alerts ({activeAlerts.length})</h1>
              <div className="flex flex-col gap-3">
                {activeAlerts.map((report, index) => (
                  <div key={index} className="grid grid-cols-12 border border-red-500 rounded-2xl shadow-red-400 p-5 hover:shadow-sm transition">
                    <div className="flex justify-center">
                      <div className={`w-10 h-10 rounded ${report.severity === 'High' ? 'bg-red-800' :
                        report.severity === 'Medium' ? 'bg-orange-600' :
                          'bg-green-600'
                        }`}></div>
                    </div>
                    <div className="col-span-11 flex flex-col gap-2">
                      <div className="flex items-center gap-3">
                        <h1 className="font-semibold capitalize">{report.type}</h1>
                        <span className={`p-1 px-2 rounded-xl text-sm ${getSeverityColor(report.severity)}`}>
                          {report.severity}
                        </span>
                        <span className="p-1 px-2 rounded-xl text-sm bg-red-400">
                          Active
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <IoLocationOutline />
                        <p className="text-base">{report.location}</p>
                      </div>
                      <h1>{report.description}</h1>
                      <div className="flex gap-2 items-center">
                        <MdOutlineAccessTime />
                        {formatDate(report.createdAt)}
                      </div>
                    </div>
                  </div>
                ))}
                {activeAlerts.length === 0 && (
                  <p className="text-gray-500 text-center py-5">No active alerts</p>
                )}
              </div>
            </div>

            <div>
              <h1 className="mb-4">Recently Resolved ({resolvedAlerts.length})</h1>
              <div className="flex flex-col gap-3">
                {resolvedAlerts.map((report, index) => (
                  <div key={index} className="grid grid-cols-12 border border-gray-200 rounded-2xl shadow p-5 hover:shadow-sm transition">
                    <div className="flex justify-center">
                      <div className="w-10 h-10 rounded bg-green-500"></div>
                    </div>
                    <div className="col-span-11 flex flex-col gap-2">
                      <div className="flex items-center gap-3">
                        <h1 className="font-semibold capitalize">{report.type}</h1>
                        <span className={`p-1 px-2 rounded-xl text-sm ${getSeverityColor(report.severity)}`}>
                          {report.severity}
                        </span>
                        <span className="p-1 px-2 rounded-xl text-sm bg-green-400">
                          Resolved
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <IoLocationOutline />
                        <p className="text-base">{report.location}</p>
                      </div>
                      <h1>{report.description}</h1>
                      <div className="flex gap-2 items-center">
                        <MdOutlineAccessTime />
                        {formatDate(report.createdAt)}
                      </div>
                    </div>
                  </div>
                ))}
                {resolvedAlerts.length === 0 && (
                  <p className="text-gray-500 text-center py-5">No resolved alerts</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Alerts;
