import { motion } from 'motion/react';
import { Image as ImageIcon } from 'lucide-react';

export default function AwesomeMoments() {
  // Placeholders for images
  const placeholders = [1, 2, 3, 4, 5, 6];

  return (
    <section id="moments" className="py-24 md:py-32 relative border-y border-brand-text/10 transition-colors duration-300">
      {/* Background abstract shape */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-accent/5 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm font-mono text-brand-accent uppercase tracking-[0.3em] mb-4"
            >
              Memories
            </motion.h2>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-brand-text"
            >
              Awesome Moments
            </motion.h3>
          </div>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            visible: { transition: { staggerChildren: 0.1 } },
            hidden: {}
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {placeholders.map((item) => (
            <motion.div
              key={item}
              variants={{
                hidden: { opacity: 0, y: 30, scale: 0.9 },
                visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 100 } }
              }}
              whileHover={{ scale: 1.05, rotate: 1 }}
              className="aspect-video bg-brand-bg-secondary border border-brand-text/10 rounded-sm flex items-center justify-center group hover:border-brand-accent/50 transition-colors shadow-lg"
            >
              <div className="flex flex-col items-center text-brand-text-muted group-hover:text-brand-accent transition-colors">
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <ImageIcon size={48} className="mb-4 opacity-50" />
                </motion.div>
                <span className="font-mono text-sm uppercase tracking-widest">Image Placeholder</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
