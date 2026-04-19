import { motion } from 'motion/react';
import { Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Hero() {
  return (
    <section className="relative pt-20 pb-32 overflow-hidden">
      <div className="section-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/5 border border-primary/10 rounded-full text-primary text-xs font-bold uppercase tracking-widest mb-8">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Launch 24h Express
              </div>

              <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-tight text-text-dark mb-8 tracking-tighter">
                Your Brand, <br />
                <span className="gradient-text italic font-serif">Live by Tomorrow.</span>
              </h1>
              
              <div className="flex flex-col gap-6 mb-12 max-w-xl">
                <p className="text-xl text-text-muted leading-relaxed">
                  We don&apos;t just build templates. We craft <span className="text-text-dark font-bold underline decoration-primary/30 underline-offset-4">premium digital storefronts</span> for local businesses overnight.
                </p>
                <p className="text-lg text-text-muted font-medium bg-white/50 backdrop-blur inline-block">
                  No soul-crushing meetings. No hidden delays. Just local expertise, launched while you sleep.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-6 mb-12">
                <Link to="/signup" className="btn-premium py-5 px-10 text-xl w-full sm:w-auto">
                  Get Started <ArrowRight className="ml-2 w-6 h-6" />
                </Link>
                <div className="flex flex-col items-start">
                  <div className="flex items-center gap-1 mb-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <svg key={i} className="w-4 h-4 text-accent fill-accent" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                    ))}
                    <span className="text-sm font-bold ml-2">4.9/5</span>
                  </div>
                  <p className="text-xs font-bold text-text-muted uppercase tracking-wider">Trusted by 200+ Specialists</p>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="relative z-10"
            >
              <div className="glass-card p-4 pb-0 overflow-hidden">
                <img 
                  src="https://picsum.photos/seed/business-laptop-mockup/1200/1000" 
                  alt="Premium Business Website Mockup"
                  className="rounded-[2rem] shadow-2xl border border-white/20 w-full"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              {/* Dynamic Badges */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-10 -right-10 glass-card px-6 py-4 flex items-center gap-3 shadow-2xl"
              >
                <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-success animate-pulse" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Order Status</p>
                  <p className="text-sm font-bold">Building Live</p>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-10 -left-10 glass-card px-6 py-4 flex items-center gap-3 shadow-2xl"
              >
                <div className="text-left">
                  <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Client Feedback</p>
                  <p className="text-sm font-bold">&quot;Best investment ever.&quot;</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Background elements */}
            <div className="floating-accent w-full h-full top-0 left-0 bg-primary/20 scale-150" />
          </div>
        </div>
      </div>

      {/* Decorative Orbs */}
      <div className="absolute top-20 right-[10%] w-64 h-64 bg-primary/5 blur-[100px] rounded-full" />
      <div className="absolute bottom-20 left-[5%] w-96 h-96 bg-accent/5 blur-[120px] rounded-full" />
    </section>
  );
}
