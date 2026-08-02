import React from 'react';
import { PortfolioProfile } from '../types';
import { ArrowUp } from 'lucide-react';

interface FooterProps {
  profile: PortfolioProfile;
  darkMode: boolean;
}

export const Footer: React.FC<FooterProps> = ({ profile, darkMode }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`border-t py-12 relative transition-colors ${
      darkMode ? 'bg-[#0D1117] border-[#30363D] text-[#8B949E]' : 'bg-[#FFFFFF] border-[#D0D7DE] text-[#57606A]'
    }`}>
      {/* Top Single Accent Line */}
      <div className={`absolute top-0 left-0 right-0 h-0.5 ${darkMode ? 'bg-[#58A6FF]/40' : 'bg-[#0969DA]/40'}`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Bottom Bar */}
        <div className={`flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-bold uppercase tracking-wider ${
          darkMode ? 'text-[#8B949E]' : 'text-[#57606A]'
        }`}>
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} <span className={darkMode ? 'text-[#F0F6FC]' : 'text-[#24292F]'}>{profile.name}</span>. ALL RIGHTS RESERVED.
          </p>

          <button
            onClick={scrollToTop}
            className={`px-4 py-2 border rounded-xl transition-colors flex items-center gap-1.5 shadow-sm ${
              darkMode 
                ? 'border-[#30363D] bg-[#161B22] text-[#F0F6FC] hover:border-[#58A6FF] hover:text-[#58A6FF]' 
                : 'border-[#D0D7DE] bg-[#F6F8FA] text-[#24292F] hover:border-[#0969DA] hover:text-[#0969DA]'
            }`}
          >
            <span>Back to top</span>
            <ArrowUp className={`w-3.5 h-3.5 ${darkMode ? 'text-[#58A6FF]' : 'text-[#0969DA]'}`} />
          </button>
        </div>

      </div>
    </footer>
  );
};
