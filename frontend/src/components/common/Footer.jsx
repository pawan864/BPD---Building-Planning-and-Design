import React from 'react';
import { Link } from 'react-router-dom';
import {
  Boxes,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';

const exploreLeft = [
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Projects', to: '/projects' },
  { label: 'Architectural Planning', to: '/architectural' },
  { label: '2D / 3D Design Studio', to: '/studio' },
  { label: 'Structural Design', to: '/structural' },
  { label: 'Drawings & CAD', to: '/documents' },
  { label: 'Reports & Analytics', to: '/reports' },
];

const exploreRight = [
  { label: 'Approval Workflow', to: '/approvals' },
  { label: 'Team Collaboration', to: '/collaboration' },
  { label: 'Notifications', to: '/notifications' },
  { label: 'Engineering Codes', to: '/#standards', isAnchor: true },
  { label: 'Core Capabilities', to: '/#modules', isAnchor: true },
  { label: 'User Management', to: '/users' },
];

const portalLinks = [
  { label: 'About BPD', to: '/#team', isAnchor: true },
  { label: 'Privacy Policy', to: '/settings' },
  { label: 'Terms & Compliance', to: '/structural' },
  { label: 'Approval Guidelines', to: '/approvals' },
  { label: 'Document Security', to: '/documents' },
  { label: 'Design Standards', to: '/#standards', isAnchor: true },
  { label: 'System Settings', to: '/settings' },
  { label: 'Contact Support', to: '/collaboration' },
  { label: 'Portal Sign In', to: '/login' },
  { label: 'Register Account', to: '/register' },
];

export const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-[#121210] text-[#E9E3D8] border-t border-[#D8B27C]/20">
      {/* Subtle flowing architectural gold & warm charcoal wave lines */}
      <svg
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-80"
      >
        <defs>
          <linearGradient id="bpdWaveGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C89E63" stopOpacity="0.04" />
            <stop offset="45%" stopColor="#D8B27C" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#C89E63" stopOpacity="0.04" />
          </linearGradient>
          <linearGradient id="bpdWaveTaupe" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7C6A52" stopOpacity="0.06" />
            <stop offset="50%" stopColor="#A68C64" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#7C6A52" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <path
          d="M -40 120 Q 380 280 780 230 T 1480 290"
          fill="none"
          stroke="url(#bpdWaveGold)"
          strokeWidth="26"
        />
        <path
          d="M -40 380 Q 420 200 900 220 T 1480 150"
          fill="none"
          stroke="url(#bpdWaveTaupe)"
          strokeWidth="22"
        />
        <line
          x1="0"
          y1="238"
          x2="1440"
          y2="238"
          stroke="rgba(216,178,124,0.09)"
          strokeWidth="1"
          strokeDasharray="4 10"
        />
        <circle cx="720" cy="238" r="14" fill="none" stroke="rgba(216,178,124,0.22)" strokeWidth="1.5" />
        <circle cx="720" cy="238" r="4" fill="rgba(216,178,124,0.42)" />
      </svg>

      {/* Main 4-column content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pt-14 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand + Social + Featured Workspace Card */}
          <div className="lg:col-span-3 space-y-5">
            <Link to="/" className="inline-flex items-center space-x-3 group">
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

            <p className="text-xs sm:text-[13px] text-[#C8C0B2] leading-relaxed max-w-xs">
              BPD Portal helps civil engineers, architects, and authorities manage
              building planning, 2D/3D BIM designs, structural schedules, and
              approval workflows in one workspace.
            </p>

            {/* Social Icons */}
            <div className="pt-1">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D8B27C] mb-3">
                Follow Us
              </p>
              <div className="flex items-center space-x-3">
                <a
                  href="#facebook"
                  aria-label="Facebook"
                  onClick={(e) => e.preventDefault()}
                  className="w-9 h-9 rounded-full bg-[#1877F2] hover:brightness-110 transition-all flex items-center justify-center shadow-md"
                >
                  <svg className="w-4 h-4 text-white fill-current" viewBox="0 0 24 24">
                    <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V22h3.4z" />
                  </svg>
                </a>
                <a
                  href="#instagram"
                  aria-label="Instagram"
                  onClick={(e) => e.preventDefault()}
                  className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] hover:brightness-110 transition-all flex items-center justify-center shadow-md"
                >
                  <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </a>
                <a
                  href="#youtube"
                  aria-label="YouTube"
                  onClick={(e) => e.preventDefault()}
                  className="w-10 h-8 rounded-lg bg-[#FF0000] hover:brightness-110 transition-all flex items-center justify-center shadow-md"
                >
                  <svg className="w-4 h-4 text-white fill-current" viewBox="0 0 24 24">
                    <path d="M9.5 7.5v9l7.5-4.5-7.5-4.5z" />
                  </svg>
                </a>
                <a
                  href="#linkedin"
                  aria-label="LinkedIn"
                  onClick={(e) => e.preventDefault()}
                  className="w-9 h-9 rounded-lg bg-[#0A66C2] hover:brightness-110 transition-all flex items-center justify-center shadow-md"
                >
                  <svg className="w-4 h-4 text-white fill-current" viewBox="0 0 24 24">
                    <path d="M6.9 8.9V19H3.6V8.9h3.3zM5.2 4a1.9 1.9 0 1 1 0 3.8A1.9 1.9 0 0 1 5.2 4zM20.4 13.1V19h-3.3v-5.3c0-1.3-.5-2.2-1.7-2.2-1 0-1.5.6-1.8 1.3-.1.2-.1.5-.1.9V19h-3.3s0-9.1 0-10.1h3.3v1.4c.4-.7 1.2-1.6 3-1.6 2.2 0 3.9 1.4 3.9 4.4z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Featured Companion Workspace Card */}
            <Link
              to="/studio"
              className="mt-2 flex items-center justify-between gap-3 rounded-2xl border border-[#D8B27C]/30 bg-white/[0.03] hover:bg-[#D8B27C]/[0.08] hover:border-[#D8B27C]/60 backdrop-blur-sm p-3.5 max-w-[244px] transition-all group"
            >
              <div className="flex items-center space-x-3">
                <div className="w-11 h-11 rounded-full bg-[#D8B27C]/15 border border-[#D8B27C]/40 flex items-center justify-center flex-shrink-0">
                  <Boxes className="w-5 h-5 text-[#E3C598]" />
                </div>
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-widest text-[#D8B27C]">
                    Interactive Tool
                  </p>
                  <p className="font-serif text-base font-semibold text-[#FAF6EE] leading-tight">
                    3D BIM Studio
                  </p>
                  <p className="text-[11px] text-[#B8AE9E] leading-tight mt-0.5">
                    Inspect floor models
                  </p>
                  <p className="text-[11px] font-semibold text-[#D8B27C] mt-0.5">
                    Open live viewer
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#D8B27C] flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* Column 2: Explore (2 sub-columns) */}
          <div className="lg:col-span-4">
            <h3 className="font-serif text-xl font-semibold text-[#DFBC87] mb-5 tracking-wide">
              Explore
            </h3>
            <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-xs sm:text-[13px]">
              <ul className="space-y-3">
                {exploreLeft.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className="text-[#DDD6CA] hover:text-[#DFBC87] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-3">
                {exploreRight.map((item) => (
                  <li key={item.label}>
                    {item.isAnchor ? (
                      <a
                        href={item.to.replace('/', '')}
                        className="text-[#DDD6CA] hover:text-[#DFBC87] transition-colors"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        to={item.to}
                        className="text-[#DDD6CA] hover:text-[#DFBC87] transition-colors"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 3: BPD Portal */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-xl font-semibold text-[#DFBC87] mb-5 tracking-wide">
              BPD Portal
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-[13px]">
              {portalLinks.map((item) => (
                <li key={item.label}>
                  {item.isAnchor ? (
                    <a
                      href={item.to.replace('/', '')}
                      className="text-[#DDD6CA] hover:text-[#DFBC87] transition-colors"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      to={item.to}
                      className="text-[#DDD6CA] hover:text-[#DFBC87] transition-colors"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/projects?create=true"
                  className="text-[#DFBC87] hover:text-[#F4E6CE] font-semibold underline underline-offset-4 transition-colors"
                >
                  Submit a project
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-xl font-semibold text-[#DFBC87] mb-5 tracking-wide">
              Contact
            </h3>
            <ul className="space-y-3.5 text-xs sm:text-[13px]">
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-[#D8B27C] flex-shrink-0" />
                <a href="tel:+918041237890" className="text-[#FAF6EE] font-semibold hover:text-[#DFBC87] transition-colors">
                  +91 80 4123 7890
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <span className="w-5 h-5 rounded-full bg-emerald-600 flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-3 h-3 text-white fill-white" />
                </span>
                <Link to="/collaboration" className="text-[#DDD6CA] hover:text-[#DFBC87] transition-colors">
                  Engineering Helpdesk
                </Link>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-[#B8AE9E] flex-shrink-0" />
                <a
                  href="mailto:engineering@bpd-portal.com"
                  className="text-[#C8C0B2] hover:text-[#DFBC87] transition-colors break-all"
                >
                  engineering@bpd-portal.com
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-[#B8AE9E] flex-shrink-0 mt-0.5" />
                <span className="text-[#C8C0B2] leading-relaxed">
                  Plot 42, Outer Ring Road, Whitefield, Bangalore, Karnataka
                </span>
              </li>
            </ul>

            {/* Standards & Formats Box */}
            <div className="mt-5 rounded-xl border border-[#D8B27C]/25 bg-white/[0.03] px-4 py-3 text-xs text-[#C8C0B2] leading-relaxed">
              Supports IS 456:2000, IS 1893:2016, IS 13920:2016, NBC 2016, and
              standard CAD files (PDF, DWG, DXF, IFC).
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Disclaimer Bar */}
      <div className="relative z-10 border-t border-white/10 bg-[#0B0B0A]/90">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-5 text-[11px] sm:text-xs text-[#9C9486] leading-relaxed space-y-1">
          <p>
            BPD Portal is operated by <span className="text-[#DDD6CA]">BPD Engineering &amp; Construction Consortium Ltd.</span> &copy; {new Date().getFullYear()}. Built on the MERN Stack.
          </p>
          <p>
            All structural outputs, element sizing, and drawings are for coordination and preliminary review. Execution requires qualified registered Structural Engineer (SE) validation and compliance with applicable local building codes.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
