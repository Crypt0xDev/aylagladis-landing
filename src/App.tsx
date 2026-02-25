import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ThemeProvider, LanguageProvider } from './contexts';
import Navigation from './components/Navigation';
import { WhatsAppButton } from './components/WhatsAppButton';
import Hero from './sections/Hero';
import About from './sections/About';
import Menu from './sections/Menu';
import Drinks from './sections/Drinks';
import Gallery from './sections/Gallery';
import Promotions from './sections/Promotions';
import Location from './sections/Location';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import './App.css';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

function AppContent() {
  useEffect(() => {
    // Smooth scroll configuration
    ScrollTrigger.defaults({
      toggleActions: 'play none none none',
    });

    // Refresh ScrollTrigger on load
    ScrollTrigger.refresh();

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Menu />
        <Drinks />
        <Gallery />
        <Promotions />
        <Location />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton fixed />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
