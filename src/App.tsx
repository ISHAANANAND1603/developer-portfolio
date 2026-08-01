import React, { useState, useEffect } from 'react';
import {
  initialProfile,
  initialProjects,
  initialSkillCategories
} from './data/portfolioData';
import { PortfolioProfile, Project, SkillCategory } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { AiAssistant } from './components/AiAssistant';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProfileEditor } from './components/ProfileEditor';
import { ScheduleModal } from './components/ScheduleModal';
import { AntigravityCanvas } from './components/AntigravityCanvas';

const isUsableAvatarUrl = (value?: string) => {
  if (!value) return false;
  const normalized = value.trim();
  if (!normalized) return false;
  if (normalized.startsWith('http://') || normalized.startsWith('https://') || normalized.startsWith('data:') || normalized.startsWith('blob:') || normalized.startsWith('/') || normalized.startsWith('./') || normalized.startsWith('../')) {
    return true;
  }
  return false;
};

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('portfolio_dark_mode');
    return saved !== null ? JSON.parse(saved) : true;
  });

  const [profile, setProfile] = useState<PortfolioProfile>(() => {
    const saved = localStorage.getItem('portfolio_profile');
    if (!saved) return initialProfile;
    try {
      const parsed = JSON.parse(saved);
      // Replace legacy or invalid saved avatars with the bundled default photo.
      const isOldStockPhoto = !parsed.avatarUrl ||
        parsed.avatarUrl.includes('photo-1534528741775-53994a69daeb') ||
        parsed.avatarUrl.includes('photo-1507003211169-0a1dd7228f2d');
      const shouldUseFallbackAvatar = isOldStockPhoto || !isUsableAvatarUrl(parsed.avatarUrl);
      return {
        ...initialProfile,
        ...parsed,
        avatarUrl: shouldUseFallbackAvatar ? initialProfile.avatarUrl : parsed.avatarUrl,
        location: initialProfile.location,
        socialLinks: {
          ...initialProfile.socialLinks,
          ...parsed.socialLinks,
          linkedin: initialProfile.socialLinks.linkedin,
          leetcode: initialProfile.socialLinks.leetcode,
          twitter: undefined
        },
        stats: {
          ...initialProfile.stats,
          ...parsed.stats,
          yearsExperience: initialProfile.stats.yearsExperience,
          projectsCompleted: initialProfile.stats.projectsCompleted,
          contributions: initialProfile.stats.contributions,
          satisfactionRate: initialProfile.stats.satisfactionRate
        }
      };
    } catch {
      return initialProfile;
    }
  });

  const [projects] = useState<Project[]>(initialProjects);
  const [skillCategories] = useState<SkillCategory[]>(initialSkillCategories);

  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  // Persist dark mode and profile changes
  useEffect(() => {
    localStorage.setItem('portfolio_dark_mode', JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('portfolio_profile', JSON.stringify(profile));
  }, [profile]);

  // Scroll spy for active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'projects', 'skills', 'ai-assistant', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSaveProfile = (updatedProfile: PortfolioProfile) => {
    setProfile(updatedProfile);
    localStorage.setItem('portfolio_profile', JSON.stringify(updatedProfile));
  };

  const handleResetProfile = () => {
    setProfile(initialProfile);
    localStorage.removeItem('portfolio_profile');
  };

  return (
    <div className={`min-h-screen relative overflow-hidden transition-colors duration-300 font-sans ${darkMode
      ? 'bg-[#0A0A0A] text-[#F5F5F5] selection:bg-[#FF3E00] selection:text-white'
      : 'bg-[#F5F5F3] text-[#121212] selection:bg-[#FF3E00] selection:text-white'
      }`}>
      {/* Background Decorative Accent Glows */}
      <div className="absolute -top-20 -right-20 w-[500px] h-[500px] bg-[#FF3E00] rounded-full blur-[150px] opacity-20 pointer-events-none z-0" />
      <div className="absolute top-1/2 -left-40 w-[450px] h-[450px] bg-[#FF3E00] rounded-full blur-[160px] opacity-10 pointer-events-none z-0" />

      {/* Antigravity Interactive Canvas Background */}
      <AntigravityCanvas darkMode={darkMode} />

      {/* Sticky Navigation Bar */}
      <Navbar
        profile={profile}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenEditor={() => setIsEditorOpen(true)}
        onOpenScheduleModal={() => setIsScheduleModalOpen(true)}
        activeSection={activeSection}
      />

      {/* Main Content Sections */}
      <main className="space-y-12">
        <Hero
          profile={profile}
          darkMode={darkMode}
          onOpenScheduleModal={() => setIsScheduleModalOpen(true)}
          onOpenEditor={() => setIsEditorOpen(true)}
          onUpdateProfile={handleSaveProfile}
        />

        <Projects
          projects={projects}
          darkMode={darkMode}
        />

        <Skills
          categories={skillCategories}
          darkMode={darkMode}
        />

        <AiAssistant
          profile={profile}
          darkMode={darkMode}
        />

        <Contact
          profile={profile}
          darkMode={darkMode}
        />
      </main>

      {/* Footer */}
      <Footer
        profile={profile}
        darkMode={darkMode}
      />

      {/* Profile Editor Modal Drawer */}
      <ProfileEditor
        isOpen={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
        profile={profile}
        onSave={handleSaveProfile}
        onReset={handleResetProfile}
        darkMode={darkMode}
      />

      {/* Schedule Meeting Call Modal */}
      <ScheduleModal
        isOpen={isScheduleModalOpen}
        onClose={() => setIsScheduleModalOpen(false)}
        darkMode={darkMode}
        profileEmail={profile.email}
      />
    </div>
  );
}
