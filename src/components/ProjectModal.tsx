import React, { useState } from 'react';
import { Project } from '../types';
import { 
  X, 
  ExternalLink, 
  Github, 
  CheckCircle2, 
  Layers, 
  Activity, 
  Play, 
  Code,
  Sparkles
} from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  darkMode: boolean;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, darkMode }) => {
  if (!project) return null;

  const [activeTab, setActiveTab] = useState<'overview' | 'features' | 'architecture' | 'preview'>('overview');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div 
        className={`relative w-full max-w-4xl border shadow-2xl overflow-hidden my-8 transition-all ${
          darkMode ? 'bg-[#0A0A0A] border-white/10 text-white' : 'bg-white border-black/10 text-black'
        }`}
      >
        {/* Header Bar */}
        <div className="p-4 sm:p-6 border-b border-white/10 flex items-center justify-between bg-black/40">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-[#FF3E00] text-white text-xs font-black uppercase tracking-widest">
              {project.category}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#FF3E00]">
              ● {project.status}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 border border-white/10 hover:border-[#FF3E00] text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Banner & Image */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-black border-b border-white/10">
          <img 
            src={project.imageUrl} 
            alt={project.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover filter grayscale contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter mb-1">
              {project.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#FF3E00] font-bold uppercase tracking-widest">
              {project.subtitle}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-white/10 px-6 gap-2 bg-white/5">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3 px-4 text-xs font-black uppercase tracking-wider border-b-2 transition-colors ${
              activeTab === 'overview'
                ? 'border-[#FF3E00] text-[#FF3E00]'
                : 'border-transparent text-white/50 hover:text-white'
            }`}
          >
            Overview
          </button>
          
          {project.keyFeatures && (
            <button
              onClick={() => setActiveTab('features')}
              className={`py-3 px-4 text-xs font-black uppercase tracking-wider border-b-2 transition-colors ${
                activeTab === 'features'
                  ? 'border-[#FF3E00] text-[#FF3E00]'
                  : 'border-transparent text-white/50 hover:text-white'
              }`}
            >
              Key Features
            </button>
          )}

          {project.architecture && (
            <button
              onClick={() => setActiveTab('architecture')}
              className={`py-3 px-4 text-xs font-black uppercase tracking-wider border-b-2 transition-colors ${
                activeTab === 'architecture'
                  ? 'border-[#FF3E00] text-[#FF3E00]'
                  : 'border-transparent text-white/50 hover:text-white'
              }`}
            >
              Architecture
            </button>
          )}

          <button
            onClick={() => setActiveTab('preview')}
            className={`py-3 px-4 text-xs font-black uppercase tracking-wider border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'preview'
                ? 'border-[#FF3E00] text-[#FF3E00]'
                : 'border-transparent text-white/50 hover:text-white'
            }`}
          >
            <Play className="w-3.5 h-3.5 fill-current text-[#FF3E00]" />
            Live Preview
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xs font-bold text-[#FF3E00] uppercase tracking-widest mb-2">
                  Project Summary
                </h3>
                <p className="text-sm leading-relaxed text-white/80">
                  {project.fullDescription || project.description}
                </p>
              </div>

              {/* Metrics */}
              {project.metrics && project.metrics.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold text-[#FF3E00] uppercase tracking-widest mb-3">
                    Performance Metrics
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {project.metrics.map((m, i) => (
                      <div key={i} className="p-4 border border-white/10 bg-black/40">
                        <div className="text-2xl font-black text-[#FF3E00]">{m.value}</div>
                        <div className="text-[10px] font-bold uppercase tracking-wider text-white/50">{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tech Tags */}
              <div>
                <h3 className="text-xs font-bold text-[#FF3E00] uppercase tracking-widest mb-3">
                  Technologies & Frameworks
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="px-3 py-1 border border-white/10 bg-white/5 text-white/80 text-xs font-bold uppercase tracking-wider"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'features' && project.keyFeatures && (
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-[#FF3E00] uppercase tracking-widest">
                Core Capabilities & Modules
              </h3>
              <div className="space-y-3">
                {project.keyFeatures.map((feat, index) => (
                  <div key={index} className="p-4 border border-white/10 bg-black/40 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#FF3E00] shrink-0 mt-0.5" />
                    <span className="text-xs font-bold uppercase tracking-wider text-white/80">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'architecture' && project.architecture && (
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-[#FF3E00] uppercase tracking-widest">
                System & Data Architecture
              </h3>
              <div className="p-4 border border-white/10 bg-black text-[#FF3E00] font-mono text-xs leading-relaxed">
                {project.architecture}
              </div>
            </div>
          )}

          {activeTab === 'preview' && (
            <div className="space-y-4">
              <div className="p-6 border border-white/10 bg-black/40 text-center space-y-4">
                <div className="w-12 h-12 border border-white/10 bg-[#FF3E00] text-white flex items-center justify-center mx-auto">
                  <Play className="w-6 h-6 fill-current" />
                </div>
                <div>
                  <h4 className="font-black uppercase tracking-wider text-base">Simulation Runtime</h4>
                  <p className="text-xs uppercase tracking-wider text-white/40">
                    Live environment frame for {project.title}.
                  </p>
                </div>

                <div className="p-4 border border-white/10 bg-black text-left space-y-3">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[10px] font-mono text-white/40">
                    <span>APP_STATUS: ONLINE</span>
                    <span>LATENCY: 18ms</span>
                  </div>
                  <p className="text-xs font-mono text-[#FF3E00]">
                    🚀 {project.title} runtime initialized.
                  </p>
                </div>

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#FF3E00] text-white font-black text-xs uppercase tracking-widest"
                  >
                    <span>Launch Live App</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Actions */}
        <div className="p-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 bg-black/40">
          <div className="flex items-center gap-3">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 bg-[#FF3E00] text-white text-xs font-black uppercase tracking-wider flex items-center gap-1.5"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 border border-white/10 hover:border-[#FF3E00] text-white text-xs font-black uppercase tracking-wider flex items-center gap-1.5"
              >
                <Github className="w-3.5 h-3.5" />
                <span>Source</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2.5 border border-white/10 hover:border-[#FF3E00] text-white text-xs font-black uppercase tracking-wider"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
