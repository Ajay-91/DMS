import axiosconfig from "./axiosConfig";
import { baseUrl } from "./baseUrl";

export const registerUser = async (reqBody) => {
    return await axiosconfig("post", `${baseUrl}/registerUser`, reqBody)
}

export const loginUser = async (reqBody) => {
    return await axiosconfig("post", `${baseUrl}/loginUser`, reqBody)
}

export const googleLoginApi = async (reqBody) => {
    return await axiosconfig("post", `${baseUrl}/googleLogin`, reqBody)
}

// Report APIs
export const addReportApi = async (reqBody, reqHeader) => {
    return await axiosconfig("post", `${baseUrl}/add-report`, reqBody, reqHeader)
}

export const getAllReportsApi = async (reqHeader) => {
    return await axiosconfig("get", `${baseUrl}/all-reports`, {}, reqHeader)
}

export const getUserReportsApi = async (reqHeader) => {
    return await axiosconfig("get", `${baseUrl}/user-reports`, {}, reqHeader)
}

export const updateReportStatusApi = async (reportId, reqBody, reqHeader) => {
    return await axiosconfig("put", `${baseUrl}/update-report/${reportId}`, reqBody, reqHeader)
}

// Admin APIs
export const getAllUsersApi = async (reqHeader) => {
    return await axiosconfig("get", `${baseUrl}/admin/users`, {}, reqHeader)
}

export const deleteUserApi = async (userId, reqHeader) => {
    return await axiosconfig("delete", `${baseUrl}/admin/users/${userId}`, {}, reqHeader)
}

export const updateUserRoleApi = async (userId, reqBody, reqHeader) => {
    return await axiosconfig("put", `${baseUrl}/admin/users/${userId}/role`, reqBody, reqHeader)
}

export const getUserStatsApi = async (reqHeader) => {
    return await axiosconfig("get", `${baseUrl}/admin/stats`, {}, reqHeader)
}

export const deleteReportApi = async (reportId, reqHeader) => {
    return await axiosconfig("delete", `${baseUrl}/admin/reports/${reportId}`, {}, reqHeader)
}
