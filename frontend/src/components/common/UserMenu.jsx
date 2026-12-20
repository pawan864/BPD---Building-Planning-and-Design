import React, { useState, useRef, useEffect } from 'react';
import { User, LogOut, Settings as SettingsIcon, ShieldCheck, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const UserMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!user) return null;

  const roleBadgeColors = {
    ADMIN: 'bg-rose-100 text-rose-700 border-rose-200',
    ARCHITECT: 'bg-blue-100 text-blue-700 border-blue-200',
    CIVIL_ENGINEER: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    STRUCTURAL_ENGINEER: 'bg-indigo-100 text-indigo-700 border-indigo-200',
    APPROVER: 'bg-amber-100 text-amber-700 border-amber-200',
    CLIENT: 'bg-purple-100 text-purple-700 border-purple-200',
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2.5 p-1.5 rounded-lg hover:bg-slate-100 transition-colors focus:outline-none"
      >
        <div className="w-8 h-8 rounded-full bg-bpd-navy text-white flex items-center justify-center font-bold text-xs ring-2 ring-white shadow-sm overflow-hidden">
          {user.avatar ? (
            <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
          ) : (
            user.name?.charAt(0) || 'U'
          )}
        </div>
        <div className="hidden md:flex flex-col text-left">
          <span className="text-xs font-semibold text-slate-800 leading-tight truncate max-w-[120px]">
            {user.name}
          </span>
          <span className="text-[10px] text-slate-400 truncate max-w-[120px]">
            {user.role?.replace('_', ' ')}
          </span>
        </div>
        <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden md:block" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-bpd-xl border border-slate-200 z-50 py-1.5 overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-100">
            <p className="text-xs font-bold text-slate-900 truncate">{user.name}</p>
            <p className="text-[11px] text-slate-500 truncate">{user.email}</p>
            <div className="mt-2 flex items-center justify-between">
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                  roleBadgeColors[user.role] || 'bg-slate-100 text-slate-700'
                }`}
              >
                {user.role?.replace('_', ' ')}
              </span>
              <span className="text-[10px] text-slate-400 font-mono">
                {user.licenseNumber || 'Lic: Validated'}
              </span>
            </div>
          </div>

          <div className="py-1 text-xs">
            <button
              onClick={() => {
                setIsOpen(false);
                navigate('/profile');
              }}
              className="w-full px-4 py-2 text-left text-slate-700 hover:bg-slate-50 flex items-center space-x-2.5 transition-colors"
            >
              <User className="w-4 h-4 text-slate-400" />
              <span>Engineer Profile</span>
            </button>
            <button
              onClick={() => {
                setIsOpen(false);
                navigate('/settings');
              }}
              className="w-full px-4 py-2 text-left text-slate-700 hover:bg-slate-50 flex items-center space-x-2.5 transition-colors"
            >
              <SettingsIcon className="w-4 h-4 text-slate-400" />
              <span>System & Units Settings</span>
            </button>
          </div>

          <div className="border-t border-slate-100 pt-1">
            <button
              onClick={() => {
                setIsOpen(false);
                logout();
                navigate('/login');
              }}
              className="w-full px-4 py-2 text-left text-rose-600 hover:bg-rose-50 flex items-center space-x-2.5 text-xs font-medium transition-colors"
            >
              <LogOut className="w-4 h-4 text-rose-500" />
              <span>Secure Sign Out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserMenu;
