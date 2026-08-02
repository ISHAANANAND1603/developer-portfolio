import React, { useState } from 'react';
import { PortfolioProfile } from '../types';
import { X, Save, RotateCcw, Download, Upload, CheckCircle2 } from 'lucide-react';

interface ProfileEditorProps {
  isOpen: boolean;
  onClose: () => void;
  profile: PortfolioProfile;
  onSave: (updated: PortfolioProfile) => void;
  onReset: () => void;
  darkMode: boolean;
}

export const ProfileEditor: React.FC<ProfileEditorProps> = ({
  isOpen,
  onClose,
  profile,
  onSave,
  onReset,
  darkMode
}) => {
  if (!isOpen) return null;

  const [form, setForm] = useState<PortfolioProfile>({ ...profile });
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleChange = (field: keyof PortfolioProfile, value: any) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSocialChange = (key: string, value: string) => {
    setForm(prev => ({
      ...prev,
      socialLinks: { ...prev.socialLinks, [key]: value }
    }));
  };

  const handleStatsChange = (key: string, value: string) => {
    setForm(prev => ({
      ...prev,
      stats: { ...prev.stats, [key]: value }
    }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(form);
    setSuccessMessage("Profile details updated successfully!");
    setTimeout(() => {
      setSuccessMessage(null);
      onClose();
    }, 1200);
  };

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(form, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `portfolio_config_${form.name.replace(/\s+/g, '_')}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-slate-950/70 backdrop-blur-sm animate-fade-in">
      <div className={`relative w-full max-w-2xl h-full border-l shadow-2xl p-6 sm:p-8 overflow-y-auto ${
        darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        
        {/* Header */}
        <div className="flex items-center justify-between pb-6 border-b border-slate-800/60 mb-6">
          <div>
            <h3 className="text-xl font-bold">Customize Portfolio Profile</h3>
            <p className="text-xs text-slate-400">Live edit portfolio text, contact info, and social links.</p>
          </div>

          <button
            onClick={onClose}
            className={`p-2 rounded-full transition-colors ${
              darkMode ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-500'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {successMessage && (
          <div className="p-3 mb-6 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-5">
          
          {/* Name & Title */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase text-slate-400">Full Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-medium border outline-none ${
                  darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200'
                }`}
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold uppercase text-slate-400">Professional Title</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => handleChange('title', e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-medium border outline-none ${
                  darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200'
                }`}
              />
            </div>
          </div>

          {/* Email & Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase text-slate-400">Email Address</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-medium border outline-none ${
                  darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200'
                }`}
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold uppercase text-slate-400">Location</label>
              <input
                type="text"
                value={form.location}
                onChange={(e) => handleChange('location', e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-medium border outline-none ${
                  darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200'
                }`}
              />
            </div>
          </div>

          {/* Social Links */}
          <div className="space-y-2 pt-2 border-t border-slate-800/40">
            <label className="text-xs font-bold uppercase text-slate-400">Social Profiles</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <span className="text-[10px] text-slate-500 font-semibold">GitHub URL</span>
                <input
                  type="text"
                  value={form.socialLinks.github || ''}
                  onChange={(e) => handleSocialChange('github', e.target.value)}
                  className={`w-full px-3 py-2 rounded-lg text-xs font-medium border ${
                    darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                />
              </div>
              <div>
                <span className="text-[10px] text-slate-500 font-semibold">LinkedIn URL</span>
                <input
                  type="text"
                  value={form.socialLinks.linkedin || ''}
                  onChange={(e) => handleSocialChange('linkedin', e.target.value)}
                  className={`w-full px-3 py-2 rounded-lg text-xs font-medium border ${
                    darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                />
              </div>
              <div>
                <span className="text-[10px] text-slate-500 font-semibold">LeetCode URL</span>
                <input
                  type="text"
                  value={form.socialLinks.leetcode || ''}
                  onChange={(e) => handleSocialChange('leetcode', e.target.value)}
                  placeholder="https://leetcode.com/u/..."
                  className={`w-full px-3 py-2 rounded-lg text-xs font-medium border ${
                    darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Tagline */}
          <div className="space-y-1">
            <label className="text-xs font-bold uppercase text-slate-400">Hero Tagline</label>
            <input
              type="text"
              value={form.tagline}
              onChange={(e) => handleChange('tagline', e.target.value)}
              className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-medium border outline-none ${
                darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200'
              }`}
            />
          </div>

          {/* Bio */}
          <div className="space-y-1">
            <label className="text-xs font-bold uppercase text-slate-400">Short Biography</label>
            <textarea
              rows={3}
              value={form.bio}
              onChange={(e) => handleChange('bio', e.target.value)}
              className={`w-full p-3.5 rounded-xl text-xs font-medium border outline-none ${
                darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200'
              }`}
            />
          </div>

          {/* Availability */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase text-slate-400">Availability Status</label>
              <input
                type="text"
                value={form.availability}
                onChange={(e) => handleChange('availability', e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-medium border outline-none ${
                  darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200'
                }`}
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase text-slate-400">Avatar Image</label>
                <label className="cursor-pointer inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#FF3E00] hover:underline">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Photo from Device</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = (event) => {
                          if (event.target?.result) {
                            handleChange('avatarUrl', event.target.result as string);
                          }
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                  />
                </label>
              </div>
              <input
                type="text"
                value={form.avatarUrl}
                onChange={(e) => handleChange('avatarUrl', e.target.value)}
                placeholder="https://... or upload local image"
                className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-medium border outline-none ${
                  darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200'
                }`}
              />
            </div>
          </div>

          {/* Stats Grid */}
          <div className="space-y-2 pt-2 border-t border-slate-800/40">
            <label className="text-xs font-bold uppercase text-slate-400">Key Metrics Stats</label>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className="text-[10px] text-slate-500">Years Experience</span>
                <input
                  type="text"
                  value={form.stats.yearsExperience}
                  onChange={(e) => handleStatsChange('yearsExperience', e.target.value)}
                  className={`w-full px-3 py-2 rounded-lg text-xs font-medium border ${
                    darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                />
              </div>

              <div>
                <span className="text-[10px] text-slate-500">Projects Completed</span>
                <input
                  type="text"
                  value={form.stats.projectsCompleted}
                  onChange={(e) => handleStatsChange('projectsCompleted', e.target.value)}
                  className={`w-full px-3 py-2 rounded-lg text-xs font-medium border ${
                    darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-6 border-t border-slate-800/60 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onReset}
                className="px-3 py-2 rounded-xl border border-slate-700 text-xs font-semibold flex items-center gap-1 hover:bg-slate-800 text-slate-300"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Defaults</span>
              </button>

              <button
                type="button"
                onClick={handleExportJSON}
                className="px-3 py-2 rounded-xl border border-slate-700 text-xs font-semibold flex items-center gap-1 hover:bg-slate-800 text-slate-300"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export JSON</span>
              </button>
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-indigo-500/20"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
