import React, { useState, useEffect } from 'react';
import { PortfolioProfile } from '../types';
import { downloadIshaanResume } from '../utils/downloadResume';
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
  onOpenScheduleModal?: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  profile,
  darkMode,
  setDarkMode,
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
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Connect', href: '#connect' },
  ];

  const handleDownloadCV = () => {
    downloadIshaanResume();
  };

  return (
    <header 
      id="top-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? darkMode 
            ? 'bg-[#0D1117]/90 backdrop-blur-md border-b border-[#30363D] shadow-lg' 
            : 'bg-[#FFFFFF]/90 backdrop-blur-md border-b border-[#D0D7DE] shadow-sm' 
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo / Brand Mark */}
          <div className="flex items-center gap-3">
            <a href="#hero" className="flex items-center gap-2.5 group" aria-label="Home">
              <div className={`w-9 h-9 rounded-xl border p-0.5 transition-transform group-hover:scale-105 ${
                darkMode ? 'border-[#30363D] bg-[#161B22] text-[#58A6FF]' : 'border-[#D0D7DE] bg-[#F6F8FA] text-[#0969DA]'
              }`}>
                <div className="w-full h-full rounded-[10px] flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-current" />
                </div>
              </div>
            </a>

            <div className={`hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full border text-[9px] font-bold uppercase tracking-widest ${
              darkMode ? 'border-[#30363D] bg-[#161B22] text-[#8B949E]' : 'border-[#D0D7DE] bg-[#F6F8FA] text-[#57606A]'
            }`}>
              <Orbit className={`w-3 h-3 animate-spin-slow ${darkMode ? 'text-[#58A6FF]' : 'text-[#0969DA]'}`} />
              <span className={darkMode ? 'text-[#58A6FF]' : 'text-[#0969DA]'}>Zero-G</span>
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
                      ? darkMode ? 'text-[#58A6FF] font-black' : 'text-[#0969DA] font-black'
                      : darkMode
                        ? 'text-[#8B949E] hover:text-[#F0F6FC]'
                        : 'text-[#57606A] hover:text-[#24292F]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full ${
                      darkMode ? 'bg-[#58A6FF]' : 'bg-[#0969DA]'
                    }`} />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-xl transition-all duration-200 border ${
                darkMode 
                  ? 'border-[#30363D] bg-[#161B22] text-[#58A6FF] hover:border-[#58A6FF]' 
                  : 'border-[#D0D7DE] bg-[#F6F8FA] text-[#0969DA] hover:border-[#0969DA]'
              }`}
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4 h-4 text-[#58A6FF]" /> : <Moon className="w-4 h-4 text-[#0969DA]" />}
            </button>

            {/* Download CV */}
            <button
              onClick={handleDownloadCV}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-sm active:scale-95 flex items-center gap-1.5 ${
                darkMode 
                  ? 'bg-[#58A6FF] hover:bg-[#388BFD] text-[#0D1117]' 
                  : 'bg-[#0969DA] hover:bg-[#0860CA] text-white'
              }`}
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
                darkMode ? 'border-[#30363D] bg-[#161B22] text-[#58A6FF]' : 'border-[#D0D7DE] bg-[#F6F8FA] text-[#0969DA]'
              }`}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg border ${
                darkMode ? 'border-[#30363D] bg-[#161B22] text-[#F0F6FC]' : 'border-[#D0D7DE] bg-[#F6F8FA] text-[#24292F]'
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
          darkMode ? 'bg-[#161B22] border-[#30363D] text-[#F0F6FC]' : 'bg-[#F6F8FA] border-[#D0D7DE] text-[#24292F]'
        }`}>
          <div className="space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-lg text-base font-medium ${
                  darkMode ? 'text-[#8B949E] hover:bg-[#0D1117] hover:text-[#F0F6FC]' : 'text-[#57606A] hover:bg-[#FFFFFF] hover:text-[#24292F]'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-[#30363D]">
            <button
              onClick={handleDownloadCV}
              className={`w-full py-2.5 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-2 ${
                darkMode ? 'bg-[#58A6FF] text-[#0D1117]' : 'bg-[#0969DA] text-white'
              }`}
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
