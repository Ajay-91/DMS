import React from "react";
import { Link } from "react-router-dom";
import { CiWarning } from "react-icons/ci";
import { FaBell } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import { MdSpaceDashboard } from "react-icons/md";
import { FaLongArrowAltRight } from "react-icons/fa";
import Footer from "../components/Footer";
import Header from "../components/Header";

const Home = () => {
  return (
    <div>
      <Header />
      <div>
        <div className="home-bg flex flex-col gap-5 pt-40 p-20 bg-[url(https://images.pexels.com/photos/14840720/pexels-photo-14840720.jpeg)]  bg-no-repeat bg-cover backdrop-blur-md">
          <h1 className="text-7xl">Disaster Support & Rescue System</h1>
          <p className="text-2xl">
            A centralized platform to report emergencies, monitor disaster
            alerts, and coordinate rapid response.
          </p>
          <div className="flex gap-3 mb-10">
            <Link to="/login">
              <button className="bg-white text-gray-600 p-2 rounded-2xl">
                Get Started
              </button>
            </Link>
            <button className="bg-red-600 text-white p-2 rounded-2xl flex items-center gap-2">
              <CiWarning /> Report an Emergency
            </button>
          </div>
          <hr className="w-180" />
          <div className="flex gap-40">
            <div>
              <h1 className="text-3xl">24/7</h1>
              <p>Monitoring</p>
            </div>
            <div>
              <h1 className="text-3xl">&lt;5min</h1>
              <p>Response Time</p>
            </div>
            <div>
              <h1 className="text-3xl">100%</h1>
              <p>Coverage</p>
            </div>
          </div>
        </div>

        <div className="p-20 flex flex-col items-center gap-5">
          <h1 className="text-5xl">Comprehensive Emergency Management</h1>
          <p className="text-xl">
            Integrated tools designed for rapid disaster response and effective
            coordination
          </p>

          <div className="mt-15">
            <div className="grid grid-cols-4 gap-8">
              <div className="flex flex-col gap-6 border border-gray-200 rounded-2xl shadow p-5 hover:shadow-xl transition">
                <FaBell className="text-4xl text-orange-500" />
                <h1 className="text-xl font-medium">Real-Time Alerts</h1>
                <p>
                  Receive and monitor ongoing disaster notifications with
                  instant updates and location-based alerts.
                </p>
              </div>
              <div className="flex flex-col gap-6 border border-gray-200 rounded-2xl shadow p-5 hover:shadow-xl transition">
                <CiWarning className="text-4xl text-red-500" />
                <h1 className="text-xl font-medium">Emergency Reporting</h1>
                <p>
                  Quickly submit disaster details for immediate attention with
                  geo-tagged information and media uploads.
                </p>
              </div>
              <div className="flex flex-col gap-6 border border-gray-200 rounded-2xl shadow p-5 hover:shadow-xl transition">
                <FaUsers className="text-4xl text-blue-500" />
                <h1 className="text-xl font-medium">Volunteer Coordination</h1>
                <p>
                  Efficiently assign and manage rescue tasks with real-time team
                  communication and resource tracking.
                </p>
              </div>
              <div className="flex flex-col gap-6 border border-gray-200 rounded-2xl shadow p-5 hover:shadow-xl transition ">
                <MdSpaceDashboard className="text-4xl text-green-500" />
                <h1 className="text-xl font-medium">System Dashboard</h1>
                <p>
                  Centralized overview of alerts, reports, and response status
                  with analytics and performance metrics.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-20 flex flex-col items-center gap-5">
          <h1 className="text-5xl">How It Works</h1>
          <p className="text-xl">
            Simple, efficient, and automated emergency response process
          </p>
          <div className="mt-10">
            <div className="grid grid-cols-3 gap-8">
              <div className="flex flex-col gap-3 items-center">
                <div className="w-30 h-30 rounded-full bg-red-600 flex justify-center items-center">
                  <CiWarning className="text-5xl text-white" />
                </div>
                <h1 className="text-xl font-medium">Report an Emergency</h1>
                <p>Submit incident details with location and severity level</p>
              </div>
              <div className="flex flex-col gap-3 items-center">
                <div className="w-30 h-30 rounded-full bg-yellow-500 flex justify-center items-center">
                  <FaBell className="text-5xl text-white" />
                </div>
                <h1 className="text-xl font-medium">
                  Alerts Generated & Monitored
                </h1>
                <p>
                  System processes and broadcasts alerts to relevant authorities
                </p>
              </div>
              <div className="flex flex-col gap-3 items-center">
                <div className="w-30 h-30 rounded-full bg-green-600 flex justify-center items-center">
                  <FaUsers className="text-5xl text-white" />
                </div>
                <h1 className="text-xl font-medium">
                  Response Teams Take Action
                </h1>
                <p>
                  Coordinated rescue efforts with volunteers and emergency
                  services
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="py-20 flex flex-col items-center gap-7 bg-red-700 text-white">
          <h1 className="text-5xl">Comprehensive Emergency Management</h1>
          <p className="text-xl">
            Integrated tools designed for rapid disaster response and effective
            coordination
          </p>
          <button className="flex gap-2 items-center p-3 bg-white text-black rounded-2xl">
            Access Dashboard
            <FaLongArrowAltRight />
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Home;
