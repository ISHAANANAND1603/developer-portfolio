import React from 'react';
import { motion } from 'motion/react';
import { PortfolioProfile } from '../types';
import { Github, ArrowUpRight } from 'lucide-react';
import { TechLogo } from './TechLogos';

interface ProgrammingProfilesProps {
  profile: PortfolioProfile;
  darkMode: boolean;
}

export const ProgrammingProfiles: React.FC<ProgrammingProfilesProps> = ({ profile, darkMode }) => {
  const { github, leetcode } = profile.socialLinks;

  if (!github && !leetcode) return null;

  return (
    <section id="programming-profiles" className={`py-16 relative border-b ${darkMode ? 'border-[#30363D]' : 'border-[#D0D7DE]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b ${darkMode ? 'border-[#30363D]' : 'border-[#D0D7DE]'}`}
        >
          <div>
            <h2 className={`text-4xl sm:text-6xl font-black uppercase tracking-tighter ${
              darkMode ? 'text-[#F0F6FC]' : 'text-[#24292F]'
            }`}>
              PROGRAMMING <span className={darkMode ? 'text-[#58A6FF]' : 'text-[#0969DA]'}>PROFILES</span>
            </h2>
          </div>
        </motion.div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {github && (
            <motion.a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
              whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 20 } }}
              className={`p-6 sm:p-8 border rounded-2xl flex items-center justify-between transition-all group shadow-md ${
                darkMode 
                  ? 'bg-[#161B22] border-[#30363D] hover:border-[#58A6FF]' 
                  : 'bg-[#F6F8FA] border-[#D0D7DE] hover:border-[#0969DA]'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 border shrink-0 rounded-xl ${
                  darkMode ? 'border-[#30363D] bg-[#0D1117] text-[#58A6FF]' : 'border-[#D0D7DE] bg-white text-[#0969DA]'
                }`}>
                  <Github className="w-6 h-6 text-current" />
                </div>
                <div>
                  <h3 className={`text-lg font-black uppercase tracking-wider ${
                    darkMode ? 'text-[#F0F6FC]' : 'text-[#24292F]'
                  }`}>
                    GitHub
                  </h3>
                  <p className={`text-xs font-bold uppercase tracking-widest ${
                    darkMode ? 'text-[#8B949E]' : 'text-[#57606A]'
                  }`}>
                    Repositories & Open Source
                  </p>
                </div>
              </div>
              <ArrowUpRight className={`w-5 h-5 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform ${
                darkMode ? 'text-[#58A6FF]' : 'text-[#0969DA]'
              }`} />
            </motion.a>
          )}

          {leetcode && (
            <motion.a
              href={leetcode}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
              whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 20 } }}
              className={`p-6 sm:p-8 border rounded-2xl flex items-center justify-between transition-all group shadow-md ${
                darkMode 
                  ? 'bg-[#161B22] border-[#30363D] hover:border-[#58A6FF]' 
                  : 'bg-[#F6F8FA] border-[#D0D7DE] hover:border-[#0969DA]'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 border shrink-0 flex items-center justify-center rounded-xl ${
                  darkMode ? 'border-[#30363D] bg-[#0D1117] text-[#58A6FF]' : 'border-[#D0D7DE] bg-white text-[#0969DA]'
                }`}>
                  <TechLogo name="leetcode" className="w-6 h-6 shrink-0" />
                </div>
                <div>
                  <h3 className={`text-lg font-black uppercase tracking-wider ${
                    darkMode ? 'text-[#F0F6FC]' : 'text-[#24292F]'
                  }`}>
                    LeetCode
                  </h3>
                  <p className={`text-xs font-bold uppercase tracking-widest ${
                    darkMode ? 'text-[#8B949E]' : 'text-[#57606A]'
                  }`}>
                    Data Structures & Algorithms
                  </p>
                </div>
              </div>
              <ArrowUpRight className={`w-5 h-5 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform ${
                darkMode ? 'text-[#58A6FF]' : 'text-[#0969DA]'
              }`} />
            </motion.a>
          )}
        </div>

      </div>
    </section>
  );
};
