import { Link } from 'react-router-dom';
import { Globe, ArrowUpRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-text-dark text-white pt-24 pb-12 overflow-hidden relative">
      <div className="section-container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center">
                <Globe className="text-white w-7 h-7" />
              </div>
              <span className="text-2xl font-bold tracking-tight">NextDay Websites</span>
            </Link>
            <p className="text-gray-400 text-lg leading-relaxed max-w-md">
              We specialize in creating premium, high-performing websites for local businesses within 24 hours. No meetings, no delays, just results.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-8 text-lg">Contact</h4>
            <div className="space-y-6">
              <a href="mailto:info@launchbymorning.com" className="group flex items-center gap-2 text-gray-400 hover:text-white transition-all text-sm font-medium">
                info@launchbymorning.com
                <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all -translate-y-1 translate-x-1" />
              </a>
              <div className="text-gray-400 text-sm font-medium">
                (555) 123-4567
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-8 text-lg">Platform</h4>
            <div className="flex flex-col gap-4">
              <Link to="/privacy" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div className="flex flex-col gap-2">
            <p className="text-gray-500 text-sm font-medium">
              © 2026 NextDay Websites. All rights reserved.
            </p>
            <p className="text-gray-600 text-[10px] font-black uppercase tracking-widest">
              Powered by <a href="https://www.godesign.ae" target="_blank" rel="noopener noreferrer" className="text-primary-light hover:text-white transition-colors">GoDesign Technologies</a>
            </p>
          </div>
          <div className="flex items-center gap-4 text-gray-500 text-xs font-bold uppercase tracking-widest bg-white/5 px-6 py-2 rounded-full border border-white/5">
             Secure Infrastructure • SSL V2
          </div>
        </div>
      </div>

      {/* Atmospheric backgrounds */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-primary/20 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-accent/10 blur-[100px] rounded-full pointer-events-none" />
    </footer>
  );
}
