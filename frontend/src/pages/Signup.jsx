import React, { useState } from "react";
import { signUp } from "../api/client.js";

const Signup = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "", currency: "USD" });
  const [status, setStatus] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await signUp(form);
      localStorage.setItem("token", response.data.token);
      setStatus("Account created! Start trading.");
    } catch (error) {
      setStatus("Sign up failed. Try a different email.");
    }
  };

  return (
    <div className="max-w-md mx-auto gradient-card p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Create account</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          className="w-full rounded-lg bg-slate-900/70 border-slate-700"
        />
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
        <select
          name="currency"
          value={form.currency}
          onChange={handleChange}
          className="w-full rounded-lg bg-slate-900/70 border-slate-700"
        >
          <option value="USD">USD</option>
          <option value="CAD">CAD</option>
          <option value="EUR">EUR</option>
        </select>
        <button className="w-full rounded-lg bg-brand-accent py-2 text-brand-dark font-semibold">
          Create account
        </button>
      </form>
      {status && <p className="text-xs text-slate-300 mt-3">{status}</p>}
    </div>
  );
};

export default Signup;
