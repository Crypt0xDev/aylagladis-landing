import { useEffect, lazy, Suspense } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ThemeProvider, LanguageProvider } from './contexts';
import Navigation from './components/Navigation';
import { WhatsAppButton } from './components/WhatsAppButton';
import Hero from './sections/Hero';
import './App.css';

// Lazy load sections for better initial load performance
const About = lazy(() => import('./sections/About'));
const Menu = lazy(() => import('./sections/Menu'));
const Drinks = lazy(() => import('./sections/Drinks'));
const Gallery = lazy(() => import('./sections/Gallery'));
const Promotions = lazy(() => import('./sections/Promotions'));
const Location = lazy(() => import('./sections/Location'));
const Contact = lazy(() => import('./sections/Contact'));
const Footer = lazy(() => import('./sections/Footer'));

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Loading fallback component
const SectionLoader = () => (
  <div className="flex items-center justify-center min-h-[50vh]" role="status" aria-live="polite">
    <div className="w-12 h-12 border-4 rounded-full border-primary border-t-transparent animate-spin" aria-hidden="true"></div>
    <span className="sr-only">Cargando sección...</span>
  </div>
);

function AppContent() {
  useEffect(() => {
    // Smooth scroll configuration
    ScrollTrigger.defaults({
      toggleActions: 'play none none none',
    });

    // Refresh ScrollTrigger on load and resize
    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', handleResize);
    ScrollTrigger.refresh();

    return () => {
      window.removeEventListener('resize', handleResize);
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-background transition-colors duration-300">
      <Navigation />
      
      <main id="main-content" className="w-full max-w-full overflow-x-hidden" role="main">
        {/* Hero is loaded immediately as it's above the fold */}
        <Hero />
        
        {/* Lazy load other sections */}
        <Suspense fallback={<SectionLoader />}>
          <About />
          <Menu />
          <Drinks />
          <Gallery />
          <Promotions />
          <Location />
          <Contact />
        </Suspense>
      </main>
      
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
      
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
