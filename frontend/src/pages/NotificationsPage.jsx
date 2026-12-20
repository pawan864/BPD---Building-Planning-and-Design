import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  Check,
  CheckCheck,
  Clock,
  Filter,
  ExternalLink,
  ShieldAlert,
  FileSpreadsheet,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { useNotifications } from '../context/NotificationContext';

export const NotificationsPage = () => {
  const { notifications, unreadCount, markAsRead } = useNotifications();
  const [filterType, setFilterType] = useState('All');
  const navigate = useNavigate();

  const filteredNotifications = notifications.filter((n) => {
    if (filterType === 'Unread') return !n.isRead;
    if (filterType === 'Approvals') return n.type === 'APPROVAL_REQUEST';
    if (filterType === 'Drawings') return n.type === 'DRAWING_UPLOAD';
    return true;
  });

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'APPROVAL_REQUEST':
        return <CheckCircle2 className="w-5 h-5 text-bpd-blue" />;
      case 'DRAWING_UPLOAD':
        return <FileSpreadsheet className="w-5 h-5 text-emerald-600" />;
      case 'STATUS_CHANGE':
        return <AlertCircle className="w-5 h-5 text-amber-500" />;
      default:
        return <Bell className="w-5 h-5 text-slate-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-bpd-navy flex items-center">
            <Bell className="w-5 h-5 mr-2 text-bpd-blue" />
            Statutory Notifications & Alert Center
          </h1>
          <p className="text-xs text-slate-500">
            Real-time project assignments, drawing revisions, approval stage updates & deadlines
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={() => markAsRead('all')}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-white hover:bg-slate-50 border border-slate-200 text-bpd-blue text-xs font-semibold rounded-lg shadow-sm"
          >
            <CheckCheck className="w-4 h-4" />
            <span>Mark All as Read</span>
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex space-x-2 bg-white p-2 rounded-xl border border-slate-200 shadow-bpd-sm text-xs font-semibold">
        {['All', 'Unread', 'Approvals', 'Drawings'].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilterType(tab)}
            className={`px-4 py-1.5 rounded-lg transition-colors ${
              filterType === tab ? 'bg-bpd-blue text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Notification Stream */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-bpd-sm overflow-hidden divide-y divide-slate-100">
        {filteredNotifications.length === 0 ? (
          <div className="p-12 text-center text-slate-400 space-y-2 text-xs">
            <Bell className="w-10 h-10 mx-auto text-slate-300" />
            <p className="font-semibold text-slate-700">No Notifications in this filter</p>
            <p>You are all caught up with engineering events.</p>
          </div>
        ) : (
          filteredNotifications.map((n) => (
            <div
              key={n._id}
              onClick={() => {
                markAsRead(n._id);
                if (n.link) navigate(n.link);
              }}
              className={`p-5 flex items-start justify-between gap-4 cursor-pointer hover:bg-slate-50 transition-colors text-xs ${
                !n.isRead ? 'bg-blue-50/40' : ''
              }`}
            >
              <div className="flex items-start space-x-3.5">
                <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl flex-shrink-0">
                  {getNotificationIcon(n.type)}
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="font-bold text-slate-900">{n.title}</h3>
                    {!n.isRead && (
                      <span className="w-2 h-2 rounded-full bg-bpd-blue"></span>
                    )}
                  </div>
                  <p className="text-slate-600 mt-1 leading-relaxed">{n.message}</p>
                  <p className="text-[10px] text-slate-400 font-mono mt-1.5 flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {new Date(n.createdAt || Date.now()).toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2 flex-shrink-0">
                {n.link && (
                  <span className="text-bpd-blue hover:underline font-semibold flex items-center text-xs">
                    <span>Open</span>
                    <ExternalLink className="w-3.5 h-3.5 ml-1" />
                  </span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;
