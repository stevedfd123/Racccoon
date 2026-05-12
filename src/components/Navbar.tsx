import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Who Is', href: '#about' },
    { name: 'Members', href: '#members' },
    { name: 'News', href: '#news' },
    { name: 'Moments', href: '#moments' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Packages & Booking', href: '#booking' },
    { name: 'Fan Club', href: '#fanclub' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-brand-dark/80 backdrop-blur-md py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center">
        <a href="#" className="flex items-center gap-2 mr-auto lg:mr-12">
          <img 
            src="https://i.imgur.com/HqergYF.png" 
            alt="Raccoon Entertainment Logo" 
            className="h-10 lg:h-12 w-auto"
          />
        </a>

        {/* Desktop Nav */}
        <div className="hidden xl:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[10px] lg:text-sm font-bold text-brand-accent hover:text-brand-text transition-colors uppercase tracking-widest drop-shadow-md whitespace-nowrap"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4 ml-auto">
          <ThemeToggle />

          {/* Mobile Menu Toggle */}
          <button
            className="xl:hidden text-brand-text ml-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-brand-dark/95 backdrop-blur-xl py-8 flex flex-col items-center gap-6 xl:hidden border-b border-brand-accent/10"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-display font-bold text-brand-accent hover:text-brand-text transition-colors uppercase tracking-widest"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
