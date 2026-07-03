'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const photos = [
  { src: '/obras/evento/evento-1935.jpg', alt: '1ª edição do Seminário de Obras e Serviços de Engenharia' },
  { src: '/obras/evento/evento-1928.jpg', alt: 'Participantes acompanhando as palestras' },
  { src: '/obras/evento/evento-1959.jpg', alt: 'Palestra técnica na 1ª edição' },
  { src: '/obras/evento/evento-2006.jpg', alt: 'Auditório da 1ª edição do seminário' },
  { src: '/obras/evento/palco.jpg', alt: 'Palestrante no palco do evento Plenum' },
];

export default function ImpGallery() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gallery-title', {
        scrollTrigger: { trigger: '.gallery-title', start: 'top 85%', once: true },
        y: 40, opacity: 0, duration: 0.7,
      });
      gsap.from('.gallery-photo', {
        scrollTrigger: { trigger: '.gallery-grid', start: 'top 80%', once: true },
        y: 40, opacity: 0, scale: 0.95, duration: 0.6, stagger: 0.1, ease: 'power3.out',
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-20 lg:py-28 bg-[#050505]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-lime-500/20 to-transparent" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="gallery-title text-center mb-12 lg:mb-16">
          <p className="text-lime-400 text-sm font-bold tracking-[0.3em] uppercase mb-4">
            A 1ª edição
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-[42px] font-light italic leading-snug"
            style={{
              background: 'linear-gradient(180deg, #ffffff 0%, #9ca3af 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Veja como foi o último encontro do<br />
            Seminário de Obras e Serviços de Engenharia.
          </h2>
        </div>

        {/* Photo Grid — 1 large left + 4 small right in 2x2 */}
        <div className="gallery-grid grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Left — large photo */}
          <div className="gallery-photo relative aspect-square rounded-2xl overflow-hidden border border-white/[0.08]">
            <Image
              src={photos[0].src}
              alt={photos[0].alt}
              fill
              className="object-cover"
            />
          </div>

          {/* Right — 2x2 grid */}
          <div className="grid grid-cols-2 gap-4">
            {photos.slice(1, 5).map((photo, i) => (
              <div
                key={i}
                className="gallery-photo relative aspect-square rounded-2xl overflow-hidden border border-white/[0.08]"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
