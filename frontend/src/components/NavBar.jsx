import React from "react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Dashboard" },
  { to: "/trade", label: "Trade" },
  { to: "/history", label: "History" },
  { to: "/leaderboard", label: "Leaderboard" }
];

const NavBar = () => (
  <header className="border-b border-slate-800 bg-brand-mid/70 backdrop-blur">
    <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
      <div>
        <p className="text-xl font-semibold text-white">SimuTrade</p>
        <p className="text-xs text-slate-400">Realistic trading simulator</p>
      </div>
      <div className="flex items-center gap-4">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `text-sm font-medium transition ${
                isActive ? "text-brand-accent" : "text-slate-300 hover:text-white"
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </div>
      <div className="flex gap-2">
        <NavLink
          to="/login"
          className="text-sm px-3 py-2 rounded-lg border border-slate-700 text-slate-200 hover:text-white"
        >
          Login
        </NavLink>
        <NavLink
          to="/signup"
          className="text-sm px-3 py-2 rounded-lg bg-brand-accent text-brand-dark font-semibold"
        >
          Sign up
        </NavLink>
      </div>
    </nav>
  </header>
);

export default NavBar;
