import { motion } from 'motion/react';

export function LegalPage({ title }: { title: string }) {
  return (
    <div className="min-h-screen bg-bg-ivory pt-32 pb-40">
      <div className="section-container max-w-4xl">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mb-4">Official Documentation</div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-20">{title}</h1>
          
          <div className="glass-card p-12 md:p-20 bg-white border-border-soft space-y-12">
            <div className="space-y-4">
              <p className="text-xs font-black text-text-muted uppercase tracking-widest italic">Last updated: April 19, 2026</p>
              <div className="h-px bg-border-soft w-20" />
            </div>

            <section className="space-y-6">
              <h2 className="text-2xl font-bold font-serif italic text-primary">1. Operational Protocol</h2>
              <p className="text-lg text-text-muted leading-relaxed">
                NextDay Websites operates on a 24-hour turnaround service level agreement (SLA). This timeline activates upon the successful validation of business credentials and processed transaction.
              </p>
            </section>

            <section className="space-y-6">
              <h2 className="text-2xl font-bold font-serif italic text-primary">2. Design Sovereignty</h2>
              <p className="text-lg text-text-muted leading-relaxed">
                Clients retain full ownership of all visual assets and data once the final delivery is finalized. We provide premium infrastructure hosting which can be migrated at any time.
              </p>
            </section>

            <section className="space-y-6 border-t border-border-soft pt-12">
               <h3 className="font-bold text-lg">Inquiries & Escalations</h3>
               <p className="text-sm text-text-muted">
                 Legal departments can reach our representative at <span className="text-primary font-bold">info@launchbymorning.com</span> for official documentation.
               </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
