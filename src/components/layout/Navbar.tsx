import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Globe, Phone, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

export function DynamicTimeBar() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const getDynamicMessage = () => {
    const hour = currentTime.getHours();
    if (hour >= 18 && hour <= 23) {
      return "Order before midnight to be live by breakfast.";
    }
    if (hour >= 9 && hour < 18) {
      return "Order now. Live by tomorrow morning.";
    }
    return null;
  };

  const dynamicMessage = getDynamicMessage();
  if (!dynamicMessage) return null;

  return (
    <div className="bg-primary text-white py-2 text-center text-[10px] font-black uppercase tracking-[0.3em] sticky top-0 z-[60] shadow-xl">
      <span className="opacity-80">Next-Day Protocol:</span> {dynamicMessage}
    </div>
  );
}

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={cn(
      "sticky top-0 z-50 transition-all duration-500",
      isScrolled ? "bg-white/80 backdrop-blur-md border-b border-border-soft py-3 shadow-premium" : "bg-transparent py-6"
    )}>
      <div className="section-container flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <motion.div 
            whileHover={{ rotate: 180 }}
            transition={{ duration: 0.5 }}
            className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20"
          >
            <Globe className="text-white w-7 h-7" />
          </motion.div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight text-text-dark leading-none">NextDay</span>
            <span className="text-sm font-medium text-primary tracking-widest uppercase opacity-70">Websites</span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-10">
          <nav className="flex items-center gap-8">
             <Link to="/#industries" className="text-sm font-semibold text-text-dark hover:text-primary transition-colors">Industries</Link>
             <Link to="/#pricing" className="text-sm font-semibold text-text-dark hover:text-primary transition-colors">Pricing</Link>
          </nav>
          <div className="flex items-center gap-6 pl-10 border-l border-border-soft">
            <div className="flex items-center gap-2 text-text-muted font-medium hover:text-text-dark transition-colors">
              <Phone className="w-4 h-4" />
              <span className="text-sm">(555) 123-4567</span>
            </div>
            <Link to="/signup" className="btn-premium">
              Get Started
            </Link>
          </div>
        </div>

        <button 
          className="md:hidden p-2 text-text-dark bg-white/50 backdrop-blur rounded-xl border border-border-soft"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 1.1, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.1, y: -20 }}
            className="md:hidden fixed inset-x-4 top-24 bg-white/95 backdrop-blur-2xl rounded-[2.5rem] border border-border-soft shadow-2xl p-8 z-50"
          >
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-4">
                 <Link to="/#industries" onClick={() => setIsMenuOpen(false)} className="text-2xl font-bold">Industries</Link>
                 <Link to="/#pricing" onClick={() => setIsMenuOpen(false)} className="text-2xl font-bold">Pricing</Link>
              </div>
              <div className="h-px bg-border-soft" />
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-3 text-text-muted font-bold text-lg">
                  <Phone className="w-6 h-6" />
                  <span>(555) 123-4567</span>
                </div>
                <Link 
                  to="/signup" 
                  className="btn-premium w-full py-5 text-xl"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Get Started
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
