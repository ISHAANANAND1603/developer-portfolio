import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { PortfolioProfile } from '../types';
import { downloadIshaanResume } from '../utils/downloadResume';
import { createTransparentProfileCutout } from '../utils/removeBackground';
import { 
  ArrowRight, 
  Sparkles, 
  Camera,
  Download,
  Plus
} from 'lucide-react';

interface HeroProps {
  profile: PortfolioProfile;
  darkMode: boolean;
  onOpenScheduleModal?: () => void;
  onUpdateProfile?: (updated: PortfolioProfile) => void;
}

export const Hero: React.FC<HeroProps> = ({ 
  profile, 
  darkMode, 
  onUpdateProfile 
}) => {
  const [processedAvatar, setProcessedAvatar] = useState<string>(profile.avatarUrl);

  useEffect(() => {
    if (!profile.avatarUrl) return;

    createTransparentProfileCutout(profile.avatarUrl)
      .then((transparentUrl) => {
        setProcessedAvatar(transparentUrl);
      })
      .catch(() => {
        setProcessedAvatar(profile.avatarUrl);
      });
  }, [profile.avatarUrl]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const dataUrl = event.target?.result as string;
      if (!dataUrl) return;

      const transparentUrl = await createTransparentProfileCutout(dataUrl);
      if (onUpdateProfile) {
        onUpdateProfile({ ...profile, avatarUrl: transparentUrl });
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section id="hero" className={`relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden border-b ${
      darkMode ? 'border-[#30363D]' : 'border-[#D0D7DE]'
    }`}>
      {/* Background glow graphics */}
      <div className={`absolute top-1/4 -right-20 w-[450px] h-[450px] blur-[140px] opacity-10 rounded-full pointer-events-none ${
        darkMode ? 'bg-[#58A6FF]' : 'bg-[#0969DA]'
      }`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Main Hero Giant Typography Column */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-8 text-left"
          >
            
            {/* Typography Headline */}
            <div className="space-y-2">
              <h1 className={`text-2xl sm:text-3xl lg:text-4xl font-black leading-tight tracking-tight uppercase flex flex-wrap items-center gap-x-2 ${
                darkMode ? 'text-[#F0F6FC]' : 'text-[#24292F]'
              }`}>
                <span>{profile.name.split(' ')[0]}</span>
                <span className={darkMode ? 'text-[#58A6FF]' : 'text-[#0969DA]'}>
                  {profile.name.split(' ').slice(1).join(' ') || 'ANAND'}
                </span>
              </h1>
              <p className={`text-xs sm:text-sm font-medium uppercase tracking-wider leading-relaxed ${
                darkMode ? 'text-[#8B949E]' : 'text-[#57606A]'
              }`}>
                {profile.title}
              </p>
            </div>

            {/* About Me Heading */}
            <div className="flex items-center gap-3 pt-2">
              <div className={`p-2 rounded-xl border shrink-0 ${
                darkMode ? 'bg-[#161B22] border-[#30363D] text-[#58A6FF]' : 'bg-[#F6F8FA] border-[#D0D7DE] text-[#0969DA]'
              }`}>
                <Sparkles className="w-5 h-5 text-current" />
              </div>
              <h2 className={`text-2xl sm:text-3xl font-black tracking-tight uppercase ${
                darkMode ? 'text-[#F0F6FC]' : 'text-[#24292F]'
              }`}>
                ABOUT <span className={darkMode ? 'text-[#58A6FF]' : 'text-[#0969DA]'}>ME</span>
              </h2>
            </div>

            {/* Bio Paragraph */}
            <p className={`text-sm sm:text-base leading-relaxed font-normal ${
              darkMode ? 'text-[#8B949E]' : 'text-[#57606A]'
            }`}>
              {profile.bio}
            </p>

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className={`px-6 py-4 rounded-xl font-bold text-xs uppercase tracking-[0.2em] transition-all duration-200 shadow-md flex items-center gap-3 active:scale-95 ${
                  darkMode 
                    ? 'bg-[#58A6FF] hover:bg-[#388BFD] text-[#0D1117]' 
                    : 'bg-[#0969DA] hover:bg-[#0860CA] text-white'
                }`}
              >
                <span>Explore Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={downloadIshaanResume}
                className={`px-6 py-4 rounded-xl font-bold text-xs uppercase tracking-[0.2em] transition-all duration-200 border shadow-sm flex items-center gap-2.5 active:scale-95 ${
                  darkMode 
                    ? 'border-[#30363D] bg-[#161B22] text-[#F0F6FC] hover:border-[#58A6FF] hover:text-[#58A6FF]' 
                    : 'border-[#D0D7DE] bg-[#F6F8FA] text-[#24292F] hover:border-[#0969DA] hover:text-[#0969DA]'
                }`}
              >
                <Download className={`w-4 h-4 ${darkMode ? 'text-[#58A6FF]' : 'text-[#0969DA]'}`} />
                <span>Download Resume</span>
              </button>
            </div>

          </motion.div>

          {/* Right Visual Profile Photo with Animated Tech Shapes & Blended Cutout */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="lg:col-span-5 relative flex justify-center items-center py-6"
          >
            <div className="relative max-w-sm sm:max-w-md w-full flex justify-center items-center">

              {/* FLOATING ANIMATED TECH SHAPES (Harmonized with Site Theme) */}
              
              {/* Primary Theme Rotated Square - Top Right */}
              <motion.div
                animate={{ y: [0, -12, 0], rotate: [12, 24, 12], scale: [1, 1.05, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className={`absolute -top-6 -right-2 z-10 w-9 h-9 rounded-xl shadow-lg border backdrop-blur-sm transition-colors ${
                  darkMode 
                    ? 'bg-[#58A6FF]/25 border-[#58A6FF]/60 text-[#58A6FF]' 
                    : 'bg-[#0969DA]/20 border-[#0969DA]/50 text-[#0969DA]'
                }`}
              />

              {/* Theme Accent Triangle - Mid Right */}
              <motion.div
                animate={{ y: [0, 10, 0], rotate: [-15, 15, -15] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className={`absolute top-1/2 -right-6 z-10 w-0 h-0 border-l-[14px] border-l-transparent border-r-[14px] border-r-transparent border-b-[26px] filter drop-shadow-md transition-colors ${
                  darkMode ? 'border-b-[#A371F7]' : 'border-b-[#8250DF]'
                }`}
              />

              {/* Cyan Accent Plus Sign - Top Left */}
              <motion.div
                animate={{ y: [0, -8, 0], rotate: [0, 90, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className={`absolute -top-4 -left-3 z-10 p-2 rounded-xl shadow-md border backdrop-blur-sm transition-colors ${
                  darkMode 
                    ? 'bg-[#38BDF8]/20 border-[#38BDF8]/40 text-[#38BDF8]' 
                    : 'bg-[#0284C7]/15 border-[#0284C7]/40 text-[#0284C7]'
                }`}
              >
                <Plus className="w-5 h-5 stroke-[3]" />
              </motion.div>

              {/* Theme Sphere - Bottom Left */}
              <motion.div
                animate={{ y: [0, 12, 0], scale: [0.95, 1.1, 0.95] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
                className={`absolute -bottom-4 -left-4 z-10 w-11 h-11 rounded-full shadow-lg border backdrop-blur-sm transition-colors ${
                  darkMode 
                    ? 'bg-[#58A6FF]/30 border-[#58A6FF]/50 shadow-blue-900/40' 
                    : 'bg-[#0969DA]/20 border-[#0969DA]/40 shadow-blue-200/60'
                }`}
              />

              {/* Soft Translucent Tech Capsule - Mid Left */}
              <motion.div
                animate={{ x: [0, -8, 0], y: [0, -6, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className={`absolute top-1/3 -left-8 z-0 w-8 h-8 rounded-full border backdrop-blur-xs transition-colors ${
                  darkMode ? 'bg-[#30363D]/60 border-[#8B949E]/30' : 'bg-slate-100/80 border-[#D0D7DE]'
                }`}
              />

              {/* Profile Image Container - Completely borderless & transparent, floating cutout over site canvas */}
              <div className="relative aspect-square w-full flex items-center justify-center p-0 bg-transparent border-0 shadow-none overflow-visible">
                
                {/* Clean cutout profile image floating seamlessly over animated site background */}
                <img 
                  src={processedAvatar} 
                  alt={profile.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain object-bottom scale-105 transition-transform duration-500 z-1 drop-shadow-md hover:scale-105"
                />
                
                {/* Floating control buttons */}
                <div className="absolute top-0 right-0 z-20 flex items-center gap-2">
                  <label className={`cursor-pointer p-2 rounded-xl border backdrop-blur-md transition-all shadow-sm flex items-center gap-1.5 px-3 text-[11px] font-bold uppercase tracking-wider ${
                    darkMode 
                      ? 'bg-[#0D1117]/85 border-[#30363D] text-[#8B949E] hover:border-[#58A6FF] hover:text-[#F0F6FC]' 
                      : 'bg-white/90 border-[#D0D7DE] text-[#57606A] hover:border-[#0969DA] hover:text-[#24292F]'
                  }`}>
                    <Camera className={`w-3.5 h-3.5 ${darkMode ? 'text-[#58A6FF]' : 'text-[#0969DA]'}`} />
                    <span>Update Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageUpload}
                    />
                  </label>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
