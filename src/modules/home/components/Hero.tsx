import { useLanguage } from '@/core/contexts';
import { gsap } from 'gsap';
import { MapPin } from 'lucide-react';
import { useEffect, useRef } from 'react';

const Hero = () => {
  const { t } = useLanguage();
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLHeadingElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const locationRef = useRef<HTMLDivElement>(null);
  const image1Ref = useRef<HTMLDivElement>(null);
  const image2Ref = useRef<HTMLDivElement>(null);
  const image3Ref = useRef<HTMLDivElement>(null);
  const image4Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.2,
          ease: 'elastic.out(1, 0.5)',
          delay: 0.2,
        },
      );

      // Subtitle animation
      gsap.fromTo(
        subtitleRef.current,
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.5 },
      );

      // Banner animation
      gsap.fromTo(
        bannerRef.current,
        { scaleX: 0, opacity: 0 },
        {
          scaleX: 1,
          opacity: 1,
          duration: 0.8,
          ease: 'elastic.out(1, 0.5)',
          delay: 0.8,
        },
      );

      // Location animation
      gsap.fromTo(
        locationRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: 1 },
      );

      // Food images animation with stagger
      const images = [
        image1Ref.current,
        image2Ref.current,
        image3Ref.current,
        image4Ref.current,
      ];
      gsap.fromTo(
        images,
        { scale: 0, rotation: -15, opacity: 0 },
        {
          scale: 1,
          rotation: 0,
          opacity: 1,
          duration: 1,
          ease: 'elastic.out(1, 0.5)',
          stagger: 0.15,
          delay: 0.6,
        },
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Mouse parallax effect - only on desktop (reduced movement to prevent overlaps)
  useEffect(() => {
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (isTouchDevice) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const moveX = (clientX - centerX) / 100; // Reducido de /50 a /100
      const moveY = (clientY - centerY) / 100; // Reducido de /50 a /100

      const images = [
        image1Ref.current,
        image2Ref.current,
        image3Ref.current,
        image4Ref.current,
      ];
      images.forEach((img, i) => {
        if (img) {
          const factor = (i + 1) * 0.3; // Reducido de 0.5 a 0.3
          gsap.to(img, {
            x: moveX * factor,
            y: moveY * factor,
            duration: 0.5,
            ease: 'power2.out',
          });
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative w-full min-h-screen overflow-hidden bg-gradient-to-b from-primary via-primary to-green-700 dark:from-primary dark:via-primary dark:to-green-900"
      aria-label="Sección principal del restaurante"
    >
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-20 dark:opacity-10"
        aria-hidden="true"
      >
        <img
          src="/assets/asset_1.png"
          alt=""
          className="object-cover w-full h-full"
          loading="lazy"
          decoding="async"
        />
      </div>

      {/* Tropical leaves decoration - hidden on small mobile */}
      <div
        className="absolute top-0 left-0 hidden w-16 sm:w-24 md:w-32 opacity-80 sm:block"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full"
          role="presentation"
        >
          <path
            d="M50 10 Q30 30 20 50 Q30 70 50 90 Q70 70 80 50 Q70 30 50 10"
            fill="currentColor"
            className="text-green-900 dark:text-green-300"
          />
        </svg>
      </div>
      <div
        className="absolute top-0 right-0 hidden w-20 sm:w-32 md:w-40 opacity-80 sm:block"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full"
          role="presentation"
        >
          <path
            d="M50 10 Q25 35 15 60 Q35 55 50 90 Q65 55 85 60 Q75 35 50 10"
            fill="currentColor"
            className="text-green-900 dark:text-green-300"
          />
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center max-w-full min-h-screen px-4 py-16 sm:px-6 sm:py-20">
        {/* Title */}
        <h1
          ref={titleRef}
          className="max-w-full px-2 text-3xl tracking-wider text-center text-white font-display xs:text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl text-stroke text-shadow-lg"
          style={{ WebkitTextStroke: '1px hsl(var(--green-dark))' }}
        >
          ANTOJITOS
        </h1>

        <h2
          ref={subtitleRef}
          className="max-w-full px-2 mt-1 text-xl italic font-display xs:text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-yellow-brand dark:text-yellow-400 text-shadow-md sm:mt-2"
          style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}
        >
          {t('hero.title')}
        </h2>

        {/* Banner */}
        <div
          ref={bannerRef}
          className="mt-3 sm:mt-6 bg-red-accent px-3 xs:px-4 sm:px-6 md:px-8 py-1.5 xs:py-2 sm:py-3 rounded-full shadow-lg animate-pulse-scale origin-center max-w-[85vw]"
        >
          <span className="text-xs tracking-wider text-white font-display xs:text-sm sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl sm:tracking-widest">
            {t('hero.subtitle').toUpperCase()}
          </span>
        </div>

        {/* Location Badge */}
        <div
          ref={locationRef}
          className="mt-2 sm:mt-4 flex items-center gap-1.5 sm:gap-2 bg-white/20 backdrop-blur-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-full"
        >
          <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-brand" />
          <span className="text-sm font-semibold text-white sm:text-base">
            Tarapoto, Perú
          </span>
        </div>

        {/* Floating Food Images - Optimized spacing for 1920x1080 and all resolutions */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          {/* Tacacho - Top Right (posición orgánica) */}
          <div
            ref={image2Ref}
            className="absolute right-[6%] sm:right-[8%] md:right-[10%] lg:right-[12%] xl:right-[14%] 2xl:right-[16%] top-[18%] sm:top-[17%] md:top-[16%] lg:top-[15%] xl:top-[14%] 2xl:top-[13%] w-28 sm:w-32 md:w-34 lg:w-36 xl:w-38 2xl:w-40 animate-float-delayed z-10"
          >
            <img
              src="/assets/tacacho.jpg"
              alt="Plato típico Tacacho con Cecina - Comida de la selva peruana"
              className="w-full h-auto transition-transform duration-300 transform border-2 border-white cursor-pointer pointer-events-auto rounded-xl sm:rounded-2xl shadow-food sm:border-4 hover:scale-110"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </div>

          {/* Juane - Left Side (posición intermedia espontánea) */}
          <div
            ref={image1Ref}
            className="absolute left-[3%] sm:left-[4%] md:left-[5%] lg:left-[6%] xl:left-[7%] 2xl:left-[8%] top-[68%] sm:top-[60%] md:top-[55%] lg:top-[52%] xl:top-[50%] 2xl:top-[48%] w-28 sm:w-32 md:w-34 lg:w-36 xl:w-38 2xl:w-40 animate-float z-10"
          >
            <img
              src="/assets/juane.jpg"
              alt="Juane tradicional de la selva peruana envuelto en hoja de bijao"
              className="w-full h-auto transition-transform duration-300 transform border-2 border-white cursor-pointer pointer-events-auto rounded-xl sm:rounded-2xl shadow-food sm:border-4 hover:scale-110"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </div>

          {/* Patarashca - Right Lower (posición asimétrica) */}
          <div
            ref={image3Ref}
            className="absolute right-[8%] sm:right-[10%] md:right-[12%] lg:right-[14%] xl:right-[16%] 2xl:right-[18%] bottom-[14%] sm:bottom-[15%] md:bottom-[16%] lg:bottom-[17%] xl:bottom-[18%] 2xl:bottom-[19%] w-28 sm:w-32 md:w-34 lg:w-36 xl:w-38 2xl:w-40 animate-float-slow z-10"
          >
            <img
              src="/assets/patarashca.jpg"
              alt="Patarashca de pescado amazónico a la parrilla"
              className="w-full h-auto transition-transform duration-300 transform border-2 border-white cursor-pointer pointer-events-auto rounded-xl sm:rounded-2xl shadow-food sm:border-4 hover:scale-110"
              loading="lazy"
              decoding="async"
            />
          </div>

          {/* Aguaje - Bottom Left (posición orgánica baja) */}
          <div
            ref={image4Ref}
            className="absolute left-[7%] sm:left-[9%] md:left-[11%] lg:left-[13%] xl:left-[15%] 2xl:left-[17%] bottom-[6%] sm:bottom-[7%] md:bottom-[8%] lg:bottom-[9%] xl:bottom-[10%] 2xl:bottom-[11%] w-28 sm:w-32 md:w-34 lg:w-36 xl:w-38 2xl:w-40 animate-float z-10"
          >
            <img
              src="/assets/aguaje.jpg"
              alt="Jugo natural de Aguaje - Fruta amazónica peruana"
              className="w-full h-auto transition-transform duration-300 transform border-2 border-white cursor-pointer pointer-events-auto rounded-xl sm:rounded-2xl shadow-food sm:border-4 hover:scale-110"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute transform -translate-x-1/2 bottom-4 sm:bottom-8 left-1/2 animate-bounce">
          <svg
            className="w-6 h-6 text-white sm:w-8 sm:h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;
