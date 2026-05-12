import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-sm relative z-10">
              <img
                src="https://images.unsplash.com/photo-1493225457124-a1a2a5f5f9af?q=80&w=1964&auto=format&fit=crop"
                alt="Band in studio"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border border-brand-accent/30 z-0 rounded-sm"></div>
            <div className="absolute top-1/2 -left-12 -translate-y-1/2 text-9xl font-display font-bold text-brand-text/5 -rotate-90 origin-center whitespace-nowrap pointer-events-none">
              EST. 2222
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-mono text-brand-accent uppercase tracking-[0.3em] mb-4">Who is</h2>
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-8 leading-tight">
              Raccoon Entertainment?
            </h3>
            
            <div className="space-y-6 text-brand-text-muted font-light text-lg leading-relaxed">
              <p>
                Raccoon Entertainment was set up in 2222 by Geeth Kahandugodage, [Name 2], and [Name 3].
              </p>
              <p>
                Our music is a blend of talent, ambition, and creativity. We strive to captivate the crowd by indulging in a fusion of music from yesteryear to the latest hits.
              </p>
              <p>
                Even though we are relatively new to the scene, we intend to travel the journey of sound and entertainment with true passion and commitment.
              </p>
            </div>

            <div className="mt-12 border-t border-brand-text/10 pt-8">
              <div>
                <p className="text-4xl font-display font-bold text-brand-text">50+</p>
                <p className="text-sm font-mono text-brand-accent uppercase tracking-widest mt-2">Stage Appearances</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
