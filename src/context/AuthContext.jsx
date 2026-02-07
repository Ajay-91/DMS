import { createContext, useState } from "react";

export const authContext = createContext();

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem("token"));
    const [userType, setUserType] = useState(localStorage.getItem("userType"));

    const login = (newToken, newUserType) => {
        localStorage.setItem("token", newToken);
        localStorage.setItem("userType", newUserType);
        setToken(newToken);
        setUserType(newUserType);
    };

    const logout = () => {
        localStorage.clear();
        setToken(null);
        setUserType(null);
    };

    return (
        <authContext.Provider value={{ token, userType, login, logout }}>
            {children}
        </authContext.Provider>
    );
};
