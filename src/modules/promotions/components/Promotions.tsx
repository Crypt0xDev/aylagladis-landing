import { useLanguage } from '@/core/contexts';
import { promotions } from '@/modules/contact/data';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AlertCircle, Calendar, Tag } from 'lucide-react';
import { useEffect, useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

const Promotions = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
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

      // Cards animation
      const cardsTrigger = ScrollTrigger.create({
        trigger: cardsRef.current,
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(
            cardsRef.current?.children || [],
            { y: 60, opacity: 0, scale: 0.95 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.6,
              stagger: 0.15,
              ease: 'power3.out',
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

  const activePromotions = promotions.filter((promo) => promo.isActive);

  return (
    <section
      ref={sectionRef}
      id="promociones"
      className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-yellow-50 to-orange-50 dark:from-yellow-950/20 dark:to-orange-950/20 w-full max-w-full overflow-x-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headingRef} className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 bg-yellow-400 text-yellow-900 px-4 py-2 rounded-full mb-4 font-semibold">
            <Tag className="w-4 h-4" />
            {t('promotions.subtitle').toUpperCase()}
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-orange-800 dark:text-orange-300 mb-4">
            {t('promotions.title')}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('promotions.description')}
          </p>
        </div>

        <div
          ref={cardsRef}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {activePromotions.map((promo) => (
            <div
              key={promo.id}
              className="bg-card rounded-2xl shadow-xl overflow-hidden border-2 border-yellow-400 hover:border-yellow-500 transition-all duration-300 hover:-translate-y-2"
            >
              {/* Header with discount badge */}
              <div className="relative bg-gradient-to-r from-yellow-400 to-orange-400 p-6">
                {promo.discount && (
                  <div className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-full font-bold text-lg shadow-lg rotate-12">
                    -{promo.discount}
                  </div>
                )}
                <Tag className="w-8 h-8 text-yellow-900 mb-2" />
                <h3 className="font-display text-2xl text-yellow-900">
                  {promo.title[language]}
                </h3>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-muted-foreground mb-4 min-h-[60px]">
                  {promo.description[language]}
                </p>

                {/* Valid until */}
                {promo.validUntil && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground border-t pt-4">
                    <Calendar className="w-4 h-4" />
                    <span>
                      {t('promotions.validUntil')}:{' '}
                      {new Date(promo.validUntil).toLocaleDateString(language)}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Notice */}
        <div className="mt-12 bg-amber-100 dark:bg-amber-900/20 border border-amber-300 dark:border-amber-700 rounded-xl p-6 flex items-start gap-4">
          <AlertCircle className="w-6 h-6 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-1" />
          <div>
            <p className="text-amber-800 dark:text-amber-200 font-semibold mb-1">
              {language === 'es'
                ? 'Términos y Condiciones'
                : 'Terms and Conditions'}
            </p>
            <p className="text-amber-700 dark:text-amber-300 text-sm">
              {language === 'es'
                ? 'Las promociones no son acumulables con otros descuentos. Sujeto a disponibilidad. Consulta los detalles en el restaurante.'
                : 'Promotions cannot be combined with other discounts. Subject to availability. Check details at the restaurant.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Promotions;
