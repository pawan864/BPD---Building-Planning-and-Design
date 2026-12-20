import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  ShieldCheck,
  ArrowUpRight,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { useAuth, demoCredentials } from '../context/AuthContext';
import ThemeToggle from '../components/common/ThemeToggle';
import InteractiveBuildingBg from '../components/common/InteractiveBuildingBg';

const loginSchema = z.object({
  email: z.string().trim().email('Please enter a valid engineering email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isQuickLoading, setIsQuickLoading] = useState(false);

  const { login, switchDemoRole } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: 'architect@bpd.com',
      password: 'password123',
    },
  });

  const onSubmit = async (values) => {
    setError('');
    try {
      await login(values.email, values.password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || 'Authentication failed. Please verify credentials.');
    }
  };

  const handleQuickRoleSelect = async (roleKey) => {
    setError('');
    setIsQuickLoading(true);
    try {
      await switchDemoRole(roleKey);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || 'Quick login failed.');
    } finally {
      setIsQuickLoading(false);
    }
  };

  const busy = isSubmitting || isQuickLoading;

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#EAE4D9] dark:bg-[#0E0E0D] flex items-center justify-center p-4 pt-16 sm:p-6 md:pt-6 transition-colors duration-700">
      {/* Full-screen interactive architectural background (switches Day/Twilight with theme) */}
      <InteractiveBuildingBg />

      {/* Top-right theme toggle & back home link */}
      <div className="absolute top-5 right-5 z-20 flex items-center space-x-3">
        <Link
          to="/"
          className="px-3 py-1.5 rounded-full text-xs font-semibold text-[#181715] bg-white/80 hover:bg-white border border-white/70 dark:text-[#DDD6CA] dark:bg-black/30 dark:border-white/15 dark:hover:text-[#DFBC87] backdrop-blur-sm shadow-sm transition-colors"
        >
          &larr; Home
        </Link>
        <ThemeToggle className="bg-white/85 border-white/80 text-[#181715] hover:bg-white dark:bg-white/10 dark:border-white/20 dark:text-[#E6C590] dark:hover:bg-white/20 backdrop-blur-sm shadow-sm" />
      </div>

      <div className="relative z-10 max-w-4xl w-full rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 border border-[#D8B27C]/25">
        {/* Left Side: Luxury Obsidian Brand & Quick Role Switcher */}
        <div className="bg-gradient-to-br from-[#191816] via-[#141311] to-[#0D0D0C] p-8 text-[#F4F0E8] flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#D8B27C]/15">
          <div>
            <Link to="/" className="inline-flex items-center space-x-3 mb-7">
              <svg
                viewBox="0 0 48 40"
                className="w-10 h-9 text-[#D8B27C]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 36h42" />
                <path d="M8 36V20l6-4v20" />
                <path d="M18 36V10l8-5v31" />
                <path d="M30 36V16l8 5v15" />
                <path d="M22 14v18" strokeOpacity="0.65" />
                <path d="M34 22v10" strokeOpacity="0.65" />
              </svg>
              <div className="leading-none">
                <span className="font-serif text-3xl font-semibold tracking-wide text-[#F7F3EB]">
                  BPD<span className="text-[#D8B27C]">.</span>
                </span>
                <p className="text-[9px] tracking-[0.22em] text-[#B8AE9E] uppercase mt-0.5 font-medium">
                  Building Planning &amp; Design
                </p>
              </div>
            </Link>

            <h2 className="font-serif text-3xl font-medium text-[#FAF6EE] mb-2 leading-tight">
              Spaces That Inspire.{' '}
              <em className="italic text-[#DFBC87]">Visions</em> That Last.
            </h2>
            <p className="text-xs text-[#C8C0B2] leading-relaxed mb-6">
              Sign in to access architectural layouts, 3D BIM models, structural schedules, and approval dossiers.
            </p>

            {/* Quick Demo Logins for All 6 Roles */}
            <div className="space-y-2">
              <div className="flex items-center space-x-1.5 text-[#D8B27C] text-[10px] font-bold uppercase tracking-[0.2em] mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>1-Click Role Login Demo</span>
              </div>

              <div className="grid grid-cols-1 gap-1.5">
                {Object.entries(demoCredentials).map(([roleKey, info]) => (
                  <button
                    key={roleKey}
                    type="button"
                    disabled={busy}
                    onClick={() => handleQuickRoleSelect(roleKey)}
                    className="w-full text-left px-3.5 py-2 bg-white/[0.04] hover:bg-[#D8B27C]/15 disabled:opacity-60 border border-white/10 hover:border-[#D8B27C]/50 rounded-md text-xs transition-all flex items-center justify-between group"
                  >
                    <div>
                      <span className="font-bold text-[#FAF6EE] text-[11px] block">
                        {roleKey.replace('_', ' ')}
                      </span>
                      <span className="text-[10px] text-[#B8AE9E]">
                        {info.label.split('(')[1]?.replace(')', '')}
                      </span>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#D8B27C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-white/10 text-[10px] text-[#9C9486] flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-[#D8B27C]" />
            <span>JWT &amp; Bcrypt Protected MERN Architecture</span>
          </div>
        </div>

        {/* Right Side: Warm Ivory / Dark Charcoal Validated Login Form */}
        <div className="bg-[#F4F0E8] dark:bg-[#1E1C19] text-[#1A1917] dark:text-[#F4F0E8] p-8 sm:p-10 flex flex-col justify-center transition-colors duration-300">
          <div className="mb-6">
            <div className="inline-flex items-center space-x-2 mb-2">
              <span className="w-6 h-[1.5px] bg-[#C89E63]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8E7652] dark:text-[#D8B27C]">
                Member Access
              </span>
            </div>
            <h3 className="font-serif text-3xl font-semibold text-[#181715] dark:text-white leading-tight">
              Portal Sign In
            </h3>
            <p className="text-xs text-[#615A4F] dark:text-[#B8AE9E] mt-1">
              Enter your credentials to continue to your engineering workspace.
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/60 rounded-lg flex items-center space-x-2 text-xs text-red-700 dark:text-red-300">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4 text-xs">
            <div>
              <label className="block text-[11px] font-semibold text-[#3F3A32] dark:text-[#DDD6CA] mb-1">
                Engineering Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#8E7652] dark:text-[#D8B27C] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  {...register('email')}
                  placeholder="engineer@bpd.com"
                  className={`w-full pl-9 pr-3 py-2.5 bg-white dark:bg-[#141311] border rounded-md text-xs text-[#181715] dark:text-[#F4F0E8] focus:outline-none focus:ring-2 focus:ring-[#C89E63]/40 focus:border-[#C89E63] transition-all ${
                    errors.email ? 'border-red-400' : 'border-[#DCD3C4] dark:border-white/15'
                  }`}
                />
              </div>
              {errors.email && (
                <p className="text-[11px] text-red-600 dark:text-red-400 mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#3F3A32] dark:text-[#DDD6CA] mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#8E7652] dark:text-[#D8B27C] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  {...register('password')}
                  placeholder="••••••••"
                  className={`w-full pl-9 pr-9 py-2.5 bg-white dark:bg-[#141311] border rounded-md text-xs text-[#181715] dark:text-[#F4F0E8] focus:outline-none focus:ring-2 focus:ring-[#C89E63]/40 focus:border-[#C89E63] transition-all ${
                    errors.password ? 'border-red-400' : 'border-[#DCD3C4] dark:border-white/15'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8E7652] hover:text-[#181715] dark:hover:text-[#DFBC87]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="text-[11px] text-red-600 dark:text-red-400 mt-1">{errors.password.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={busy}
              className="w-full py-3 bg-[#171614] hover:bg-[#2A2825] dark:bg-[#D8B27C] dark:hover:bg-[#E3C598] disabled:opacity-50 text-[#FAF6EE] dark:text-[#161513] font-bold rounded-md shadow-md transition-all flex items-center justify-center space-x-2 text-xs tracking-wide"
            >
              {busy ? (
                <span>Authenticating...</span>
              ) : (
                <>
                  <span>Sign In to BPD Portal</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D8B27C] dark:text-[#161513]" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-[#DFD6C5] dark:border-white/10 text-center text-xs text-[#615A4F] dark:text-[#B8AE9E]">
            <span>New engineer or contractor? </span>
            <Link
              to="/register"
              className="font-semibold text-[#8E6A38] dark:text-[#DFBC87] hover:underline underline-offset-4"
            >
              Create an account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
