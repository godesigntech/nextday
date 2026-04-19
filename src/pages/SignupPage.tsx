import { useLocation, Link } from 'react-router-dom';
import { INDUSTRIES } from '../data/industries';
import { motion } from 'motion/react';
import { Check, Lock, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { cn } from '../lib/utils';

export function SignupPage() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const selectedIndustry = INDUSTRIES.find(i => i.slug === searchParams.get('industry'));
  const preSelectedPlan = searchParams.get('plan') || 'standard';

  return (
    <div className="min-h-screen bg-bg-ivory pt-12 pb-32">
      <div className="section-container max-w-5xl">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold tracking-tighter mb-4">Launch <span className="italic font-serif text-primary">Your Business.</span></h1>
            {selectedIndustry && (
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-6">
                <Zap className="w-3 h-3 fill-primary" /> Specialist Path: {selectedIndustry.name}
              </div>
            )}
            <p className="text-xl text-text-muted max-w-2xl mx-auto">
              Answer 12 simple questions about your business, and we&apos;ll handle the premium design while you sleep.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 flex flex-col gap-10">
            {/* Multi-step form container */}
            <div className="glass-card p-10 md:p-16 border-primary/10">
              <form className="space-y-16">
                {/* Section 1 */}
                <section>
                  <div className="flex items-center gap-4 mb-10">
                    <div className="w-10 h-10 rounded-2xl bg-primary text-white flex items-center justify-center font-bold text-lg shadow-lg shadow-primary/20">
                      1
                    </div>
                    <h2 className="text-2xl font-bold">Business Essentials</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="space-y-2">
                        <label className="text-xs font-black text-text-muted uppercase tracking-widest pl-2">Business Name</label>
                        <input type="text" placeholder="e.g. Masterflow Plumbing" className="w-full px-6 py-4 bg-white/50 border border-border-soft rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all font-medium" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-xs font-black text-text-muted uppercase tracking-widest pl-2">Contact Name</label>
                        <input type="text" placeholder="Your full name" className="w-full px-6 py-4 bg-white/50 border border-border-soft rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all font-medium" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-xs font-black text-text-muted uppercase tracking-widest pl-2">Phone</label>
                        <input type="tel" placeholder="(555) 000-0000" className="w-full px-6 py-4 bg-white/50 border border-border-soft rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all font-medium" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-xs font-black text-text-muted uppercase tracking-widest pl-2">Email</label>
                        <input type="email" placeholder="you@website.com" className="w-full px-6 py-4 bg-white/50 border border-border-soft rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all font-medium" />
                     </div>
                  </div>
                </section>

                {/* Section 2 */}
                <section>
                  <div className="flex items-center gap-4 mb-10">
                    <div className="w-10 h-10 rounded-2xl bg-primary text-white flex items-center justify-center font-bold text-lg shadow-lg shadow-primary/20">
                      2
                    </div>
                    <h2 className="text-2xl font-bold">Business Details</h2>
                  </div>
                  <div className="space-y-8">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                           <label className="text-xs font-black text-text-muted uppercase tracking-widest pl-2">Street Address</label>
                           <input type="text" placeholder="e.g. 123 Main St" className="w-full px-6 py-4 bg-white/50 border border-border-soft rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all font-medium" />
                        </div>
                        <div className="space-y-2">
                           <label className="text-xs font-black text-text-muted uppercase tracking-widest pl-2">Service Area</label>
                           <input type="text" placeholder="City, State or Neighborhood" className="w-full px-6 py-4 bg-white/50 border border-border-soft rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all font-medium" />
                        </div>
                        <div className="space-y-2 md:col-span-2">
                           <label className="text-xs font-black text-text-muted uppercase tracking-widest pl-2">Business Hours</label>
                           <input type="text" placeholder="e.g. Mon-Fri 9am-5pm" className="w-full px-6 py-4 bg-white/50 border border-border-soft rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all font-medium" />
                        </div>
                     </div>
                     <div className="space-y-2">
                        <label className="text-xs font-black text-text-muted uppercase tracking-widest pl-2">Primary Services</label>
                        <textarea rows={4} placeholder="List 3-5 main things you do... We&apos;ll craft the copy for you." className="w-full px-6 py-4 bg-white/50 border border-border-soft rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all font-medium" />
                     </div>
                  </div>
                </section>

                {/* Section 3: Branding */}
                <section>
                  <div className="flex items-center gap-4 mb-10">
                    <div className="w-10 h-10 rounded-2xl bg-primary text-white flex items-center justify-center font-bold text-lg shadow-lg shadow-primary/20">
                      3
                    </div>
                    <h2 className="text-2xl font-bold">Branding & Online Presence</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="space-y-2">
                        <label className="text-xs font-black text-text-muted uppercase tracking-widest pl-2">Current Website (if any)</label>
                        <input type="url" placeholder="https://" className="w-full px-6 py-4 bg-white/50 border border-border-soft rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all font-medium" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-xs font-black text-text-muted uppercase tracking-widest pl-2">Social Media Links</label>
                        <input type="text" placeholder="Facebook, Instagram, etc." className="w-full px-6 py-4 bg-white/50 border border-border-soft rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all font-medium" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-xs font-black text-text-muted uppercase tracking-widest pl-2">Preferred Colors</label>
                        <input type="text" placeholder="e.g. Modern Blue & Clean White" className="w-full px-6 py-4 bg-white/50 border border-border-soft rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all font-medium" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-xs font-black text-text-muted uppercase tracking-widest pl-2">Upload Logo (optional)</label>
                        <div className="border-2 border-dashed border-border-soft rounded-2xl p-4 text-center hover:border-primary transition-colors cursor-pointer bg-white/50 flex flex-col items-center justify-center min-h-[58px]">
                          <span className="text-[10px] font-black uppercase text-text-muted tracking-widest">Click to upload brand assets</span>
                        </div>
                     </div>
                  </div>
                </section>

                {/* Section 4: Plan Selection */}
                <section>
                  <div className="flex items-center gap-4 mb-10">
                    <div className="w-10 h-10 rounded-2xl bg-primary text-white flex items-center justify-center font-bold text-lg shadow-lg shadow-primary/20">
                      4
                    </div>
                    <h2 className="text-2xl font-bold">Select Your Plan</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <label className={cn(
                      "relative p-8 rounded-3xl border-2 transition-all cursor-pointer bg-white overflow-hidden",
                      preSelectedPlan === 'standard' ? "border-primary shadow-xl ring-4 ring-primary/5" : "border-border-soft"
                    )}>
                      <input type="radio" name="plan" value="standard" className="sr-only" defaultChecked={preSelectedPlan === 'standard'} />
                      <div className="flex justify-between items-start mb-4">
                        <span className="font-bold text-xl uppercase tracking-tighter">Standard</span>
                        <span className="text-2xl font-black text-primary">$149</span>
                      </div>
                      <p className="text-sm font-medium text-text-muted leading-relaxed">Perfect for a clean, essential digital storefront.</p>
                      {preSelectedPlan === 'standard' && <div className="absolute top-2 right-2"><Check className="w-4 h-4 text-primary" /></div>}
                    </label>

                    <label className={cn(
                      "relative p-8 rounded-3xl border-2 transition-all cursor-pointer bg-white overflow-hidden",
                      preSelectedPlan === 'pro' ? "border-primary shadow-xl ring-4 ring-primary/5" : "border-border-soft"
                    )}>
                      <input type="radio" name="plan" value="pro" className="sr-only" defaultChecked={preSelectedPlan === 'pro'} />
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex flex-col">
                          <span className="font-bold text-xl uppercase tracking-tighter">Pro</span>
                          <span className="text-[10px] font-black text-success uppercase tracking-widest">Most Popular</span>
                        </div>
                        <span className="text-2xl font-black text-primary">$299</span>
                      </div>
                      <p className="text-sm font-medium text-text-muted leading-relaxed">Full SEO index and Google Profile setup included.</p>
                      {preSelectedPlan === 'pro' && <div className="absolute top-2 right-2"><Check className="w-4 h-4 text-primary" /></div>}
                    </label>
                  </div>
                </section>

                {/* Section 5: Add-ons */}
                <section>
                  <div className="flex items-center gap-4 mb-10">
                    <div className="w-10 h-10 rounded-2xl bg-primary text-white flex items-center justify-center font-bold text-lg shadow-lg shadow-primary/20">
                      5
                    </div>
                    <h2 className="text-2xl font-bold">Optional Add-ons</h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { name: "Google Profile Setup", price: 50 },
                      { name: "Hosting & Maintenance", price: 15, sub: "/mo" },
                      { name: "Additional Pages", price: 40, sub: "/pg" },
                      { name: "Business Email", price: 25 },
                      { name: "Simple Logo Design", price: 30 }
                    ].map((addon, i) => (
                      <label key={i} className="flex items-center gap-4 p-5 rounded-2xl border border-border-soft bg-white/50 cursor-pointer hover:border-primary transition-all group">
                        <input type="checkbox" className="w-5 h-5 rounded border-border-soft text-primary focus:ring-primary" />
                        <div className="flex-grow">
                          <div className="font-bold text-sm group-hover:text-primary transition-colors">{addon.name}</div>
                          <div className="text-[10px] font-black text-text-muted uppercase tracking-widest">${addon.price}{addon.sub}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </section>

                {/* Submit area inside the card but visually distinct */}
                <div className="pt-10 flex flex-col items-center gap-8">
                   <div className="flex items-start gap-3 max-w-lg cursor-pointer">
                      <input type="checkbox" id="signup-terms" className="mt-1 w-5 h-5 rounded border-border-soft text-primary focus:ring-primary" />
                      <label htmlFor="signup-terms" className="text-xs font-bold text-text-muted leading-relaxed">
                         I authorize NextDay Websites to build and launch my digital representative. I agree to the <Link to="/terms" className="text-primary hover:underline">Terms</Link> and understand the 24h guarantee starts after payment.
                      </label>
                   </div>
                   <Link to="/checkout" className="btn-premium py-6 px-16 text-2xl w-full">
                      Proceed to Final Verification <ArrowRight className="ml-2 w-6 h-6" />
                   </Link>
                   <div className="flex items-center gap-6 text-[10px] font-black text-text-muted uppercase tracking-[0.2em] opacity-50">
                      <span className="flex items-center gap-1"><Lock className="w-3 h-3" /> Encrypted</span>
                      <span className="flex items-center gap-1"><ShieldCheck className="w-3 h-3" /> GDPR Ready</span>
                   </div>
                </div>
              </form>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-8">
             <div className="glass-card p-10 border-primary/20 bg-primary/5">
                <h3 className="text-xl font-bold mb-6 italic font-serif">Selected Configuration</h3>
                <div className="space-y-6">
                   <div className="flex justify-between items-center text-sm">
                      <span className="font-bold text-text-muted">PLAN</span>
                      <span className="font-black uppercase tracking-widest text-primary">{preSelectedPlan}</span>
                   </div>
                   <div className="flex justify-between items-center text-sm">
                      <span className="font-bold text-text-muted">DELIVERY</span>
                      <span className="font-black uppercase tracking-widest text-success">24H Express</span>
                   </div>
                   <div className="h-px bg-primary/10" />
                   <div className="flex justify-between items-end">
                      <span className="font-bold text-lg">Total</span>
                      <span className="text-3xl font-black">${preSelectedPlan === 'pro' ? '299' : '149'}</span>
                   </div>
                </div>
             </div>

             <div className="glass-card p-10 space-y-6">
                <h4 className="font-bold text-sm uppercase tracking-widest text-text-muted">Rapid Launch Checklist</h4>
                <ul className="space-y-4">
                   {[
                      "1-on-1 Designer Assignment",
                      "Cloud Infrastructure Setup",
                      "Mobile UX Validation",
                      "Live DNS Routing",
                      "Final QA Breakfast Check"
                   ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-xs font-bold">
                         <div className="w-4 h-4 bg-success/10 rounded flex items-center justify-center">
                            <Check className="w-3 h-3 text-success" />
                         </div>
                         {item}
                      </li>
                   ))}
                </ul>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
