import React, { useState, useEffect } from 'react';
import { Search, Globe, LogIn, Menu, LayoutDashboard, User, LogOut, ChevronDown } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import fptLogo from '../assets/images/regenerated_image_1778552336496.png';
import avatarImg from '../assets/Avatar/AvatarDefault.png';
import { SearchPopup } from './SearchPopup';
import { LoginModal } from './LoginModal';
import { motion, AnimatePresence } from 'motion/react';

export function Header() {
  const [lang, setLang] = React.useState('VI');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Re-read user state anytime the component renders (since we navigate back, it might remount/render)
  const userStr = localStorage.getItem('currentUser');
  const user = userStr ? JSON.parse(userStr) : null;

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/');
    setIsProfileMenuOpen(false);
  };

  const getLinkClass = (path: string) => {
    const isActive = path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);
    const baseClass = "px-3 py-2 transition-colors relative block";
    if (isActive) {
      return `${baseClass} text-[#f37021] font-bold after:content-[''] after:absolute after:-bottom-1 after:left-3 after:right-3 after:h-[2px] after:bg-[#f37021]`;
    }
    return `${baseClass} text-gray-700 hover:text-[#f37021]`;
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center cursor-pointer gap-2">
              <Link to="/">
                <img src={fptLogo} alt="FPT Logo" className="w-[200px] h-[90px] object-contain" />
              </Link>
              <span className="text-fpt-navy ml-2 text-sm border-l border-gray-300 pl-2 hidden sm:inline-block font-medium">Phòng HTQT</span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center space-x-1 font-medium text-[15px]">
              <Link to="/" className={getLinkClass('/')}>Trang chủ</Link>
              <Link to="/news" className={getLinkClass('/news')}>Tin tức</Link>
              <Link to="/partners" className={getLinkClass('/partners')}>Đối tác</Link>
              <a href="https://outbound.fpt.edu.vn/" target="_blank" rel="noopener noreferrer" className="px-3 py-2 text-gray-700 hover:text-[#f37021] transition-colors relative block">Outbound</a>
              <a href="https://international.fpt.edu.vn/" target="_blank" rel="noopener noreferrer" className="px-3 py-2 text-gray-700 hover:text-[#f37021] transition-colors relative block">Inbound</a>
              <a href="#" className="px-3 py-2 text-gray-700 hover:text-[#f37021] transition-colors relative block">Visit FPTU</a>
            </nav>

            {/* Actions */}
            <div className="hidden md:flex items-center space-x-4">
              <button 
                onClick={() => setIsSearchOpen(true)}
                className="p-2 text-gray-600 hover:text-fpt-navy hover:bg-gray-50 rounded-full transition-colors"
                aria-label="Open search"
              >
                <Search className="w-5 h-5" />
              </button>
              
              <div className="relative group/lang">
                <button className="flex items-center gap-1 p-2 text-gray-600 hover:text-fpt-navy hover:bg-gray-50 rounded-lg transition-colors font-medium">
                  <Globe className="w-5 h-5" />
                  <span>{lang}</span>
                </button>
                {/* Dropdown Languages */}
                <div className="absolute right-0 mt-1 w-32 bg-white border border-gray-100 rounded-lg shadow-lg opacity-0 invisible group-hover/lang:opacity-100 group-hover/lang:visible transition-all duration-200">
                  <div className="p-1">
                    {['VI', 'EN', 'CN', 'JP', 'KR'].map(l => (
                      <button key={l} onClick={() => setLang(l)} className={`block w-full text-left px-3 py-2 text-sm rounded ${lang === l ? 'bg-orange-50 text-fpt-orange font-medium' : 'text-gray-700 hover:bg-gray-50'}`}>
                        {l === 'VI' ? 'Tiếng Việt' : l === 'EN' ? 'English' : l === 'CN' ? '中文' : l === 'JP' ? '日本語' : '한국어'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {user ? (
                <div className="relative">
                  <button 
                    onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-200"
                  >
                    <img src={avatarImg} alt="Avatar" className="w-8 h-8 rounded-full border border-gray-200 object-cover" />
                    <span className="font-bold text-[#004c91] text-sm">{user.name}</span>
                    <ChevronDown className="w-4 h-4 text-gray-500" />
                  </button>

                  <AnimatePresence>
                    {isProfileMenuOpen && (
                      <>
                        <div className="fixed inset-0 z-0" onClick={() => setIsProfileMenuOpen(false)} />
                        <motion.div 
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          transition={{ duration: 0.15 }}
                          className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-[#d2e5f5] overflow-hidden z-20 py-2"
                        >
                          <button 
                            onClick={() => { navigate('/dashboard'); setIsProfileMenuOpen(false); }}
                            className="w-full flex items-center gap-3 px-5 py-3 text-sm font-semibold text-gray-700 hover:text-[#004c91] hover:bg-[#d2e5f5] transition-colors"
                          >
                            <LayoutDashboard className="w-4 h-4" />
                            Trang quản trị
                          </button>
                          <button 
                            onClick={() => { navigate('/dashboard/profile'); setIsProfileMenuOpen(false); }}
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
              ) : (
                <button 
                  onClick={() => setIsLoginOpen(true)}
                  className="flex items-center gap-2 px-5 py-2.5 bg-fpt-navy text-white rounded-lg hover:bg-fpt-navy-hover transition-colors font-medium text-sm shadow-sm"
                >
                  <LogIn className="w-4 h-4" />
                  Đăng nhập
                </button>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden flex items-center gap-2 text-gray-600">
              <button 
                onClick={() => setIsSearchOpen(true)}
                className="p-2 text-gray-600 hover:text-fpt-navy hover:bg-gray-50 rounded-full"
              >
                <Search className="w-5 h-5" />
              </button>
              <button className="p-2">
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <SearchPopup isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </>
  );
}
