'use client';

import { useEffect, useRef } from 'react';
import { MapPin, Phone, Building2, Video } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ImpLocation() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.loc-label', {
        scrollTrigger: { trigger: '.loc-label', start: 'top 85%', once: true },
        y: 20, opacity: 0, duration: 0.5,
      });
      gsap.from('.loc-title', {
        scrollTrigger: { trigger: '.loc-title', start: 'top 85%', once: true },
        y: 40, opacity: 0, duration: 0.8, ease: 'power3.out',
      });
      gsap.from('.loc-desc', {
        scrollTrigger: { trigger: '.loc-desc', start: 'top 85%', once: true },
        y: 30, opacity: 0, duration: 0.7,
      });
      gsap.from('.loc-card', {
        scrollTrigger: { trigger: '.loc-cards', start: 'top 80%', once: true },
        y: 30, opacity: 0, duration: 0.5, stagger: 0.12, ease: 'back.out(1.2)',
      });
      gsap.from('.loc-phone', {
        scrollTrigger: { trigger: '.loc-phones', start: 'top 85%', once: true },
        y: 20, opacity: 0, duration: 0.5, stagger: 0.1,
      });
      gsap.from('.loc-map', {
        scrollTrigger: { trigger: '.loc-map', start: 'top 85%', once: true },
        y: 60, opacity: 0, scale: 0.97, duration: 1, ease: 'power3.out',
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="local" className="relative py-24 lg:py-32" style={{ background: '#050505' }}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-lime-500/20 to-transparent" />
      <div className="absolute bottom-1/3 left-0 w-[500px] h-[500px] rounded-full bg-lime-600/4 blur-[150px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
          {/* Left — Info */}
          <div className="lg:w-1/2 space-y-8 order-2 lg:order-1">
            {/* Label */}
            <div className="loc-label flex items-center gap-2 tracking-[0.2em] text-base font-bold text-lime-400">
              <MapPin className="w-4 h-4" />
              <span>Localização</span>
            </div>

            {/* Title */}
            <h2 className="loc-title text-3xl sm:text-4xl lg:text-[72px] font-bold tracking-tight leading-none">
              <span className="bg-gradient-to-b from-white via-white/90 to-white/55 bg-clip-text text-transparent">
                Onde vai ser
              </span>
            </h2>

            {/* Description */}
            <p className="loc-desc text-white/40 text-base lg:text-lg leading-relaxed max-w-lg">
              Um espaço de excelência no centro de Belo Horizonte, preparado para receber os maiores especialistas do país com conforto, infraestrutura completa e acessibilidade.
            </p>

            {/* Cards */}
            <div className="loc-cards space-y-3">
              {/* Address */}
              <div className="loc-card flex items-start gap-4 p-5 rounded-2xl border border-transparent bg-transparent hover:border-lime-500/20 hover:bg-lime-500/[0.04] transition-all duration-300 group">
                <div className="flex-shrink-0 w-11 h-11 rounded-xl text-black flex items-center justify-center" style={{ background: '#6cb204' }}>
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-white mb-1">Associação Médica de Minas Gerais (AMMG)</h3>
                  <p className="text-white/40 leading-relaxed text-base">
                    Av. João Pinheiro, 161 — Centro<br />
                    Belo Horizonte / MG
                  </p>
                </div>
              </div>

              {/* Online */}
              <div className="loc-card flex items-start gap-4 p-5 rounded-2xl border border-transparent bg-transparent hover:border-lime-500/20 hover:bg-lime-500/[0.04] transition-all duration-300 group">
                <div className="flex-shrink-0 w-11 h-11 rounded-xl text-black flex items-center justify-center" style={{ background: '#6cb204' }}>
                  <Video className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-white mb-1">Presencial e Online ao Vivo</h3>
                  <p className="text-white/40 leading-relaxed text-base">
                    Participe presencialmente ou acompanhe a transmissão ao vivo pela plataforma do evento, com acesso à gravação por 30 dias.
                  </p>
                </div>
              </div>

              {/* Hotel */}
              <div className="loc-card flex items-start gap-4 p-5 rounded-2xl border border-transparent bg-transparent hover:border-lime-500/20 hover:bg-lime-500/[0.04] transition-all duration-300 group">
                <div className="flex-shrink-0 w-11 h-11 rounded-xl text-black flex items-center justify-center" style={{ background: '#6cb204' }}>
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-white mb-1">Hospedagem Parceira</h3>
                  <p className="text-white/40 leading-relaxed text-base">
                    Solicite a lista de hotéis parceiros com tarifas especiais para participantes de cursos do Instituto Plenum Brasil.
                  </p>
                </div>
              </div>
            </div>

            {/* Phones */}
            <div className="loc-phones pt-4 flex flex-col sm:flex-row gap-6 border-t border-white/[0.06]">
              <div className="loc-phone flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-full text-black flex items-center justify-center shrink-0" style={{ background: '#6cb204' }}>
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-white/30 tracking-wider mb-0.5">Informações</p>
                  <a href="tel:3125311750" className="font-bold text-white text-base hover:text-lime-400 transition-colors">(31) 2531-1750</a>
                </div>
              </div>
              <div className="loc-phone flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-full text-black flex items-center justify-center shrink-0" style={{ background: '#6cb204' }}>
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-white/30 tracking-wider mb-0.5">Atendimento</p>
                  <a href="tel:3125311776" className="font-bold text-white text-base hover:text-lime-400 transition-colors">(31) 2531-1776</a>
                </div>
              </div>
            </div>
          </div>

          {/* Right — Map */}
          <div className="loc-map lg:w-1/2 h-[380px] lg:h-[480px] w-full rounded-3xl overflow-hidden relative border border-white/[0.08] shadow-[0_0_60px_rgba(0,0,0,0.5)] order-1 lg:order-2 group">
            {/* Hover glow */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-lime-500/20 via-transparent to-yellow-500/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative rounded-3xl overflow-hidden h-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3750.6!2d-43.9414!3d-19.9258!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sAssocia%C3%A7%C3%A3o%20M%C3%A9dica%20de%20Minas%20Gerais%20-%20Av.%20Jo%C3%A3o%20Pinheiro%2C%20161%20-%20Centro%2C%20Belo%20Horizonte%20-%20MG!5e0!3m2!1spt-BR!2sbr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              {/* Dark gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/60 via-transparent to-transparent pointer-events-none" />

              {/* Glass label */}
              <div className="absolute bottom-6 left-6 z-20 pointer-events-none">
                <div className="bg-white/[0.08] backdrop-blur-xl px-5 py-3 rounded-2xl border border-white/[0.15] shadow-2xl">
                  <p className="text-white font-bold text-base">AMMG — Av. João Pinheiro, 161 — Belo Horizonte/MG</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
