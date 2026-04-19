import { Check, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

export function Pricing() {
  return (
    <section id="pricing" className="py-32 bg-bg-ivory relative overflow-hidden">
      <div className="section-container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 tracking-tighter">
            Transparent <span className="italic font-serif text-primary">investment.</span>
          </h2>
          <p className="text-xl text-text-muted leading-relaxed">
            Pick a plan that fits your business stage. No recurring surprises, just high-tier design and 24h delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Standard */}
          <motion.div 
            whileHover={{ y: -10 }}
            className="glass-card p-12 flex flex-col justify-between relative"
          >
            <div>
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold">Standard</h3>
                <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                </div>
              </div>
              <div className="flex items-baseline gap-2 mb-8">
                <span className="text-5xl font-black">$149</span>
                <span className="text-text-muted font-bold text-sm uppercase tracking-widest">Fixed One-Time</span>
              </div>
              <ul className="space-y-6 mb-12">
                {[
                  "Up to 5 custom-designed pages",
                  "Fully responsive mobile layout",
                  "Direct click-to-call integration",
                  "Advanced spam-protected form",
                  "Live by tomorrow morning"
                ].map((f, i) => (
                  <li key={i} className="flex items-center gap-4 text-sm font-semibold">
                    <div className="w-5 h-5 rounded-full bg-success/10 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-success" />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <Link to="/signup?plan=standard" className="btn-premium bg-text-dark hover:bg-black text-center w-full">
              Get Standard
            </Link>
          </motion.div>

          {/* Pro */}
          <motion.div 
            whileHover={{ y: -10 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-primary/20 blur-3xl opacity-50 -z-10 animate-pulse" />
            <div className="glass-card p-12 border-primary/20 bg-primary/5 flex flex-col justify-between relative overflow-hidden h-full">
              {/* Badge */}
              <div className="absolute top-8 right-8">
                <div className="bg-primary text-white text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-tighter shadow-lg shadow-primary/20">
                  Business Favorite
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-2xl font-bold flex items-center gap-2">
                    Pro <Star className="w-4 h-4 text-accent fill-accent" />
                  </h3>
                </div>
                <div className="flex items-baseline gap-2 mb-8">
                  <span className="text-5xl font-black">$299</span>
                  <span className="text-text-muted font-bold text-sm uppercase tracking-widest">Full Setup</span>
                </div>
                
                <p className="text-xs font-bold text-primary mb-6 uppercase tracking-[0.2em]">Everything in standard, plus:</p>
                
                <ul className="space-y-6 mb-12">
                  {[
                    "Google Business Profile optimization",
                    "Advanced SEO indexing strategy",
                    "Elite priority delivery queue",
                    "Two post-launch content revisions",
                    "Done-for-you migration service"
                  ].map((f, i) => (
                    <li key={i} className="flex items-center gap-4 text-sm font-semibold">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <Link to="/signup?plan=pro" className="btn-premium w-full text-center">
                Launch Pro Package
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Add-on labels - simplified but premium looking */}
        <div className="mt-24 text-center">
          <p className="text-xs font-bold text-text-muted uppercase tracking-[0.3em] mb-10">Available Power-Ups</p>
          <div className="flex flex-wrap justify-center gap-4 text-xs font-bold">
            {["SEO Mastery $50", "Hosting $15/mo", "Logo Design $30", "Extra Pages $40", "Business Email $25"].map((addon) => (
              <div key={addon} className="px-6 py-2 rounded-full border border-border-soft bg-white hover:border-primary transition-colors cursor-default">
                {addon}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
