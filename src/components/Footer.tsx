import { Instagram, Twitter, Youtube, Music } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-dark py-12 border-t border-brand-text/10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
        
        <div className="text-center md:text-left">
          <a href="#" className="text-2xl font-display font-bold tracking-tighter text-brand-text">
            RACCOON<span className="text-brand-accent">ENT</span>
          </a>
          <p className="text-brand-text-muted text-sm mt-2">© {new Date().getFullYear()} Raccoon Entertainment. All rights reserved.</p>
        </div>

        <div className="flex items-center gap-6">
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-14 h-14 rounded-full bg-brand-bg-secondary border border-brand-text/10 flex items-center justify-center text-brand-text-muted hover:text-white hover:bg-brand-accent hover:border-brand-accent transition-all duration-300 hover:scale-110 shadow-lg">
            <Instagram size={28} />
            <span className="sr-only">Instagram</span>
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-14 h-14 rounded-full bg-brand-bg-secondary border border-brand-text/10 flex items-center justify-center text-brand-text-muted hover:text-white hover:bg-brand-accent hover:border-brand-accent transition-all duration-300 hover:scale-110 shadow-lg">
            <Twitter size={28} />
            <span className="sr-only">Twitter</span>
          </a>
          <a href="https://youtube.com" target="_blank" rel="noreferrer" className="w-14 h-14 rounded-full bg-brand-bg-secondary border border-brand-text/10 flex items-center justify-center text-brand-text-muted hover:text-white hover:bg-brand-accent hover:border-brand-accent transition-all duration-300 hover:scale-110 shadow-lg">
            <Youtube size={28} />
            <span className="sr-only">YouTube</span>
          </a>
          <a href="https://spotify.com" target="_blank" rel="noreferrer" className="w-14 h-14 rounded-full bg-brand-bg-secondary border border-brand-text/10 flex items-center justify-center text-brand-text-muted hover:text-white hover:bg-brand-accent hover:border-brand-accent transition-all duration-300 hover:scale-110 shadow-lg">
            <Music size={28} />
            <span className="sr-only">Spotify</span>
          </a>
        </div>

        <div className="text-center md:text-right">
          <p className="text-xs font-mono text-brand-text-muted uppercase tracking-widest mb-1">Management</p>
          <a href="mailto:mgmt@raccoonentertainment.com" className="text-brand-text-muted hover:text-brand-accent transition-colors text-sm">mgmt@raccoonentertainment.com</a>
        </div>

      </div>
    </footer>
  );
}
