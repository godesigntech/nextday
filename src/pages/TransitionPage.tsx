import { useParams, Link } from 'react-router-dom';
import { getIndustryBySlug } from '../data/industries';
import { motion } from 'motion/react';
import { Check, ArrowRight } from 'lucide-react';

export function TransitionPage() {
  const { industry: slug } = useParams();
  const industry = getIndustryBySlug(slug || '');

  if (!industry) return <div className="p-20 text-center font-bold">Industry not found</div>;

  return (
    <div className="min-h-screen bg-white">
      <section className="pt-24 pb-40 relative">
        <div className="section-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest rounded-full mb-8">
                Industry Expert: {industry.name}
              </div>
              <h1 className="text-6xl md:text-7xl font-bold tracking-tighter mb-8">
                {industry.name} Website. <br />
                <span className="gradient-text italic font-serif">Ready by Tomorrow.</span>
              </h1>
              <p className="text-2xl font-bold text-primary mb-8">{industry.tagline}</p>
              <p className="text-xl text-text-muted leading-relaxed mb-12">
                {industry.subheadline}
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                {industry.bullets.map((b, i) => (
                  <div key={i} className="flex items-center gap-4 text-lg font-bold">
                    <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center shrink-0">
                      <Check className="w-4 h-4" />
                    </div>
                    <span>{b}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-8">
                <Link to={`/signup?industry=${industry.slug}`} className="btn-premium py-5 px-12 text-xl w-full sm:w-auto">
                  Begin Setup (2 min) <ArrowRight className="ml-2 w-6 h-6" />
                </Link>
                <div className="text-sm font-bold text-text-muted uppercase tracking-widest">
                   Join 50+ Local {industry.name}s
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative"
            >
              <div className="glass-card p-6 overflow-hidden aspect-[4/5]">
                <img 
                  src={`https://picsum.photos/seed/${industry.slug}-professional-service/1000/1200`} 
                  alt={industry.name}
                  className="w-full h-full object-cover rounded-[2rem] shadow-2xl"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Background accent */}
              <div className="absolute inset-0 bg-primary/20 blur-[120px] rounded-full -z-10" />
            </motion.div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-[0.03] pointer-events-none bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:40px_40px]" />
      </section>
    </div>
  );
}
