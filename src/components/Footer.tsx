import React, { useState, useEffect } from 'react';
import { PortfolioProfile } from '../types';
import { ArrowUp, Github, Linkedin, Code2, Mail, Heart, Sparkles } from 'lucide-react';

interface FooterProps {
  profile: PortfolioProfile;
  darkMode: boolean;
}

export const Footer: React.FC<FooterProps> = ({ profile, darkMode }) => {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', timeZoneName: 'short' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`border-t py-16 relative transition-colors ${
      darkMode ? 'bg-[#0A0A0A] border-white/10 text-white/70' : 'bg-neutral-100 border-black/10 text-black/70'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className={`flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-12 border-b ${
          darkMode ? 'border-white/10' : 'border-black/10'
        }`}>
          
          {/* Left Brand */}
          <div className="space-y-1">
            <h3 className={`text-3xl font-black uppercase tracking-tighter ${
              darkMode ? 'text-white' : 'text-neutral-900'
            }`}>
              {profile.name}
            </h3>
            <p className="text-xs font-bold uppercase tracking-widest text-[#FF3E00]">{profile.title}</p>
          </div>

          {/* Local Time Display */}
          <div className={`px-4 py-2 border text-xs font-bold uppercase tracking-widest flex items-center gap-2 text-[#FF3E00] ${
            darkMode ? 'border-white/10 bg-black/40' : 'border-black/10 bg-white'
          }`}>
            <span className="w-2 h-2 bg-[#FF3E00] animate-pulse" />
            <span>Local Time: {timeStr || 'Loading...'}</span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-2">
            <a 
              href={profile.socialLinks.github} 
              target="_blank" 
              rel="noopener noreferrer" 
              className={`p-3 border hover:border-[#FF3E00] hover:text-[#FF3E00] transition-colors ${
                darkMode ? 'border-white/10 text-white' : 'border-black/10 text-neutral-800'
              }`}
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a 
              href={profile.socialLinks.linkedin} 
              target="_blank" 
              rel="noopener noreferrer" 
              className={`p-3 border hover:border-[#FF3E00] hover:text-[#FF3E00] transition-colors ${
                darkMode ? 'border-white/10 text-white' : 'border-black/10 text-neutral-800'
              }`}
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            {profile.socialLinks.leetcode && (
              <a 
                href={profile.socialLinks.leetcode} 
                target="_blank" 
                rel="noopener noreferrer" 
                className={`p-3 border hover:border-[#FF3E00] hover:text-[#FF3E00] transition-colors flex items-center justify-center ${
                  darkMode ? 'border-white/10 text-white' : 'border-black/10 text-neutral-800'
                }`}
                aria-label="LeetCode"
                title="LeetCode Profile"
              >
                <Code2 className="w-4 h-4" />
              </a>
            )}
            <a 
              href={profile.socialLinks.email} 
              className={`p-3 border hover:border-[#FF3E00] hover:text-[#FF3E00] transition-colors ${
                darkMode ? 'border-white/10 text-white' : 'border-black/10 text-neutral-800'
              }`}
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className={`flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-bold uppercase tracking-wider ${
          darkMode ? 'text-white/50' : 'text-neutral-600'
        }`}>
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} {profile.name}. ALL RIGHTS RESERVED. CRAFTED WITH REACT 19 & BOLD TYPOGRAPHY.
          </p>

          <button
            onClick={scrollToTop}
            className={`px-4 py-2 border hover:border-[#FF3E00] hover:text-[#FF3E00] transition-colors flex items-center gap-1.5 ${
              darkMode ? 'border-white/10 text-white' : 'border-black/10 text-neutral-800'
            }`}
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#FF3E00]" />
          </button>
        </div>

      </div>
    </footer>
  );
};
