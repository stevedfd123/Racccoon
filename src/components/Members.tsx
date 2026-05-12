import { motion } from 'motion/react';

const members = [
  {
    name: "Geeth Kahandugoda",
    role: "Drummer",
    image: "https://i.imgur.com/a6vQ1x6.jpeg",
    bio: "A rhythmic powerhouse driving the band's energy. Geeth brings years of experience and an unmistakable groove to every performance."
  },
  {
    name: "Ramesh Madusanka",
    role: "Percussion",
    image: "https://i.imgur.com/5vj0UNO.jpeg",
    bio: "Adding layers of rhythm and texture, Ramesh's percussion skills bring a unique flavor to the band's sound."
  },
  {
    name: "Vishwa Dilshan",
    role: "Bassist",
    image: "https://i.imgur.com/mZKREN8.jpeg",
    bio: "Holding down the low end with precision and style. Vishwa's basslines are the foundation of our groove."
  },
  {
    name: "Kalindu Chandrasena",
    role: "Vocalist",
    image: "https://i.imgur.com/yJlEWr2.jpeg",
    bio: "The voice that captivates the crowd. Kalindu delivers powerful and emotional performances every time."
  },
  {
    name: "Yasindu Dananjaya",
    role: "Keyboard",
    image: "https://images.unsplash.com/photo-1571266028243-3716f02d2d2e?q=80&w=2071&auto=format&fit=crop",
    bio: "The atmospheric layers and melodic hooks are waiting for the perfect maestro."
  },
  {
    name: "Don Randil Piumantha",
    role: "Lead",
    image: "https://i.imgur.com/YKHjguj.jpeg",
    bio: "Leading the charge with electrifying riffs and solos. Don Randil brings the fire to the stage."
  }
];

export default function Members() {
  return (
    <section id="members" className="py-24 md:py-32 bg-brand-dark transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-mono text-brand-accent uppercase tracking-[0.3em] mb-4"
          >
            The Collective
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-brand-text"
          >
            The Gaze
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {members.map((member, index) => (
            <motion.div
              key={member.role}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-sm bg-brand-bg-secondary border border-brand-text/5"
            >
              <div className="aspect-[3/4] overflow-hidden relative">
                <div className="absolute inset-0 bg-brand-accent/10 mix-blend-overlay z-10 pointer-events-none group-hover:opacity-0 transition-opacity duration-700"></div>
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 sepia-[.4] contrast-125 grayscale-[0.5] group-hover:sepia-0 group-hover:grayscale-0 group-hover:contrast-100"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="absolute bottom-0 left-0 w-full p-6 translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
                <h4 className="text-2xl font-display font-bold text-brand-text mb-1">{member.name}</h4>
                <p className="text-sm font-mono text-brand-accent uppercase tracking-wider mb-4">{member.role}</p>
                <p className="text-brand-text-muted text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  {member.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
