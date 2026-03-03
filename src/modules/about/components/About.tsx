import { useLanguage } from '@/core/contexts';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, Leaf, Users } from 'lucide-react';
import { useEffect, useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const triggers: ScrollTrigger[] = [];

    const ctx = gsap.context(() => {
      // Image reveal animation
      const imgTrigger = ScrollTrigger.create({
        trigger: imageRef.current,
        start: 'top 85%',
        onEnter: () => {
          gsap.fromTo(
            imageRef.current,
            { clipPath: 'circle(0% at 50% 50%)', opacity: 0 },
            {
              clipPath: 'circle(100% at 50% 50%)',
              opacity: 1,
              duration: 1.2,
              ease: 'power3.out',
            },
          );
        },
        once: true,
      });
      triggers.push(imgTrigger);

      // Heading animation
      const headingTrigger = ScrollTrigger.create({
        trigger: headingRef.current,
        start: 'top 85%',
        onEnter: () => {
          gsap.fromTo(
            headingRef.current,
            { x: -50, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
          );
        },
        once: true,
      });
      triggers.push(headingTrigger);

      // Text animation
      const textTrigger = ScrollTrigger.create({
        trigger: textRef.current,
        start: 'top 85%',
        onEnter: () => {
          gsap.fromTo(
            textRef.current,
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: 0.2 },
          );
        },
        once: true,
      });
      triggers.push(textTrigger);

      // Features animation
      const featuresTrigger = ScrollTrigger.create({
        trigger: featuresRef.current,
        start: 'top 85%',
        onEnter: () => {
          gsap.fromTo(
            featuresRef.current?.children || [],
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.15,
              ease: 'power3.out',
              delay: 0.3,
            },
          );
        },
        once: true,
      });
      triggers.push(featuresTrigger);
    }, sectionRef);

    return () => {
      triggers.forEach((trigger) => trigger.kill());
      ctx.revert();
    };
  }, []);

  const features = [
    {
      icon: Heart,
      titleKey: 'about.features.0.title',
      descriptionKey: 'about.features.0.description',
    },
    {
      icon: Leaf,
      titleKey: 'about.features.1.title',
      descriptionKey: 'about.features.1.description',
    },
    {
      icon: Users,
      titleKey: 'about.features.2.title',
      descriptionKey: 'about.features.2.description',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="nosotros"
      className="relative w-full max-w-full py-12 sm:py-16 md:py-20 bg-muted/50 overflow-x-hidden"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Image */}
          <div ref={imageRef} className="relative opacity-0 order-2 lg:order-1">
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl sm:shadow-2xl">
              <img
                src="/assets/inchicapi.jpg"
                alt="Comida típica de Tarapoto"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-green-primary/30 to-transparent" />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-yellow-brand rounded-full flex items-center justify-center shadow-lg">
              <span className="font-display text-green-dark text-center text-xs sm:text-sm leading-tight">
                Familia
                <br />
                Tarapotina
              </span>
            </div>
          </div>

          {/* Content */}
          <div
            ref={contentRef}
            className="space-y-4 sm:space-y-6 order-1 lg:order-2"
          >
            <h2
              ref={headingRef}
              className="font-display text-3xl sm:text-4xl md:text-5xl text-green-dark opacity-0 text-center lg:text-left"
            >
              {t('about.title')}
            </h2>

            <div className="w-20 sm:w-24 h-1 bg-red-brand rounded-full mx-auto lg:mx-0" />

            <p
              ref={textRef}
              className="text-base sm:text-lg text-foreground leading-relaxed opacity-0 text-center lg:text-left"
            >
              {t('about.description')}
            </p>

            <p className="text-base sm:text-lg text-foreground leading-relaxed text-center lg:text-left">
              {t('about.homeDelivery')}
            </p>

            <p className="text-lg sm:text-xl font-display text-primary italic text-center lg:text-left">
              "{t('about.motto')}"
            </p>

            {/* Features */}
            <div
              ref={featuresRef}
              className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-4 sm:pt-6"
            >
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center text-center p-3 sm:p-4 bg-card rounded-xl shadow-card hover:shadow-card-hover transition-shadow duration-300"
                >
                  <feature.icon className="w-8 h-8 sm:w-10 sm:h-10 text-red-brand mb-2 sm:mb-3" />
                  <h3 className="font-display text-base sm:text-lg text-green-dark dark:text-green-300 mb-1">
                    {t(feature.titleKey)}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {t(feature.descriptionKey)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
