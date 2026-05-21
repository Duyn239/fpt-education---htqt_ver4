import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Home, Newspaper, School, User, LogOut, ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';
import logo from '../../assets/images/2021-FPTU-Eng.png';
import avatarImg from '../../assets/Avatar/AvatarDefault.png';
import { motion, AnimatePresence } from 'motion/react';

export function Sidebar() {
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const navigate = useNavigate();

  // Get user from localStorage
  const userStr = localStorage.getItem('currentUser');
  const user = userStr ? JSON.parse(userStr) : {
    name: 'Khách',
    campus: 'Không rõ',
    role: 'GUEST'
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/');
  };

  const navItemClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium ${
      isActive
        ? 'bg-[#d2e5f5] text-[#004c91]'
        : 'text-gray-600 hover:bg-[#d2e5f5] hover:text-[#004c91]'
    }`;

  const getRoleIcon = () => {
    return <ShieldCheck className="w-4 h-4 flex-shrink-0" />;
  };

  return (
    <aside className="w-[300px] bg-white border-r border-gray-200 h-screen flex flex-col pt-6 pb-4 shadow-sm relative z-20">
      {/* Logo */}
      <div className="flex justify-center px-6 mb-8 flex-shrink-0">
        <img src={logo} alt="FPT University" className="h-20 object-contain" />
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
        <NavLink to="/dashboard" end className={navItemClass}>
          <Home className="w-5 h-5 flex-shrink-0" />
          <span>Dashboard</span>
        </NavLink>
        {/* We can conditionally render this link based on role later if needed */}
        <NavLink to="/dashboard/news" className={navItemClass}>
          <Newspaper className="w-5 h-5 flex-shrink-0" />
          <span>Quản lý tin tức</span>
        </NavLink>
      </nav>

      {/* User Info */}
      <div className="px-4 mt-6 relative flex-shrink-0">
        <div 
          className="bg-white border text-left border-[#d2e5f5] hover:bg-[#e6eff7] rounded-2xl p-4 cursor-pointer hover:shadow-md transition-all relative z-10"
          onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
        >
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-gray-100 bg-gray-50 flex-shrink-0 flex items-center justify-center">
              <img src={avatarImg} alt="Avatar" className="w-[115%] h-[115%] object-cover max-w-none" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[17px] font-bold text-[#004c91] truncate tracking-tight">{user.name}</p>
              <p className="text-[12px] text-[#004c91] flex items-center gap-1 mt-0.5 truncate font-medium">
                <School className="w-3.5 h-3.5 flex-shrink-0" />
                Campus {user.campus}
              </p>
              <p className="text-[13px] font-bold text-[#004c91] mt-1 flex items-center gap-1.5 truncate uppercase tracking-wide">
                {getRoleIcon()}
                {user.role}
              </p>
            </div>
            <div className="text-gray-400">
              {isProfileMenuOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </div>
          </div>
        </div>

        {/* Dropdown Menu */}
        <AnimatePresence>
          {isProfileMenuOpen && (
            <>
              {/* Invisible overlay to close dropdown when clicking outside */}
              <div 
                className="fixed inset-0 z-0" 
                onClick={() => setIsProfileMenuOpen(false)}
              />
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute bottom-full left-4 right-4 mb-3 bg-white rounded-2xl shadow-xl border border-[#d2e5f5] overflow-hidden z-20 py-2"
              >
                <button 
                  onClick={() => navigate('/')}
                  className="w-full flex items-center gap-3 px-5 py-3 text-sm font-semibold text-gray-700 hover:text-[#004c91] hover:bg-[#d2e5f5] transition-colors"
                >
                  <Home className="w-4 h-4" />
                  Quay về trang chủ
                </button>
                <button 
                  onClick={() => {
                    navigate('/dashboard/profile');
                    setIsProfileMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-5 py-3 text-sm font-semibold text-gray-700 hover:text-[#004c91] hover:bg-[#d2e5f5] transition-colors"
                >
                  <User className="w-4 h-4" />
                  Hồ sơ cá nhân
                </button>
                <div className="h-px bg-gray-100 my-1 mx-4"></div>
                <button 
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-5 py-3 text-sm font-semibold text-gray-700 hover:text-red-700 hover:bg-red-50 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Đăng xuất
                </button>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </aside>
  );
}
