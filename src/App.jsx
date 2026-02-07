import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import Signup from "./pages/Signup";
import PNF from "./pages/PNF";
import Loader from "./pages/Loader";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Overview from "./pages/Overview";
import Alerts from "./pages/Alerts";
import Report from "./pages/Report";
import AdminDashboard from "./pages/AdminDashboard";
import UserManagement from "./pages/UserManagement";
import AdminAlerts from "./pages/AdminAlerts";
import { ToastContainer, Slide } from "react-toastify";
import { AuthProvider } from "./context/AuthContext";

function App() {
  const [isLogin, setIsLogin] = useState(false);
  const [isHome, setIsHome] = useState(false);

  setTimeout(() => {
    setIsHome(true);
  }, 3000);

  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={isHome ? <Home /> : <Loader />} />
        <Route path="/register" element={<Signup />} />
        <Route path="/login" element={<Signup isLogin={!isLogin} />} />
        <Route path="/overview" element={<Overview />} />
        <Route path="/alert" element={<Alerts />} />
        <Route path="/report" element={<Report />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<UserManagement />} />
        <Route path="/admin/alerts" element={<AdminAlerts />} />
        <Route path="/*" element={<PNF />} />
      </Routes>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Slide}
      />
    </AuthProvider>
  );
}

export default App;
