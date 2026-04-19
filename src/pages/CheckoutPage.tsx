import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Lock, CreditCard, ShieldCheck, CheckCircle } from 'lucide-react';

export function CheckoutPage() {
  return (
    <div className="min-h-screen bg-bg-ivory pt-20 pb-32">
      <div className="section-container max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold tracking-tighter mb-4">Secure <span className="italic font-serif text-primary">Deployment.</span></h1>
          <p className="text-xl text-text-muted">Review your build order and activate your 24h launch timer.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <div className="glass-card p-10 md:p-12 space-y-10 border-primary/10">
              <div className="space-y-6">
                 <h2 className="text-xl font-bold flex items-center gap-2">
                    <CreditCard className="w-6 h-6 text-primary" /> Payment Method
                 </h2>
                 <div className="grid grid-cols-1 gap-4">
                    <div className="px-6 py-4 rounded-2xl border-2 border-primary bg-primary/5 flex items-center justify-between cursor-pointer">
                       <span className="font-bold">Credit / Debit Card</span>
                       <div className="flex gap-2">
                          <div className="w-8 h-5 bg-gray-200 rounded" />
                          <div className="w-8 h-5 bg-gray-300 rounded" />
                       </div>
                    </div>
                    <div className="px-6 py-4 rounded-2xl border border-border-soft opacity-50 flex items-center justify-between cursor-not-allowed">
                       <span className="font-bold text-text-muted">PayPal (Coming Soon)</span>
                    </div>
                 </div>
              </div>

              <div className="space-y-6 pt-6">
                 <div className="space-y-4">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] pl-2">Card Number</label>
                       <input type="text" placeholder="0000 0000 0000 0000" className="w-full px-6 py-4 bg-white/50 border border-border-soft rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all font-mono" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                       <div className="space-y-2">
                          <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] pl-2">Expiry Date</label>
                          <input type="text" placeholder="MM / YY" className="w-full px-6 py-4 bg-white/50 border border-border-soft rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all font-mono" />
                       </div>
                       <div className="space-y-2">
                          <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] pl-2">CVC</label>
                          <input type="text" placeholder="***" className="w-full px-6 py-4 bg-white/50 border border-border-soft rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all font-mono" />
                       </div>
                    </div>
                 </div>

                 <Link to="/thank-you" className="btn-premium w-full py-6 text-2xl group">
                    Confirm & Launch Build <motion.span animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity }} className="inline-block ml-2">→</motion.span>
                 </Link>

                 <div className="flex flex-col items-center gap-4 pt-6 border-t border-border-soft">
                    <div className="flex items-center gap-2 text-[10px] font-black text-text-muted uppercase tracking-[0.3em]">
                       <ShieldCheck className="w-4 h-4 text-success" /> 256-Bit SSL Secured
                    </div>
                 </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-8">
             <div className="glass-card p-10 bg-text-dark text-white shadow-2xl relative overflow-hidden">
                <h3 className="text-xl font-bold mb-8 italic font-serif">Order Summary</h3>
                <div className="space-y-6 relative z-10">
                   <div className="flex justify-between items-center text-sm font-medium">
                      <span className="text-gray-400 uppercase tracking-widest text-[10px]">Product</span>
                      <span className="font-bold">Pro Specialist Package</span>
                   </div>
                   <div className="flex justify-between items-center text-sm font-medium">
                      <span className="text-gray-400 uppercase tracking-widest text-[10px]">Timeline</span>
                      <span className="text-primary-light font-bold">Overnight Launch</span>
                   </div>
                   <div className="h-px bg-white/10" />
                   <div className="flex justify-between items-end">
                      <span className="font-bold text-lg">Amount Due</span>
                      <div className="text-right">
                         <span className="block text-3xl font-black text-primary-light">$299.00</span>
                         <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest italic">All inclusive • One-time</span>
                      </div>
                   </div>
                </div>
                {/* Background glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[60px] rounded-full pointer-events-none" />
             </div>

             <div className="glass-card p-10 space-y-6 border-border-soft">
                <div className="flex items-start gap-4">
                   <CheckCircle className="w-6 h-6 text-success shrink-0" />
                   <div>
                      <p className="font-bold text-sm">24-Hour Guarantee</p>
                      <p className="text-xs text-text-muted leading-relaxed mt-1">If your website isn&apos;t live within 24 business hours, you get a full refund plus the site for free.</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
