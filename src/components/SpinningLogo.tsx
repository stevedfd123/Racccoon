import { motion } from 'motion/react';

export default function SpinningLogo() {
  return (
    <div className="fixed bottom-6 left-6 z-40 pointer-events-none">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        className="w-20 h-20 md:w-28 md:h-28 rounded-full bg-brand-dark/60 backdrop-blur-md border border-brand-text/10 flex items-center justify-center shadow-lg shadow-brand-accent/20 overflow-hidden"
      >
        <img 
          src="https://i.imgur.com/IcppFvg.png" 
          alt="Raccoon Entertainment Logo" 
          className="w-14 md:w-20 object-contain drop-shadow-[0_0_8px_var(--accent-glow)]"
          referrerPolicy="no-referrer"
        />
      </motion.div>
    </div>
  );
}
