import React, { useState, useEffect } from 'react';
import {
  Settings,
  Save,
  Building2,
  Check,
  Shield,
  Ruler,
  FileCode,
  Bell,
  Mail,
  AlertCircle,
} from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export const SettingsPage = () => {
  const [settings, setSettings] = useState({
    organizationName: 'BPD Engineering & Construction Consortium Ltd.',
    portalTagline: 'Plan Better. Design Smarter. Build a Sustainable Future.',
    measurementUnit: 'Metric (m, mm, sq.m)',
    drawingCodePrefix: 'BPD-DWG',
    requireMultiLevelApproval: true,
    defaultDesignCode: 'IS 456:2000 & NBC 2016',
    contactEmail: 'engineering@bpd-portal.com',
    enableAutoNotifications: true,
  });
  const [loading, setLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        setLoading(true);
        const res = await api.get('/settings');
        if (res.settings) setSettings(res.settings);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put('/settings', settings);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2500);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-bpd-navy flex items-center">
          <Settings className="w-5 h-5 mr-2 text-bpd-blue" />
          Civil Engineering System & Organization Settings
        </h1>
        <p className="text-xs text-slate-500">
          Global measurement units, drawing code conventions, municipal approval rules & alerts
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 shadow-bpd-sm p-6 space-y-6 text-xs">
        {/* Section 1: Organization */}
        <div className="space-y-4">
          <h3 className="font-bold text-xs uppercase tracking-wider text-bpd-navy flex items-center border-b border-slate-100 pb-2">
            <Building2 className="w-4 h-4 mr-1.5 text-bpd-blue" />
            Consortium & Firm Identity
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Organization / Company Name
              </label>
              <input
                type="text"
                value={settings.organizationName || ''}
                onChange={(e) => setSettings({ ...settings, organizationName: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Civil Engineering Tagline
              </label>
              <input
                type="text"
                value={settings.portalTagline || ''}
                onChange={(e) => setSettings({ ...settings, portalTagline: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Technical & Sizing Standards */}
        <div className="space-y-4">
          <h3 className="font-bold text-xs uppercase tracking-wider text-bpd-navy flex items-center border-b border-slate-100 pb-2">
            <Ruler className="w-4 h-4 mr-1.5 text-bpd-blue" />
            Measurement Units & Drawing Numbering Standard
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Primary Measurement Unit
              </label>
              <select
                value={settings.measurementUnit || 'Metric (m, mm, sq.m)'}
                onChange={(e) => setSettings({ ...settings, measurementUnit: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold"
              >
                <option value="Metric (m, mm, sq.m)">Metric (m, mm, sq.m) - IS Standard</option>
                <option value="Imperial (ft, in, sq.ft)">Imperial (ft, in, sq.ft)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Drawing Prefix Convention
              </label>
              <input
                type="text"
                value={settings.drawingCodePrefix || 'BPD-DWG'}
                onChange={(e) => setSettings({ ...settings, drawingCodePrefix: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Default Structural Code
              </label>
              <input
                type="text"
                value={settings.defaultDesignCode || 'IS 456:2000 & NBC 2016'}
                onChange={(e) => setSettings({ ...settings, defaultDesignCode: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Governance & Security Rules */}
        <div className="space-y-4">
          <h3 className="font-bold text-xs uppercase tracking-wider text-bpd-navy flex items-center border-b border-slate-100 pb-2">
            <Shield className="w-4 h-4 mr-1.5 text-bpd-blue" />
            Statutory Approval Governance & Notification Toggles
          </h3>

          <div className="space-y-3">
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.requireMultiLevelApproval ?? true}
                onChange={(e) => setSettings({ ...settings, requireMultiLevelApproval: e.target.checked })}
                className="rounded border-slate-300 text-bpd-blue focus:ring-0"
              />
              <span className="text-slate-700 font-medium">
                Mandate multi-tier sequential sign-off (Architect &rarr; Civil &rarr; Structural &rarr; Municipal Authority)
              </span>
            </label>

            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.enableAutoNotifications ?? true}
                onChange={(e) => setSettings({ ...settings, enableAutoNotifications: e.target.checked })}
                className="rounded border-slate-300 text-bpd-blue focus:ring-0"
              />
              <span className="text-slate-700 font-medium">
                Enable automated alerts on drawing upload and approval dossier transitions
              </span>
            </label>
          </div>
        </div>

        {/* Submit */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <span className="text-[11px] text-slate-400">
            System settings changes apply globally across the engineering repository.
          </span>
          <button
            type="submit"
            className="flex items-center space-x-1.5 px-5 py-2.5 bg-bpd-blue hover:bg-bpd-blue-hover text-white text-xs font-semibold rounded-lg shadow-sm transition-all"
          >
            {isSaved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
            <span>{isSaved ? 'Settings Applied' : 'Save System Configuration'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default SettingsPage;
