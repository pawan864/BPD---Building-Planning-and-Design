import React, { useState } from 'react';
import {
  User,
  Mail,
  ShieldCheck,
  Building2,
  Phone,
  Lock,
  Save,
  Check,
  Award,
  KeyRound,
  AlertCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const UserProfilePage = () => {
  const { user, updateProfile } = useAuth();

  const [formData, setFormData] = useState({
    name: user?.name || '',
    title: user?.title || '',
    organization: user?.organization || '',
    licenseNumber: user?.licenseNumber || '',
    phone: user?.phone || '',
    password: '',
  });

  const [isSaved, setIsSaved] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await updateProfile(formData);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2500);
    } catch (err) {
      setError(err.message || 'Profile update failed.');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-bpd-navy flex items-center">
          <User className="w-5 h-5 mr-2 text-bpd-blue" />
          Civil Engineering Profile & Credentials
        </h1>
        <p className="text-xs text-slate-500">
          Professional accreditation, Council of Architecture/PE registration, organization details & credentials
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column: Avatar & Role Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-bpd-sm p-6 text-center space-y-4">
          <div className="w-24 h-24 rounded-full bg-bpd-navy text-white text-3xl font-bold flex items-center justify-center mx-auto ring-4 ring-blue-50 overflow-hidden shadow-md">
            {user?.avatar ? (
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              user?.name?.charAt(0) || 'E'
            )}
          </div>

          <div>
            <h2 className="font-bold text-base text-slate-900">{user?.name}</h2>
            <p className="text-xs text-slate-500 mt-0.5">{user?.title}</p>
            <div className="mt-3 inline-block">
              <span className="text-xs font-bold px-3 py-1 bg-blue-50 text-bpd-blue rounded-full border border-blue-200">
                {user?.role?.replace('_', ' ')}
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 text-left space-y-2 text-xs">
            <div>
              <span className="text-[10px] text-slate-400 block font-bold uppercase">Council / PE License</span>
              <span className="font-mono font-bold text-slate-800">{user?.licenseNumber || 'CE-IND-VALIDATED'}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block font-bold uppercase">Consortium Firm</span>
              <span className="text-slate-700">{user?.organization}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block font-bold uppercase">Email Account</span>
              <span className="text-slate-700 font-mono">{user?.email}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Edit Profile & Password Form */}
        <div className="md:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-bpd-sm p-6">
          <h3 className="font-bold text-xs uppercase tracking-wider text-bpd-navy mb-4 border-b border-slate-100 pb-2">
            Update Professional Profile
          </h3>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-2 text-xs text-red-700">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Professional Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Organization / Practice
                </label>
                <input
                  type="text"
                  name="organization"
                  value={formData.organization}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Council License / PE Number
                </label>
                <input
                  type="text"
                  name="licenseNumber"
                  value={formData.licenseNumber}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Contact Phone
                </label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Update Password (optional)
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Leave blank to keep unchanged"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-end space-x-2">
              <button
                type="submit"
                className="flex items-center space-x-1.5 px-5 py-2.5 bg-bpd-blue hover:bg-bpd-blue-hover text-white text-xs font-semibold rounded-lg shadow-sm transition-all"
              >
                {isSaved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
                <span>{isSaved ? 'Changes Saved' : 'Save Profile Changes'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UserProfilePage;
