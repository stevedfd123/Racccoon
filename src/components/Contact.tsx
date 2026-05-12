import { motion } from 'motion/react';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-brand-dark border-t border-brand-text/10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-mono text-brand-accent uppercase tracking-[0.3em] mb-4"
          >
            Reach Out
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-brand-text"
          >
            Contact Us
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex flex-col items-center text-center p-8 bg-brand-bg-secondary rounded-sm border border-brand-text/5 hover:border-brand-accent/30 transition-colors"
          >
            <div className="w-16 h-16 bg-brand-accent/10 rounded-full flex items-center justify-center mb-6 text-brand-accent">
              <Phone size={28} />
            </div>
            <h4 className="text-xl font-display font-bold mb-2 text-brand-text">Phone</h4>
            <p className="text-brand-text-muted font-mono text-sm">+94 77 123 4567</p>
            <p className="text-brand-text-muted font-mono text-sm">+94 11 234 5678</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center text-center p-8 bg-brand-bg-secondary rounded-sm border border-brand-text/5 hover:border-brand-accent/30 transition-colors"
          >
            <div className="w-16 h-16 bg-brand-accent/10 rounded-full flex items-center justify-center mb-6 text-brand-accent">
              <Mail size={28} />
            </div>
            <h4 className="text-xl font-display font-bold mb-2 text-brand-text">Email</h4>
            <p className="text-brand-text-muted font-mono text-sm">info@raccoonentertainment.com</p>
            <p className="text-brand-text-muted font-mono text-sm">bookings@raccoonentertainment.com</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col items-center text-center p-8 bg-brand-bg-secondary rounded-sm border border-brand-text/5 hover:border-brand-accent/30 transition-colors"
          >
            <div className="w-16 h-16 bg-brand-accent/10 rounded-full flex items-center justify-center mb-6 text-brand-accent">
              <MapPin size={28} />
            </div>
            <h4 className="text-xl font-display font-bold mb-2 text-brand-text">Location</h4>
            <p className="text-brand-text-muted font-mono text-sm">123 Music Avenue</p>
            <p className="text-brand-text-muted font-mono text-sm">Colombo 07, Sri Lanka</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
