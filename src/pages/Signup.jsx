import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { FaShieldAlt } from "react-icons/fa";
import { registerUser, loginUser } from "../services/allApis";
import { CgLayoutGrid } from "react-icons/cg";
import { toast } from "react-toastify";
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";
import { googleLoginApi } from "../services/allApis";
import { useContext } from "react";
import { authContext } from "../context/AuthContext";

const Signup = ({ isLogin }) => {
  const navigate = useNavigate();
  const { login: authLogin } = useContext(authContext);
  const [isGoogleSuccess, setIsGoogleSuccess] = useState(false);
  const [userData, setUserData] = useState({
    userName: "",
    password: "",
    email: "",
    mobileNo: "",
    userType: "citizen"
  })

  const onRegisterClick = async () => {
    try {
      if (userData.userName == "" || userData.password == "" || userData.email == "" || userData.mobileNo == "" || userData.userType == "") {
        toast.error("Please fill all the fields");
        return;
      }

      let apiResponse = await registerUser(userData);
      if (apiResponse.status == 201) {
        toast.success("successfully Registered")
        console.log(apiResponse.data);
        navigate("/login")
      }
    } catch (error) {
      console.log(error);
      if (error.response) {
        toast.error(error.response.data.message || "Registration failed")
      } else {
        toast.error("Something went wrong. Please check if the server is running.");
      }
    }
  }

  const onLoginClick = async () => {
    try {
      if (!userData.email || !userData.password) {
        toast.error("Please fill all the fields");
        return;
      }

      let reqBody = {
        email: userData.email,
        password: userData.password
      }
      let apiResponse = await loginUser(reqBody)
      if (apiResponse.status == 200) {
        toast.success("Successfully Logged In")
        console.log(apiResponse.data)
        const token = apiResponse.data.token;

        // Decode token to get userType for redirect
        const decoded = jwtDecode(token);
        authLogin(token, decoded.userType);


        // Redirect based on user type
        if (decoded.userType === "admin") {
          navigate("/admin");
        } else {
          navigate("/overview");
        }
      }
    } catch (error) {
      console.log(error)
      if (error.response) {
        toast.error(error.response.data.message || "Login failed")
      } else {
        toast.error("Something went wrong. Please check if the server is running.")
      }
    }
  }

  const decodeFn = async (credentials) => {
    let decodeData = jwtDecode(credentials.credential);
    let payload = {
      userName: decodeData.name,
      email: decodeData.email,
    }
    // Attempt login/check existence
    try {
      let apiResponse = await googleLoginApi(payload);
      if (apiResponse.status == 200) {
        if (apiResponse.data.isNewUser) {
          // New User - Show completion form
          setIsGoogleSuccess(true);
          setUserData({ ...userData, email: decodeData.email, userName: decodeData.name });
          toast.info("Please complete your profile details");
        } else {
          // Existing User - Login Success
          toast.success("Successfully Logged In")
          const token = apiResponse.data.token;

          // Decode token to get userType for redirect
          const decoded = jwtDecode(token);
          authLogin(token, decoded.userType);

          // Redirect based on user type
          if (decoded.userType === "admin") {
            navigate("/admin");
          } else {
            navigate("/overview");
          }
        }
      }
    } catch (err) {
      console.log(err)
      if (err.response) {
        toast.error(err.response.data.message || "Google Login Failed");
      } else {
        toast.error("Google Login Failed. Please check if the server is running.");
      }
    }
  }

  const completeGoogleRegistration = async () => {
    if (!userData.mobileNo || !userData.userType) {
      toast.warning("Please fill mobile number and user type");
      return;
    }
    try {
      let apiResponse = await googleLoginApi(userData); // Sending all data now
      if (apiResponse.status == 201) {
        toast.success("Registration Successful")
        const token = apiResponse.data.token;

        // Decode token to get userType for redirect
        const decoded = jwtDecode(token);
        authLogin(token, decoded.userType);


        // Redirect based on user type
        if (decoded.userType === "admin") {
          navigate("/admin");
        } else {
          navigate("/overview");
        }
      }
    } catch (err) {
      console.log(err);
      if (err.response) {
        toast.error(err.response.data.message || "Registration Failed");
      } else {
        toast.error("Registration Failed. Please check if the server is running.");
      }
    }
  }

  return (
    <div className="px-30 grid grid-cols-2 gap-5 bg-[url(https://images.pexels.com/photos/28571448/pexels-photo-28571448.jpeg)]   bg-cover h-full">
      <div className="flex items-center gap-3 p-5">
        <FaShieldAlt className="text-8xl text-white " />
        <span className="text-white font-semibold text-5xl">
          Disaster Support & Rescue System
        </span>
      </div>
      <div className=" flex flex-col justify-center items-start h-screen ">
        <div className="bg-white shadow opacity-85 p-15 rounded-xl w-120">
          <div className="flex flex-col items-center justify-center">
            <img
              className="w-20"
              src="https://upload.wikimedia.org/wikipedia/commons/9/99/Sample_User_Icon.png"
              alt=""
            />
            <h2 className="text-xl font-bold mb-4">
              {isLogin ? "Login" : "Register"}
            </h2>
          </div>


          {/* Show fields if Registering OR Google Partial Success */}
          {(!isLogin || isGoogleSuccess) && (
            <>
              {!isGoogleSuccess && ( // Show username only if normal register (Google provides it)
                <input
                  className="border p-2 w-full mb-3"
                  placeholder="UserName"
                  value={userData.userName}
                  onChange={(e) => setUserData({ ...userData, userName: e.target.value })}
                />
              )}

              <select
                className="border p-2 w-full mb-4"
                value={userData.userType}
                onChange={(e) => setUserData({ ...userData, userType: e.target.value })}
              >
                <option value="citizen">Citizen</option>
                <option value="volunteer">Volunteer</option>
              </select>
              <input
                className="border p-2 w-full mb-3"
                placeholder="Mobile No"
                value={userData.mobileNo}
                onChange={(e) => setUserData({ ...userData, mobileNo: e.target.value })}
              />
            </>
          )}
          <input
            className="border p-2 w-full mb-3"
            placeholder="Email"
            value={userData.email}
            onChange={(e) => setUserData({ ...userData, email: e.target.value })}
            disabled={isGoogleSuccess} // Disable email edit for Google users
          />

          {!isGoogleSuccess && (
            <input
              type="password"
              className="border p-2 w-full mb-3"
              placeholder="Password"
              value={userData.password}
              onChange={(e) => setUserData({ ...userData, password: e.target.value })}
            />
          )}

          {isGoogleSuccess ? (
            <button
              onClick={completeGoogleRegistration}
              className="bg-green-600 text-white w-full py-2 rounded cursor-pointer"
            >
              Complete Registration
            </button>
          ) : (
            <>
              {isLogin ? (
                <button
                  onClick={onLoginClick}
                  className="bg-blue-600 text-white w-full py-2 rounded cursor-pointer"
                >
                  Login
                </button>
              ) : (
                <button
                  onClick={onRegisterClick}
                  className="bg-blue-600 text-white w-full py-2 rounded cursor-pointer"
                >
                  Register
                </button>
              )}
              <span>------------------------OR----------------------------</span>
              <GoogleLogin
                onSuccess={credentialResponse => {
                  decodeFn(credentialResponse)
                }}
                onError={() => {
                  console.log('Login Failed');
                }}
              />
            </>
          )}

          {isLogin ? (
            <div className="mt-5 flex gap-2 justify-center">
              <h1>Are u a new user? </h1>
              <Link className="text-blue-600 hover:text-red-600" to="/register">
                Register
              </Link>
            </div>
          ) : (
            <div className="mt-5 flex gap-2 justify-center">
              <h1>Are u already a user? </h1>
              <Link className="text-blue-600 hover:text-red-600" to="/login">
                Login
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Signup;
