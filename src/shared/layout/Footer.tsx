import { useLanguage } from '@/core/contexts';
import {
  Facebook,
  Heart,
  Instagram,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { memo } from 'react';

const Footer = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Facebook,
      href: '#',
      label: 'Facebook',
      color: 'hover:bg-blue-600',
    },
    {
      icon: Instagram,
      href: '#',
      label: 'Instagram',
      color: 'hover:bg-pink-600',
    },
    {
      icon: MessageCircle,
      href: 'https://wa.me/51920125552',
      label: 'WhatsApp',
      color: 'hover:bg-green-600',
    },
  ];

  const quickLinks = [
    { label: t('nav.home'), href: '#' },
    { label: t('nav.about'), href: '#nosotros' },
    { label: t('nav.menu'), href: '#menu' },
    { label: t('nav.drinks'), href: '#bebidas' },
    { label: t('nav.contact'), href: '#contacto' },
  ];

  return (
    <footer className="relative w-full bg-green-dark dark:bg-green-950 text-white overflow-hidden">
      {/* Decorative top border */}
      <div className="h-1.5 sm:h-2 bg-gradient-to-r from-yellow-brand via-red-brand to-yellow-brand" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 md:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 md:gap-10">
          {/* Brand */}
          <div className="text-center sm:text-left">
            <h3 className="font-display text-2xl sm:text-3xl mb-1 sm:mb-2">
              ANTOJITOS
            </h3>
            <p className="text-yellow-brand text-lg sm:text-xl italic mb-3 sm:mb-4">
              Ay! la Gladis
            </p>
            <div className="flex items-center justify-center sm:justify-start gap-1.5 text-green-100 text-xs sm:text-sm mb-3">
              <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Tarapoto, San Martín, Perú</span>
            </div>
            <p className="text-green-100 text-xs sm:text-sm leading-relaxed">
              {t('footer.description')}
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h4 className="font-display text-lg sm:text-xl mb-3 sm:mb-4">
              {t('footer.quickLinks')}
            </h4>
            <nav className="flex flex-wrap justify-center gap-2 sm:gap-3">
              {quickLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 bg-green-primary/50 rounded-full text-xs sm:text-sm hover:bg-green-primary transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Social */}
          <div className="text-center sm:text-right">
            <h4 className="font-display text-lg sm:text-xl mb-3 sm:mb-4">
              {t('footer.followUs')}
            </h4>
            <div className="flex justify-center sm:justify-end gap-2 sm:gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target={social.label === 'WhatsApp' ? '_blank' : undefined}
                  rel={
                    social.label === 'WhatsApp'
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  aria-label={social.label}
                  className={`p-2 sm:p-3 bg-green-primary rounded-full transition-all duration-300 ${social.color}`}
                >
                  <social.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
              ))}
            </div>
            <p className="mt-3 sm:mt-4 text-green-100 text-xs sm:text-sm">
              ¡Síguenos para ver nuestros platos del día!
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="my-6 sm:my-8 border-t border-green-primary/50" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="text-green-100 text-xs sm:text-sm text-center sm:text-left">
            © {currentYear} Antojitos Ay! la Gladis. {t('footer.rights')}.
          </p>
          <p className="text-green-100 text-xs sm:text-sm flex items-center gap-1">
            {t('footer.madeWith')}{' '}
            <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-red-brand fill-red-brand" />{' '}
            {t('footer.by')} Tarapoto
          </p>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-32 sm:w-48 md:w-64 h-32 sm:h-48 md:h-64 bg-green-primary/10 rounded-full -translate-x-1/2 translate-y-1/2" />
      <div className="absolute top-0 right-0 w-24 sm:w-36 md:w-48 h-24 sm:h-36 md:h-48 bg-yellow-brand/5 rounded-full translate-x-1/2 -translate-y-1/2" />
    </footer>
  );
};

export default memo(Footer);
