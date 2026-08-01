import React, { useState } from 'react';
import { PortfolioProfile } from '../types';
import { 
  Mail, 
  MapPin, 
  Clock, 
  Linkedin,
  Github,
  Code2,
  ExternalLink,
  Copy,
  Check
} from 'lucide-react';

interface ContactProps {
  profile: PortfolioProfile;
  darkMode: boolean;
}

export const Contact: React.FC<ContactProps> = ({ profile, darkMode }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const linkedinUrl = profile.socialLinks.linkedin || 'https://www.linkedin.com/in/ishaan-anand-733a0027b/';

  return (
    <section id="contact" className="py-24 relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-6 border-b border-white/10">
          <div>
            <div className="text-xs font-bold text-[#FF3E00] uppercase tracking-[0.3em] mb-2">
              07 // CONNECT & COLLABORATE
            </div>
            <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tighter">
              DIRECT <span className={`text-transparent ${darkMode ? 'text-stroke-light' : 'text-stroke-dark'}`}>CONTACT</span>
            </h2>
          </div>
          <p className={`max-w-md text-xs sm:text-sm font-medium uppercase tracking-wider leading-relaxed ${
            darkMode ? 'text-white/50' : 'text-neutral-600'
          }`}>
            Reach out directly via LinkedIn or Email for engineering roles, technical leadership, and AI builds.
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          
          {/* Card 1: LinkedIn Direct Profile */}
          <div className={`p-8 border flex flex-col justify-between space-y-6 ${
            darkMode ? 'bg-[#121212] border-white/10 hover:border-[#0A66C2]' : 'bg-white border-black/10 hover:border-[#0A66C2]'
          } transition-all duration-300 group`}>
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 border border-white/10 bg-[#0A66C2]/10 text-[#0A66C2]">
                  <Linkedin className="w-8 h-8" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 bg-[#0A66C2]/10 border border-[#0A66C2]/30 text-[#0A66C2]">
                  Primary Channel
                </span>
              </div>

              <h3 className="text-2xl font-black uppercase tracking-tight mb-2">
                LinkedIn Profile
              </h3>
              <p className={`text-xs font-medium uppercase tracking-wider leading-relaxed mb-6 ${
                darkMode ? 'text-white/60' : 'text-neutral-600'
              }`}>
                Connect directly for full-time opportunities, team roles, network updates, and professional messages.
              </p>

              <div className={`p-4 border font-mono text-xs flex items-center justify-between ${
                darkMode ? 'bg-black/50 border-white/10 text-white/80' : 'bg-neutral-50 border-black/10 text-neutral-800'
              }`}>
                <span className="truncate pr-2">{linkedinUrl}</span>
              </div>
            </div>

            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 bg-[#0A66C2] hover:bg-[#004182] text-white font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors shadow-lg shadow-[#0A66C2]/20"
            >
              <span>Connect on LinkedIn</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {/* Card 2: Direct Email ID */}
          <div className={`p-8 border flex flex-col justify-between space-y-6 ${
            darkMode ? 'bg-[#121212] border-white/10 hover:border-[#FF3E00]' : 'bg-white border-black/10 hover:border-[#FF3E00]'
          } transition-all duration-300 group`}>
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className={`p-3 border ${darkMode ? 'border-white/10 bg-[#FF3E00]/10' : 'border-black/10 bg-[#FF3E00]/10'} text-[#FF3E00]`}>
                  <Mail className="w-8 h-8" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 bg-[#FF3E00]/10 border border-[#FF3E00]/30 text-[#FF3E00]">
                  Direct Email
                </span>
              </div>

              <h3 className="text-2xl font-black uppercase tracking-tight mb-2">
                Email Address
              </h3>
              <p className={`text-xs font-medium uppercase tracking-wider leading-relaxed mb-6 ${
                darkMode ? 'text-white/60' : 'text-neutral-600'
              }`}>
                Copy my direct email address to send technical proposals, role details, or documents directly from your preferred email app.
              </p>

              <div className={`p-4 border font-mono text-sm font-bold flex items-center justify-between ${
                darkMode ? 'bg-black/50 border-white/10 text-white' : 'bg-neutral-50 border-black/10 text-black'
              }`}>
                <span className="truncate">{profile.email}</span>
                <button
                  onClick={handleCopyEmail}
                  className="ml-3 px-3 py-1.5 bg-[#FF3E00] hover:bg-[#E03700] text-white text-[10px] font-black uppercase tracking-wider shrink-0 flex items-center gap-1 transition-colors"
                  title="Copy Email ID"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className={`p-4 border space-y-2 ${
              darkMode ? 'bg-black/30 border-white/10' : 'bg-neutral-50 border-black/10'
            }`}>
              <div className="flex items-center justify-between text-xs">
                <span className={`font-bold uppercase tracking-wider text-[10px] ${
                  darkMode ? 'text-white/40' : 'text-neutral-500'
                }`}>Location:</span>
                <span className={`font-bold flex items-center gap-1 ${
                  darkMode ? 'text-white' : 'text-neutral-900'
                }`}>
                  <MapPin className="w-3.5 h-3.5 text-[#FF3E00]" />
                  {profile.location}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className={`font-bold uppercase tracking-wider text-[10px] ${
                  darkMode ? 'text-white/40' : 'text-neutral-500'
                }`}>Response Time:</span>
                <span className={`font-bold flex items-center gap-1 ${
                  darkMode ? 'text-white' : 'text-neutral-900'
                }`}>
                  <Clock className="w-3.5 h-3.5 text-[#FF3E00]" />
                  Within 24 Hours
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Additional Social Handles Footer Row */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-[#FF3E00] uppercase tracking-widest">
              OTHER NETWORKS //
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-wider">
            {profile.socialLinks.github && (
              <a
                href={profile.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`px-4 py-2 border flex items-center gap-2 transition-all ${
                  darkMode ? 'border-white/10 hover:border-white text-white/80 hover:text-white bg-black/40' : 'border-black/10 hover:border-black text-black/80 hover:text-black bg-neutral-100'
                }`}
              >
                <Github className="w-4 h-4 text-[#FF3E00]" />
                <span>GitHub Repository</span>
                <ExternalLink className="w-3 h-3 text-white/40" />
              </a>
            )}

            {profile.socialLinks.leetcode && (
              <a
                href={profile.socialLinks.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className={`px-4 py-2 border flex items-center gap-2 transition-all ${
                  darkMode ? 'border-white/10 hover:border-white text-white/80 hover:text-white bg-black/40' : 'border-black/10 hover:border-black text-black/80 hover:text-black bg-neutral-100'
                }`}
              >
                <Code2 className="w-4 h-4 text-[#FF3E00]" />
                <span>LeetCode Profile</span>
                <ExternalLink className="w-3 h-3 text-white/40" />
              </a>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};
