import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useLanguage } from '@/contexts';
import { menuItems } from '@/data';

gsap.registerPlugin(ScrollTrigger);

const Menu = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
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
            { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
          );
        },
        once: true,
      });
      triggers.push(headingTrigger);

      // Cards animation
      const cardsTrigger = ScrollTrigger.create({
        trigger: carouselRef.current,
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(
            carouselRef.current?.children || [],
            { y: 60, opacity: 0, scale: 0.9 },
            { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out' }
          );
        },
        once: true,
      });
      triggers.push(cardsTrigger);
    }, sectionRef);

    return () => {
      triggers.forEach(trigger => trigger.kill());
      ctx.revert();
    };
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? menuItems.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === menuItems.length - 1 ? 0 : prev + 1));
  };

  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true);
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    dragStartX.current = clientX;
  };

  const handleDragEnd = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return;
    setIsDragging(false);
    const clientX = 'changedTouches' in e ? e.changedTouches[0].clientX : e.clientX;
    const diff = dragStartX.current - clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      id="menu"
      className="relative w-full py-12 sm:py-16 md:py-20 bg-background overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-32 sm:w-48 md:w-64 h-32 sm:h-48 md:h-64 bg-primary/20 dark:bg-primary/10 rounded-full opacity-50 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-48 sm:w-72 md:w-96 h-48 sm:h-72 md:h-96 bg-secondary/20 dark:bg-secondary/10 rounded-full opacity-50 translate-x-1/3 translate-y-1/3" />

      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 relative z-10">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-8 sm:mb-12 opacity-0">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-green-dark dark:text-green-300 mb-3 sm:mb-4">
            {t('menu.title')}
          </h2>
          <div className="w-20 sm:w-24 md:w-32 h-1 bg-red-brand mx-auto rounded-full mb-3 sm:mb-4" />
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
            {t('menu.description')}
          </p>
        </div>

        {/* Carousel Navigation */}
        <div className="flex justify-center gap-3 sm:gap-4 mb-6 sm:mb-8">
          <button
            onClick={handlePrev}
            className="p-2 sm:p-3 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-300 shadow-lg"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
          <button
            onClick={handleNext}
            className="p-2 sm:p-3 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-300 shadow-lg"
            aria-label="Siguiente"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Carousel */}
        <div
          ref={carouselRef}
          className="relative overflow-hidden cursor-grab active:cursor-grabbing"
          onMouseDown={handleDragStart}
          onMouseUp={handleDragEnd}
          onMouseLeave={handleDragEnd}
          onTouchStart={handleDragStart}
          onTouchEnd={handleDragEnd}
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {menuItems.map((item) => (
              <div
                key={item.id}
                className="w-full flex-shrink-0 px-2 sm:px-4"
              >
                <div className="bg-card rounded-2xl sm:rounded-3xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden group max-w-sm sm:max-w-md mx-auto border border-border">
                  {/* Image */}
                  <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name[language]}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    {item.tag && (
                      <div className="absolute top-3 left-3 bg-red-brand text-white px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold">
                        {item.tag[language]}
                      </div>
                    )}
                    <div className="absolute bottom-3 right-3 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm px-2 sm:px-3 py-1 rounded-full flex items-center gap-1">
                      <Star className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-brand fill-yellow-brand" />
                      <span className="text-xs sm:text-sm font-semibold">{item.rating}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4 sm:p-6">
                    <div className="flex justify-between items-start mb-2 sm:mb-3">
                      <h3 className="font-display text-xl sm:text-2xl text-green-dark dark:text-green-300">
                        {item.name[language]}
                      </h3>
                      <span className="font-display text-xl sm:text-2xl text-red-brand">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4 line-clamp-2">
                      {item.description[language]}
                    </p>
                    <a 
                      href={`https://wa.me/51920125552?text=${encodeURIComponent(`${t('contact.whatsapp')} - ${item.name[language]}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 sm:py-3 bg-primary text-primary-foreground rounded-lg sm:rounded-xl font-semibold text-sm sm:text-base hover:bg-primary/90 transition-colors duration-300 text-center block"
                    >
                      {t('contact.whatsapp')}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots indicator */}
        <div className="flex justify-center gap-2 mt-6 sm:mt-8">
          {menuItems.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 sm:h-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-primary w-6 sm:w-8'
                  : 'bg-muted hover:bg-accent w-2 sm:w-3'
              }`}
              aria-label={`Ir a plato ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
