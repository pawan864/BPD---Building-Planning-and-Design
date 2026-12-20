import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Lock, Mail, User, Shield, Briefcase, AlertCircle, ArrowUpRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from '../components/common/ThemeToggle';
import InteractiveBuildingBg from '../components/common/InteractiveBuildingBg';

const registerSchema = z.object({
  name: z.string().trim().min(2, 'Full name is required'),
  email: z.string().trim().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.enum(['ARCHITECT', 'CIVIL_ENGINEER', 'STRUCTURAL_ENGINEER', 'APPROVER', 'CLIENT']),
  organization: z.string().trim().optional(),
  licenseNumber: z.string().trim().optional(),
});

export const RegisterPage = () => {
  const [error, setError] = useState('');
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      role: 'ARCHITECT',
      organization: 'BPD Engineering Consultancy',
      licenseNumber: '',
    },
  });

  const onSubmit = async (values) => {
    setError('');
    try {
      await registerUser({
        ...values,
        title: values.role.replace('_', ' '),
      });
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Registration failed.');
    }
  };

  const inputBase =
    'w-full py-2.5 bg-white dark:bg-[#141311] border rounded-md text-xs text-[#181715] dark:text-[#F4F0E8] focus:outline-none focus:ring-2 focus:ring-[#C89E63]/40 focus:border-[#C89E63] transition-all';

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

      <div className="relative z-10 max-w-2xl w-full rounded-2xl shadow-2xl overflow-hidden border border-[#D8B27C]/25">
        {/* Luxury Obsidian Header */}
        <div className="bg-gradient-to-r from-[#191816] via-[#141311] to-[#191816] px-8 py-6 text-[#FAF6EE] flex items-center justify-between gap-4 border-b border-[#D8B27C]/20">
          <Link to="/" className="flex items-center space-x-3">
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
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAF6EE] leading-tight">
                Create <span className="text-[#D8B27C]">BPD.</span> Account
              </h2>
              <p className="text-[11px] text-[#B8AE9E] tracking-wide">
                Join the Civil Planning &amp; Structural Consortium
              </p>
            </div>
          </Link>

          <Link
            to="/login"
            className="text-xs font-semibold text-[#DFBC87] hover:text-[#F4E6CE] underline underline-offset-4 whitespace-nowrap transition-colors"
          >
            Sign In &rarr;
          </Link>
        </div>

        {/* Warm Ivory / Dark Charcoal Form Body */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="bg-[#F4F0E8] dark:bg-[#1E1C19] text-[#1A1917] dark:text-[#F4F0E8] p-8 space-y-4 text-xs transition-colors duration-300"
        >
          {error && (
            <div className="p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/60 rounded-lg flex items-center space-x-2 text-red-700 dark:text-red-300">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-[#3F3A32] dark:text-[#DDD6CA] mb-1">
                Full Name with Title
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#8E7652] dark:text-[#D8B27C] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  {...register('name')}
                  placeholder="Er. Rameshwar Patel"
                  className={`${inputBase} pl-9 pr-3 ${
                    errors.name ? 'border-red-400' : 'border-[#DCD3C4] dark:border-white/15'
                  }`}
                />
              </div>
              {errors.name && <p className="text-[11px] text-red-600 dark:text-red-400 mt-1">{errors.name.message}</p>}
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#3F3A32] dark:text-[#DDD6CA] mb-1">
                Official Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#8E7652] dark:text-[#D8B27C] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  {...register('email')}
                  placeholder="r.patel@engineering.com"
                  className={`${inputBase} pl-9 pr-3 ${
                    errors.email ? 'border-red-400' : 'border-[#DCD3C4] dark:border-white/15'
                  }`}
                />
              </div>
              {errors.email && <p className="text-[11px] text-red-600 dark:text-red-400 mt-1">{errors.email.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-[#3F3A32] dark:text-[#DDD6CA] mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#8E7652] dark:text-[#D8B27C] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  {...register('password')}
                  placeholder="••••••••"
                  className={`${inputBase} pl-9 pr-3 ${
                    errors.password ? 'border-red-400' : 'border-[#DCD3C4] dark:border-white/15'
                  }`}
                />
              </div>
              {errors.password && (
                <p className="text-[11px] text-red-600 dark:text-red-400 mt-1">{errors.password.message}</p>
              )}
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#3F3A32] dark:text-[#DDD6CA] mb-1">
                Engineering Discipline &amp; Role
              </label>
              <div className="relative">
                <Shield className="w-4 h-4 text-[#8E7652] dark:text-[#D8B27C] absolute left-3 top-1/2 -translate-y-1/2" />
                <select
                  {...register('role')}
                  className={`${inputBase} pl-9 pr-3 font-semibold border-[#DCD3C4] dark:border-white/15`}
                >
                  <option value="ARCHITECT">Architect (Design &amp; 2D Layouts)</option>
                  <option value="CIVIL_ENGINEER">Civil Engineer (Site &amp; Infrastructure)</option>
                  <option value="STRUCTURAL_ENGINEER">Structural Engineer (Rebar &amp; Seismic)</option>
                  <option value="APPROVER">Town Planning Approver / Sanctions</option>
                  <option value="CLIENT">Client / Project Owner</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-[#3F3A32] dark:text-[#DDD6CA] mb-1">
                Organization / Firm Name
              </label>
              <div className="relative">
                <Briefcase className="w-4 h-4 text-[#8E7652] dark:text-[#D8B27C] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  {...register('organization')}
                  placeholder="Patel & Associates Structural Eng"
                  className={`${inputBase} pl-9 pr-3 border-[#DCD3C4] dark:border-white/15`}
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#3F3A32] dark:text-[#DDD6CA] mb-1">
                Council Reg. / PE License Number
              </label>
              <input
                type="text"
                {...register('licenseNumber')}
                placeholder="CE-IND-2024-8821"
                className={`${inputBase} px-3 font-mono border-[#DCD3C4] dark:border-white/15`}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-[#171614] hover:bg-[#2A2825] dark:bg-[#D8B27C] dark:hover:bg-[#E3C598] disabled:opacity-50 text-[#FAF6EE] dark:text-[#161513] font-bold rounded-md shadow-md transition-all flex items-center justify-center space-x-2 text-xs tracking-wide mt-4"
          >
            {isSubmitting ? (
              <span>Registering User...</span>
            ) : (
              <>
                <span>Complete Registration</span>
                <ArrowUpRight className="w-4 h-4 text-[#D8B27C] dark:text-[#161513]" />
              </>
            )}
          </button>

          <p className="pt-2 text-center text-[11px] text-[#615A4F] dark:text-[#B8AE9E]">
            Already registered?{' '}
            <Link
              to="/login"
              className="font-semibold text-[#8E6A38] dark:text-[#DFBC87] hover:underline underline-offset-4"
            >
              Sign in to your account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
