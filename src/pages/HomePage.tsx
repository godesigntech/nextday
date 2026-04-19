import { Hero } from '../components/home/Hero';
import { IndustryGrid } from '../components/home/IndustryGrid';
import { Pricing } from '../components/home/Pricing';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle, Zap, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export function HomePage() {
  return (
    <div className="bg-bg-ivory">
      <Hero />
      
      {/* Experience Stats (?) */}
      <section className="py-20 bg-text-dark text-white relative overflow-hidden">
        <div className="section-container relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { label: "Hours to Launch", val: "24" },
              { label: "Local Industries", val: "35+" },
              { label: "Client Rating", val: "4.9" },
              { label: "Finished Designs", val: "2.1k" },
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-4xl md:text-5xl font-black mb-2 font-serif italic text-primary-light">{stat.val}</p>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]" />
      </section>

      <IndustryGrid />
      
      {/* How It Works - Restored and Enhanced */}
      <section className="py-32 bg-bg-ivory relative overflow-hidden">
        <div className="section-container relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold tracking-tighter mb-4">The <span className="text-primary italic font-serif">Process.</span></h2>
            <p className="text-xl text-text-muted">From silent business to active digital presence in three steps.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Connection Line */}
            <div className="absolute top-1/2 left-0 w-full h-px bg-primary/10 -translate-y-1/2 hidden md:block" />
            
            {[
              { 
                step: "01", 
                title: "Send Your Info", 
                desc: "Complete our 2-minute business brief. No technical jargon required.",
                icon: <ArrowRight className="w-8 h-8" />
              },
              { 
                step: "02", 
                title: "Overnight Build", 
                desc: "Our specialists craft your custom design while you sleep. Silence is progress.",
                icon: <Zap className="w-8 h-8" />
              },
              { 
                step: "03", 
                title: "Launch at Breakfast", 
                desc: "Receive your live link by morning. Ready to take calls and booked orders.",
                icon: <CheckCircle className="w-8 h-8" />
              }
            ].map((s, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="glass-card p-10 flex flex-col items-center text-center gap-6 relative"
              >
                <div className="w-20 h-20 rounded-[2rem] bg-primary text-white flex items-center justify-center shadow-xl shadow-primary/20 relative z-10">
                  {s.icon}
                </div>
                <div className="text-xs font-black text-primary uppercase tracking-[0.4em] mb-2">{s.step}</div>
                <h3 className="text-2xl font-bold">{s.title}</h3>
                <p className="text-text-muted font-medium leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Examples placeholder section (Styled premiumly) */}
      <section className="py-32 bg-white relative">
        <div className="section-container">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold tracking-tighter mb-4">Elite <span className="text-primary italic font-serif">Examples.</span></h2>
            <p className="text-xl text-text-muted">Real businesses. Real results. Launched in one sleep.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { name: "Luxury Plumbing", seed: "modern-plumbing-service" },
              { name: "Pro Electrical", seed: "electrician-contractor" },
              { name: "Elite Cleaning", seed: "cleaning-service-office" }
            ].map((example, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.02 }}
                className="group cursor-pointer"
              >
                <div className="aspect-[4/5] bg-bg-ivory rounded-[3rem] overflow-hidden border border-border-soft shadow-premium relative">
                  <img 
                    src={`https://picsum.photos/seed/${example.seed}/800/1000`} 
                    alt={example.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-text-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-10">
                     <div className="text-white">
                        <p className="text-sm font-bold uppercase tracking-widest mb-2">Sample Design</p>
                        <p className="text-2xl font-bold">{example.name}</p>
                     </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Pricing />

      {/* Final Conversion Section */}
      <section className="py-40 bg-white relative">
        <div className="section-container">
          <div className="glass-card p-16 md:p-24 text-center items-center flex flex-col gap-10 relative overflow-hidden bg-primary/5 border-primary/20">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter max-w-3xl">
              Ready to be found by <span className="text-primary">tomorrow?</span>
            </h2>
            <p className="text-xl text-text-muted max-w-xl">
              Don&apos;t wait weeks. Your competitors are active today. We can have your business live before you wake up.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 mt-4">
               <Link to="/signup" className="btn-premium py-6 px-16 text-2xl">
                  Get Started Now
               </Link>
            </div>
            <div className="flex items-center gap-4 text-sm font-bold text-success uppercase tracking-widest">
               <CheckCircle className="w-5 h-5" /> 100% Secure Checkout
            </div>
            
            {/* Visual flair */}
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-primary/10 blur-[100px] rounded-full" />
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-accent/10 blur-[100px] rounded-full" />
          </div>
        </div>
      </section>
    </div>
  );
}
