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
        className={`relative w-full max-w-4xl border rounded-2xl shadow-2xl overflow-hidden my-8 transition-all ${
          darkMode ? 'bg-[#161B22] border-[#30363D] text-[#F0F6FC]' : 'bg-[#F6F8FA] border-[#D0D7DE] text-[#24292F]'
        }`}
      >
        {/* Header Bar */}
        <div className={`p-4 sm:p-6 border-b flex items-center justify-between ${
          darkMode ? 'border-[#30363D] bg-[#0D1117]' : 'border-[#D0D7DE] bg-white'
        }`}>
          <div className="flex items-center gap-3">
            <span className={`px-3 py-1 text-xs font-black uppercase tracking-widest rounded-full ${
              darkMode ? 'bg-[#58A6FF] text-[#0D1117]' : 'bg-[#0969DA] text-white'
            }`}>
              {project.category}
            </span>
            <span className={`text-[10px] font-bold uppercase tracking-widest ${
              darkMode ? 'text-[#58A6FF]' : 'text-[#0969DA]'
            }`}>
              ● {project.status}
            </span>
          </div>

          <button
            onClick={onClose}
            className={`p-2 border rounded-xl transition-colors ${
              darkMode ? 'border-[#30363D] text-[#8B949E] hover:text-[#F0F6FC] hover:border-[#58A6FF]' : 'border-[#D0D7DE] text-[#57606A] hover:text-[#24292F] hover:border-[#0969DA]'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Banner & Image */}
        <div className={`relative h-64 sm:h-80 w-full overflow-hidden border-b ${
          darkMode ? 'bg-[#0D1117] border-[#30363D]' : 'bg-white border-[#D0D7DE]'
        }`}>
          <img 
            src={project.imageUrl} 
            alt={project.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className={`absolute inset-0 bg-gradient-to-t ${
            darkMode ? 'from-[#161B22] via-[#161B22]/50 to-transparent' : 'from-[#F6F8FA] via-[#F6F8FA]/50 to-transparent'
          }`} />
          
          <div className="absolute bottom-6 left-6 right-6">
            <h2 className={`text-3xl sm:text-5xl font-black uppercase tracking-tighter mb-1 ${
              darkMode ? 'text-[#F0F6FC]' : 'text-[#24292F]'
            }`}>
              {project.title}
            </h2>
            <p className={`text-xs sm:text-sm font-bold uppercase tracking-widest ${
              darkMode ? 'text-[#58A6FF]' : 'text-[#0969DA]'
            }`}>
              {project.subtitle}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className={`flex border-b px-6 gap-2 ${
          darkMode ? 'border-[#30363D] bg-[#0D1117]' : 'border-[#D0D7DE] bg-white'
        }`}>
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3 px-4 text-xs font-black uppercase tracking-wider border-b-2 transition-colors ${
              activeTab === 'overview'
                ? darkMode ? 'border-[#58A6FF] text-[#58A6FF]' : 'border-[#0969DA] text-[#0969DA]'
                : darkMode ? 'border-transparent text-[#8B949E] hover:text-[#F0F6FC]' : 'border-transparent text-[#57606A] hover:text-[#24292F]'
            }`}
          >
            Overview
          </button>
          
          {project.keyFeatures && (
            <button
              onClick={() => setActiveTab('features')}
              className={`py-3 px-4 text-xs font-black uppercase tracking-wider border-b-2 transition-colors ${
                activeTab === 'features'
                  ? darkMode ? 'border-[#58A6FF] text-[#58A6FF]' : 'border-[#0969DA] text-[#0969DA]'
                  : darkMode ? 'border-transparent text-[#8B949E] hover:text-[#F0F6FC]' : 'border-transparent text-[#57606A] hover:text-[#24292F]'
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
                  ? darkMode ? 'border-[#58A6FF] text-[#58A6FF]' : 'border-[#0969DA] text-[#0969DA]'
                  : darkMode ? 'border-transparent text-[#8B949E] hover:text-[#F0F6FC]' : 'border-transparent text-[#57606A] hover:text-[#24292F]'
              }`}
            >
              Architecture
            </button>
          )}

          <button
            onClick={() => setActiveTab('preview')}
            className={`py-3 px-4 text-xs font-black uppercase tracking-wider border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'preview'
                ? darkMode ? 'border-[#58A6FF] text-[#58A6FF]' : 'border-[#0969DA] text-[#0969DA]'
                : darkMode ? 'border-transparent text-[#8B949E] hover:text-[#F0F6FC]' : 'border-transparent text-[#57606A] hover:text-[#24292F]'
            }`}
          >
            <Play className={`w-3.5 h-3.5 fill-current ${darkMode ? 'text-[#58A6FF]' : 'text-[#0969DA]'}`} />
            Live Preview
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h3 className={`text-xs font-bold uppercase tracking-widest mb-2 ${
                  darkMode ? 'text-[#58A6FF]' : 'text-[#0969DA]'
                }`}>
                  Project Summary
                </h3>
                <p className={`text-sm leading-relaxed ${
                  darkMode ? 'text-[#8B949E]' : 'text-[#57606A]'
                }`}>
                  {project.fullDescription || project.description}
                </p>
              </div>

              {/* Metrics */}
              {project.metrics && project.metrics.length > 0 && (
                <div>
                  <h3 className={`text-xs font-bold uppercase tracking-widest mb-3 ${
                    darkMode ? 'text-[#58A6FF]' : 'text-[#0969DA]'
                  }`}>
                    Performance Metrics
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {project.metrics.map((m, i) => (
                      <div key={i} className={`p-4 border rounded-xl ${
                        darkMode ? 'border-[#30363D] bg-[#0D1117]' : 'border-[#D0D7DE] bg-white'
                      }`}>
                        <div className={`text-2xl font-black ${
                          darkMode ? 'text-[#58A6FF]' : 'text-[#0969DA]'
                        }`}>{m.value}</div>
                        <div className={`text-[10px] font-bold uppercase tracking-wider ${
                          darkMode ? 'text-[#8B949E]' : 'text-[#57606A]'
                        }`}>{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tech Tags */}
              <div>
                <h3 className={`text-xs font-bold uppercase tracking-widest mb-3 ${
                  darkMode ? 'text-[#58A6FF]' : 'text-[#0969DA]'
                }`}>
                  Technologies & Frameworks
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag}
                      className={`px-3 py-1 border text-xs font-bold uppercase tracking-wider rounded-md ${
                        darkMode ? 'border-[#30363D] bg-[#0D1117] text-[#8B949E]' : 'border-[#D0D7DE] bg-white text-[#57606A]'
                      }`}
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
              <h3 className={`text-xs font-bold uppercase tracking-widest ${
                darkMode ? 'text-[#58A6FF]' : 'text-[#0969DA]'
              }`}>
                Core Capabilities & Modules
              </h3>
              <div className="space-y-3">
                {project.keyFeatures.map((feat, index) => (
                  <div key={index} className={`p-4 border rounded-xl flex items-start gap-3 ${
                    darkMode ? 'border-[#30363D] bg-[#0D1117]' : 'border-[#D0D7DE] bg-white'
                  }`}>
                    <CheckCircle2 className={`w-5 h-5 shrink-0 mt-0.5 ${
                      darkMode ? 'text-[#58A6FF]' : 'text-[#0969DA]'
                    }`} />
                    <span className={`text-xs font-bold uppercase tracking-wider ${
                      darkMode ? 'text-[#F0F6FC]' : 'text-[#24292F]'
                    }`}>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'architecture' && project.architecture && (
            <div className="space-y-4">
              <h3 className={`text-xs font-bold uppercase tracking-widest ${
                darkMode ? 'text-[#58A6FF]' : 'text-[#0969DA]'
              }`}>
                System & Data Architecture
              </h3>
              <div className={`p-4 border rounded-xl font-mono text-xs leading-relaxed ${
                darkMode ? 'border-[#30363D] bg-[#0D1117] text-[#58A6FF]' : 'border-[#D0D7DE] bg-white text-[#0969DA]'
              }`}>
                {project.architecture}
              </div>
            </div>
          )}

          {activeTab === 'preview' && (
            <div className="space-y-4">
              <div className={`p-6 border rounded-xl text-center space-y-4 ${
                darkMode ? 'border-[#30363D] bg-[#0D1117]' : 'border-[#D0D7DE] bg-white'
              }`}>
                <div className={`w-12 h-12 border flex items-center justify-center mx-auto rounded-xl ${
                  darkMode ? 'border-[#30363D] bg-[#58A6FF] text-[#0D1117]' : 'border-[#D0D7DE] bg-[#0969DA] text-white'
                }`}>
                  <Play className="w-6 h-6 fill-current" />
                </div>
                <div>
                  <h4 className={`font-black uppercase tracking-wider text-base ${
                    darkMode ? 'text-[#F0F6FC]' : 'text-[#24292F]'
                  }`}>Simulation Runtime</h4>
                  <p className={`text-xs uppercase tracking-wider ${
                    darkMode ? 'text-[#8B949E]' : 'text-[#57606A]'
                  }`}>
                    Live environment frame for {project.title}.
                  </p>
                </div>

                <div className={`p-4 border rounded-xl text-left space-y-3 ${
                  darkMode ? 'border-[#30363D] bg-[#161B22]' : 'border-[#D0D7DE] bg-[#F6F8FA]'
                }`}>
                  <div className={`flex items-center justify-between border-b pb-2 text-[10px] font-mono ${
                    darkMode ? 'border-[#30363D] text-[#8B949E]' : 'border-[#D0D7DE] text-[#57606A]'
                  }`}>
                    <span>APP_STATUS: ONLINE</span>
                    <span>LATENCY: 18ms</span>
                  </div>
                  <p className={`text-xs font-mono ${
                    darkMode ? 'text-[#58A6FF]' : 'text-[#0969DA]'
                  }`}>
                    🚀 {project.title} runtime initialized.
                  </p>
                </div>

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-6 py-3 font-black text-xs uppercase tracking-widest rounded-xl ${
                      darkMode ? 'bg-[#58A6FF] hover:bg-[#388BFD] text-[#0D1117]' : 'bg-[#0969DA] hover:bg-[#0860CA] text-white'
                    }`}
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
        <div className={`p-6 border-t flex flex-wrap items-center justify-between gap-4 ${
          darkMode ? 'border-[#30363D] bg-[#0D1117]' : 'border-[#D0D7DE] bg-white'
        }`}>
          <div className="flex items-center gap-3">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`px-5 py-2.5 text-xs font-black uppercase tracking-wider rounded-xl flex items-center gap-1.5 ${
                  darkMode ? 'bg-[#58A6FF] hover:bg-[#388BFD] text-[#0D1117]' : 'bg-[#0969DA] hover:bg-[#0860CA] text-white'
                }`}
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
                className={`px-5 py-2.5 border text-xs font-black uppercase tracking-wider rounded-xl flex items-center gap-1.5 ${
                  darkMode ? 'border-[#30363D] text-[#F0F6FC] hover:border-[#58A6FF]' : 'border-[#D0D7DE] text-[#24292F] hover:border-[#0969DA]'
                }`}
              >
                <Github className="w-3.5 h-3.5" />
                <span>Source</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className={`px-5 py-2.5 border text-xs font-black uppercase tracking-wider rounded-xl ${
              darkMode ? 'border-[#30363D] text-[#F0F6FC] hover:border-[#58A6FF]' : 'border-[#D0D7DE] text-[#24292F] hover:border-[#0969DA]'
            }`}
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
