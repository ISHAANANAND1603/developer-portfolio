import React from 'react';
import { motion } from 'motion/react';
import { Testimonial } from '../types';
import { Quote } from 'lucide-react';

interface TestimonialsProps {
  testimonials: Testimonial[];
  darkMode: boolean;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ testimonials, darkMode }) => {
  return (
    <section className="py-24 relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-6 border-b border-white/10"
        >
          <div>
            <div className="text-xs font-bold text-[#FF3E00] uppercase tracking-[0.3em] mb-2">
              06 // ENDORSEMENTS
            </div>
            <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tighter">
              RECOMMENDATIONS & <span className={`text-transparent ${darkMode ? 'text-stroke-light' : 'text-stroke-dark'}`}>TESTIMONIALS</span>
            </h2>
          </div>
          <p className={`max-w-md text-xs sm:text-sm font-medium uppercase tracking-wider leading-relaxed ${
            darkMode ? 'text-white/50' : 'text-neutral-600'
          }`}>
            What engineering managers, architects, and founders say about collaborating with Ishaan.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.12, ease: "easeOut" }}
              whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 20 } }}
              className={`p-6 sm:p-8 border flex flex-col justify-between transition-all duration-300 ${
                darkMode 
                  ? 'bg-[#121212] border-white/10 hover:border-[#FF3E00]' 
                  : 'bg-white border-black/10 hover:border-[#FF3E00]'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Quote className="w-8 h-8 text-[#FF3E00]" />
                  <span className="text-xs font-bold text-[#FF3E00] tracking-widest">0{idx + 1}</span>
                </div>
                <p className={`text-xs sm:text-sm leading-relaxed ${
                  darkMode ? 'text-white/80' : 'text-neutral-700'
                }`}>
                  "{test.content}"
                </p>
              </div>

              <div className={`flex items-center gap-3 pt-6 mt-6 border-t ${
                darkMode ? 'border-white/10' : 'border-black/10'
              }`}>
                <img
                  src={test.avatarUrl}
                  alt={test.name}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 object-cover border border-white/20 filter grayscale"
                />
                <div>
                  <h3 className={`text-sm font-black uppercase tracking-tight ${
                    darkMode ? 'text-white' : 'text-neutral-900'
                  }`}>
                    {test.name}
                  </h3>
                  <p className="text-[10px] text-[#FF3E00] font-bold uppercase tracking-wider mt-0.5">
                    {test.role} • {test.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
