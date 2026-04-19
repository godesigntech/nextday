import { motion } from 'motion/react';
import { PartyPopper, CheckCircle, Clock, Send, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ThankYouPage() {
  return (
    <div className="min-h-screen bg-bg-ivory flex flex-col items-center justify-center pt-20 pb-32 overflow-hidden relative">
      {/* Background flare */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="section-container max-w-4xl relative z-10 text-center">
        <motion.div
           initial={{ scale: 0.5, opacity: 0 }}
           animate={{ scale: 1, opacity: 1 }}
           transition={{ type: 'spring', damping: 15 }}
           className="w-24 h-24 bg-success/10 rounded-3xl flex items-center justify-center mx-auto mb-10 shadow-lg shadow-success/10"
        >
           <PartyPopper className="w-12 h-12 text-success" />
        </motion.div>

        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-6xl md:text-8xl font-black tracking-tighter mb-8"
        >
          See you at <span className="gradient-text italic font-serif">breakfast.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-2xl text-text-muted mb-16 max-w-2xl mx-auto font-medium"
        >
          Payment confirmed. Your 24-hour launch timer has started. Our team is already building your digital presence.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 text-left">
           {[
              { icon: Clock, title: "Finalizing Plan", desc: "Designers mapping your flow", c: "bg-primary" },
              { icon: Send, title: "Overnight Build", desc: "Coding and quality checks", c: "bg-primary" },
              { icon: Globe, title: "Breakfast Launch", desc: "Your site goes live", c: "bg-success" }
           ].map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + (i * 0.1) }}
                className="glass-card p-8 border-border-soft flex flex-col gap-4"
              >
                 <div className={`w-12 h-12 ${step.c} text-white rounded-2xl flex items-center justify-center shadow-lg`}>
                    <step.icon className="w-6 h-6" />
                 </div>
                 <h3 className="font-bold text-lg">{step.title}</h3>
                 <p className="text-sm text-text-muted leading-relaxed">{step.desc}</p>
              </motion.div>
           ))}
        </div>

        <div className="flex flex-col items-center gap-8">
           <Link to="/" className="text-sm font-black text-primary uppercase tracking-[0.3em] hover:tracking-[0.4em] transition-all">
              Return to Dashboard
           </Link>
           <div className="glass-card px-8 py-4 flex items-center gap-4 bg-white/50 border-border-soft">
              <CheckCircle className="w-5 h-5 text-success" />
              <span className="text-xs font-bold text-text-muted uppercase tracking-widest">Receipt sent to your inbox</span>
           </div>
        </div>
      </div>
    </div>
  );
}
