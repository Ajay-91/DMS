import React, { useEffect, useState, useContext } from "react";
import Aside from "../components/Aside";
import { FaShieldAlt } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import { TiTickOutline } from "react-icons/ti";
import { RxExit } from "react-icons/rx";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { getUserReportsApi } from "../services/allApis";
import { authContext } from "../context/AuthContext";
import { jwtDecode } from "jwt-decode";

const Profile = () => {
  const navigate = useNavigate();
  const { token, logout } = useContext(authContext);

  // Decode user data from token locally
  const userData = token ? jwtDecode(token) : null;

  const [userStats, setUserStats] = useState({
    totalReports: 0,
    activeReports: 0,
    resolvedReports: 0,
  });

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }
    fetchUserStats();
  }, [token]);

  const fetchUserStats = async () => {
    try {
      const reqHeader = {
        Authorization: `Bearer ${token}`,
      };
      const result = await getUserReportsApi(reqHeader);
      if (result.status === 200) {
        const reports = result.data.reports;
        setUserStats({
          totalReports: reports.length,
          activeReports: reports.filter((each) => each.status === "Active").length,
          resolvedReports: reports.filter((each) => each.status === "Resolved").length,
        });
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to load profile data");
    }
  };

  const handleLogout = () => {
    logout(); // Use context logout

    toast.success("Logged out successfully");

    navigate("/login");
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
          <div className="p-5 flex flex-col gap-5 w-220">
            <div className="flex flex-col gap-2">
              <h1 className="text-4xl">Account Overview</h1>
              <p className="text-lg">Your session and access information</p>
            </div>
            <div className="flex flex-col gap-10 border border-gray-200 rounded-2xl shadow p-8">
              <div>
                <div className="flex gap-7 p-5">
                  <div className="w-20 h-20 rounded-full flex justify-center items-center text-white text-3xl bg-blue-950">
                    <FaUser />
                  </div>
                  <div>
                    <h1 className="text-3xl">{userData.userName || "User"}</h1>
                    <p className="text-base">Registered {userData.userType ? userData.userType.charAt(0).toUpperCase() + userData.userType.slice(1) : "User"}</p>
                  </div>
                </div>
                <hr className="text-gray-300 mt-3" />
              </div>
              <div>
                <div className="flex flex-col gap-1 p-5">
                  <h1 className="text-base">Full Name</h1>
                  <h1 className="text-xl">{userData.userName || "Not available"}</h1>
                </div>
                <hr className="text-gray-300 mt-3" />
              </div>

              <div>
                <div className="flex flex-col gap-1 p-5">
                  <h1 className="text-base">Email</h1>
                  <h1 className="text-xl">{userData.email || "Not available"}</h1>
                </div>
                <hr className="text-gray-300 mt-3" />
              </div>

              <div>
                <div className="flex flex-col gap-1 p-5">
                  <h1 className="text-base">Role</h1>
                  <div className={`${userData.userType === "volunteer" ? "text-green-600 bg-green-300" : "text-blue-600 bg-blue-300"} rounded p-1 w-fit px-3`}>
                    {userData.userType ? userData.userType.charAt(0).toUpperCase() + userData.userType.slice(1) : "User"}
                  </div>
                </div>
                <hr className="text-gray-300 mt-3" />
              </div>

              <div>
                <div className="flex flex-col gap-1 p-5">
                  <h1 className="text-sm">Session Status</h1>
                  <div className="text-green-500 flex gap-1 items-center">
                    <TiTickOutline /> <p>Active</p>
                  </div>
                </div>
                <hr className="text-gray-300 mt-3" />
              </div>

              {/* Account Activity - Hidden for Admins */}
              {userData.userType !== "admin" && (
                <div className="p-5 bg-gray-200 rounded-xl">
                  <h1 className="text-xl">Account Activity</h1>
                  <div className="grid grid-cols-3 gap-10 mt-3">
                    <div className="flex flex-col">
                      <h1 className="text-2xl">{userStats.totalReports}</h1>
                      <p>Reports Submitted</p>
                    </div>
                    <div className="flex flex-col">
                      <h1 className="text-2xl">{userStats.activeReports}</h1>
                      <p>Active Reports</p>
                    </div>
                    <div className="flex flex-col">
                      <h1 className="text-2xl">{userStats.resolvedReports}</h1>
                      <p>Resolved Reports</p>
                    </div>
                  </div>
                </div>
              )}

              <button
                onClick={handleLogout}
                className="bg-red-600 rounded-xl p-3 flex gap-2 justify-center items-center text-white hover:bg-red-700 transition"
              >
                {" "}
                <RxExit /> Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
