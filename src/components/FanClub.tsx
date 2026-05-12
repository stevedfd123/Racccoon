import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Users, Star, Music } from 'lucide-react';

export default function FanClub() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="fanclub" className="py-24 md:py-32 bg-brand-dark relative overflow-hidden transition-colors duration-300">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] left-[10%] w-96 h-96 bg-brand-accent/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[10%] right-[10%] w-96 h-96 bg-brand-accent/5 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="w-20 h-20 bg-brand-accent/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-brand-accent/30"
          >
            <Users size={32} className="text-brand-accent" />
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-mono text-brand-accent uppercase tracking-[0.3em] mb-4"
          >
            Join the Family
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-6 text-brand-text"
          >
            Official Fan Club
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-brand-text-muted text-lg max-w-2xl mx-auto"
          >
            Get exclusive access to pre-sale tickets, behind-the-scenes content, secret shows, and limited edition merch.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-brand-bg-secondary border border-brand-text/10 p-8 md:p-12 rounded-sm shadow-2xl relative"
        >
          {isSubmitted ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16"
            >
              <Star size={64} className="text-brand-accent mx-auto mb-6" />
              <h4 className="text-3xl font-display font-bold text-brand-text mb-4">Welcome to the Club!</h4>
              <p className="text-brand-text-muted">Keep an eye on your inbox. The raccoons are assembling.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-mono text-brand-text-muted uppercase tracking-widest">First Name</label>
                  <input type="text" required className="w-full bg-brand-dark border border-brand-text/10 focus:border-brand-accent text-brand-text px-4 py-3 outline-none transition-colors rounded-sm" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono text-brand-text-muted uppercase tracking-widest">Last Name</label>
                  <input type="text" required className="w-full bg-brand-dark border border-brand-text/10 focus:border-brand-accent text-brand-text px-4 py-3 outline-none transition-colors rounded-sm" placeholder="Doe" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-mono text-brand-text-muted uppercase tracking-widest">Email Address</label>
                <input type="email" required className="w-full bg-brand-dark border border-brand-text/10 focus:border-brand-accent text-brand-text px-4 py-3 outline-none transition-colors rounded-sm" placeholder="john@example.com" />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-brand-text-muted uppercase tracking-widest">Favorite Song / Moment</label>
                <input type="text" className="w-full bg-brand-dark border border-brand-text/10 focus:border-brand-accent text-brand-text px-4 py-3 outline-none transition-colors rounded-sm" placeholder="Tell us what you love..." />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-brand-accent text-white font-mono uppercase tracking-widest py-4 rounded-sm hover:opacity-90 transition-all flex items-center justify-center gap-2 mt-8 shadow-lg shadow-brand-accent/20"
              >
                <Music size={20} />
                Join the Raccoons
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
