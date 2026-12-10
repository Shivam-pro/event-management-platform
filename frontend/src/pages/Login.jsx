import React, { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext.jsx";

const Login = () => {
  const { navigate, login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    await login({ email, password });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-xl bg-white shadow-lg rounded-xl p-8 flex flex-col gap-4"
      >
        <div className="text-center mb-2">
          <h1 className="text-3xl font-bold">Welcome Back 👋</h1>
          <p className="text-gray-500 mt-2">Login to your account</p>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="font-medium">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@technova.com"
            autoComplete="email"
            className="border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="password" className="font-medium">
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            autoComplete="current-password"
            className="border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <button
          type="submit"
          className="bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-800 transition cursor-pointer"
        >
          Login
        </button>

        <p className="text-center">
          Don't have an account?
          <span
            onClick={() => navigate("/signup")}
            className="ml-2 text-blue-700 cursor-pointer font-medium"
          >
            Register
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;