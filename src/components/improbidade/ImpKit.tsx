'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const included = [
  'Acesso aos 2 dias de seminário presencial',
  'Kit do participante com apostila física e pasta personalizada',
  'Coffee break em todos os dias do evento',
  'Palestrantes de referência nacional do TCU e TCE/MG',
  'Certificado de participação (frequência mínima de 75%)',
  'Carga horária de 12 horas',
];

export default function ImpKit() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.kit-text > *', {
        scrollTrigger: { trigger: '.kit-text', start: 'top 80%', once: true },
        y: 40, opacity: 0, duration: 0.6, stagger: 0.1,
      });
      gsap.from('.kit-check', {
        scrollTrigger: { trigger: '.kit-checks', start: 'top 80%', once: true },
        x: -30, opacity: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out',
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden">
      {/* Gradient transition from previous section */}
      <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-[#050505] to-transparent z-20 pointer-events-none" />

      <div className="relative min-h-[500px] md:min-h-[600px]" style={{ background: 'radial-gradient(circle at 80% 20%, rgba(108,178,4,0.12) 0%, transparent 55%), radial-gradient(circle at 15% 80%, rgba(108,178,4,0.08) 0%, transparent 50%), #070a04' }}>
        {/* Product image overlaid on the right */}
        <div className="absolute right-[2%] bottom-0 hidden lg:flex items-end justify-end z-10 pointer-events-none w-[min(43vw,720px)]">
          <Image
            src="/mochilaazul.png"
            alt="Kit do Participante — Mochila Plenum"
            width={750}
            height={600}
            className="w-full h-auto object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.4)]"
          />
        </div>

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-center pt-16 pb-20 md:pt-20 md:pb-24 px-6 md:px-12">
          <div className="max-w-[1100px] mx-auto w-full">
            <div className="kit-text max-w-[480px]">
              {/* Title */}
              <h2 className="text-4xl sm:text-5xl md:text-[72px] font-bold tracking-tight leading-[1.05] bg-gradient-to-b from-white via-white/90 to-white/55 bg-clip-text text-transparent mb-4">
                Garanta a sua vaga
              </h2>

              {/* Subtitle */}
              <p className="text-white/60 text-base md:text-lg leading-relaxed mb-10">
                Invista na sua capacitação com acesso completo aos dias de imersão e material de apoio exclusivo.
              </p>

              {/* Label */}
              <span className="inline-block px-4 py-1.5 rounded-full bg-lime-500/10 border border-lime-500/20 text-lime-400 text-xs font-bold tracking-widest mb-5">
                O que está incluso
              </span>

              {/* Items */}
              <div className="kit-checks flex flex-col gap-3.5 mb-8">
                {included.map((item) => (
                  <div key={item} className="kit-check flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-lime-400 shrink-0 mt-0.5" />
                    <span className="text-white/80 text-base md:text-lg leading-relaxed">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <a
                href="#investimento"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-black font-semibold text-base transition-all duration-300 shadow-[0_0_30px_rgba(140,212,32,0.3)] hover:shadow-[0_0_40px_rgba(140,212,32,0.5)]"
                style={{ background: '#8bd420' }}
              >
                Ver Investimento
              </a>

              {/* Mobile product image — breaks out of section padding to appear larger */}
              <div className="lg:hidden mt-10 -mx-6 flex justify-center">
                <Image
                  src="/mochilaazul.png"
                  alt="Kit do Participante — Mochila Plenum"
                  width={500}
                  height={375}
                  className="w-full max-w-[480px] object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.4)]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
