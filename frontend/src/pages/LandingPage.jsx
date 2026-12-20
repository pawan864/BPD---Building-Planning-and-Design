import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  Box,
  Armchair,
  Leaf,
  Image as ImageIcon,
  Building2,
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Compass,
  Boxes,
  Layers,
  CheckCircle2,
  ShieldCheck,
  FileSpreadsheet,
  Users2,
  BarChart3,
  Bell,
  LayoutDashboard,
  Plus,
  Menu,
  X,
} from 'lucide-react';
import Footer from '../components/common/Footer';
import ThemeToggle from '../components/common/ThemeToggle';
import ScrollReveal from '../components/common/ScrollReveal';
import CountUpNumber from '../components/common/CountUpNumber';

const heroSlides = [
  {
    image: '/images/hero-residence.jpg',
    eyebrow: 'ARCHITECTURE & DESIGN STUDIO',
    line1: 'Spaces That',
    line2: 'Inspire.',
    italicAccent: 'Visions',
    line3Tail: 'That Last.',
    description:
      'We transform ideas into exceptional spaces through innovative building planning, architectural design and thoughtful engineering.',
    caption: 'Modern Glass Residence — Twilight Elevation',
  },
  {
    image: '/images/hero-bridge.jpg',
    eyebrow: 'INFRASTRUCTURE & CIVIL ENGINEERING',
    line1: 'Building a',
    line2: 'Better',
    italicAccent: 'Sustainable',
    line3Tail: 'Tomorrow.',
    description:
      'Precision structural coordination, cable-stayed infrastructure planning, and statutory engineering approvals delivered in one unified portal.',
    caption: 'Cable-Stayed Concrete Bridge — Structural Showcase',
  },
  {
    image: '/images/hero-tower.jpg',
    eyebrow: 'HIGH-RISE & COMMERCIAL BIM',
    line1: 'Designing',
    line2: 'Skylines of',
    italicAccent: 'Enduring',
    line3Tail: 'Strength.',
    description:
      'End-to-end architectural layouts, interactive 3D BIM visualization, and IS 456 / NBC 2016 compliant commercial tower workflows.',
    caption: 'EcoNexus Sustainable Tower — Curtain Facade Concept',
  },
  {
    image: '/images/hero-construction.jpg',
    eyebrow: 'EXECUTION & APPROVAL WORKFLOW',
    line1: 'From Blueprint',
    line2: 'to Reality,',
    italicAccent: 'Engineered',
    line3Tail: 'Right.',
    description:
      'Real-time CAD drawing revisions, multi-tier peer review stamps, and municipal approval tracking for every project milestone.',
    caption: 'Urban High-Rise Construction — Structural Core Phase',
  },
];

const expertiseTiles = [
  { title: 'Architectural\nDesign', icon: Home, to: '/architectural' },
  { title: 'Building\nPlanning', icon: Box, to: '/projects' },
  { title: 'Interior\nDesign', icon: Armchair, to: '/architectural' },
  { title: '3D Visualization', icon: ImageIcon, to: '/studio' },
  { title: 'Landscape Design', icon: Leaf, to: '/projects' },
  { title: 'Structural Planning', icon: Building2, to: '/structural' },
];

const featuredProjects = [
  {
    title: 'EcoNexus Commercial Tower',
    location: 'Bangalore',
    image: '/images/hero-tower.jpg',
    to: '/projects/674f10010010010010010001',
  },
  {
    title: 'Cable-Stayed Yamuna Crossing',
    location: 'Prayagraj',
    image: '/images/hero-bridge.jpg',
    to: '/projects',
  },
  {
    title: 'Skyline Urban High-Rise',
    location: 'Gurugram',
    image: '/images/hero-construction.jpg',
    to: '/projects/674f10020020020020020002',
  },
  {
    title: 'Harmony Medical Research Center',
    location: 'Hyderabad',
    image: '/images/project-medical.jpg',
    to: '/projects/674f10040040040040040004',
  },
  {
    title: 'Grand Civic Convention Center',
    location: 'Lucknow',
    image: '/images/project-convention.jpg',
    to: '/projects',
  },
  {
    title: 'BPD Industrial Logistics Hub',
    location: 'Pune',
    image: '/images/project-industrial.jpg',
    to: '/projects/674f10030030030030030003',
  },
  {
    title: 'Azure Courtyard Residences',
    location: 'Noida',
    image: '/images/project-villa.jpg',
    to: '/projects',
  },
];

const navMenus = [
  {
    label: 'Home',
    href: '#top',
    isActive: true,
    items: [
      { title: 'Hero Showcase', desc: 'Architectural photography & quick dock', to: '#top', isAnchor: true, icon: Home },
      { title: 'Key Metrics', desc: '500+ projects & 98% approval rate', to: '#metrics', isAnchor: true, icon: BarChart3 },
      { title: 'BPD Ecosystem', desc: '3D BIM, planning & structural pillars', to: '#ecosystem', isAnchor: true, icon: Box },
      { title: 'Featured Projects', desc: 'Explore our landmark developments', to: '#featured-projects', isAnchor: true, icon: Building2 },
    ],
  },
  {
    label: 'About',
    href: '#team',
    items: [
      { title: 'Our Team', desc: 'Architects, engineers & planners', to: '#team', isAnchor: true, icon: Users2 },
      { title: 'Building Codes', desc: 'IS 456, IS 1893, IS 13920 & NBC 2016', to: '#standards', isAnchor: true, icon: ShieldCheck },
      { title: 'BPD Platform', desc: 'Integrated MERN engineering hub', to: '#ecosystem', isAnchor: true, icon: LayoutDashboard },
      { title: 'Executive Reports', desc: 'Portfolio analytics & PDF exports', to: '/reports', icon: BarChart3 },
    ],
  },
  {
    label: 'Services',
    href: '#expertise',
    items: [
      { title: 'Architectural Design', desc: '2D layouts, rooms & elevations', to: '/architectural', icon: Compass },
      { title: '3D BIM Visualization', desc: 'Interactive Three.js floor models', to: '/studio', icon: Boxes },
      { title: 'Structural Planning', desc: 'Beams, columns, slabs & seismic QA', to: '/structural', icon: Layers },
      { title: 'All Expertise', desc: 'View our 6 core service pillars', to: '#expertise', isAnchor: true, icon: Building2 },
    ],
  },
  {
    label: 'Projects',
    to: '/projects',
    items: [
      { title: 'Projects Directory', desc: 'Search, filter & manage all projects', to: '/projects', icon: Building2 },
      { title: 'Create New Project', desc: 'Register a new building dossier', to: '/projects?create=true', icon: Plus },
      { title: 'Featured Showcase', desc: 'Browse our highlighted builds', to: '#featured-projects', isAnchor: true, icon: ImageIcon },
      { title: 'EcoNexus Tower', desc: 'View Bangalore flagship tower', to: '/projects/674f10010010010010010001', icon: Home },
    ],
  },
  {
    label: 'Process',
    to: '/approvals',
    items: [
      { title: 'Approval Workflow', desc: '5-stage statutory sign-off system', to: '/approvals', icon: CheckCircle2 },
      { title: 'CAD & Drawings', desc: 'PDF, DWG, DXF & version vault', to: '/documents', icon: FileSpreadsheet },
      { title: 'Team Collaboration', desc: 'Kanban tasks & review discussions', to: '/collaboration', icon: Users2 },
      { title: 'Notifications', desc: 'Live deadline & status alerts', to: '/notifications', icon: Bell },
    ],
  },
  {
    label: 'Modules',
    href: '#modules',
    items: [
      { title: 'Engineering Dashboard', desc: 'KPIs, charts & active milestones', to: '/dashboard', icon: LayoutDashboard },
      { title: '2D Floor Plan Editor', desc: 'Draft rooms, doors & FSI calculations', to: '/architectural', icon: Compass },
      { title: 'Structural Engineering', desc: 'Rebar schedules & peer stamps', to: '/structural', icon: Layers },
      { title: 'Reports & Analytics', desc: 'Download official PDF dossiers', to: '/reports', icon: BarChart3 },
    ],
  },
];

export const LandingPage = () => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [parallaxY, setParallaxY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState('Home');

  useEffect(() => {
    const id = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 6500);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 30);
      setParallaxY(Math.min(y * 0.22, 160));
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      setScrollProgress(Math.min((y / maxScroll) * 100, 100));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentSlide = heroSlides[slideIndex];

  const goPrev = () => setSlideIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  const goNext = () => setSlideIndex((prev) => (prev + 1) % heroSlides.length);

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#F5F2EC] text-[#1A1917] dark:bg-[#121210] dark:text-[#F4F0E8] transition-colors duration-300 selection:bg-[#C89E63] selection:text-[#141412]">
      {/* Fixed Top Header Navigation (always visible; white on scroll) */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 border-slate-200/90 backdrop-blur-md shadow-md'
            : 'bg-[#0F0F0E]/35 border-white/10 backdrop-blur-sm'
        }`}
      >
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
            {/* Minimal Gold Line-Art Skyline Logo */}
            <Link to="/" className="flex items-center space-x-2 sm:space-x-3 group flex-shrink-0">
              <svg
                viewBox="0 0 48 40"
                className={`w-8 h-7 sm:w-10 sm:h-9 transition-colors duration-300 ${
                  isScrolled ? 'text-[#A67C46]' : 'text-[#D8B27C]'
                }`}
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
                <span
                  className={`font-serif text-2xl sm:text-3xl font-semibold tracking-wide transition-colors duration-300 ${
                    isScrolled ? 'text-[#181715]' : 'text-[#F7F3EB]'
                  }`}
                >
                  BPD<span className={isScrolled ? 'text-[#A67C46]' : 'text-[#D8B27C]'}>.</span>
                </span>
                <p
                  className={`hidden sm:block text-[9px] tracking-[0.22em] uppercase mt-0.5 font-medium transition-colors duration-300 ${
                    isScrolled ? 'text-slate-500' : 'text-slate-300'
                  }`}
                >
                  Building Planning &amp; Design
                </p>
              </div>
            </Link>

            {/* Center Nav Links with Hover Dropdown Cards */}
            <nav
              className={`hidden lg:flex items-center space-x-7 text-[13px] font-medium transition-colors duration-300 ${
                isScrolled ? 'text-slate-700' : 'text-slate-200'
              }`}
            >
              {navMenus.map((menu) => {
                const triggerClasses = `inline-flex items-center space-x-1 py-2 border-b transition-colors duration-300 ${
                  menu.isActive
                    ? isScrolled
                      ? 'text-[#181715] border-[#A67C46]'
                      : 'text-[#F4E6CE] border-[#D8B27C]'
                    : isScrolled
                    ? 'border-transparent hover:text-[#A67C46]'
                    : 'border-transparent hover:text-[#D8B27C]'
                }`;

                return (
                  <div key={menu.label} className="relative group">
                    {menu.to ? (
                      <Link to={menu.to} className={triggerClasses}>
                        <span>{menu.label}</span>
                        <ChevronDown className="w-3.5 h-3.5 opacity-70 transition-transform duration-300 group-hover:rotate-180" />
                      </Link>
                    ) : (
                      <a href={menu.href} className={triggerClasses}>
                        <span>{menu.label}</span>
                        <ChevronDown className="w-3.5 h-3.5 opacity-70 transition-transform duration-300 group-hover:rotate-180" />
                      </a>
                    )}

                    {/* Hover Dropdown Card */}
                    <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-72 opacity-0 invisible translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-250 ease-out z-50">
                      <div
                        className={`rounded-xl p-2 shadow-2xl border backdrop-blur-xl transition-colors duration-300 ${
                          isScrolled
                            ? 'bg-white/98 border-[#E6DFD3] text-[#181715]'
                            : 'bg-[#161513]/95 border-[#D8B27C]/30 text-[#F4F0E8]'
                        }`}
                      >
                        <div className="px-3 pt-1.5 pb-2 border-b border-current/10 flex items-center justify-between">
                          <span
                            className={`text-[10px] font-bold uppercase tracking-[0.2em] ${
                              isScrolled ? 'text-[#8E6A38]' : 'text-[#D8B27C]'
                            }`}
                          >
                            {menu.label}
                          </span>
                          <ArrowUpRight
                            className={`w-3 h-3 ${isScrolled ? 'text-[#A67C46]' : 'text-[#D8B27C]'}`}
                          />
                        </div>

                        <div className="mt-1 space-y-0.5">
                          {menu.items.map((item) => {
                            const Icon = item.icon;
                            const rowClass = `flex items-start space-x-3 rounded-lg px-3 py-2.5 transition-colors ${
                              isScrolled
                                ? 'hover:bg-[#F5F2EC]'
                                : 'hover:bg-white/[0.07]'
                            }`;
                            const content = (
                              <>
                                <div
                                  className={`w-8 h-8 rounded-md flex items-center justify-center flex-shrink-0 ${
                                    isScrolled
                                      ? 'bg-[#F4ECE0] text-[#8E6A38]'
                                      : 'bg-[#D8B27C]/15 text-[#DFBC87]'
                                  }`}
                                >
                                  <Icon className="w-4 h-4" />
                                </div>
                                <div className="min-w-0">
                                  <p
                                    className={`text-xs font-semibold leading-tight ${
                                      isScrolled ? 'text-[#181715]' : 'text-[#FAF6EE]'
                                    }`}
                                  >
                                    {item.title}
                                  </p>
                                  <p
                                    className={`text-[11px] leading-snug mt-0.5 ${
                                      isScrolled ? 'text-[#615A4F]' : 'text-[#B8AE9E]'
                                    }`}
                                  >
                                    {item.desc}
                                  </p>
                                </div>
                              </>
                            );

                            return item.isAnchor ? (
                              <a key={item.title} href={item.to} className={rowClass}>
                                {content}
                              </a>
                            ) : (
                              <Link key={item.title} to={item.to} className={rowClass}>
                                {content}
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </nav>

            {/* Right Controls: Sign In + Dark Mode Icon + CTA + Mobile Hamburger */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Link
                to="/login"
                className={`inline-flex items-center px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs font-semibold sm:font-medium whitespace-nowrap rounded-md border sm:border-transparent transition-colors ${
                  isScrolled
                    ? 'text-[#181715] border-slate-300 sm:text-slate-700 hover:text-[#A67C46]'
                    : 'text-[#FAF6EE] border-white/25 sm:text-slate-200 hover:text-[#D8B27C]'
                }`}
              >
                Sign In
              </Link>
              <ThemeToggle
                className={
                  isScrolled
                    ? 'bg-slate-100 border-slate-300 text-[#181715] hover:bg-slate-200'
                    : 'bg-white/10 border-white/20 text-[#E6C590] hover:bg-white/20'
                }
              />
              <Link
                to="/dashboard"
                className={`hidden sm:inline-flex items-center space-x-1.5 px-3.5 sm:px-4 py-2 text-xs font-semibold rounded-sm transition-all duration-200 border ${
                  isScrolled
                    ? 'text-[#181715] border-[#181715]/80 hover:bg-[#181715] hover:text-white'
                    : 'text-white border-white/40 hover:border-[#D8B27C] hover:bg-[#D8B27C] hover:text-[#141412]'
                }`}
              >
                <span>Let&apos;s Discuss</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                aria-label="Toggle navigation menu"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className={`lg:hidden p-2 rounded-lg border transition-colors ${
                  isScrolled
                    ? 'bg-slate-100 border-slate-300 text-[#181715] hover:bg-slate-200'
                    : 'bg-white/10 border-white/20 text-[#FAF6EE] hover:bg-white/20'
                }`}
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

        {/* Mobile & Tablet Slide-Down Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            className={`lg:hidden max-h-[calc(100svh-4rem)] overflow-y-auto border-t px-4 py-4 space-y-2 shadow-2xl backdrop-blur-xl transition-colors ${
              isScrolled
                ? 'bg-white/98 border-slate-200 text-[#181715]'
                : 'bg-[#141311]/98 border-[#D8B27C]/25 text-[#F4F0E8]'
            }`}
          >
            {navMenus.map((menu) => {
              const isOpen = openMobileGroup === menu.label;
              return (
                <div
                  key={menu.label}
                  className={`rounded-lg border ${
                    isScrolled ? 'border-[#E6DFD3]' : 'border-white/10'
                  } overflow-hidden`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenMobileGroup(isOpen ? '' : menu.label)}
                    className={`w-full px-4 py-3 flex items-center justify-between text-xs font-semibold tracking-wide ${
                      isScrolled ? 'bg-[#FAF8F4]' : 'bg-white/[0.04]'
                    }`}
                  >
                    <span>{menu.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#C89E63]' : 'opacity-60'
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="p-2 space-y-1">
                      {menu.items.map((item) => {
                        const Icon = item.icon;
                        const rowCls = `flex items-center space-x-3 px-3 py-2 rounded-md text-xs ${
                          isScrolled ? 'hover:bg-[#F5F2EC]' : 'hover:bg-white/[0.06]'
                        }`;
                        const inner = (
                          <>
                            <Icon
                              className={`w-4 h-4 flex-shrink-0 ${
                                isScrolled ? 'text-[#8E6A38]' : 'text-[#D8B27C]'
                              }`}
                            />
                            <div className="min-w-0">
                              <p className="font-semibold leading-tight">{item.title}</p>
                              <p
                                className={`text-[10px] leading-snug ${
                                  isScrolled ? 'text-slate-500' : 'text-[#B8AE9E]'
                                }`}
                              >
                                {item.desc}
                              </p>
                            </div>
                          </>
                        );
                        return item.isAnchor ? (
                          <a
                            key={item.title}
                            href={item.to}
                            onClick={() => setMobileMenuOpen(false)}
                            className={rowCls}
                          >
                            {inner}
                          </a>
                        ) : (
                          <Link
                            key={item.title}
                            to={item.to}
                            onClick={() => setMobileMenuOpen(false)}
                            className={rowCls}
                          >
                            {inner}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-2 grid grid-cols-2 gap-2">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2.5 text-center text-xs font-semibold rounded-md border ${
                  isScrolled
                    ? 'border-slate-300 text-[#181715]'
                    : 'border-white/25 text-[#FAF6EE]'
                }`}
              >
                Sign In
              </Link>
              <Link
                to="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 text-center text-xs font-bold rounded-md bg-[#D8B27C] text-[#141412]"
              >
                Launch Portal
              </Link>
            </div>
          </div>
        )}

        {/* Live Gold Scroll Progress Indicator */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#C89E63] via-[#DFBC87] to-[#2563EB] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </header>

      {/* HERO SECTION (Full-Bleed Image with Overlay Navigation Bar) */}
      <section className="relative w-full min-h-[100svh] lg:min-h-[760px] pt-16 sm:pt-20 flex flex-col justify-between overflow-hidden bg-[#121210]">
        {/* Full-bleed cross-fading background photography with gentle scroll parallax */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ transform: `translate3d(0, ${parallaxY}px, 0)`, willChange: 'transform' }}
        >
          {heroSlides.map((slide, idx) => (
            <img
              key={slide.image}
              src={slide.image}
              alt={slide.caption}
              className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${
                idx === slideIndex ? 'opacity-100 bpd-ken-burns' : 'opacity-0'
              }`}
            />
          ))}
        </div>

        {/* Architectural moody gradient overlays for crisp text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E0E0D]/90 via-[#121210]/60 to-[#0E0E0D]/30 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0D]/80 via-transparent to-[#0E0E0D]/60 pointer-events-none" />

        {/* Left / Right Subtle Slide Arrow Controls */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="hidden xl:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-white/30 bg-black/25 hover:bg-black/50 hover:border-[#D8B27C] text-white items-center justify-center transition-all"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="hidden xl:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-white/30 bg-black/25 hover:bg-black/50 hover:border-[#D8B27C] text-white items-center justify-center transition-all"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Main Hero Content Grid */}
        <div
          id="top"
          className="relative z-20 max-w-[1380px] w-full mx-auto px-6 sm:px-10 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
        >
          {/* Left Editorial Typography Block */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-6">
            <div className="inline-flex items-center space-x-3">
              <span className="w-7 h-[1.5px] bg-[#D8B27C]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E6CEAA]">
                {currentSlide.eyebrow}
              </span>
            </div>

            <h1 className="font-serif text-[38px] sm:text-5xl lg:text-6xl xl:text-[74px] font-medium text-[#FAF6EE] leading-[1.04] tracking-tight drop-shadow-sm">
              <span className="block">{currentSlide.line1}</span>
              <span className="block">{currentSlide.line2}</span>
              <span className="block">
                <em className="italic font-normal text-[#DFBC87]">{currentSlide.italicAccent}</em>{' '}
                {currentSlide.line3Tail}
              </span>
            </h1>

            <p className="max-w-lg text-sm sm:text-[15px] text-slate-200/90 leading-relaxed font-light">
              {currentSlide.description}
            </p>

            {/* CTA Buttons */}
            <div className="pt-1 flex flex-wrap items-center gap-3.5">
              <Link
                to="/projects"
                className="inline-flex items-center space-x-2 px-6 py-3 bg-[#E3C598] hover:bg-[#D8B27C] text-[#171614] text-xs font-bold tracking-wide rounded-sm shadow-lg transition-all"
              >
                <span>Explore Our Work</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/studio"
                className="inline-flex items-center space-x-2 px-6 py-3 bg-[#161513]/75 hover:bg-[#161513] border border-white/40 hover:border-[#D8B27C] text-white text-xs font-semibold tracking-wide rounded-sm backdrop-blur-sm transition-all"
              >
                <span>Open 3D Studio</span>
              </Link>
            </div>

            {/* Translucent Architectural Quick-Access Dock */}
            <div className="pt-5 flex flex-wrap items-center gap-2.5">
              {[
                { label: '2D Floor Plans', icon: Compass, to: '/architectural' },
                { label: '3D BIM Studio', icon: Boxes, to: '/studio' },
                { label: 'Structural QA', icon: Layers, to: '/structural' },
                { label: 'Approval Flow', icon: CheckCircle2, to: '/approvals' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="group inline-flex items-center space-x-2 px-3.5 py-2 rounded-full bg-white/[0.08] hover:bg-[#D8B27C] border border-white/20 hover:border-[#D8B27C] backdrop-blur-md text-[11px] font-medium text-[#FAF6EE] hover:text-[#141412] transition-all duration-300 hover:-translate-y-0.5 shadow-sm"
                  >
                    <Icon className="w-3.5 h-3.5 text-[#DFBC87] group-hover:text-[#141412] transition-colors" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}

            </div>
          </div>
        </div>

        {/* Bottom Bar: Scroll prompt + Slide Indicators */}
        <div className="relative z-20 max-w-[1380px] w-full mx-auto px-4 sm:px-6 lg:px-10 pb-6 flex items-center justify-between gap-3 text-[10px] tracking-[0.18em] sm:tracking-[0.2em] uppercase text-slate-300">
          <a
            href="#metrics"
            className="inline-flex items-center space-x-2 hover:text-[#D8B27C] transition-colors whitespace-nowrap"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#D8B27C]" />
          </a>

          <div className="flex items-center space-x-3">
            <span className="hidden md:inline text-[10px] tracking-wider normal-case text-slate-300/85">
              {currentSlide.caption}
            </span>
            <div className="flex items-center space-x-1.5">
              {heroSlides.map((s, idx) => (
                <button
                  key={s.image}
                  type="button"
                  aria-label={`Go to slide ${idx + 1}`}
                  onClick={() => setSlideIndex(idx)}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === slideIndex ? 'w-6 bg-[#D8B27C]' : 'w-2 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* KEY METRICS STRIP */}
      <section id="metrics" className="bg-white dark:bg-[#191816] border-b border-[#EAE4D9] dark:border-white/10 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-10 sm:py-12 grid grid-cols-2 md:grid-cols-4 gap-y-8 md:gap-y-0">
          {[
            { end: 500, suffix: '+', label: 'PROJECTS PLANNED', duration: 1800 },
            { end: 50, suffix: '+', label: 'ENGINEERING FIRMS', duration: 1400 },
            { end: 25, suffix: 'k+', label: 'DRAWINGS APPROVED', duration: 1700 },
            { end: 98, suffix: '%', label: 'APPROVAL SUCCESS', duration: 1500 },
          ].map((stat, idx) => (
            <ScrollReveal
              key={stat.label}
              variant="fade-up"
              delay={idx * 90}
              className={`flex flex-col items-center justify-center text-center px-4 hover:-translate-y-1 transition-transform duration-300 ${
                idx < 3 ? 'md:border-r md:border-slate-200 dark:md:border-white/10' : ''
              }`}
            >
              <CountUpNumber
                end={stat.end}
                suffix={stat.suffix}
                duration={stat.duration}
                className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] dark:text-white leading-none tabular-nums"
              />
              <span className="mt-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                {stat.label}
              </span>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* INTEGRATED ECOSYSTEM SECTION (3-Circle Architectural Pillars) */}
      <section id="ecosystem" className="bg-white dark:bg-[#151412] border-b border-[#EAE4D9] dark:border-white/10 transition-colors duration-300 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Copy Block */}
          <ScrollReveal variant="fade-right" className="lg:col-span-5 space-y-5">
            <p className="text-sm font-bold tracking-wide text-[#A67C46] dark:text-[#D8B27C]">
              Building a Better Tomorrow
            </p>

            <h2 className="font-serif text-3xl sm:text-[42px] font-medium text-[#1F1D1A] dark:text-[#FAF6EE] leading-[1.12] tracking-tight">
              Amongst India&apos;s Leading Integrated Building Planning Platforms
            </h2>

            <p className="text-xs sm:text-[13px] text-[#5C564D] dark:text-slate-300 leading-relaxed">
              Engineered for civil engineers, architects, structural consultants, and municipal authorities, BPD unifies the complete building lifecycle — from initial site planning and 2D CAD floor layouts to interactive 3D BIM models and final approval clearance.
            </p>

            <p className="text-xs sm:text-[13px] text-[#5C564D] dark:text-slate-300 leading-relaxed">
              Whether managing residential villas, high-rise commercial towers, industrial hubs, or healthcare campuses, teams collaborate with version-controlled drawings, IS 456 &amp; IS 1893 compliant structural schedules, and real-time statutory audit trails.
            </p>

            <div className="pt-2">
              <Link
                to="/dashboard"
                className="bpd-hover-flow inline-flex items-center space-x-1.5 px-7 py-3 border border-[#C6B193] dark:border-[#D8B27C]/50 hover:bg-[#181715] hover:border-[#181715] hover:text-white dark:hover:bg-[#D8B27C] dark:hover:text-[#141412] text-[11px] font-bold uppercase tracking-[0.16em] text-[#2A2622] dark:text-[#F4F0E8] rounded-sm transition-colors"
              >
                <span>Know More</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </ScrollReveal>

          {/* Right Overlapping 3-Circle Ecosystem Diagram */}
          <ScrollReveal variant="zoom-in" delay={120} className="lg:col-span-7 flex flex-col items-center">
            {/* Desktop Venn Layout (only on wide screens so nothing overlaps) */}
            <div className="hidden xl:block relative w-full max-w-[600px] h-[400px]">
              {/* Top Circle — 3D BIM (Gold/Sage Ring) */}
              <div className="group absolute left-1/2 -translate-x-1/2 top-0 w-[196px] h-[196px] rounded-full bg-gradient-to-br from-[#D8B27C] to-[#9E7843] p-[18px] shadow-xl hover:scale-105 transition-transform duration-500 z-20">
                <div className="w-full h-full rounded-full overflow-hidden border-[5px] border-white dark:border-[#1B1916] shadow-inner bg-[#191816]">
                  <img
                    src="/images/hero-tower.jpg"
                    alt="3D BIM Tower Visualization"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Bottom-Left Circle — PLANNING (Slate Blue Ring) */}
              <div className="group absolute left-[118px] top-[156px] w-[196px] h-[196px] rounded-full bg-gradient-to-br from-[#4B6B9E] to-[#263C63] p-[18px] shadow-xl hover:scale-105 transition-transform duration-500 z-10">
                <div className="w-full h-full rounded-full overflow-hidden border-[5px] border-white dark:border-[#1B1916] shadow-inner bg-[#191816]">
                  <img
                    src="/images/about-interior.jpg"
                    alt="Architectural Floor & Interior Planning"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Bottom-Right Circle — STRUCTURAL (Teal/Emerald Ring) */}
              <div className="group absolute right-[118px] top-[156px] w-[196px] h-[196px] rounded-full bg-gradient-to-br from-[#4B9B94] to-[#215C57] p-[18px] shadow-xl hover:scale-105 transition-transform duration-500 z-10">
                <div className="w-full h-full rounded-full overflow-hidden border-[5px] border-white dark:border-[#1B1916] shadow-inner bg-[#191816]">
                  <img
                    src="/images/hero-construction.jpg"
                    alt="Structural Engineering & Seismic Design"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Connector Callout: Top-Right (3D BIM) */}
              <div className="absolute left-[calc(50%+82px)] top-[74px] flex items-start z-30">
                <div className="flex items-center mt-2 mr-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C89E63] ring-4 ring-white dark:ring-[#151412]" />
                  <span className="w-10 h-[1.5px] bg-[#C89E63]/70" />
                </div>
                <div className="max-w-[140px]">
                  <p className="text-sm font-extrabold tracking-wide text-[#181715] dark:text-[#FAF6EE]">
                    3D BIM
                  </p>
                  <p className="text-[11px] text-[#5C564D] dark:text-[#B8AE9E] leading-snug mt-0.5">
                    Interactive floor isolation &amp; digital twin studio
                  </p>
                </div>
              </div>

              {/* Connector Callout: Bottom-Left (PLANNING) */}
              <div className="absolute left-[-8px] bottom-[26px] flex items-start z-30">
                <div className="text-right max-w-[138px]">
                  <p className="text-sm font-extrabold tracking-wide text-[#181715] dark:text-[#FAF6EE]">
                    PLANNING
                  </p>
                  <p className="text-[11px] text-[#5C564D] dark:text-[#B8AE9E] leading-snug mt-0.5">
                    Smart 2D layouts, elevations &amp; FSI bylaws
                  </p>
                </div>
                <div className="flex items-center mt-2 ml-2.5">
                  <span className="w-9 h-[1.5px] bg-[#4B6B9E]/75" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#4B6B9E] ring-4 ring-white dark:ring-[#151412]" />
                </div>
              </div>

              {/* Connector Callout: Bottom-Right (STRUCTURAL) */}
              <div className="absolute right-[-12px] bottom-[26px] flex items-start z-30">
                <div className="flex items-center mt-2 mr-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#3D8B84] ring-4 ring-white dark:ring-[#151412]" />
                  <span className="w-9 h-[1.5px] bg-[#3D8B84]/75" />
                </div>
                <div className="max-w-[142px]">
                  <p className="text-sm font-extrabold tracking-wide text-[#181715] dark:text-[#FAF6EE]">
                    STRUCTURAL
                  </p>
                  <p className="text-[11px] text-[#5C564D] dark:text-[#B8AE9E] leading-snug mt-0.5">
                    IS 456 / IS 1893 compliant rebar &amp; seismic QA
                  </p>
                </div>
              </div>
            </div>

            {/* Mobile & Tablet Responsive Grid Fallback */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full xl:hidden">
              {[
                {
                  title: '3D BIM',
                  desc: 'Interactive floor isolation & digital twin studio',
                  image: '/images/hero-tower.jpg',
                  ring: 'border-[#C89E63]',
                },
                {
                  title: 'PLANNING',
                  desc: 'Smart 2D layouts, elevations & FSI bylaws',
                  image: '/images/about-interior.jpg',
                  ring: 'border-[#4B6B9E]',
                },
                {
                  title: 'STRUCTURAL',
                  desc: 'IS 456 / IS 1893 compliant rebar & seismic QA',
                  image: '/images/hero-construction.jpg',
                  ring: 'border-[#3D8B84]',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-center space-x-4 p-4 rounded-xl bg-[#FAF8F4] dark:bg-[#1E1C19] border border-[#E5DEC9] dark:border-white/10"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className={`w-16 h-16 rounded-full object-cover border-4 ${item.ring} flex-shrink-0`}
                  />
                  <div>
                    <p className="text-sm font-extrabold text-[#181715] dark:text-[#FAF6EE]">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#5C564D] dark:text-[#B8AE9E]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* OUR EXPERTISE BAND */}
      <section
        id="expertise"
        className="bg-[#EFE9DF] dark:bg-[#1B1916] border-b border-[#E3DBD0] dark:border-white/10 transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-14 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Intro Column */}
          <ScrollReveal variant="fade-right" className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center space-x-2.5">
              <span className="w-6 h-[1.5px] bg-[#A6814E] dark:bg-[#D8B27C]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7D6646] dark:text-[#D8B27C]">
                What We Do
              </span>
            </div>

            <h2 className="font-serif text-4xl sm:text-[46px] font-medium text-[#181715] dark:text-white leading-tight tracking-tight">
              Our Expertise
            </h2>

            <p className="text-xs sm:text-[13px] text-[#534D45] dark:text-slate-300 leading-relaxed max-w-xs">
              We offer a comprehensive range of architectural, planning, and structural engineering services to bring your vision to life.
            </p>

            <div className="pt-2">
              <Link
                to="/projects"
                className="bpd-hover-flow inline-flex items-center space-x-2 px-5 py-2.5 border border-[#C6B193] dark:border-[#D8B27C]/50 hover:bg-[#181715] hover:border-[#181715] hover:text-white dark:hover:bg-[#D8B27C] dark:hover:text-[#161513] text-xs font-semibold text-[#2A2622] dark:text-[#F4F0E8] rounded-sm"
              >
                <span>Explore Services</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </ScrollReveal>

          {/* Right 3x2 Icon Card Grid */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-4">
            {expertiseTiles.map((tile, idx) => {
              const Icon = tile.icon;
              return (
                <ScrollReveal key={tile.title} variant="fade-up" delay={idx * 75}>
                  <Link
                    to={tile.to}
                    className="bpd-hover-flow group h-full bg-[#F8F5F0] dark:bg-[#25221E] border border-[#E6DFD3]/70 dark:border-white/5 hover:border-[#C89E63] rounded-sm px-5 py-8 flex flex-col items-center justify-center text-center"
                  >
                    <Icon className="w-7 h-7 text-[#7E613E] dark:text-[#D8B27C] stroke-[1.4] mb-3 group-hover:scale-110 transition-transform duration-300" />
                    <span className="text-xs font-semibold text-[#26231F] dark:text-slate-100 leading-snug whitespace-pre-line">
                      {tile.title}
                    </span>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUR TEAM BAND */}
      <section
        id="team"
        className="bg-[#F8F5F0] dark:bg-[#141311] transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-14 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Team Photography */}
          <ScrollReveal variant="zoom-in" className="lg:col-span-6">
            <div className="bpd-hover-flow group overflow-hidden rounded-sm shadow-md border border-[#E4DDD2] dark:border-white/10 bg-[#1D1B18] aspect-[16/10]">
              <img
                src="/images/team-studio.jpg"
                alt="BPD team of architects, engineers, and planners around blueprints"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
          </ScrollReveal>

          {/* Right Editorial Text Block */}
          <ScrollReveal variant="fade-left" delay={120} className="lg:col-span-6 space-y-4 lg:pl-4">
            <div className="inline-flex items-center space-x-2.5">
              <span className="w-6 h-[1.5px] bg-[#A6814E] dark:bg-[#D8B27C]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7D6646] dark:text-[#D8B27C]">
                Our Team
              </span>
            </div>

            <h2 className="font-serif text-4xl sm:text-[46px] font-medium text-[#181715] dark:text-white leading-[1.08] tracking-tight">
              A Team of
              <br />
              Dreamers &amp; Doers
            </h2>

            <p className="text-xs sm:text-[13px] text-[#534D45] dark:text-slate-300 leading-relaxed max-w-sm">
              Our team of architects, civil engineers, structural specialists, and planners bring together diverse expertise and a shared passion for creating exceptional spaces.
            </p>

            <div className="pt-2">
              <Link
                to="/collaboration"
                className="bpd-hover-flow inline-flex items-center space-x-2 px-5 py-2.5 border border-[#C6B193] dark:border-[#D8B27C]/50 hover:bg-[#181715] hover:border-[#181715] hover:text-white dark:hover:bg-[#D8B27C] dark:hover:text-[#161513] text-xs font-semibold text-[#2A2622] dark:text-[#F4F0E8] rounded-sm"
              >
                <span>Meet Our Team</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA BANNER: LET'S BRING YOUR VISION TO LIFE */}
      <section
        id="modules"
        className="bg-[#F5F2EC] dark:bg-[#161513] text-[#181715] dark:text-[#F4F0E8] transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-14 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Text + CTA */}
          <ScrollReveal variant="fade-right" className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center space-x-2.5">
              <span className="w-6 h-[1.5px] bg-[#A67C46] dark:bg-[#D8B27C]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8E6A38] dark:text-[#D8B27C]">
                Have a Project in Mind?
              </span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#181715] dark:text-[#FAF6EE] leading-[1.08] tracking-tight">
              Let&apos;s bring your vision to life.
            </h2>

            <div className="pt-1">
              <Link
                to="/projects?create=true"
                className="bpd-hover-flow inline-flex items-center space-x-2 px-6 py-3 border border-[#C6B193] dark:border-[#C89E63]/75 hover:bg-[#181715] hover:border-[#181715] hover:text-white dark:hover:bg-[#D8B27C] dark:hover:border-[#D8B27C] dark:hover:text-[#141412] text-xs font-semibold text-[#181715] dark:text-[#FAF6EE] tracking-wide rounded-sm transition-all"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </ScrollReveal>

          {/* Right Open Editorial 3-Step Journey (no heavy card boxes) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-6 lg:pl-8">
            {[
              {
                num: '01',
                title: 'Consultation',
                desc: 'Share your site plot, requirements & project brief.',
                to: '/projects?create=true',
              },
              {
                num: '02',
                title: '2D & 3D Design',
                desc: 'Interactive floor plans & live BIM visualization.',
                to: '/studio',
              },
              {
                num: '03',
                title: 'Approval & Build',
                desc: 'Structural QA, PE sign-off & sanction tracking.',
                to: '/approvals',
              },
            ].map((step, idx) => (
              <ScrollReveal key={step.num} variant="fade-up" delay={idx * 110}>
                <Link
                  to={step.to}
                  className="group block space-y-2 hover:-translate-y-1 transition-transform duration-300"
                >
                  <div className="flex items-center space-x-3">
                    <span className="font-serif text-4xl font-semibold text-[#C89E63]/75 group-hover:text-[#A67C46] dark:text-[#D8B27C]/70 dark:group-hover:text-[#DFBC87] transition-colors leading-none">
                      {step.num}
                    </span>
                    <span className="h-[1px] flex-1 bg-[#C89E63]/35 group-hover:bg-[#A67C46]/75 transition-colors" />
                  </div>
                  <h3 className="text-sm font-bold text-[#181715] dark:text-[#FAF6EE] group-hover:text-[#A67C46] dark:group-hover:text-[#DFBC87] transition-colors pt-1">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#615A4F] dark:text-[#B8AE9E] leading-relaxed">
                    {step.desc}
                  </p>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS (Continuous Left-to-Right Marquee) */}
      <section
        id="featured-projects"
        className="py-16 sm:py-20 bg-[#F5F2EC] dark:bg-[#161513] overflow-hidden transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 mb-10">
          <ScrollReveal variant="fade-up" className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1F1D1A] dark:text-[#FAF6EE] tracking-tight">
                Featured Projects
              </h2>
              <p className="text-xs sm:text-[13px] text-[#5C564D] dark:text-[#B8AE9E] leading-relaxed">
                Explore landmark commercial towers, residential enclaves, healthcare campuses, and infrastructure crossings planned, modeled, and approved through the BPD Portal. Hover any card to pause.
              </p>
            </div>

            <Link
              to="/projects"
              className="bpd-hover-flow flex-shrink-0 w-fit inline-flex items-center space-x-1.5 px-6 py-2.5 border border-[#C8BEB0] dark:border-[#D8B27C]/40 hover:bg-[#181715] hover:border-[#181715] hover:text-white dark:hover:bg-[#D8B27C] dark:hover:text-[#141412] text-[11px] font-bold uppercase tracking-[0.14em] text-[#2A2622] dark:text-[#F4F0E8] rounded-sm transition-colors"
            >
              <span>View All</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </ScrollReveal>
        </div>

        {/* Seamless Left-to-Right Scrolling Track (pauses on hover) */}
        <div className="bpd-marquee-wrapper relative w-full overflow-hidden py-2">
          {/* Subtle side fades blending into section background */}
          <div className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#F5F2EC] dark:from-[#161513] to-transparent z-10" />
          <div className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#F5F2EC] dark:from-[#161513] to-transparent z-10" />

          <div className="bpd-marquee-track-ltr">
            {[...featuredProjects, ...featuredProjects].map((project, idx) => (
              <div
                key={`${project.title}-${idx}`}
                className="w-[260px] sm:w-[320px] lg:w-[360px] flex-shrink-0 px-2.5 sm:px-3"
              >
                <Link
                  to={project.to}
                  className="bpd-hover-flow group block bg-white dark:bg-[#1F1D1A] border border-[#EAE4D9] dark:border-white/10 shadow-sm hover:border-[#C89E63] overflow-hidden"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#1D1B18]">
                    <img
                      src={project.image}
                      alt={`${project.title}, ${project.location}`}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>
                  <div className="px-5 py-4">
                    <h3 className="text-base font-medium text-[#2A2622] dark:text-[#FAF6EE] group-hover:text-[#A07A43] dark:group-hover:text-[#DFBC87] transition-colors truncate">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-[#B8AE9E] mt-0.5">
                      {project.location}
                    </p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Code Standards Banner */}
      <section
        id="standards"
        className="py-12 px-6 sm:px-10 bg-[#F4F0E8] dark:bg-[#191816] border-t border-[#E6DFD3] dark:border-white/10 text-center transition-colors duration-300"
      >
        <ScrollReveal variant="fade-up" className="max-w-5xl mx-auto space-y-4">
          <span className="text-[11px] font-bold text-[#9A7A4C] dark:text-[#D8B27C] uppercase tracking-[0.2em] flex items-center justify-center">
            <ShieldCheck className="w-4 h-4 mr-1.5" />
            Statutory Building Codes Supported
          </span>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1 text-xs font-mono">
            {[
              'IS 456:2000 (Reinforced Concrete)',
              'IS 1893:2016 (Seismic Design)',
              'IS 13920:2016 (Ductile Detailing)',
              'NBC 2016 (National Building Code)',
              'ACI 318-19 / Eurocode 2',
            ].map((code) => (
              <span
                key={code}
                className="bpd-hover-flow px-3.5 py-1.5 bg-white dark:bg-[#23211E] rounded-md border border-[#DFD6C5] dark:border-white/10 text-[#3F3A32] dark:text-slate-200 shadow-xs"
              >
                {code}
              </span>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* START PLANNING WIDE CTA BANNER (Just Above Footer) */}
      <section className="py-12 sm:py-16 px-4 sm:px-8 lg:px-12 bg-[#FAF8F4] dark:bg-[#141412] border-t border-[#E6DFD3] dark:border-white/10 transition-colors duration-300">
        <ScrollReveal variant="fade-up" className="max-w-7xl mx-auto">
          <div className="bpd-hover-flow group relative overflow-hidden rounded-2xl border border-[#E5DEC9] dark:border-[#D8B27C]/25 hover:border-[#C89E63] shadow-lg bg-gradient-to-r from-white via-[#F4ECDF] to-[#CFA871] dark:from-[#1A1916] dark:via-[#2A2319] dark:to-[#6E5432]">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center min-h-[260px]">
              {/* Left Headline + Subtitle + Pill CTA */}
              <div className="lg:col-span-4 px-8 sm:px-12 py-10 space-y-4">
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#141311] dark:text-[#FAF6EE] leading-[1.1] tracking-tight">
                  Start Planning
                  <br />
                  With BPD
                  <br />
                  Today
                </h2>
                <p className="text-xs sm:text-sm text-[#4D473F] dark:text-[#DDD6CA]">
                  Begin your building design journey
                </p>
                <div className="pt-1">
                  <Link
                    to="/dashboard"
                    className="bpd-hover-flow inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-[#171614] hover:bg-[#2A2825] dark:bg-[#DFBC87] dark:hover:bg-[#EBD0A4] text-[#FAF6EE] dark:text-[#161513] text-xs font-bold shadow-md transition-all"
                  >
                    <span>Get Started Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Center-Right Editorial Copy */}
              <div className="lg:col-span-5 px-8 lg:px-6 pb-8 lg:py-10 flex items-center">
                <p className="text-xs sm:text-[13px] italic leading-relaxed text-[#2C2721] dark:text-[#F4F0E8]/90 max-w-md">
                  BPD Portal bridges the gap between architectural vision and structural execution. We empower architects with interactive 2D/3D BIM tools, equip civil &amp; structural engineers with IS code-compliant schedules, and give authorities instant access to verified approvals shaping the future of sustainable construction.
                </p>
              </div>

              {/* Far-Right Architect Portrait (hidden on Android phones only) */}
              <div className="hidden sm:flex lg:col-span-3 h-[260px] lg:h-[290px] relative items-end justify-center lg:justify-end overflow-hidden">
                <img
                  src="/images/engineer-cta.jpg"
                  alt="BPD Civil Architect holding building plans"
                  className="h-full w-auto object-cover object-top lg:mr-2 select-none group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                {/* Soft left fade blending portrait cleanly into banner gradient */}
                <div className="pointer-events-none hidden lg:block absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#CFA871] dark:from-[#6E5432] to-transparent opacity-60" />
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default LandingPage;
