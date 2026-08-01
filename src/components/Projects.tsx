import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Project, ProjectCategory } from '../types';
import { ProjectModal } from './ProjectModal';
import { 
  Search, 
  ExternalLink, 
  Github, 
  Sparkles, 
  ArrowUpRight, 
  FolderGit2,
  Filter,
  CheckCircle
} from 'lucide-react';

interface ProjectsProps {
  projects: Project[];
  darkMode: boolean;
}

export const Projects: React.FC<ProjectsProps> = ({ projects, darkMode }) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories: { id: ProjectCategory; label: string }[] = [
    { id: 'all', label: 'All Projects' },
    { id: 'fullstack', label: 'Full Stack' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
  ];

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory;
      const matchesSearch = 
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [projects, selectedCategory, searchQuery]);

  return (
    <section id="projects" className="py-24 relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-6 border-b border-white/10">
          <div>
            <div className="text-xs font-bold text-[#FF3E00] uppercase tracking-[0.3em] mb-2">
              02 // FEATURED WORK
            </div>
            <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tighter">
              FEATURED <span className={`text-transparent ${darkMode ? 'text-stroke-light' : 'text-stroke-dark'}`}>PROJECTS</span>
            </h2>
          </div>
          <p className={`max-w-md text-xs sm:text-sm font-medium uppercase tracking-wider leading-relaxed ${
            darkMode ? 'text-white/50' : 'text-neutral-600'
          }`}>
            A curated portfolio of production applications, Generative AI tools, and full-stack systems.
          </p>
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-12">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 p-1 border border-white/10 bg-white/5 w-full md:w-auto">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                    isActive
                      ? 'bg-[#FF3E00] text-white'
                      : darkMode
                        ? 'text-white/60 hover:text-white hover:bg-white/10'
                        : 'text-neutral-600 hover:text-black hover:bg-black/5'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="text"
              placeholder="Filter by keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-10 pr-4 py-2.5 text-xs font-medium uppercase tracking-wider border transition-all outline-none ${
                darkMode 
                  ? 'bg-black/40 border-white/10 text-white focus:border-[#FF3E00] placeholder-white/30' 
                  : 'bg-white border-black/10 text-black focus:border-[#FF3E00] placeholder-black/40'
              }`}
            />
          </div>

        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-16 border border-white/10 bg-white/5">
            <p className="text-sm font-bold uppercase tracking-widest text-white/40">No projects found matching filter.</p>
            <button
              onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
              className="mt-3 text-xs font-bold uppercase tracking-wider text-[#FF3E00] hover:underline"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`group border transition-all duration-300 flex flex-col justify-between ${
                  darkMode 
                    ? 'bg-[#121212] border-white/10 hover:border-[#FF3E00]' 
                    : 'bg-white border-black/10 hover:border-[#FF3E00]'
                }`}
              >
                <div>
                  {/* Numbered Header */}
                  <div className="p-4 pb-2 flex items-center justify-between">
                    <div className="text-xs font-bold text-[#FF3E00] tracking-widest">
                      {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 border border-white/10 bg-white/5 text-white/70">
                      {project.category}
                    </span>
                  </div>
                  <div className="h-[1px] w-full bg-white/10 mb-4" />

                  {/* Thumbnail Image */}
                  <div className="relative aspect-video w-full overflow-hidden bg-black border-y border-white/10">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale contrast-125 group-hover:grayscale-0"
                    />
                    {project.featured && (
                      <div className="absolute top-2 right-2 px-2 py-0.5 bg-[#FF3E00] text-white text-[9px] font-black uppercase tracking-widest">
                        Featured
                      </div>
                    )}
                  </div>

                  {/* Card Content Body */}
                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="text-xl font-extrabold uppercase tracking-tight group-hover:text-[#FF3E00] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs font-semibold uppercase tracking-widest text-[#FF3E00] mt-1">
                        {project.subtitle}
                      </p>
                      <p className={`text-xs leading-relaxed line-clamp-3 mt-2 ${
                        darkMode ? 'text-white/60' : 'text-neutral-600'
                      }`}>
                        {project.description}
                      </p>
                    </div>

                    {/* Metrics Row if present */}
                    {project.metrics && project.metrics.length > 0 && (
                      <div className="p-2.5 border border-white/10 bg-black/40 grid grid-cols-2 gap-2 text-center">
                        {project.metrics.slice(0, 2).map((m, mIdx) => (
                          <div key={mIdx}>
                            <div className="text-xs font-black text-[#FF3E00]">{m.value}</div>
                            <div className="text-[9px] font-bold uppercase text-white/50">{m.label}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider border border-white/10 bg-white/5 text-white/70"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Link Buttons */}
                <div className="p-6 pt-0 border-t border-white/10 flex items-center justify-between gap-2 mt-4">
                  <button
                    onClick={() => setActiveProject(project)}
                    className="text-xs font-bold uppercase tracking-wider text-[#FF3E00] hover:underline flex items-center gap-1"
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
                        className="p-2 border border-white/10 hover:border-[#FF3E00] text-white/70 hover:text-white transition-colors"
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
                        className="p-2 border border-white/10 hover:border-[#FF3E00] text-[#FF3E00] transition-colors"
                        aria-label="Demo"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

              </motion.div>
            ))}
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
