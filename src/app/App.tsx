import { Hero } from '@/modules/home';
import { WhatsAppButton } from '@/shared/components';
import { Navigation } from '@/shared/layout';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { lazy, memo, Suspense, useEffect } from 'react';
import './App.css';
import { AppProviders } from './providers';

// Lazy load sections for better initial load performance
const About = lazy(() =>
  import('@/modules/about').then((module) => ({ default: module.About })),
);
const Menu = lazy(() =>
  import('@/modules/menu').then((module) => ({ default: module.Menu })),
);
const Drinks = lazy(() =>
  import('@/modules/menu').then((module) => ({ default: module.Drinks })),
);
const Gallery = lazy(() =>
  import('@/modules/gallery').then((module) => ({ default: module.Gallery })),
);
const Promotions = lazy(() =>
  import('@/modules/promotions').then((module) => ({
    default: module.Promotions,
  })),
);
const Location = lazy(() =>
  import('@/modules/contact').then((module) => ({ default: module.Location })),
);
const Contact = lazy(() =>
  import('@/modules/contact').then((module) => ({ default: module.Contact })),
);
const Footer = lazy(() =>
  import('@/shared/layout').then((module) => ({ default: module.Footer })),
);

gsap.registerPlugin(ScrollTrigger);

const SectionLoader = memo(() => (
  <div
    className="flex items-center justify-center min-h-[50vh]"
    role="status"
    aria-live="polite"
  >
    <div
      className="w-12 h-12 border-4 rounded-full border-primary border-t-transparent animate-spin"
      aria-hidden="true"
    ></div>
    <span className="sr-only">Cargando sección...</span>
  </div>
));
SectionLoader.displayName = 'SectionLoader';

const AppContent = memo(() => {
  useEffect(() => {
    ScrollTrigger.defaults({
      toggleActions: 'play none none none',
    });

    // Refresh ScrollTrigger on load and resize
    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', handleResize);
    ScrollTrigger.refresh();

    return () => {
      window.removeEventListener('resize', handleResize);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-background transition-colors duration-300">
      <Navigation />

      <main
        id="main-content"
        className="w-full max-w-full overflow-x-hidden"
        role="main"
      >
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
});
AppContent.displayName = 'AppContent';

function App() {
  return (
    <AppProviders>
      <AppContent />
    </AppProviders>
  );
}

export default App;
