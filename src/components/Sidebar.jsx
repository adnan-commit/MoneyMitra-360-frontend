import React from "react";
import { NavLink } from "react-router-dom";
import {
  FiGrid,
  FiFileText,
  FiList,
  FiPieChart,
  FiTrendingUp,
  FiActivity,
  FiDownload,
} from "react-icons/fi";

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const activeClass =
    "flex items-center gap-3 px-4 py-3 bg-blue-600/10 text-blue-400 border-r-4 border-blue-500 transition-all duration-200";
  const inactiveClass =
    "flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-white/5 hover:text-white transition-all duration-200";

  const menuItems = [
    { name: "Dashboard", icon: FiGrid, path: "/dashboard" },
        { name: "Upload Statement", icon: FiGrid, path: "/upload" },

    { name: "Statements", icon: FiFileText, path: "/statements" }, // New
    { name: "Transactions", icon: FiList, path: "/transactions" }, // New
    { name: "Analytics", icon: FiTrendingUp, path: "/analytics" },
    { name: "Budget Planner", icon: FiPieChart, path: "/budget" },
    { name: "Health Score", icon: FiActivity, path: "/health-score" },
    { name: "Download Report", icon: FiDownload, path: "/report" }, // New Feature
  ];

  return (
    <>
      {/* Mobile Overlay */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden ${isOpen ? "block" : "hidden"}`}
        onClick={toggleSidebar}
      />

      {/* Sidebar Container */}
      <div
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[#0a0a0a] border-r border-white/10 transform ${isOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 transition-transform duration-300 flex flex-col h-full`}
      >
        {/* Logo Section */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-linear-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            MoneyMitra
          </h1>
          <button
            onClick={toggleSidebar}
            className="lg:hidden text-gray-400 hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto py-6 space-y-1">
          <p className="px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
            Main Menu
          </p>
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                isActive ? activeClass : inactiveClass
              }
              onClick={() => window.innerWidth < 1024 && toggleSidebar()}
            >
              <item.icon className="text-xl" />
              <span className="font-medium">{item.name}</span>
            </NavLink>
          ))}
        </nav>
        
      </div>
    </>
  );
};

export default Sidebar;