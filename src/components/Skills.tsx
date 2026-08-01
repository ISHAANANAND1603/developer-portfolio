import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SkillCategory } from '../types';
import { TechLogo } from './TechLogos';
import { 
  Code2, 
  Server, 
  Sparkles, 
  Cloud, 
  Layout, 
  Search,
  Cpu
} from 'lucide-react';

interface SkillsProps {
  categories: SkillCategory[];
  darkMode: boolean;
}

export const Skills: React.FC<SkillsProps> = ({ categories, darkMode }) => {
  const [skillSearch, setSkillSearch] = useState('');

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2': return <Code2 className="w-5 h-5 text-[#FF3E00]" />;
      case 'Layout': return <Layout className="w-5 h-5 text-[#FF3E00]" />;
      case 'Server': return <Server className="w-5 h-5 text-[#FF3E00]" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-[#FF3E00]" />;
      case 'Cloud': return <Cloud className="w-5 h-5 text-[#FF3E00]" />;
      default: return <Cpu className="w-5 h-5 text-[#FF3E00]" />;
    }
  };

  return (
    <section id="skills" className="py-24 relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-6 border-b border-white/10">
          <div>
            <div className="text-xs font-bold text-[#FF3E00] uppercase tracking-[0.3em] mb-2">
              03 // TECHNICAL MATRIX
            </div>
            <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tighter">
              SKILLS & <span className={`text-transparent ${darkMode ? 'text-stroke-light' : 'text-stroke-dark'}`}>COMPETENCIES</span>
            </h2>
          </div>
          <p className={`max-w-md text-xs sm:text-sm font-medium uppercase tracking-wider leading-relaxed ${
            darkMode ? 'text-white/50' : 'text-neutral-600'
          }`}>
            Proficient across programming languages, modern frameworks, database architecture, and cloud systems.
          </p>
        </div>

        {/* Search Bar for Skills */}
        <div className="max-w-md mx-auto mb-12 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <input
            type="text"
            placeholder="Search skill (e.g. C++, Python, React, Node)..."
            value={skillSearch}
            onChange={(e) => setSkillSearch(e.target.value)}
            className={`w-full pl-11 pr-4 py-3 text-xs font-bold uppercase tracking-wider border transition-all outline-none ${
              darkMode 
                ? 'bg-black/40 border-white/10 text-white focus:border-[#FF3E00] placeholder-white/30' 
                : 'bg-white border-black/10 text-black focus:border-[#FF3E00] placeholder-black/40'
            }`}
          />
        </div>

        {/* Skill Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, idx) => {
            const filteredSkills = cat.skills.filter(s => 
              s.name.toLowerCase().includes(skillSearch.toLowerCase())
            );

            if (skillSearch && filteredSkills.length === 0) return null;

            return (
              <motion.div
                key={idx}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`p-6 sm:p-8 border flex flex-col justify-between transition-all ${
                  darkMode 
                    ? 'bg-[#121212] border-white/10 hover:border-[#FF3E00]' 
                    : 'bg-white border-black/10 hover:border-[#FF3E00]'
                }`}
              >
                <div>
                  {/* Category Header with Numbering */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 border ${darkMode ? 'border-white/10 bg-white/5' : 'border-black/10 bg-black/5'}`}>
                        {renderIcon(cat.iconName)}
                      </div>
                      <div>
                        <h3 className={`text-lg sm:text-xl font-black uppercase tracking-tight ${darkMode ? 'text-white' : 'text-neutral-900'}`}>
                          {cat.name}
                        </h3>
                        <p className={`text-[10px] font-bold uppercase tracking-widest ${darkMode ? 'text-white/40' : 'text-neutral-500'}`}>
                          {filteredSkills.length} Technologies
                        </p>
                      </div>
                    </div>
                    <div className="text-xs font-bold text-[#FF3E00] tracking-widest">
                      0{idx + 1}
                    </div>
                  </div>

                  <div className={`h-[1px] w-full mb-6 ${darkMode ? 'bg-white/10' : 'bg-black/10'}`} />

                  {/* Skills Grid with Official Framework & Language Logos */}
                  <div className="grid grid-cols-1 gap-3">
                    {filteredSkills.map((skill, sIdx) => (
                      <div 
                        key={sIdx} 
                        className={`p-3.5 border flex items-center justify-between transition-all group ${
                          darkMode 
                            ? 'bg-black/40 border-white/10 hover:border-[#FF3E00] hover:bg-black/60' 
                            : 'bg-neutral-50 border-black/10 hover:border-[#FF3E00] hover:bg-neutral-100'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`p-2 border shrink-0 flex items-center justify-center rounded-none group-hover:scale-105 transition-transform ${
                            darkMode ? 'border-white/10 bg-black/40' : 'border-black/10 bg-white'
                          }`}>
                            <TechLogo name={skill.name} className="w-6 h-6 shrink-0" />
                          </div>
                          <div className="min-w-0">
                            <span className={`text-xs sm:text-sm font-black uppercase tracking-wider truncate block ${
                              darkMode ? 'text-white' : 'text-neutral-900'
                            }`}>
                              {skill.name}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
