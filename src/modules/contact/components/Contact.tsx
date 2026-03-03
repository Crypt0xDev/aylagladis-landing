import { useLanguage } from '@/core/contexts';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Clock, MessageCircle, Phone } from 'lucide-react';
import { useEffect, useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const whatsappRef = useRef<HTMLDivElement>(null);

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

      // WhatsApp card animation
      const whatsappTrigger = ScrollTrigger.create({
        trigger: whatsappRef.current,
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(
            whatsappRef.current,
            { scale: 0.8, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.8,
              ease: 'elastic.out(1, 0.6)',
            },
          );
        },
        once: true,
      });
      triggers.push(whatsappTrigger);

      // Info animation
      const infoTrigger = ScrollTrigger.create({
        trigger: infoRef.current,
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(
            infoRef.current?.children || [],
            { x: 50, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.15,
              ease: 'power3.out',
            },
          );
        },
        once: true,
      });
      triggers.push(infoTrigger);
    }, sectionRef);

    return () => {
      triggers.forEach((trigger) => trigger.kill());
      ctx.revert();
    };
  }, []);

  const contactInfo = [
    {
      icon: Clock,
      title: t('contact.schedule'),
      content: t('contact.orderTime'),
      subtext: t('contact.orderTimeSunday'),
      color: 'text-blue-500',
      bgColor: 'bg-blue-50 dark:bg-blue-900/30',
    },
    {
      icon: Phone,
      title: t('contact.phoneTitle'),
      content: t('contact.phoneNumber'),
      subtext: t('contact.onlyAdvance'),
      color: 'text-green-primary',
      bgColor: 'bg-green-50 dark:bg-green-900/30',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="contacto"
      className="relative w-full max-w-full py-12 sm:py-16 md:py-20 bg-background overflow-x-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-48 sm:w-72 md:w-96 h-48 sm:h-72 md:h-96 bg-primary/20 dark:bg-primary/10 rounded-full opacity-30 translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-32 sm:w-48 md:w-64 h-32 sm:h-48 md:h-64 bg-secondary/20 dark:bg-secondary/10 rounded-full opacity-40 -translate-x-1/3 translate-y-1/3" />

      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 relative z-10">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-8 sm:mb-12 opacity-0">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-green-dark dark:text-green-300 mb-3 sm:mb-4">
            {t('contact.title')}
          </h2>
          <div className="w-20 sm:w-24 md:w-32 h-1 bg-red-brand mx-auto rounded-full mb-3 sm:mb-4" />
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
            {t('contact.description')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-start">
          {/* WhatsApp CTA */}
          <div
            ref={whatsappRef}
            className="bg-gradient-to-br from-primary via-primary to-green-700 dark:from-primary dark:via-primary dark:to-green-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 text-white text-center shadow-xl opacity-0"
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <MessageCircle className="w-8 h-8 sm:w-10 sm:h-10" />
            </div>
            <h3 className="font-display text-2xl sm:text-3xl md:text-4xl mb-2 sm:mb-3">
              {t('contact.whatsapp')}
            </h3>
            <p className="text-sm sm:text-base md:text-lg text-green-100 dark:text-green-200 mb-4 sm:mb-6">
              {t('contact.description')}
            </p>
            <a
              href="https://wa.me/51920125552?text=Hola%20Ay!%20la%20Gladis,%20quiero%20hacer%20un%20pedido"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-white text-green-600 dark:text-green-700 rounded-full font-display text-base sm:text-lg md:text-xl hover:bg-green-50 transition-colors duration-300 shadow-lg"
            >
              <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
              {t('contact.whatsapp')}
            </a>
            <p className="mt-4 sm:mt-6 text-xs sm:text-sm text-green-100 dark:text-green-200">
              {t('contact.fastResponse')}
            </p>
          </div>

          {/* Contact Info */}
          <div ref={infoRef} className="space-y-4 sm:space-y-6">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="flex items-start gap-3 sm:gap-4 bg-card rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-card hover:shadow-card-hover transition-shadow duration-300 opacity-0"
              >
                <div
                  className={`p-2.5 sm:p-4 rounded-lg sm:rounded-xl ${info.bgColor}`}
                >
                  <info.icon
                    className={`w-5 h-5 sm:w-6 sm:h-6 ${info.color}`}
                  />
                </div>
                <div>
                  <h4 className="font-display text-lg sm:text-xl text-green-dark dark:text-green-300 mb-0.5 sm:mb-1">
                    {info.title}
                  </h4>
                  <p className="text-sm sm:text-base text-foreground font-medium">
                    {info.content}
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {info.subtext}
                  </p>
                </div>
              </div>
            ))}

            {/* Delivery note */}
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border-2 border-yellow-200 dark:border-yellow-800 rounded-xl sm:rounded-2xl p-4 sm:p-6">
              <p className="text-sm sm:text-base text-yellow-800 dark:text-yellow-200 text-center">
                {t('contact.deliveryNote')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
