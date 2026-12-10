import { useState, useEffect } from "react"
import { createContext } from "react"
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const backendUrl = import.meta.env.VITE_BACKEND_URL;
axios.defaults.baseURL = backendUrl;
export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem("token"));
    const [authUser, setAuthUser] = useState(null);
    const navigate = useNavigate();

    const checkAuth = async () => {
        try {
            const { data } = await axios.get("/api/users/check");
            if (data.success) {
                setAuthUser(data.org);
            }
        } catch (error) {
            toast.error(error.message);
        }
    }

    const login = async (credentials) => {
        try {
            const { data } = await axios.post('/api/users/login', credentials);
            if (data.success) {
                setAuthUser(data.user);
                axios.defaults.headers.common["token"] = data.token;
                setToken(data.token);
                localStorage.setItem("token", data.token);
                navigate("/dashboard");
            }
            else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    }

    const register = async (credentials) => {
        try {
            const { data } = await axios.post(
                "/api/users/signup",
                credentials
            );
            console.log(data)

            if (data.success) {
                setAuthUser(data.org);

                setToken(data.token);

                axios.defaults.headers.common["token"] =
                    data.token;

                localStorage.setItem("token", data.token);

                toast.success(data.message);

                navigate("/dashboard");
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                error.message
            );
        }
    };

    const logout = async () => {
        localStorage.removeItem("token");
        setToken(null);
        setAuthUser(null);
        axios.defaults.headers.common["token"] = null;
        toast.success("Logged out successfully");
    }

    useEffect(() => {
        if (token) {
            axios.defaults.headers.common["token"] = token;
        }
        checkAuth()
    }, [])

    const value = {
        axios,
        token,
        authUser,
        login,
        logout,
        register,
        navigate,
    }
    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}