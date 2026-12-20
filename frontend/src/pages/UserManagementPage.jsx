import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Search,
  CheckCircle2,
  AlertCircle,
  Trash2,
  UserX,
  UserCheck,
} from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export const UserManagementPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const { user: currentUser } = useAuth();

  const showFeedback = (type, message) => {
    setFeedback({ type, message });
    setTimeout(() => setFeedback({ type: '', message: '' }), 3000);
  };

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await api.get('/users');
      setUsers(res.users || []);
    } catch (err) {
      showFeedback('error', err.message || 'Failed to load users.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleRoleChange = async (userId, newRole) => {
    try {
      const res = await api.put(`/users/${userId}/role`, { role: newRole });
      setUsers((prev) => prev.map((u) => (u._id === userId ? { ...u, role: newRole } : u)));
      showFeedback('success', res.message || `Role updated to ${newRole}.`);
    } catch (err) {
      showFeedback('error', err.message || 'Failed to update role.');
    }
  };

  const handleToggleStatus = async (targetUser) => {
    const nextStatus = targetUser.status === 'INACTIVE' ? 'ACTIVE' : 'INACTIVE';
    try {
      const res = await api.put(`/users/${targetUser._id}/status`, { status: nextStatus });
      setUsers((prev) =>
        prev.map((u) => (u._id === targetUser._id ? { ...u, status: nextStatus } : u))
      );
      showFeedback('success', res.message || `Account set to ${nextStatus}.`);
    } catch (err) {
      showFeedback('error', err.message || 'Failed to update user status.');
    }
  };

  const handleDeleteUser = async (targetUser) => {
    if (!window.confirm(`Remove ${targetUser.name} (${targetUser.email}) from the portal?`)) return;
    try {
      const res = await api.delete(`/users/${targetUser._id}`);
      setUsers((prev) => prev.filter((u) => u._id !== targetUser._id));
      showFeedback('success', res.message || 'User removed.');
    } catch (err) {
      showFeedback('error', err.message || 'Failed to delete user.');
    }
  };

  const filteredUsers = users.filter((u) => {
    if (roleFilter !== 'All' && u.role !== roleFilter) return false;
    if (search) {
      const q = search.toLowerCase();
      return (
        u.name?.toLowerCase().includes(q) ||
        u.email?.toLowerCase().includes(q) ||
        u.organization?.toLowerCase().includes(q) ||
        u.licenseNumber?.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const roleColors = {
    ADMIN: 'bg-rose-100 text-rose-800 border-rose-200',
    ARCHITECT: 'bg-blue-100 text-blue-800 border-blue-200',
    CIVIL_ENGINEER: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    STRUCTURAL_ENGINEER: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    APPROVER: 'bg-amber-100 text-amber-800 border-amber-200',
    CLIENT: 'bg-purple-100 text-purple-800 border-purple-200',
  };

  const allRoles = [
    'ADMIN',
    'ARCHITECT',
    'CIVIL_ENGINEER',
    'STRUCTURAL_ENGINEER',
    'APPROVER',
    'CLIENT',
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-bpd-navy flex items-center">
            <ShieldCheck className="w-5 h-5 mr-2 text-bpd-blue" />
            Enterprise User & RBAC Role Administration
          </h1>
          <p className="text-xs text-slate-500">
            Council licenses, statutory authorizations, and stakeholder role management
          </p>
        </div>

        <div className="text-xs font-mono bg-white border border-slate-200 px-3 py-1.5 rounded-lg text-slate-600 shadow-bpd-sm">
          Total Accounts: <strong className="text-bpd-navy">{users.length}</strong>
        </div>
      </div>

      {feedback.message && (
        <div
          className={`p-3 rounded-xl border text-xs font-medium flex items-center space-x-2 ${
            feedback.type === 'error'
              ? 'bg-red-50 border-red-200 text-red-700'
              : 'bg-emerald-50 border-emerald-200 text-emerald-700'
          }`}
        >
          {feedback.type === 'error' ? (
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-bpd-sm flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by engineer name, email, PE license..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg"
          />
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-slate-400 font-semibold text-[11px]">Filter Role:</span>
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1 font-semibold text-slate-700"
          >
            <option value="All">All 6 Stakeholder Roles</option>
            <option value="ADMIN">ADMIN</option>
            <option value="ARCHITECT">ARCHITECT</option>
            <option value="CIVIL_ENGINEER">CIVIL ENGINEER</option>
            <option value="STRUCTURAL_ENGINEER">STRUCTURAL ENGINEER</option>
            <option value="APPROVER">MUNICIPAL APPROVER</option>
            <option value="CLIENT">CLIENT</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      {loading ? (
        <div className="h-64 bg-white rounded-2xl animate-pulse"></div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-bpd-sm overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px]">
              <tr>
                <th className="p-4">Engineer / User</th>
                <th className="p-4">Assigned Role</th>
                <th className="p-4">Title / Specialization</th>
                <th className="p-4">Council License / PE No.</th>
                <th className="p-4">Organization</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredUsers.map((u) => {
                const isSelf = String(u._id) === String(currentUser?._id);
                const isActive = (u.status || 'ACTIVE') === 'ACTIVE';
                return (
                  <tr key={u._id} className="hover:bg-slate-50">
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-xs text-bpd-navy overflow-hidden flex-shrink-0">
                          {u.avatar ? (
                            <img src={u.avatar} alt={u.name} className="w-full h-full object-cover" />
                          ) : (
                            u.name?.charAt(0) || 'U'
                          )}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">
                            {u.name} {isSelf && <span className="text-[10px] text-bpd-blue font-mono">(You)</span>}
                          </p>
                          <p className="text-[11px] text-slate-400">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <select
                        value={u.role}
                        onChange={(e) => handleRoleChange(u._id, e.target.value)}
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-full border cursor-pointer focus:outline-none ${
                          roleColors[u.role] || 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {allRoles.map((r) => (
                          <option key={r} value={r} className="bg-white text-slate-800">
                            {r.replace('_', ' ')}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="p-4 text-slate-700 font-medium">{u.title || 'Specialist'}</td>
                    <td className="p-4 font-mono font-bold text-slate-700">{u.licenseNumber || 'Verified'}</td>
                    <td className="p-4 text-slate-600">{u.organization || 'BPD Partner'}</td>
                    <td className="p-4">
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded font-bold border ${
                          isActive
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-slate-100 text-slate-500 border-slate-200'
                        }`}
                      >
                        {isActive ? 'ACTIVE' : 'INACTIVE'}
                      </span>
                    </td>
                    <td className="p-4 text-right whitespace-nowrap space-x-1">
                      <button
                        onClick={() => handleToggleStatus(u)}
                        disabled={isSelf}
                        className="p-1.5 rounded hover:bg-slate-100 text-slate-500 disabled:opacity-30 disabled:cursor-not-allowed"
                        title={isActive ? 'Deactivate User' : 'Activate User'}
                      >
                        {isActive ? <UserX className="w-4 h-4 text-amber-600" /> : <UserCheck className="w-4 h-4 text-emerald-600" />}
                      </button>
                      <button
                        onClick={() => handleDeleteUser(u)}
                        disabled={isSelf}
                        className="p-1.5 rounded hover:bg-rose-50 text-rose-500 disabled:opacity-30 disabled:cursor-not-allowed"
                        title="Delete User"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default UserManagementPage;
