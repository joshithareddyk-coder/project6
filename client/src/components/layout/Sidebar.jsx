import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Tractor,
  Sparkles,
  History,
  Bell,
  User,
  LogOut,
  Sprout
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export function Sidebar() {
  const { logout, profile } = useAuth();

  const navItems = [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/farms", label: "My Farms", icon: Tractor },
    { to: "/advisory/crop-selection/new", label: "Get AI Advisory", icon: Sparkles },
    { to: "/history", label: "Advisory History", icon: History },
    { to: "/notifications", label: "Alerts", icon: Bell },
    { to: "/profile", label: "Profile", icon: User },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col min-h-screen border-r border-slate-800 shrink-0">
      {/* Brand Header */}
      <div className="p-6 border-b border-slate-800 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-agri-600 flex items-center justify-center text-white shadow-lg">
          <Sprout className="w-6 h-6" />
        </div>
        <div>
          <h1 className="font-bold text-white text-base tracking-tight leading-none">AgriAdvisor AI</h1>
          <span className="text-[11px] text-agri-400 font-medium">Smart Agronomy Platform</span>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 space-y-1.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-sm transition ${
                  isActive
                    ? "bg-agri-600 text-white shadow-md font-semibold"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* User Info & Logout Footer */}
      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center justify-between bg-slate-800/50 rounded-xl p-3">
          <div className="min-w-0 pr-2">
            <p className="font-semibold text-xs text-white truncate">{profile?.full_name || "Kisan Ramesh"}</p>
            <p className="text-[11px] text-slate-400 truncate">{profile?.district ? `${profile.district}, ${profile.state}` : "Farmer Profile"}</p>
          </div>
          <button
            onClick={logout}
            title="Log Out"
            className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-700/60 rounded-lg transition"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
