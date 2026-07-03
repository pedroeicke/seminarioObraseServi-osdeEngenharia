'use client';

import { useEffect, useRef } from 'react';
import { CheckCircle2, Target } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const objetivos = [
  'Compreender os pontos críticos da orçamentação de obras e serviços de engenharia na Lei 14.133/2021',
  'Aprofundar a aplicação prática do BDI, SINAPI, SICRO e demais referenciais oficiais de custos',
  'Analisar os regimes de contratação integrada e semi-integrada, seus riscos e responsabilidades',
  'Identificar causas recorrentes de obras paralisadas e os caminhos adequados para retomada, rescisão ou relicitação',
  'Fortalecer a gestão contratual de obras, com atenção a medições, reajustes, alterações, subcontratação e registros de execução',
  'Orientar a contratação de serviços continuados de engenharia e manutenção predial de forma regular, eficiente e sustentável',
  'Apresentar diretrizes e entendimentos do TCU aplicáveis às obras públicas sob a Lei 14.133/2021',
];

export default function ImpAbout() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-title', {
        scrollTrigger: { trigger: '.about-title', start: 'top 85%', once: true },
        y: 40, opacity: 0, duration: 0.8, ease: 'power3.out',
      });
      gsap.from('.about-text', {
        scrollTrigger: { trigger: '.about-text', start: 'top 85%', once: true },
        y: 30, opacity: 0, duration: 0.7, stagger: 0.15,
      });
      gsap.from('.about-objetivo', {
        scrollTrigger: { trigger: '.about-objetivos', start: 'top 85%', once: true },
        x: -20, opacity: 0, duration: 0.4, stagger: 0.06, ease: 'power2.out',
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="sobre" className="relative py-24 lg:py-32" style={{ background: '#050505' }}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-lime-500/20 to-transparent" />
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] rounded-full bg-lime-600/4 blur-[150px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left - Text */}
          <div>
            <h2 className="about-title text-3xl sm:text-4xl lg:text-[72px] font-bold tracking-tight leading-none mb-8">
              <span className="block bg-gradient-to-b from-white via-white/80 to-gray-400 bg-clip-text text-transparent">
                Apresentação
              </span>
            </h2>

            <div className="space-y-4 text-white/45 text-base lg:text-lg leading-relaxed">
              <p className="about-text">
                O <strong className="text-white/80">2º Seminário de Obras e Serviços de Engenharia</strong> do
                Instituto Plenum Brasil é um evento técnico voltado à aplicação prática da{' '}
                <strong className="text-white/80">Lei nº 14.133/2021</strong> em obras públicas e serviços de
                engenharia, com foco em planejamento, prevenção de falhas, segurança jurídica, eficiência da
                execução e atuação dos órgãos de controle.
              </p>
              <p className="about-text">
                A programação capacita agentes públicos e profissionais envolvidos com obras e serviços de
                engenharia para estruturar contratações mais seguras, controlar riscos técnicos e jurídicos,
                prevenir sobrepreço e paralisações, gerir contratos com eficiência e aplicar corretamente os
                entendimentos dos órgãos de controle.
              </p>
            </div>
          </div>

          {/* Right - Objetivos específicos */}
          <div className="about-objetivos">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#6cb204' }}>
                <Target className="w-5 h-5 text-black" />
              </span>
              <h3 className="text-2xl font-bold text-white tracking-tight">Objetivos específicos</h3>
            </div>
            <div className="space-y-3">
              {objetivos.map((item) => (
                <div
                  key={item}
                  className="about-objetivo flex items-start gap-3 px-5 py-4 rounded-[20px] border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm hover:border-lime-500/30 hover:bg-lime-500/[0.04] transition-all duration-300 cursor-default"
                >
                  <CheckCircle2 className="w-5 h-5 text-lime-400 flex-shrink-0 mt-0.5" />
                  <span className="text-white/60 text-base leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
