import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const categories = ["All", "Previous Work", "Band Members"];

const images = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1470229722913-7c090b332da8?q=80&w=2070&auto=format&fit=crop",
    alt: "Live concert crowd",
    category: "Previous Work",
    className: "col-span-1 md:col-span-2 row-span-2"
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1974&auto=format&fit=crop",
    alt: "Guitarist on stage",
    category: "Band Members",
    className: "col-span-1 row-span-1"
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1598387993441-a364f854c3e1?q=80&w=2076&auto=format&fit=crop",
    alt: "Synthesizer setup",
    category: "Previous Work",
    className: "col-span-1 row-span-1"
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?q=80&w=2070&auto=format&fit=crop",
    alt: "Singer performing",
    category: "Band Members",
    className: "col-span-1 md:col-span-2 row-span-1"
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=2064&auto=format&fit=crop",
    alt: "Drummer in action",
    category: "Band Members",
    className: "col-span-1 row-span-2"
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=2070&auto=format&fit=crop",
    alt: "Concert lights",
    category: "Previous Work",
    className: "col-span-1 row-span-1"
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1501612780327-45045538702b?q=80&w=2070&auto=format&fit=crop",
    alt: "Band silhouette",
    category: "Previous Work",
    className: "col-span-1 row-span-1"
  }
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredImages = images.filter(img => 
    activeCategory === "All" ? true : img.category === activeCategory
  );

  return (
    <section id="gallery" className="py-24 md:py-32 bg-brand-dark transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-mono text-brand-accent uppercase tracking-[0.3em] mb-4"
          >
            Visuals
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-8 text-brand-text"
          >
            Gallery Folders
          </motion.h3>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full font-mono text-sm uppercase tracking-widest transition-all duration-300 ${
                  activeCategory === category 
                    ? 'bg-brand-accent text-white shadow-[0_0_15px_var(--accent-glow)]' 
                    : 'bg-transparent border border-brand-text/20 text-brand-text-muted hover:border-brand-accent hover:text-brand-text'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[250px]">
          <AnimatePresence>
            {filteredImages.map((img) => (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
                className={`relative overflow-hidden group rounded-sm ${activeCategory === 'All' ? img.className : 'col-span-1 row-span-1'}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-mono text-sm uppercase tracking-widest border border-white/50 px-4 py-2 backdrop-blur-sm">
                    {img.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
