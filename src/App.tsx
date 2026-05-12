import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Members from './components/Members';
import News from './components/News';
import AwesomeMoments from './components/AwesomeMoments';
import Gallery from './components/Gallery';
import Booking from './components/Booking';
import FanClub from './components/FanClub';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import SpinningLogo from './components/SpinningLogo';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-dark text-brand-text selection:bg-brand-accent selection:text-white transition-colors duration-300">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Members />
        <News />
        <AwesomeMoments />
        <Gallery />
        <Booking />
        <FanClub />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <SpinningLogo />
    </div>
  );
}
