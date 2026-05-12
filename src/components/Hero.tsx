import { motion } from 'motion/react';
import { ChevronDown, Instagram, Twitter, Youtube, Music } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
          className="w-full h-full"
        >
          <img
            src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=2070&auto=format&fit=crop"
            alt="Band performing live"
            className="w-full h-full object-cover opacity-50"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-brand-dark"></div>
      </div>

      {/* Laser Lights */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div
          animate={{
            rotate: [0, 45, -45, 0],
            opacity: [0, 0.8, 0.2, 0],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 left-1/4 w-1 h-[200vh] bg-brand-accent shadow-[0_0_20px_var(--accent-color),0_0_40px_var(--accent-color)] origin-top"
        />
        <motion.div
          animate={{
            rotate: [0, -60, 30, 0],
            opacity: [0, 0.6, 0.9, 0],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear", delay: 1 }}
          className="absolute top-0 right-1/4 w-1 h-[200vh] bg-[#00f0ff] shadow-[0_0_20px_#00f0ff,0_0_40px_#00f0ff] origin-top"
        />
        <motion.div
          animate={{
            rotate: [20, -20, 50, 20],
            opacity: [0.2, 0.8, 0.1, 0.2],
          }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "linear", delay: 0.5 }}
          className="absolute bottom-0 left-1/2 w-1 h-[200vh] bg-[#ff00ff] shadow-[0_0_20px_#ff00ff,0_0_40px_#ff00ff] origin-bottom"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto mt-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="flex justify-center"
        >
          <img 
            src="https://i.imgur.com/HqergYF.png" 
            alt="Raccoon Entertainment" 
            className="w-full max-w-2xl drop-shadow-[0_0_30px_var(--accent-glow)]"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-8 text-lg md:text-2xl font-light text-brand-text-muted max-w-2xl mx-auto tracking-wide"
        >
          Synth-wave meets alternative rock. The sound of the future, echoing from the past.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <a
            href="#booking"
            className="px-8 py-4 bg-brand-accent text-white font-display font-bold uppercase tracking-widest hover:bg-brand-text hover:text-brand-dark transition-all duration-300 rounded-sm"
          >
            Book the Band
          </a>
          <a
            href="#moments"
            className="px-8 py-4 bg-transparent border border-brand-text/30 text-brand-text font-display font-bold uppercase tracking-widest hover:border-brand-text transition-all duration-300 rounded-sm"
          >
            Awesome Moments
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="mt-12 flex justify-center gap-6"
        >
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-brand-text/5 border border-brand-text/10 flex items-center justify-center text-brand-text hover:bg-brand-accent hover:border-brand-accent hover:scale-110 transition-all duration-300 shadow-[0_0_15px_var(--accent-glow)] hover:shadow-[0_0_20px_var(--accent-glow)]">
            <Instagram size={24} />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-brand-text/5 border border-brand-text/10 flex items-center justify-center text-brand-text hover:bg-brand-accent hover:border-brand-accent hover:scale-110 transition-all duration-300 shadow-[0_0_15px_var(--accent-glow)] hover:shadow-[0_0_20px_var(--accent-glow)]">
            <Twitter size={24} />
          </a>
          <a href="https://youtube.com" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-brand-text/5 border border-brand-text/10 flex items-center justify-center text-brand-text hover:bg-brand-accent hover:border-brand-accent hover:scale-110 transition-all duration-300 shadow-[0_0_15px_var(--accent-glow)] hover:shadow-[0_0_20px_var(--accent-glow)]">
            <Youtube size={24} />
          </a>
          <a href="https://spotify.com" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-brand-text/5 border border-brand-text/10 flex items-center justify-center text-brand-text hover:bg-brand-accent hover:border-brand-accent hover:scale-110 transition-all duration-300 shadow-[0_0_15px_var(--accent-glow)] hover:shadow-[0_0_20px_var(--accent-glow)]">
            <Music size={24} />
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-20 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-xs font-mono uppercase tracking-widest text-brand-text-muted">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="text-brand-text-muted" size={20} />
        </motion.div>
      </motion.div>

      {/* Animated Ticker */}
      <div className="absolute bottom-0 left-0 w-full bg-brand-accent text-white py-3 overflow-hidden z-20 flex items-center border-t border-white/20">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="whitespace-nowrap font-mono font-bold text-lg uppercase tracking-widest flex items-center w-max"
        >
          {[...Array(10)].map((_, i) => (
            <span key={i} className="flex items-center mx-8">
              <span className="text-2xl mr-4 scale-x-[-1] inline-block">🦝</span>
              Where Sound comes alive
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
