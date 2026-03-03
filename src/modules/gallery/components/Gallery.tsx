import { useLanguage } from '@/core/contexts';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

const Gallery = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  const galleryImages = [
    { id: 1, src: '/assets/juane.jpg', alt: 'Juane' },
    { id: 2, src: '/assets/tacacho.jpg', alt: 'Tacacho' },
    { id: 3, src: '/assets/inchicapi.jpg', alt: 'Inchicapi' },
    { id: 4, src: '/assets/patarashca.jpg', alt: 'Patarashca' },
    { id: 5, src: '/assets/chicharron.jpg', alt: 'Chicharrón' },
    { id: 6, src: '/assets/pollo_asado.jpg', alt: 'Pollo Asado' },
    { id: 7, src: '/assets/aguaje.jpg', alt: 'Aguaje' },
    { id: 8, src: '/assets/chicha_morada.jpg', alt: 'Chicha Morada' },
  ];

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

      // Grid animation
      const gridTrigger = ScrollTrigger.create({
        trigger: gridRef.current,
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(
            gridRef.current?.children || [],
            { y: 60, opacity: 0, scale: 0.9 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.6,
              stagger: 0.1,
              ease: 'power3.out',
            },
          );
        },
        once: true,
      });
      triggers.push(gridTrigger);
    }, sectionRef);

    return () => {
      triggers.forEach((trigger) => trigger.kill());
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="galeria"
      className="py-16 sm:py-20 lg:py-24 bg-background w-full max-w-full overflow-x-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headingRef} className="text-center mb-12 sm:mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-green-dark dark:text-green-300 mb-4">
            {t('gallery.title')}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('gallery.description')}
          </p>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className={`relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer ${
                index === 0 || index === 7 ? 'lg:col-span-2 lg:row-span-2' : ''
              }`}
              style={{
                aspectRatio: index === 0 || index === 7 ? '16/9' : '1/1',
              }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="font-display text-lg sm:text-xl">{image.alt}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
