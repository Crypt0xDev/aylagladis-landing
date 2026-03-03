import { useLanguage } from '@/core/contexts';
import { drinkItems } from '@/modules/menu/data';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Droplets, Snowflake } from 'lucide-react';
import { useEffect, useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

const Drinks = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const { t, language } = useLanguage();

  useEffect(() => {
    const triggers: ScrollTrigger[] = [];

    const ctx = gsap.context(() => {
      // Heading animation
      const headingTrigger = ScrollTrigger.create({
        trigger: headingRef.current,
        start: 'top 85%',
        onEnter: () => {
          gsap.fromTo(
            headingRef.current,
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
          );
        },
        once: true,
      });
      triggers.push(headingTrigger);

      // Cards liquid drop animation
      const cardsTrigger = ScrollTrigger.create({
        trigger: gridRef.current,
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(
            gridRef.current?.children || [],
            { y: -100, scale: 0.5, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.8,
              stagger: 0.1,
              ease: 'elastic.out(1, 0.6)',
            },
          );
        },
        once: true,
      });
      triggers.push(cardsTrigger);
    }, sectionRef);

    return () => {
      triggers.forEach((trigger) => trigger.kill());
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="bebidas"
      className="relative w-full max-w-full py-12 sm:py-16 md:py-20 bg-gradient-to-b from-green-50 to-green-100 dark:from-green-950/30 dark:to-green-900/30 overflow-x-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 sm:top-20 left-5 sm:left-10 w-3 sm:w-4 h-3 sm:h-4 bg-blue-300 rounded-full opacity-40 animate-float" />
        <div className="absolute top-20 sm:top-40 right-10 sm:right-20 w-4 sm:w-6 h-4 sm:h-6 bg-blue-400 rounded-full opacity-30 animate-float-delayed" />
        <div className="absolute bottom-20 sm:bottom-32 left-1/4 w-2 sm:w-3 h-2 sm:h-3 bg-blue-300 rounded-full opacity-50 animate-float-slow" />
        <div className="absolute top-1/3 right-1/3 w-4 sm:w-5 h-4 sm:h-5 bg-blue-200 rounded-full opacity-40 animate-float" />
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 relative z-10">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-8 sm:mb-12 opacity-0">
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            <Droplets className="w-6 h-6 sm:w-8 sm:h-8 text-blue-500" />
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-green-dark dark:text-green-300">
              {t('drinks.title')}
            </h2>
            <Droplets className="w-6 h-6 sm:w-8 sm:h-8 text-blue-500" />
          </div>
          <div className="w-20 sm:w-24 md:w-32 h-1 bg-blue-500 mx-auto rounded-full mb-3 sm:mb-4" />
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
            {t('drinks.description')}
          </p>
        </div>

        {/* Drinks Grid - Responsive columns */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6"
        >
          {drinkItems.map((drink) => (
            <div
              key={drink.id}
              className="group bg-card rounded-2xl sm:rounded-3xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden border border-border"
            >
              {/* Image */}
              <div className="relative h-36 sm:h-44 md:h-48 overflow-hidden">
                <img
                  src={drink.image}
                  alt={drink.name[language]}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                {/* Cold indicator */}
                {drink.temperature === 'cold' && (
                  <div className="absolute top-2 sm:top-3 right-2 sm:right-3 bg-blue-500 text-white px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full flex items-center gap-0.5 sm:gap-1 text-xs font-semibold">
                    <Snowflake className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                    <span className="hidden sm:inline">
                      {language === 'es' ? 'Frío' : 'Cold'}
                    </span>
                  </div>
                )}

                {/* Price badge */}
                <div className="absolute bottom-2 sm:bottom-3 left-2 sm:left-3 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm px-2 sm:px-3 py-0.5 sm:py-1 rounded-full">
                  <span className="font-display text-sm sm:text-lg text-green-dark dark:text-green-300">
                    {drink.price}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-3 sm:p-4 md:p-5">
                <h3 className="font-display text-base sm:text-lg md:text-xl text-green-dark dark:text-green-300 mb-1 sm:mb-2">
                  {drink.name[language]}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-4 line-clamp-2">
                  {drink.description[language]}
                </p>
                <a
                  href={`https://wa.me/51987654321?text=${encodeURIComponent(`${t('contact.whatsapp')} - ${drink.name[language]}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-1.5 sm:py-2 bg-blue-500 text-white rounded-lg font-semibold text-xs sm:text-sm hover:bg-blue-600 transition-colors duration-300 flex items-center justify-center gap-1 sm:gap-2"
                >
                  <Droplets className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span>{language === 'es' ? 'Pedir' : 'Order'}</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Special offer banner */}
        <div className="mt-8 sm:mt-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 text-center text-white shadow-lg">
          <h3 className="font-display text-xl sm:text-2xl md:text-3xl mb-2">
            ¡Combo Especial!
          </h3>
          <p className="text-sm sm:text-base md:text-lg mb-3 sm:mb-4">
            Juane + Jugo de la Selva por solo{' '}
            <span className="font-bold text-yellow-300">S/ 20.00</span>
          </p>
          <a
            href="https://wa.me/51999999999?text=Hola,%20quiero%20el%20Combo%20Especial%20(Juane%20+%20Jugo)"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 sm:px-8 py-2 sm:py-3 bg-yellow-brand text-green-dark font-display text-base sm:text-lg rounded-full hover:bg-yellow-300 transition-colors duration-300 shadow-lg"
          >
            Pedir Combo
          </a>
        </div>
      </div>
    </section>
  );
};

export default Drinks;
