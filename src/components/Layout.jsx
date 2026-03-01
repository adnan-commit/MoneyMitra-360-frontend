import React, { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const Layout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  const getPageTitle = () => {
    const path = location.pathname.replace("/", "");
    return path.charAt(0).toUpperCase() + path.slice(1) || "Dashboard";
  };

  return (
    <div className="flex h-screen bg-[#050505] text-white overflow-hidden font-sans">
      {/* Sidebar */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
      />

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col h-full relative overflow-hidden">
        
        {/* Navbar */}
        <Navbar toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

        {/* Scrollable Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth scrollbar-thin scrollbar-thumb-gray-800 scrollbar-track-transparent">
          
          {/* Page Header (Optional) */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-1">
              {getPageTitle()}
            </h2>
            <p className="text-sm text-gray-400">
              MoneyMitra 360 / <span className="text-blue-400">{getPageTitle()}</span>
            </p>
          </div>

          {/* Dynamic Content (Dashboard, Profile, etc.) */}
          <Outlet />

          {/* Optional Footer inside Dashboard */}
          <div className="mt-12 py-6 text-center text-xs text-gray-600 border-t border-white/5">
            <p>Financial data is encrypted and secure.</p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;