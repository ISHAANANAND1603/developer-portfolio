import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Project } from '../types';
import { ProjectModal } from './ProjectModal';
import { 
  ExternalLink, 
  Github, 
  ArrowUpRight
} from 'lucide-react';

interface ProjectsProps {
  projects: Project[];
  darkMode: boolean;
}

export const Projects: React.FC<ProjectsProps> = ({ projects, darkMode }) => {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <section id="projects" className={`py-24 relative border-b ${darkMode ? 'border-[#30363D]' : 'border-[#D0D7DE]'}`}>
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
              MY <span className={darkMode ? 'text-[#58A6FF]' : 'text-[#0969DA]'}>PROJECTS</span>
            </h2>
          </div>
        </motion.div>

        {/* Projects Grid */}
        {projects.length === 0 ? (
          <div className={`text-center py-16 border rounded-2xl ${
            darkMode ? 'border-[#30363D] bg-[#161B22]' : 'border-[#D0D7DE] bg-[#F6F8FA]'
          }`}>
            <p className={`text-sm font-bold uppercase tracking-widest ${
              darkMode ? 'text-[#8B949E]' : 'text-[#57606A]'
            }`}>No projects available.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => {
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: (idx % 3) * 0.1, ease: "easeOut" }}
                  whileHover={{ y: -8, transition: { type: "spring", stiffness: 300, damping: 20 } }}
                  className={`group border rounded-2xl transition-all duration-300 flex flex-col justify-between shadow-md overflow-hidden ${
                    darkMode 
                      ? 'bg-[#161B22] border-[#30363D] hover:border-[#58A6FF]' 
                      : 'bg-[#F6F8FA] border-[#D0D7DE] hover:border-[#0969DA]'
                  }`}
                >
                  <div>
                    {/* Numbered Header */}
                    <div className="p-4 pb-2 flex items-center justify-between">
                      <div className={`text-xs font-black tracking-widest ${
                        darkMode ? 'text-[#58A6FF]' : 'text-[#0969DA]'
                      }`}>
                        {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                      </div>
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                        darkMode 
                          ? 'border-[#58A6FF]/30 bg-[#58A6FF]/10 text-[#58A6FF]' 
                          : 'border-[#0969DA]/30 bg-[#0969DA]/10 text-[#0969DA]'
                      }`}>
                        {project.category}
                      </span>
                    </div>
                    <div className={`h-[1px] w-full ${darkMode ? 'bg-[#30363D]' : 'bg-[#D0D7DE]'} mb-3`} />

                    {/* Thumbnail Image */}
                    <div className={`relative aspect-video w-full overflow-hidden border-y ${
                      darkMode ? 'bg-[#0D1117] border-[#30363D]' : 'bg-white border-[#D0D7DE]'
                    }`}>
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      {project.featured && (
                        <div className={`absolute top-2 right-2 px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest shadow-sm ${
                          darkMode ? 'bg-[#58A6FF] text-[#0D1117]' : 'bg-[#0969DA] text-white'
                        }`}>
                          Featured
                        </div>
                      )}
                    </div>

                    {/* Card Content Body */}
                    <div className="p-6 space-y-4">
                      <div>
                        <h3 className={`text-xl font-extrabold uppercase tracking-tight transition-colors ${
                          darkMode ? 'text-[#F0F6FC] group-hover:text-[#58A6FF]' : 'text-[#24292F] group-hover:text-[#0969DA]'
                        }`}>
                          {project.title}
                        </h3>
                        <p className={`text-xs font-semibold uppercase tracking-widest mt-1 ${
                          darkMode ? 'text-[#8B949E]' : 'text-[#57606A]'
                        }`}>
                          {project.subtitle}
                        </p>
                        <p className={`text-xs leading-relaxed line-clamp-3 mt-2 ${
                          darkMode ? 'text-[#8B949E]' : 'text-[#57606A]'
                        }`}>
                          {project.description}
                        </p>
                      </div>

                      {/* Metrics Row if present */}
                      {project.metrics && project.metrics.length > 0 && (
                        <div className={`p-2.5 rounded-xl border grid grid-cols-2 gap-2 text-center ${
                          darkMode ? 'border-[#30363D] bg-[#0D1117]' : 'border-[#D0D7DE] bg-white'
                        }`}>
                          {project.metrics.slice(0, 2).map((m, mIdx) => (
                            <div key={mIdx}>
                              <div className={`text-xs font-black ${darkMode ? 'text-[#58A6FF]' : 'text-[#0969DA]'}`}>{m.value}</div>
                              <div className={`text-[9px] font-bold uppercase ${darkMode ? 'text-[#8B949E]' : 'text-[#57606A]'}`}>{m.label}</div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Tech Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className={`px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md border ${
                              darkMode 
                                ? 'bg-[#0D1117] border-[#30363D] text-[#8B949E]' 
                                : 'bg-[#FFFFFF] border-[#D0D7DE] text-[#57606A]'
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Footer Link Buttons */}
                  <div className={`p-6 pt-3 border-t flex items-center justify-between gap-2 mt-2 ${
                    darkMode ? 'border-[#30363D]' : 'border-[#D0D7DE]'
                  }`}>
                    <button
                      onClick={() => setActiveProject(project)}
                      className={`text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1 ${
                        darkMode ? 'text-[#58A6FF] hover:text-[#388BFD]' : 'text-[#0969DA] hover:text-[#0860CA]'
                      }`}
                    >
                      <span>View Architecture</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`p-2 rounded-lg border transition-colors ${
                            darkMode 
                              ? 'border-[#30363D] text-[#8B949E] hover:border-[#58A6FF] hover:text-[#58A6FF]' 
                              : 'border-[#D0D7DE] text-[#57606A] hover:border-[#0969DA] hover:text-[#0969DA]'
                          }`}
                          aria-label="GitHub"
                        >
                          <Github className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`p-2 rounded-lg border transition-colors ${
                            darkMode 
                              ? 'border-[#30363D] text-[#58A6FF] hover:border-[#58A6FF]' 
                              : 'border-[#D0D7DE] text-[#0969DA] hover:border-[#0969DA]'
                          }`}
                          aria-label="Demo"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>
        )}

      </div>

      {/* Project Detail Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        darkMode={darkMode}
      />
    </section>
  );
};
