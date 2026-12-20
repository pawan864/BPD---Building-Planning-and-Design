import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderKanban,
  Compass,
  Boxes,
  FileSpreadsheet,
  CheckCircle2,
  Users2,
  BarChart3,
  Bell,
  Settings,
  User,
  ShieldCheck,
  Building,
  Layers,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Sidebar = ({ isOpen, onClose }) => {
  const { user } = useAuth();

  const navGroups = [
    {
      title: 'PRIMARY',
      items: [
        { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { label: 'Projects', path: '/projects', icon: FolderKanban },
      ],
    },
    {
      title: 'ENGINEERING & DESIGN',
      items: [
        { label: 'Architectural Planning', path: '/architectural', icon: Compass },
        { label: '2D / 3D Design Studio', path: '/studio', icon: Boxes },
        { label: 'Structural Design', path: '/structural', icon: Layers },
        { label: 'Drawings & Documents', path: '/documents', icon: FileSpreadsheet },
      ],
    },
    {
      title: 'WORKFLOW & GOVERNANCE',
      items: [
        { label: 'Approval Management', path: '/approvals', icon: CheckCircle2 },
        { label: 'Team Collaboration', path: '/collaboration', icon: Users2 },
        { label: 'Reports & Analytics', path: '/reports', icon: BarChart3 },
      ],
    },
    {
      title: 'MANAGEMENT',
      items: [
        { label: 'Notifications', path: '/notifications', icon: Bell },
        ...(user?.role === 'ADMIN' ? [{ label: 'User Management', path: '/users', icon: ShieldCheck }] : []),
        { label: 'System Settings', path: '/settings', icon: Settings },
        { label: 'User Profile', path: '/profile', icon: User },
      ],
    },
  ];

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-900/60 z-40 lg:hidden backdrop-blur-xs transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar container */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-bpd-navy text-white flex flex-col transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } shadow-xl`}
      >
        {/* Brand Header */}
        <div className="h-16 flex items-center px-5 border-b border-white/10 bg-bpd-navy-dark">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-lg bg-bpd-blue flex items-center justify-center shadow-md">
              <Building className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold tracking-wider text-base text-white">BPD</span>
                <span className="text-[10px] bg-bpd-blue/30 text-blue-200 border border-blue-400/30 px-1.5 py-0.2 rounded font-mono">PORTAL</span>
              </div>
              <p className="text-[9px] text-slate-400 uppercase tracking-widest font-medium">Civil Engineering</p>
            </div>
          </div>
        </div>

        {/* Navigation list */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
          {navGroups.map((group) => (
            <div key={group.title}>
              <p className="px-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                {group.title}
              </p>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={() => onClose && onClose()}
                      className={({ isActive }) =>
                        `flex items-center justify-between px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                          isActive
                            ? 'bg-bpd-blue text-white shadow-sm'
                            : 'text-slate-300 hover:bg-white/10 hover:text-white'
                        }`
                      }
                    >
                      <div className="flex items-center space-x-3">
                        <Icon className="w-4 h-4 flex-shrink-0" />
                        <span>{item.label}</span>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 opacity-40" />
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom footer card */}
        <div className="p-3 border-t border-white/10 bg-bpd-navy-dark/70 text-xs">
          <div className="bg-white/5 rounded-lg p-2.5 border border-white/10">
            <div className="flex items-center justify-between text-[11px] mb-1">
              <span className="text-slate-300 font-medium">Active Code Standard</span>
              <span className="text-emerald-400 font-mono text-[10px]">NBC 2016</span>
            </div>
            <p className="text-[10px] text-slate-400 leading-tight">
              IS 456 / IS 1893 seismic compliance active.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
