import React, { useEffect, useState } from "react";
import AdminAside from "../components/AdminAside";
import { FaShieldAlt, FaTrash } from "react-icons/fa";
import { MdEdit } from "react-icons/md";
import {
  getAllUsersApi,
  deleteUserApi,
  updateUserRoleApi,
} from "../services/allApis";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const UserManagement = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [newRole, setNewRole] = useState("");

  useEffect(() => {
    const userType = localStorage.getItem("userType");
    if (userType !== "admin") {
      toast.error("Access denied. Admin privileges required.");
      navigate("/overview");
      return;
    }
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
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
      const result = await getAllUsersApi(reqHeader);
      if (result.status === 200) {
        setUsers(result.data.users);
      }
    } catch (error) {
      console.log(error);
      if (error.response?.status === 403) {
        toast.error("Access denied. Admin privileges required.");
        navigate("/overview");
      } else {
        toast.error("Failed to fetch users");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (userId, userName) => {
    if (
      !window.confirm(`Are you sure you want to delete user "${userName}"?`)
    ) {
      return;
    }

    const token = localStorage.getItem("token");
    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    try {
      const result = await deleteUserApi(userId, reqHeader);
      if (result.status === 200) {
        toast.success("User deleted successfully");
        fetchUsers();
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to delete user");
    }
  };

  const openRoleModal = (user) => {
    setSelectedUser(user);
    setNewRole(user.userType);
    setShowRoleModal(true);
  };

  const handleUpdateRole = async () => {
    if (!newRole || newRole === selectedUser.userType) {
      setShowRoleModal(false);
      return;
    }

    const token = localStorage.getItem("token");
    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    try {
      const result = await updateUserRoleApi(
        selectedUser._id,
        { userType: newRole },
        reqHeader,
      );
      if (result.status === 200) {
        toast.success("User role updated successfully");
        setShowRoleModal(false);
        fetchUsers();
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to update user role");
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
              <h1 className="text-4xl">User Management</h1>
              <p className="text-lg">Manage all registered users</p>
            </div>

            {loading ? (
              <div className="text-center py-10">
                <p className="text-lg">Loading users...</p>
              </div>
            ) : (
              <div className="mt-8">
                <div className="border border-gray-200 rounded-2xl shadow bg-white overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-200">
                      <tr>
                        <th className="p-4 text-left">Name</th>
                        <th className="p-4 text-left">Email</th>
                        <th className="p-4 text-left">Role</th>
                        <th className="p-4 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr
                          key={user._id}
                          className="border-t hover:bg-gray-50"
                        >
                          <td className="p-4">{user.userName}</td>
                          <td className="p-4">{user.email}</td>
                          <td className="p-4">
                            <span
                              className={`px-3 py-1 rounded-xl text-sm ${
                                user.userType === "admin"
                                  ? "bg-red-200 text-red-800"
                                  : user.userType === "volunteer"
                                    ? "bg-green-200 text-green-800"
                                    : "bg-blue-200 text-blue-800"
                              }`}
                            >
                              {user.userType
                                ? user.userType.charAt(0).toUpperCase() +
                                  user.userType.slice(1)
                                : "User"}
                            </span>
                          </td>
                          <td className="p-4">
                            <div className="flex gap-2 justify-center">
                              <button
                                onClick={() => openRoleModal(user)}
                                className="bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-1"
                              >
                                <MdEdit /> Edit Role
                              </button>
                              <button
                                onClick={() =>
                                  handleDeleteUser(user._id, user.userName)
                                }
                                className="bg-red-600 text-white px-3 py-2 rounded-lg hover:bg-red-700 transition flex items-center gap-1"
                              >
                                <FaTrash /> Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {users.length === 0 && (
                    <div className="text-center py-10 text-gray-500">
                      No users found
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Role Change Modal */}
      {showRoleModal && (
        <div className="fixed inset-0 bg-blur  bg-opacity-15 flex items-center justify-center z-50">
          <div className="bg-black text-white rounded-2xl p-8 w-96">
            <h2 className="text-2xl font-semibold mb-4">Change User Role</h2>
            <p className="mb-4">
              User: <strong>{selectedUser?.userName}</strong>
            </p>
            <select
              value={newRole}
              onChange={(e) => setNewRole(e.target.value)}
              className="w-full bg-black text-white border border-gray-300 rounded-xl p-3 mb-4"
            >
              <option value="citizen">Citizen</option>
              <option value="volunteer">Volunteer</option>
              <option value="admin">Admin</option>
            </select>
            <div className="flex gap-3">
              <button
                onClick={handleUpdateRole}
                className="flex-1 bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700"
              >
                Update
              </button>
              <button
                onClick={() => setShowRoleModal(false)}
                className="flex-1 bg-gray-300 text-gray-800 py-2 rounded-xl hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;
