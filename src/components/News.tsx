import { motion } from 'motion/react';
import { Bell, Calendar, ChevronRight, Newspaper } from 'lucide-react';

const newsItems = [
  {
    id: 1,
    date: "April 1st",
    title: "Guest Appearance: Geeth Kahandugodage",
    excerpt: 'Drummer Geeth Kahandugodage will be appearing as a guest drummer in the song "[Song Name]" by [Top Artist]. The single will be released on the 1st of April. Check back here for the exclusive video release and behind-the-scenes shots!',
    type: "Announcement",
    icon: Bell
  }
];

export default function News() {
  return (
    <section id="news" className="py-24 md:py-32 bg-brand-dark border-t border-brand-text/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-mono text-brand-accent uppercase tracking-[0.3em] mb-4"
          >
            Stay Updated
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-brand-text"
          >
            Future Content & News
          </motion.h3>
        </div>

        <div className="max-w-3xl mx-auto">
          {newsItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-brand-bg-secondary border border-brand-text/10 p-8 md:p-12 rounded-sm hover:border-brand-accent/50 transition-all group flex flex-col h-full relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/5 rounded-full blur-[80px] pointer-events-none"></div>
              <div className="flex items-center justify-between mb-8 relative z-10">
                <span className="text-xs font-mono text-brand-accent uppercase tracking-widest bg-brand-accent/10 px-4 py-2 rounded-full">
                  {item.type}
                </span>
                <item.icon size={28} className="text-brand-text-muted group-hover:text-brand-accent transition-colors" />
              </div>
              <h4 className="text-3xl md:text-4xl font-display font-bold text-brand-text mb-6 relative z-10 leading-tight">{item.title}</h4>
              <p className="text-brand-text-muted text-lg mb-10 relative z-10 leading-relaxed">{item.excerpt}</p>
              <div className="flex items-center justify-between mt-auto pt-8 border-t border-brand-text/5 relative z-10">
                <span className="text-sm font-mono text-brand-text-muted">{item.date}</span>
                <button className="text-brand-accent flex items-center font-mono uppercase tracking-widest hover:text-brand-text transition-colors">
                  Read More <ChevronRight size={20} className="ml-2" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
