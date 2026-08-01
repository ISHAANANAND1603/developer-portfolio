import React, { useState, useEffect } from 'react';
import { PortfolioProfile } from '../types';
import { 
  Sparkles, 
  Download, 
  Menu, 
  X, 
  Edit3, 
  Sun, 
  Moon, 
  Send,
  Briefcase,
  Orbit,
  Mail
} from 'lucide-react';

interface NavbarProps {
  profile: PortfolioProfile;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onOpenEditor: () => void;
  onOpenScheduleModal?: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  profile,
  darkMode,
  setDarkMode,
  onOpenEditor,
  onOpenScheduleModal,
  activeSection
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Overview', href: '#hero' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'AI Assistant', href: '#ai-assistant' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleDownloadCV = () => {
    const cvText = `
==================================================
${profile.name.toUpperCase()} - RESUME / CURRICULUM VITAE
${profile.title} | ${profile.email}
Location: ${profile.location}
==================================================

SUMMARY:
${profile.bio}

FEATURED PROJECT:
CyberFlix - Multimedia Content Review & Recommendation System
Live URL: https://cyberflx-2-client.onrender.com

CORE SKILLS:
- Frontend: React.js, TypeScript, Tailwind CSS, Chart.js Data Visualization, HTML5/CSS3
- Backend: Node.js, Express.js, MongoDB, REST APIs, OTP Email Authentication

AVAILABILITY:
${profile.availability}
    `.trim();

    const blob = new Blob([cvText], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${profile.name.replace(/\s+/g, '_')}_Resume.txt`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <header 
      id="top-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? darkMode 
            ? 'bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/10 shadow-2xl shadow-black/50' 
            : 'bg-[#F5F5F3]/90 backdrop-blur-md border-b border-black/10 shadow-sm' 
          : 'bg-transparent border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo / Brand Name in Bold Typography style */}
          <div className="flex items-center gap-3">
            <a href="#hero" className="flex items-center gap-2.5 group">
              <div className="text-xl sm:text-2xl font-black tracking-tighter uppercase transition-colors">
                {profile.name.split(' ')[0]}<span className="text-[#FF3E00]">.</span>{profile.name.split(' ')[1] || 'DEV'}
              </div>
            </a>

            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[#FF3E00]/30 bg-[#FF3E00]/10 text-[#FF3E00] text-[9px] font-black uppercase tracking-widest">
              <Orbit className="w-3 h-3 animate-spin-slow" />
              <span>Zero-G</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8 text-xs font-semibold uppercase tracking-[0.2em]">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`transition-colors py-1 relative ${
                    isActive
                      ? 'text-[#FF3E00] font-extrabold'
                      : darkMode
                        ? 'text-white/60 hover:text-white'
                        : 'text-neutral-600 hover:text-black'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FF3E00] rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Live Profile Editor Toggle */}
            <button
              onClick={onOpenEditor}
              title="Edit Portfolio Profile Data"
              className={`px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-200 flex items-center gap-1.5 border ${
                darkMode 
                  ? 'border-white/10 bg-white/5 text-white/80 hover:text-white hover:border-[#FF3E00]' 
                  : 'border-black/10 bg-black/5 text-neutral-800 hover:border-[#FF3E00]'
              }`}
            >
              <Edit3 className="w-3.5 h-3.5 text-[#FF3E00]" />
              <span>Customize</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg transition-all duration-200 border ${
                darkMode 
                  ? 'border-white/10 bg-white/5 text-amber-400 hover:border-[#FF3E00]' 
                  : 'border-black/10 bg-black/5 text-neutral-800 hover:border-[#FF3E00]'
              }`}
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-neutral-800" />}
            </button>

            {/* Download CV */}
            <button
              onClick={handleDownloadCV}
              className="px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-white bg-[#FF3E00] hover:bg-[#E03700] transition-all duration-200 shadow-lg shadow-[#FF3E00]/25 active:scale-95 flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg border ${
                darkMode ? 'border-white/10 bg-white/5 text-amber-400' : 'border-black/10 text-neutral-800'
              }`}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg border ${
                darkMode ? 'border-white/10 bg-white/5 text-white' : 'border-black/10 text-neutral-900'
              }`}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className={`md:hidden border-b px-4 pt-2 pb-6 space-y-3 transition-all ${
          darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
        }`}>
          <div className="space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-lg text-base font-medium ${
                  darkMode ? 'text-slate-200 hover:bg-slate-800' : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-700/40 grid grid-cols-2 gap-2">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenEditor(); }}
              className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 border ${
                darkMode ? 'border-slate-800 bg-slate-900 text-slate-200' : 'border-slate-200 bg-slate-100 text-slate-800'
              }`}
            >
              <Edit3 className="w-3.5 h-3.5 text-indigo-500" />
              Customize
            </button>

            <button
              onClick={handleDownloadCV}
              className="col-span-2 py-2.5 px-3 rounded-lg text-xs font-semibold text-white bg-[#FF3E00] flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              Download Resume CV
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
