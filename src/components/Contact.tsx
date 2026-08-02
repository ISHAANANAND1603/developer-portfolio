import React from 'react';
import { motion } from 'motion/react';
import { PortfolioProfile } from '../types';
import { 
  Mail, 
  Linkedin,
  ExternalLink
} from 'lucide-react';

interface ContactProps {
  profile: PortfolioProfile;
  darkMode: boolean;
}

export const Contact: React.FC<ContactProps> = ({ profile, darkMode }) => {
  return (
    <section id="connect" className={`pt-2 pb-8 relative border-b ${darkMode ? 'border-[#30363D]' : 'border-[#D0D7DE]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex flex-col items-center text-center mb-6"
        >
          <div>
            <h2 className={`text-4xl sm:text-6xl font-black uppercase tracking-tighter ${
              darkMode ? 'text-[#F0F6FC]' : 'text-[#24292F]'
            }`}>
              LET'S <span className={darkMode ? 'text-[#58A6FF]' : 'text-[#0969DA]'}>CONNECT</span>
            </h2>
          </div>
        </motion.div>

        {/* Social Networks Centered Row */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs font-bold uppercase tracking-wider"
        >
          {profile.socialLinks.linkedin && (
            <motion.a
              href={profile.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4, transition: { type: "spring", stiffness: 300, damping: 20 } }}
              className={`px-5 py-3 border rounded-xl flex items-center gap-2.5 transition-all shadow-sm ${
                darkMode 
                  ? 'border-[#30363D] bg-[#161B22] text-[#F0F6FC] hover:border-[#58A6FF] hover:text-[#58A6FF]' 
                  : 'border-[#D0D7DE] bg-[#F6F8FA] text-[#24292F] hover:border-[#0969DA] hover:text-[#0969DA]'
              }`}
            >
              <Linkedin className={`w-4 h-4 ${darkMode ? 'text-[#58A6FF]' : 'text-[#0969DA]'}`} />
              <span>LinkedIn</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-60" />
            </motion.a>
          )}

          <motion.a
            href={`mailto:${profile.email}`}
            whileHover={{ y: -4, transition: { type: "spring", stiffness: 300, damping: 20 } }}
            className={`px-5 py-3 border rounded-xl flex items-center gap-2.5 transition-all shadow-sm ${
              darkMode 
                ? 'border-[#30363D] bg-[#161B22] text-[#F0F6FC] hover:border-[#58A6FF] hover:text-[#58A6FF]' 
                : 'border-[#D0D7DE] bg-[#F6F8FA] text-[#24292F] hover:border-[#0969DA] hover:text-[#0969DA]'
            }`}
          >
            <Mail className="w-4 h-4 text-red-500" />
            <span>Email</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-60" />
          </motion.a>
        </motion.div>

      </div>
    </section>
  );
};

