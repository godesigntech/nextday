import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { INDUSTRIES } from '@/src/data/industries';
import { cn } from '@/src/lib/utils';
import { ArrowRight } from 'lucide-react';

export function IndustryGrid() {
  const [showAll, setShowAll] = useState(false);
  const displayed = showAll ? INDUSTRIES : INDUSTRIES.slice(0, 12);

  return (
    <section id="industries" className="py-32 bg-white relative">
      <div className="section-container relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 tracking-tighter">
              Crafted for your <span className="text-primary italic font-serif">specific craft.</span>
            </h2>
            <p className="text-xl text-text-muted leading-relaxed">
              We specialize in 35+ local service categories. Pick your industry and see what we can launch for you overnight.
            </p>
          </div>
          <button 
            onClick={() => setShowAll(!showAll)}
            className="group flex items-center gap-3 text-lg font-bold text-primary"
          >
            {showAll ? 'Show Featured' : 'View All Industries'}
            <motion.div 
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <ArrowRight className="w-6 h-6" />
            </motion.div>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {displayed.map((industry, index) => (
              <motion.div
                key={industry.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Link 
                  to={`/transition/${industry.slug}`}
                  className="group relative block p-8 rounded-[2rem] border border-border-soft hover:border-primary transition-all duration-500 hover:shadow-premium hover:-translate-y-2 bg-bg-ivory"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center border border-border-soft shadow-sm group-hover:bg-primary transition-colors">
                        <span className="text-lg font-bold text-primary group-hover:text-white">{index + 1}</span>
                      </div>
                      <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-text-dark group-hover:text-primary transition-colors">{industry.name}</h3>
                    <p className="text-sm text-text-muted line-clamp-2">{industry.tagline}</p>
                  </div>
                  
                  {/* Hover Accent */}
                  <div className="absolute inset-0 rounded-[2.5rem] bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Decorative visible grid line maybe? */}
      <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-border-soft/50 -translate-x-1/2 hidden lg:block pointer-events-none" />
    </section>
  );
}
