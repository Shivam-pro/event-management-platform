import React, { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";

const Signup = () => {
  const { navigate, register } = useContext(AuthContext);

  const [form, setForm] = useState({
    orgname: "",
    email: "",
    password: "",
    phone: "",
    logo: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogoChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setForm((prev) => ({
        ...prev,
        logo: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    await register(form);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <form
        onSubmit={handleRegister}
        className="w-full max-w-xl bg-white shadow-lg rounded-xl p-8 flex flex-col gap-4"
      >
        <div className="text-center mb-2">
          <h1 className="text-3xl font-bold">
            Create Organization Account 🚀
          </h1>
          <p className="text-gray-500 mt-2">
            Start managing events with ease
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-medium">
            Organization Name
          </label>

          <input
            type="text"
            name="orgname"
            value={form.orgname}
            onChange={handleChange}
            placeholder="TechNova Solutions"
            className="border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-medium">
            Email Address
          </label>

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="admin@technova.com"
            className="border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-medium">
            Password
          </label>

          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Enter your password"
            className="border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-medium">
            Phone Number
          </label>

          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="9876543210"
            className="border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-medium">
            Organization Logo
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={handleLogoChange}
            className="border rounded-lg p-3"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-medium">
            Description
          </label>

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows="4"
            placeholder="Describe your organization..."
            className="border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            required
          />
        </div>

        <button
          type="submit"
          className="bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-800 transition"
        >
          Register
        </button>

        <p className="text-center">
          Already have an account?
          <span
            onClick={() => navigate("/login")}
            className="ml-2 text-blue-700 cursor-pointer font-medium"
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
};

export default Signup;