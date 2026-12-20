import React, { useState } from 'react';
import { Search, Menu, Building2, UserCheck, Shield } from 'lucide-react';
import NotificationDropdown from './NotificationDropdown';
import UserMenu from './UserMenu';
import ThemeToggle from './ThemeToggle';
import { useAuth, demoCredentials } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export const Header = ({ onToggleSidebar }) => {
  const { user, switchDemoRole } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/projects?search=${encodeURIComponent(searchTerm.trim())}`);
    }
  };

  return (
    <header className="h-16 bg-white dark:bg-[#0E182B] border-b border-slate-200 dark:border-slate-800 sticky top-0 z-30 px-4 sm:px-6 flex items-center justify-between shadow-sm transition-colors duration-300">
      {/* Left section: mobile hamburger & search */}
      <div className="flex items-center space-x-3 flex-1 max-w-lg">
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-2 rounded-lg text-slate-500 dark:text-slate-300 hover:text-bpd-navy dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none"
        >
          <Menu className="w-5 h-5" />
        </button>

        <form onSubmit={handleSearchSubmit} className="relative w-full max-w-xs sm:max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search projects, drawings, codes..."
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-bpd-blue/30 focus:border-bpd-blue transition-all"
          />
        </form>
      </div>

      {/* Right section: Quick Role Switcher, Theme Toggle, Notification, Profile */}
      <div className="flex items-center space-x-2.5 sm:space-x-3">
        {/* Quick Role Tester Selector */}
        <div className="hidden xl:flex items-center space-x-1.5 bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-2 py-1 rounded-lg text-xs">
          <Shield className="w-3.5 h-3.5 text-bpd-blue" />
          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Test Role:</span>
          <select
            value={user?.role || ''}
            onChange={(e) => switchDemoRole(e.target.value)}
            className="bg-transparent text-xs font-bold text-bpd-navy dark:text-white focus:outline-none cursor-pointer"
          >
            {Object.entries(demoCredentials).map(([key, item]) => (
              <option key={key} value={key} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
                {key.replace('_', ' ')}
              </option>
            ))}
          </select>
        </div>

        <ThemeToggle />

        <NotificationDropdown />

        <div className="h-6 w-[1px] bg-slate-200 dark:bg-slate-700"></div>

        <UserMenu />
      </div>
    </header>
  );
};

export default Header;
