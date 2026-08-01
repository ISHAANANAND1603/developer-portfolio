import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { PortfolioProfile } from '../types';
import { initialProfile } from '../data/portfolioData';
import {
  ArrowRight,
  Sparkles,
  MapPin,
  Github,
  Linkedin,
  Mail,
  CheckCircle2,
  Terminal,
  Code2,
  Cpu,
  Zap,
  Globe,
  Camera
} from 'lucide-react';

interface HeroProps {
  profile: PortfolioProfile;
  darkMode: boolean;
  onOpenScheduleModal?: () => void;
  onOpenEditor?: () => void;
  onUpdateProfile?: (updated: PortfolioProfile) => void;
}

export const Hero: React.FC<HeroProps> = ({
  profile,
  darkMode,
  onOpenScheduleModal,
  onOpenEditor,
  onUpdateProfile
}) => {
  const [taglineIndex, setTaglineIndex] = useState(0);
  const taglines = [
    profile.tagline,
    "Building CyberFlix: Multimedia Content Review & Recommendation System.",
    "Crafting full-stack web applications with React.js, Express & MongoDB.",
    "Designing weighted genre recommendation models & interactive web apps."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % taglines.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden border-b border-white/10">
      {/* Background glow graphics */}
      <div className="absolute top-1/4 -right-20 w-[450px] h-[450px] bg-[#FF3E00] blur-[140px] opacity-20 rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Top status & metadata line */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-bold text-[#FF3E00] tracking-[0.3em] uppercase">
              01 // OVERVIEW
            </span>
            {profile.isAvailableForHire && (
              <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${darkMode
                ? 'bg-[#FF3E00]/10 border-[#FF3E00]/30 text-[#FF3E00]'
                : 'bg-orange-50 border-orange-200 text-[#FF3E00]'
                }`}>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF3E00] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF3E00]"></span>
                </span>
                <span>{profile.availability}</span>
              </div>
            )}
          </div>

          <div className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-widest ${darkMode ? 'text-white/50' : 'text-neutral-600'
            }`}>
            <MapPin className="w-3.5 h-3.5 text-[#FF3E00]" />
            <span>{profile.location}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Main Hero Giant Typography Column */}
          <div className="lg:col-span-7 space-y-8 text-left">

            {/* Bold Giant Typography Headline */}
            <div className="space-y-[-0.5rem] sm:space-y-[-1rem]">
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black leading-none tracking-tighter uppercase">
                ENGINEERING
              </h1>
              <h1 className={`text-5xl sm:text-7xl lg:text-8xl font-black leading-none tracking-tighter uppercase text-transparent ${darkMode ? 'text-stroke-light' : 'text-stroke-dark'
                }`}>
                DIGITAL
              </h1>
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-4 sm:gap-6">
                <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black leading-none tracking-tighter uppercase text-[#FF3E00]">
                  REALITY
                </h1>
                <p className={`max-w-xs text-xs sm:text-sm font-medium uppercase tracking-wider leading-relaxed ${darkMode ? 'text-white/50' : 'text-neutral-600'
                  }`}>
                  {profile.name} — {profile.title}
                </p>
              </div>
            </div>

            {/* Rotating Tagline Bar */}
            <div className={`p-4 rounded-xl border transition-all duration-500 min-h-[64px] flex items-center ${darkMode
              ? 'bg-white/5 border-white/10 text-white'
              : 'bg-black/5 border-black/10 text-neutral-900'
              }`}>
              <div className="flex items-center gap-3">
                <div className="p-1.5 rounded-md bg-[#FF3E00]/20 text-[#FF3E00] shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <p className="text-xs sm:text-sm font-semibold tracking-wide uppercase">
                  {taglines[taglineIndex]}
                </p>
              </div>
            </div>

            {/* Bio Paragraph */}
            <p className={`text-sm sm:text-base leading-relaxed font-normal ${darkMode ? 'text-white/70' : 'text-neutral-700'
              }`}>
              {profile.bio}
            </p>

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="px-6 py-4 rounded-none font-bold text-xs uppercase tracking-[0.2em] text-white bg-[#FF3E00] hover:bg-[#E03700] transition-all duration-200 shadow-lg shadow-[#FF3E00]/25 flex items-center gap-3 active:scale-95"
              >
                <span>Explore Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#ai-assistant"
                className={`px-5 py-4 rounded-none font-bold text-xs uppercase tracking-[0.2em] transition-all duration-200 flex items-center gap-2 border ${darkMode
                  ? 'border-white/20 bg-white/5 text-white hover:border-[#FF3E00]'
                  : 'border-black/20 bg-black/5 text-black hover:border-[#FF3E00]'
                  }`}
              >
                <Sparkles className="w-4 h-4 text-[#FF3E00]" />
                <span>Ask AI</span>
              </a>
            </div>

            {/* Social Links Bar */}
            <div className="pt-4 flex items-center gap-4 border-t border-white/10">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#FF3E00]">
                SOCIALS //
              </span>
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest">
                <a
                  href={profile.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FF3E00] transition-colors"
                >
                  GitHub
                </a>
                <span>/</span>
                <a
                  href={profile.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FF3E00] transition-colors"
                >
                  LinkedIn
                </a>
                {profile.socialLinks.leetcode && (
                  <>
                    <span>/</span>
                    <a
                      href={profile.socialLinks.leetcode}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#FF3E00] transition-colors"
                    >
                      LeetCode
                    </a>
                  </>
                )}
              </div>
            </div>

          </div>

          {/* Right Visual Profile Card & Floating Tech Elements */}
          <div className="lg:col-span-5 relative flex justify-center">

            {/* Outer Decorative Frame with Antigravity Levitation */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className={`relative p-6 rounded-none border w-full max-w-md ${darkMode
                ? 'bg-[#121212]/90 backdrop-blur-md border-white/10 shadow-2xl shadow-black/50'
                : 'bg-white/90 backdrop-blur-md border-black/10 shadow-xl'
                }`}
            >

              {/* Top Accent Line */}
              <div className="h-1 w-full bg-[#FF3E00] mb-6" />

              {/* Profile Image Container */}
              <div className="relative aspect-square overflow-hidden bg-black mb-4 group border border-white/10">
                <img
                  src={profile.avatarUrl || initialProfile.avatarUrl}
                  alt={profile.name}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = initialProfile.avatarUrl;
                  }}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />

                {/* Overlay Text */}
                <div className="absolute bottom-3 left-3 right-3 p-3 bg-black/80 backdrop-blur-md border border-white/10 text-white">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[#FF3E00] mb-0.5">
                    FULL STACK & AI TECHNOLOGIST
                  </div>
                  <div className="text-xs font-black uppercase tracking-tight">
                    {profile.name}
                  </div>
                </div>
              </div>

              {/* Tech Badges Grid */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className={`p-3 border flex items-center gap-2.5 ${darkMode ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'
                  }`}>
                  <Code2 className="w-4 h-4 text-[#FF3E00] shrink-0" />
                  <div>
                    <div className={`text-xs font-bold uppercase tracking-tight ${darkMode ? 'text-white' : 'text-neutral-900'
                      }`}>React & TS</div>
                    <div className={`text-[9px] uppercase ${darkMode ? 'text-white/50' : 'text-neutral-500'
                      }`}>Modern Core</div>
                  </div>
                </div>

                <div className={`p-3 border flex items-center gap-2.5 ${darkMode ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'
                  }`}>
                  <Cpu className="w-4 h-4 text-[#FF3E00] shrink-0" />
                  <div>
                    <div className={`text-xs font-bold uppercase tracking-tight ${darkMode ? 'text-white' : 'text-neutral-900'
                      }`}>GenAI SDKs</div>
                    <div className={`text-[9px] uppercase ${darkMode ? 'text-white/50' : 'text-neutral-500'
                      }`}>LLM Workflows</div>
                  </div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className={`grid grid-cols-2 gap-4 p-4 border ${darkMode ? 'bg-black/60 border-white/10' : 'bg-black/5 border-black/10'
                }`}>
                <div>
                  <div className="text-3xl font-black text-[#FF3E00]">{profile.stats.yearsExperience}</div>
                  <div className={`text-[10px] font-bold uppercase tracking-wider ${darkMode ? 'text-white/60' : 'text-neutral-600'
                    }`}>Years Exp</div>
                </div>
                <div>
                  <div className={`text-3xl font-black ${darkMode ? 'text-white' : 'text-neutral-900'
                    }`}>{profile.stats.projectsCompleted}</div>
                  <div className={`text-[10px] font-bold uppercase tracking-wider ${darkMode ? 'text-white/60' : 'text-neutral-600'
                    }`}>Projects</div>
                </div>
              </div>

            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
};
