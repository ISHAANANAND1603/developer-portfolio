import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Experience as ExperienceType, Education, Certification } from '../types';
import { 
  Briefcase, 
  GraduationCap, 
  Award, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  ChevronRight,
  Building2
} from 'lucide-react';

interface ExperienceProps {
  experiences: ExperienceType[];
  education: Education[];
  certifications: Certification[];
  darkMode: boolean;
}

export const Experience: React.FC<ExperienceProps> = ({
  experiences,
  education,
  certifications,
  darkMode
}) => {
  const [activeTab, setActiveTab] = useState<'work' | 'education' | 'certs'>('work');

  return (
    <section id="experience" className="py-24 relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-6 border-b border-white/10"
        >
          <div>

            <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tighter">
              CAREER & <span className={`text-transparent ${darkMode ? 'text-stroke-light' : 'text-stroke-dark'}`}>LEADERSHIP</span>
            </h2>
          </div>
          <p className={`max-w-md text-xs sm:text-sm font-medium uppercase tracking-wider leading-relaxed ${
            darkMode ? 'text-white/50' : 'text-neutral-600'
          }`}>
            Proven track record delivering scalable applications, driving product outcomes, and scaling engineering systems.
          </p>
        </motion.div>

        {/* Tab Selection */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex justify-center mb-12"
        >
          <div className={`inline-flex p-1 border ${
            darkMode ? 'border-white/10 bg-white/5' : 'border-black/10 bg-black/5'
          }`}>
            <button
              onClick={() => setActiveTab('work')}
              className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                activeTab === 'work'
                  ? 'bg-[#FF3E00] text-white'
                  : darkMode ? 'text-white/60 hover:text-white' : 'text-neutral-600 hover:text-black'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Work Experience</span>
            </button>

            <button
              onClick={() => setActiveTab('education')}
              className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                activeTab === 'education'
                  ? 'bg-[#FF3E00] text-white'
                  : darkMode ? 'text-white/60 hover:text-white' : 'text-neutral-600 hover:text-black'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Education</span>
            </button>

            <button
              onClick={() => setActiveTab('certs')}
              className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                activeTab === 'certs'
                  ? 'bg-[#FF3E00] text-white'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>Certifications</span>
            </button>
          </div>
        </motion.div>

        {/* Content Views */}
        {activeTab === 'work' && (
          <div className="relative border-l-2 border-[#FF3E00]/40 ml-4 sm:ml-8 lg:ml-12 pl-6 sm:pl-8 space-y-12">
            {experiences.map((exp, idx) => (
              <motion.div 
                key={exp.id} 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: "easeOut" }}
                className="relative group"
              >
                
                {/* Timeline Dot */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-5 h-5 rounded-none bg-[#FF3E00] ring-4 ring-[#0A0A0A] flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-white" />
                </div>

                <div className={`p-6 sm:p-8 border transition-all ${
                  darkMode 
                    ? 'bg-[#121212] border-white/10 hover:border-[#FF3E00]' 
                    : 'bg-white border-black/10 hover:border-[#FF3E00]'
                }`}>
                  
                  {/* Role Header */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4 pb-4 border-b border-white/10">
                    <div>
                      <div className="text-[10px] font-bold text-[#FF3E00] uppercase tracking-widest mb-1">
                        0{idx + 1} // ROLE
                      </div>
                      <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight">
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-2 text-xs font-bold text-[#FF3E00] uppercase tracking-wider mt-1">
                        <Building2 className="w-3.5 h-3.5 shrink-0" />
                        <span>{exp.company}</span>
                        <span className="text-white/40">• {exp.type}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider text-white/50">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#FF3E00]" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#FF3E00]" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Description List */}
                  <ul className="space-y-2 mb-6">
                    {exp.description.map((item, dIdx) => (
                      <li key={dIdx} className={`text-xs sm:text-sm leading-relaxed flex items-start gap-2.5 ${
                        darkMode ? 'text-white/70' : 'text-neutral-700'
                      }`}>
                        <ChevronRight className="w-4 h-4 text-[#FF3E00] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Key Achievements */}
                  {exp.achievements && exp.achievements.length > 0 && (
                    <div className="p-4 border border-white/10 bg-black/40 mb-6">
                      <div className="text-[10px] font-black uppercase tracking-widest text-[#FF3E00] mb-2">
                        Key Deliverables & Metrics
                      </div>
                      <div className="space-y-1.5">
                        {exp.achievements.map((ach, aIdx) => (
                          <div key={aIdx} className="text-xs font-medium flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#FF3E00] shrink-0" />
                            <span>{ach}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Skills Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
                    {exp.skills.map((s) => (
                      <span
                        key={s}
                        className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider border border-white/10 bg-white/5 text-white/70"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                </div>

              </motion.div>
            ))}
          </div>
        )}

        {activeTab === 'education' && (
          <div className="max-w-3xl mx-auto space-y-6">
            {education.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`p-6 sm:p-8 border ${
                  darkMode ? 'bg-[#121212] border-white/10' : 'bg-white border-black/10'
                }`}
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-black uppercase tracking-tight">
                      {edu.degree}
                    </h3>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#FF3E00] mt-1">{edu.institution}</p>
                  </div>
                  <div className="text-xs font-bold uppercase tracking-widest text-white/40">{edu.period}</div>
                </div>

                {edu.gpa && (
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FF3E00] mb-4">
                    GPA: {edu.gpa}
                  </p>
                )}

                {edu.coursework && (
                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">Key Coursework</h4>
                    <div className="flex flex-wrap gap-2">
                      {edu.coursework.map((course) => (
                        <span key={course} className="px-2 py-1 text-xs font-bold uppercase border border-white/10 bg-white/5 text-white/80">
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}

        {activeTab === 'certs' && (
          <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6">
            {certifications.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`p-6 border flex items-start gap-4 ${
                  darkMode ? 'bg-[#121212] border-white/10' : 'bg-white border-black/10'
                }`}
              >
                <div className="p-3 border border-white/10 bg-[#FF3E00]/10 text-[#FF3E00] shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-black uppercase tracking-tight">
                    {cert.name}
                  </h3>
                  <p className="text-xs font-bold uppercase tracking-wider text-white/50 mt-1">{cert.issuer} • {cert.date}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
