import React, { useState } from "react";
import { login } from "../api/client.js";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [status, setStatus] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await login(form);
      localStorage.setItem("token", response.data.token);
      setStatus("Logged in! Head back to the dashboard.");
    } catch (error) {
      setStatus("Login failed. Please check credentials.");
    }
  };

  return (
    <div className="max-w-md mx-auto gradient-card p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Login</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full rounded-lg bg-slate-900/70 border-slate-700"
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full rounded-lg bg-slate-900/70 border-slate-700"
        />
        <button className="w-full rounded-lg bg-brand-accent py-2 text-brand-dark font-semibold">
          Login
        </button>
      </form>
      {status && <p className="text-xs text-slate-300 mt-3">{status}</p>}
    </div>
  );
};

export default Login;
