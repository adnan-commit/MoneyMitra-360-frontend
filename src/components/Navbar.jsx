import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { FiBell, FiMenu, FiLogOut, FiCalendar } from "react-icons/fi";

const Navbar = ({ toggleSidebar }) => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  // Current Date Format
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric'
  });

  return (
    <header className="bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/10 sticky top-0 z-30 h-16 flex items-center justify-between px-6">
      
      {/* Left: Mobile Toggle & Date Widget */}
      <div className="flex items-center gap-4">
        <button onClick={toggleSidebar} className="lg:hidden text-white p-2 hover:bg-white/10 rounded-lg transition">
          <FiMenu size={24} />
        </button>
        
        {/* Date Widget (Replaces Search) */}
        <div className="hidden md:flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-gray-300">
          <FiCalendar className="text-blue-400" />
          <span className="font-medium">{currentDate}</span>
        </div>
      </div>

      {/* Right: Actions, Profile & Logout */}
      <div className="flex items-center gap-4 md:gap-6">
        
        {/* Notifications */}
        <div className="relative cursor-pointer group">
          <div className="p-2 rounded-full hover:bg-white/10 transition text-gray-300">
            <FiBell size={20} />
          </div>
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-black"></span>
        </div>

        <div className="h-8 w-px bg-white/10 hidden md:block"></div>

        {/* User Profile */}
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-white">{user?.name || "User"}</p>
            <p className="text-xs text-blue-400">Premium Member</p>
          </div>
          
          <div className="h-9 w-9 rounded-full bg-linear-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/20 border border-white/10">
            {user?.name ? user.name[0].toUpperCase() : "U"}
          </div>
        </div>

        {/* Proper Logout Button */}
        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 px-3 py-2 md:px-4 md:py-2 rounded-lg transition-all text-sm font-semibold group ml-2"
          title="Logout"
        >
          <FiLogOut className="group-hover:scale-110 transition-transform" />
          <span className="hidden md:block">Logout</span>
        </button>

      </div>
    </header>
  );
};

export default Navbar;