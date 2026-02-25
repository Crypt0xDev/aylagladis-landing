import { useState, useEffect } from 'react';
import { Menu, X, Utensils } from 'lucide-react';
import { useLanguage } from '@/contexts';
import { ThemeToggle } from './ThemeToggle';
import { LanguageToggle } from './LanguageToggle';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: t('nav.home'), href: '#' },
    { label: t('nav.about'), href: '#nosotros' },
    { label: t('nav.menu'), href: '#menu' },
    { label: t('nav.drinks'), href: '#bebidas' },
    { label: t('nav.gallery'), href: '#galeria' },
    { label: t('nav.promotions'), href: '#promociones' },
    { label: t('nav.location'), href: '#ubicacion' },
    { label: t('nav.contact'), href: '#contacto' },
  ];

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg py-2 sm:py-3'
            : 'bg-transparent py-3 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-center gap-1.5 sm:gap-2">
              <div className={`p-1.5 sm:p-2 rounded-full transition-colors duration-300 ${
                isScrolled ? 'bg-green-primary' : 'bg-white/20'
              }`}>
                <Utensils className={`w-4 h-4 sm:w-5 sm:h-5 ${isScrolled ? 'text-white' : 'text-white'}`} />
              </div>
              <span className={`font-display text-base sm:text-xl transition-colors duration-300 ${
                isScrolled ? 'text-green-dark' : 'text-white'
              }`}>
                Ay! la Gladis
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-0.5">
              {navLinks.slice(0, 5).map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className={`px-3 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                    isScrolled
                      ? 'text-green-dark hover:bg-green-100 dark:text-green-300 dark:hover:bg-green-900/20'
                      : 'text-white hover:bg-white/20'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contacto"
                className={`ml-1 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  isScrolled
                    ? 'bg-green-primary text-white hover:bg-green-dark'
                    : 'bg-white text-green-dark hover:bg-yellow-brand'
                }`}
              >
                {t('nav.order')}
              </a>
              <div className={`ml-2 flex items-center gap-1 ${isScrolled ? '' : 'text-white'}`}>
                <ThemeToggle />
                <LanguageToggle />
              </div>
            </div>

            {/* Mobile + Tablet Controls */}
            <div className="flex lg:hidden items-center gap-2">
              <ThemeToggle />
              <LanguageToggle />
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`p-2 rounded-full transition-colors duration-300 ${
                  isScrolled ? 'bg-green-100 text-green-dark dark:bg-green-900/50 dark:text-green-300' : 'bg-white/20 text-white'
                }`}
                aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              >
                {isMobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Menu Panel */}
        <div
          className={`absolute top-0 right-0 w-64 sm:w-72 h-full bg-background shadow-2xl transition-transform duration-500 ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="p-4 sm:p-6 pt-16 sm:pt-20">
            <nav className="flex flex-col gap-1 sm:gap-2">
              {navLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="px-4 py-3 rounded-xl text-foreground font-semibold hover:bg-accent transition-colors duration-300 text-sm sm:text-base"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contacto"
                onClick={handleLinkClick}
                className="mt-3 sm:mt-4 px-4 py-3 rounded-xl bg-green-primary text-white font-semibold text-center hover:bg-green-dark transition-colors duration-300 text-sm sm:text-base"
              >
                {t('nav.order')}
              </a>
            </nav>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;
