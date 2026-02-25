import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { MapPin } from 'lucide-react';

const Hero = () => {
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
        { scale: 1, opacity: 1, duration: 1.2, ease: 'elastic.out(1, 0.5)', delay: 0.2 }
      );

      // Subtitle animation
      gsap.fromTo(
        subtitleRef.current,
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.5 }
      );

      // Banner animation
      gsap.fromTo(
        bannerRef.current,
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 0.8, ease: 'elastic.out(1, 0.5)', delay: 0.8 }
      );

      // Location animation
      gsap.fromTo(
        locationRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: 1 }
      );

      // Food images animation with stagger
      const images = [image1Ref.current, image2Ref.current, image3Ref.current, image4Ref.current];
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
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Mouse parallax effect - only on desktop
  useEffect(() => {
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (isTouchDevice) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const moveX = (clientX - centerX) / 50;
      const moveY = (clientY - centerY) / 50;

      const images = [image1Ref.current, image2Ref.current, image3Ref.current, image4Ref.current];
      images.forEach((img, i) => {
        if (img) {
          const factor = (i + 1) * 0.5;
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
      className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-primary via-primary to-green-700 dark:from-primary dark:via-primary dark:to-green-900"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20 dark:opacity-10">
        <img
          src="/assets/asset_1.png"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      {/* Tropical leaves decoration - hidden on small mobile */}
      <div className="absolute top-0 left-0 w-16 sm:w-24 md:w-32 opacity-80 hidden sm:block">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path
            d="M50 10 Q30 30 20 50 Q30 70 50 90 Q70 70 80 50 Q70 30 50 10"
            fill="currentColor"
            className="text-green-900 dark:text-green-300"
          />
        </svg>
      </div>
      <div className="absolute top-0 right-0 w-20 sm:w-32 md:w-40 opacity-80 hidden sm:block">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path
            d="M50 10 Q25 35 15 60 Q35 55 50 90 Q65 55 85 60 Q75 35 50 10"
            fill="currentColor"
            className="text-green-900 dark:text-green-300"
          />
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-3 sm:px-4 py-16 sm:py-20">
        {/* Title */}
        <h1
          ref={titleRef}
          className="font-display text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl text-white text-stroke text-shadow-lg tracking-wider text-center"
          style={{ WebkitTextStroke: '2px hsl(var(--green-dark))' }}
        >
          ANTOJITOS
        </h1>

        <h2
          ref={subtitleRef}
          className="font-display text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-yellow-brand dark:text-yellow-400 text-shadow-md mt-1 sm:mt-2 italic"
          style={{ textShadow: '3px 3px 6px rgba(0,0,0,0.5)' }}
        >
          Ay! la Gladis
        </h2>

        {/* Banner */}
        <div
          ref={bannerRef}
          className="mt-4 sm:mt-6 bg-red-accent px-4 sm:px-6 md:px-8 py-2 sm:py-3 rounded-full shadow-lg animate-pulse-scale origin-center"
        >
          <span className="font-display text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-white tracking-widest">
            SABOR SELVÁTICO
          </span>
        </div>

        {/* Location Badge */}
        <div
          ref={locationRef}
          className="mt-3 sm:mt-4 flex items-center gap-1.5 sm:gap-2 bg-white/20 backdrop-blur-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-full"
        >
          <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-brand" />
          <span className="text-white text-sm sm:text-base font-semibold">
            Tarapoto, Perú
          </span>
        </div>

        {/* Floating Food Images - Responsive positioning */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Juane - Left */}
          <div
            ref={image1Ref}
            className="absolute left-[2%] sm:left-[3%] md:left-[5%] top-[52%] sm:top-[50%] md:top-[55%] w-20 xs:w-24 sm:w-32 md:w-40 lg:w-48 xl:w-56 animate-float"
          >
            <img
              src="/assets/juane.jpg"
              alt="Juane"
              className="w-full h-auto rounded-xl sm:rounded-2xl shadow-food border-2 sm:border-4 border-white transform hover:scale-110 transition-transform duration-300 pointer-events-auto cursor-pointer"
            />
          </div>

          {/* Tacacho - Right Top */}
          <div
            ref={image2Ref}
            className="absolute right-[2%] sm:right-[3%] md:right-[5%] top-[48%] sm:top-[45%] md:top-[50%] w-16 xs:w-20 sm:w-28 md:w-36 lg:w-44 xl:w-52 animate-float-delayed"
          >
            <img
              src="/assets/tacacho.jpg"
              alt="Tacacho con Cecina"
              className="w-full h-auto rounded-xl sm:rounded-2xl shadow-food border-2 sm:border-4 border-white transform hover:scale-110 transition-transform duration-300 pointer-events-auto cursor-pointer"
            />
          </div>

          {/* Patarashca - Right Bottom */}
          <div
            ref={image3Ref}
            className="absolute right-[4%] sm:right-[6%] md:right-[8%] bottom-[12%] sm:bottom-[15%] md:bottom-[15%] w-14 xs:w-18 sm:w-24 md:w-32 lg:w-40 xl:w-48 animate-float-slow"
          >
            <img
              src="/assets/patarashca.jpg"
              alt="Patarashca"
              className="w-full h-auto rounded-xl sm:rounded-2xl shadow-food border-2 sm:border-4 border-white transform hover:scale-110 transition-transform duration-300 pointer-events-auto cursor-pointer"
            />
          </div>

          {/* Aguaje - Left Bottom */}
          <div
            ref={image4Ref}
            className="absolute left-[4%] sm:left-[5%] md:left-[8%] bottom-[8%] sm:bottom-[10%] md:bottom-[10%] w-12 xs:w-16 sm:w-20 md:w-28 lg:w-32 xl:w-40 animate-float"
          >
            <img
              src="/assets/aguaje.jpg"
              alt="Jugo de Aguaje"
              className="w-full h-auto rounded-xl sm:rounded-2xl shadow-food border-2 sm:border-4 border-white transform hover:scale-110 transition-transform duration-300 pointer-events-auto cursor-pointer"
            />
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg
            className="w-6 h-6 sm:w-8 sm:h-8 text-white"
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
