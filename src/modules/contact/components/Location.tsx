import { useLanguage } from '@/core/contexts';
import { businessHours, contactInfo } from '@/modules/contact/data';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { useEffect, useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

const Location = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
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

      // Map animation
      const mapTrigger = ScrollTrigger.create({
        trigger: mapRef.current,
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(
            mapRef.current,
            { x: -100, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
          );
        },
        once: true,
      });
      triggers.push(mapTrigger);

      // Info animation
      const infoTrigger = ScrollTrigger.create({
        trigger: infoRef.current,
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(
            infoRef.current,
            { x: 100, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.2 },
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

  return (
    <section
      ref={sectionRef}
      id="ubicacion"
      className="py-16 sm:py-20 lg:py-24 bg-muted/30 w-full max-w-full overflow-x-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headingRef} className="text-center mb-12 sm:mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-green-dark dark:text-green-300 mb-4">
            {t('location.title')}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('location.description')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Map */}
          <div
            ref={mapRef}
            className="rounded-2xl overflow-hidden shadow-xl h-[400px] md:h-[500px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.7627894447437!2d-76.36989678455825!3d-6.496899995343837!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMjknNDguOCJTIDc2wrAyMicwNC44Ilc!5e0!3m2!1ses!2spe!4v1234567890123"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación del restaurante"
            ></iframe>
          </div>

          {/* Info */}
          <div ref={infoRef} className="space-y-6">
            {/* Address */}
            <div className="bg-card rounded-xl p-6 shadow-lg border border-border">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-green-primary/10 rounded-lg">
                  <MapPin className="w-6 h-6 text-green-primary" />
                </div>
                <div>
                  <h3 className="font-display text-xl mb-2">
                    {t('location.address')}
                  </h3>
                  <p className="text-muted-foreground">
                    {contactInfo.address[language]}
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-card rounded-xl p-6 shadow-lg border border-border">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-green-primary/10 rounded-lg">
                  <Clock className="w-6 h-6 text-green-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-xl mb-4">
                    {t('location.hours')}
                  </h3>
                  <div className="space-y-2">
                    {businessHours.map((schedule, index) => (
                      <div
                        key={index}
                        className="flex justify-between items-center"
                      >
                        <span className="text-muted-foreground">
                          {schedule.day[language]}
                        </span>
                        <span className="font-semibold">{schedule.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="bg-card rounded-xl p-6 shadow-lg border border-border">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-green-primary/10 rounded-lg">
                    <Phone className="w-6 h-6 text-green-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg">
                      {t('location.phone')}
                    </h3>
                    <a
                      href={`tel:${contactInfo.phone}`}
                      className="text-muted-foreground hover:text-green-primary transition-colors"
                    >
                      {contactInfo.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-green-primary/10 rounded-lg">
                    <Mail className="w-6 h-6 text-green-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg">
                      {t('location.email')}
                    </h3>
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="text-muted-foreground hover:text-green-primary transition-colors"
                    >
                      {contactInfo.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
