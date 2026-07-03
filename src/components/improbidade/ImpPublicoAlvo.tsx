'use client';

import { useEffect, useRef } from 'react';
import { Users, Scale, Landmark, Gavel, ShieldCheck, HardHat, ClipboardList, Building2, Wrench, Truck } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const audiences = [
  { icon: Landmark, label: 'Gestores públicos, prefeitos, vereadores, secretários e ordenadores de despesa' },
  { icon: HardHat, label: 'Engenheiros e arquitetos' },
  { icon: ClipboardList, label: 'Fiscais e gestores de contratos' },
  { icon: Gavel, label: 'Agentes de contratação, pregoeiros e equipes de apoio' },
  { icon: Building2, label: 'Servidores das áreas de planejamento, obras, infraestrutura e administração' },
  { icon: ShieldCheck, label: 'Servidores do controle interno e de órgãos de controle' },
  { icon: Scale, label: 'Procuradores, assessores jurídicos e assessores técnicos' },
  { icon: Users, label: 'Membros de comissões de contratação' },
  { icon: Wrench, label: 'Profissionais responsáveis por manutenção predial' },
  { icon: Truck, label: 'Fornecedores que atuam em obras e serviços de engenharia' },
];

export default function ImpPublicoAlvo() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.alvo-header > *', {
        scrollTrigger: { trigger: '.alvo-header', start: 'top 85%', once: true },
        y: 30, opacity: 0, duration: 0.6, stagger: 0.12, ease: 'power3.out',
      });
      gsap.from('.alvo-pill', {
        scrollTrigger: { trigger: '.alvo-pills', start: 'top 85%', once: true },
        y: 25, opacity: 0, scale: 0.92, duration: 0.45, stagger: 0.06, ease: 'back.out(1.4)',
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="publico-alvo"
      className="py-20 lg:py-32 bg-gradient-to-b from-[#050505] to-[#030303] relative overflow-hidden"
    >
      {/* Header */}
      <div className="alvo-header flex flex-col items-center justify-center mb-16 text-center px-4">
        <div className="inline-block mb-6">
          <span className="text-[10px] font-bold tracking-[0.2em] text-lime-400 uppercase border border-lime-400/30 px-3 py-1 rounded-full bg-lime-400/10">
            Quem deve participar
          </span>
        </div>
        <h2 className="text-4xl lg:text-6xl font-normal text-white uppercase leading-none tracking-tight mb-4">
          Público{' '}
          <span
            className="text-transparent bg-clip-text"
            style={{ backgroundImage: 'linear-gradient(90deg, #ffd240 0%, #f5a800 100%)' }}
          >
            Alvo
          </span>
        </h2>
        <div className="h-1 w-24 rounded-full shadow-[0_0_20px_rgba(140,212,32,0.5)]" style={{ background: '#8bd420' }} />
      </div>

      {/* Pills */}
      <div className="px-4 lg:px-16 w-full max-w-7xl mx-auto">
        <div className="alvo-pills grid grid-cols-1 md:flex md:flex-wrap md:justify-center gap-3 lg:gap-4">
          {audiences.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="alvo-pill group relative">
                <div className="relative w-full max-w-full px-4 py-3 lg:px-6 lg:py-4 rounded-full bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 backdrop-blur-sm hover:border-lime-400/50 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(140,212,32,0.2)] cursor-pointer overflow-hidden">
                  {/* Hover sheen */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-lime-400/0 via-lime-400/10 to-lime-400/0 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />

                  <div className="relative flex items-center gap-2 lg:gap-3">
                    <div className="flex-none w-8 h-8 rounded-full bg-lime-400/10 border border-lime-400/30 text-lime-400 flex items-center justify-center group-hover:bg-lime-400/20 group-hover:border-lime-400/50 transition-all duration-300">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-gray-300 group-hover:text-white font-medium text-sm lg:text-base whitespace-normal text-left leading-tight transition-colors duration-300">
                      {item.label}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
