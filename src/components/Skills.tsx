import React from 'react';
import { motion } from 'motion/react';
import { SkillCategory } from '../types';
import { TechLogo } from './TechLogos';
import { 
  Code2, 
  Server, 
  Sparkles, 
  Cloud, 
  Layout, 
  Cpu
} from 'lucide-react';

interface SkillsProps {
  categories: SkillCategory[];
  darkMode: boolean;
}

export const Skills: React.FC<SkillsProps> = ({ categories, darkMode }) => {
  const renderIcon = (iconName: string, darkMode: boolean) => {
    const cls = `w-5 h-5 ${darkMode ? 'text-[#58A6FF]' : 'text-[#0969DA]'}`;
    switch (iconName) {
      case 'Code2': return <Code2 className={cls} />;
      case 'Layout': return <Layout className={cls} />;
      case 'Server': return <Server className={cls} />;
      case 'Sparkles': return <Sparkles className={cls} />;
      case 'Cloud': return <Cloud className={cls} />;
      default: return <Cpu className={cls} />;
    }
  };

  return (
    <section id="skills" className={`py-24 relative border-b ${darkMode ? 'border-[#30363D]' : 'border-[#D0D7DE]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className={`mb-16 pb-6 border-b ${darkMode ? 'border-[#30363D]' : 'border-[#D0D7DE]'}`}
        >
          <div>
            <h2 className={`text-4xl sm:text-6xl font-black uppercase tracking-tighter ${
              darkMode ? 'text-[#F0F6FC]' : 'text-[#24292F]'
            }`}>
              SKILLS & <span className={darkMode ? 'text-[#58A6FF]' : 'text-[#0969DA]'}>COMPETENCIES</span>
            </h2>
          </div>
        </motion.div>

        {/* Skill Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, idx) => {
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.12, ease: "easeOut" }}
                whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 20 } }}
                className={`p-6 sm:p-8 border rounded-2xl flex flex-col justify-between transition-all shadow-md ${
                  darkMode 
                    ? 'bg-[#161B22] border-[#30363D] hover:border-[#58A6FF]' 
                    : 'bg-[#F6F8FA] border-[#D0D7DE] hover:border-[#0969DA]'
                }`}
              >
                <div>
                  {/* Category Header with Numbering */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 border rounded-xl ${
                        darkMode ? 'border-[#30363D] bg-[#0D1117]' : 'border-[#D0D7DE] bg-white'
                      }`}>
                        {renderIcon(cat.iconName, darkMode)}
                      </div>
                      <div>
                        <h3 className={`text-lg sm:text-xl font-black uppercase tracking-tight ${
                          darkMode ? 'text-[#F0F6FC]' : 'text-[#24292F]'
                        }`}>
                          {cat.name}
                        </h3>
                        <p className={`text-[10px] font-bold uppercase tracking-widest ${
                          darkMode ? 'text-[#8B949E]' : 'text-[#57606A]'
                        }`}>
                          {cat.skills.length} Technologies
                        </p>
                      </div>
                    </div>
                    <div className={`text-xs font-bold tracking-widest ${
                      darkMode ? 'text-[#58A6FF]' : 'text-[#0969DA]'
                    }`}>
                      0{idx + 1}
                    </div>
                  </div>

                  <div className={`h-[1px] w-full mb-6 ${darkMode ? 'bg-[#30363D]' : 'bg-[#D0D7DE]'}`} />

                  {/* Skills Grid with Official Framework & Language Logos */}
                  <div className="grid grid-cols-1 gap-3">
                    {cat.skills.map((skill, sIdx) => (
                      <div 
                        key={sIdx} 
                        className={`p-3.5 border rounded-xl flex items-center justify-between transition-all group ${
                          darkMode 
                            ? 'bg-[#0D1117] border-[#30363D] hover:border-[#58A6FF]' 
                            : 'bg-white border-[#D0D7DE] hover:border-[#0969DA]'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`p-2 border shrink-0 flex items-center justify-center rounded-lg group-hover:scale-105 transition-transform ${
                            darkMode ? 'border-[#30363D] bg-[#161B22]' : 'border-[#D0D7DE] bg-[#F6F8FA]'
                          }`}>
                            <TechLogo name={skill.name} className="w-6 h-6 shrink-0" />
                          </div>
                          <div className="min-w-0">
                            <span className={`text-xs sm:text-sm font-bold uppercase tracking-wider truncate block ${
                              darkMode ? 'text-[#F0F6FC]' : 'text-[#24292F]'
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
