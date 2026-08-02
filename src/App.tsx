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
import { ProgrammingProfiles } from './components/ProgrammingProfiles';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ScheduleModal } from './components/ScheduleModal';
import { AntigravityCanvas } from './components/AntigravityCanvas';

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
      const isOldStockPhoto = !parsed.avatarUrl || 
                              parsed.avatarUrl.includes('photo-1534528741775-53994a69daeb') ||
                              parsed.avatarUrl.includes('photo-1507003211169-0a1dd7228f2d');
      const isOldBio = !parsed.bio || parsed.bio.includes('Passionate Full Stack') || !parsed.bio.includes('Manipal University Jaipur');
      return { 
        ...initialProfile, 
        ...parsed, 
        title: initialProfile.title,
        bio: isOldBio ? initialProfile.bio : parsed.bio,
        avatarUrl: isOldStockPhoto ? initialProfile.avatarUrl : parsed.avatarUrl,
        location: initialProfile.location, 
        socialLinks: {
          ...initialProfile.socialLinks,
          ...parsed.socialLinks,
          linkedin: initialProfile.socialLinks.linkedin,
          leetcode: initialProfile.socialLinks.leetcode,
          twitter: undefined
        }
      };
    } catch {
      return initialProfile;
    }
  });

  const [projects] = useState<Project[]>(initialProjects);
  const [skillCategories] = useState<SkillCategory[]>(initialSkillCategories);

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
      const sections = ['hero', 'skills', 'projects', 'connect'];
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

  return (
    <div className={`min-h-screen relative overflow-hidden transition-colors duration-300 font-sans ${
      darkMode 
        ? 'bg-[#0D1117] text-[#F0F6FC] selection:bg-[#58A6FF]/30 selection:text-[#F0F6FC]' 
        : 'bg-[#FFFFFF] text-[#24292F] selection:bg-[#0969DA]/20 selection:text-[#24292F]'
    }`}>
      {/* Subtle single-tone ambient glow */}
      <div className={`absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full blur-[160px] pointer-events-none z-0 ${
        darkMode ? 'bg-[#58A6FF]/5' : 'bg-[#0969DA]/5'
      }`} />

      {/* Antigravity Interactive Canvas Background */}
      <AntigravityCanvas darkMode={darkMode} />

      {/* Sticky Navigation Bar */}
      <Navbar
        profile={profile}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenScheduleModal={() => setIsScheduleModalOpen(true)}
        activeSection={activeSection}
      />

      {/* Main Content Sections */}
      <main className="space-y-12">
        <Hero
          profile={profile}
          darkMode={darkMode}
          onOpenScheduleModal={() => setIsScheduleModalOpen(true)}
          onUpdateProfile={handleSaveProfile}
        />

        <Skills
          categories={skillCategories}
          darkMode={darkMode}
        />

        <ProgrammingProfiles
          profile={profile}
          darkMode={darkMode}
        />

        <Projects
          projects={projects}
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
