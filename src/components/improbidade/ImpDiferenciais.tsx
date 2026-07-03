'use client';

import { useCallback, useEffect, useRef } from 'react';
import { Layers, BookOpen, Search, ShieldCheck, Wrench, Landmark } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const cards = [
  {
    icon: Layers,
    title: 'Visão Completa do Ciclo das Obras Públicas',
    description:
      'O seminário percorre a obra desde a formação do orçamento até a execução contratual, conectando planejamento, regime de contratação, paralisação, manutenção e controle. O participante entende como as decisões iniciais impactam preço, prazo, qualidade e responsabilização.',
  },
  {
    icon: BookOpen,
    title: 'Conteúdo Atualizado à Lei 14.133/2021',
    description:
      'Palestras estruturadas com foco nos desafios práticos da nova Lei de Licitações: regimes de execução, orçamento, matriz de riscos, gestão contratual e entendimentos atualizados dos órgãos de controle — traduzindo a norma em condutas concretas para o dia a dia da Administração.',
  },
  {
    icon: Search,
    title: 'Ênfase em Problemas Reais da Administração',
    description:
      'O seminário enfrenta dores frequentes como sobrepreço, jogo de planilha e orçamento deficiente, além de obras paralisadas, insuficiência de projeto e falhas de licitação. A gestão contratual aparece a partir de medições, reajustes, alterações e subcontratações, com foco em soluções aplicáveis.',
  },
  {
    icon: ShieldCheck,
    title: 'Integração Técnica, Jurídica e de Controle',
    description:
      'Obras públicas exigem diálogo permanente entre engenharia, licitações, jurídico e controle interno. Os temas mostram como decisões técnicas geram consequências jurídicas e financeiras e ajudam a documentar decisões, justificar escolhas e prevenir responsabilizações.',
  },
  {
    icon: Wrench,
    title: 'Ampliação do Debate para Manutenção Predial',
    description:
      'Além de obras novas, o evento trata de conservação, reformas e serviços continuados de engenharia. O conteúdo inclui estimativa de demanda, ordens de serviço, medição, remuneração e riscos do contrato guarda-chuva — útil para escolas, unidades de saúde, prédios administrativos, câmaras e autarquias.',
  },
  {
    icon: Landmark,
    title: 'Encerramento com a Visão do TCU',
    description:
      'A palestra final consolida diretrizes e riscos recorrentes observados pelo controle externo e orienta como utilizar a jurisprudência do TCU com segurança, transformando entendimentos do controle em boas práticas de planejamento e execução.',
  },
];

function SpotlightCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`card-spotlight ${className || ''}`}
    >
      {children}
    </div>
  );
}

export default function ImpDiferenciais() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.diff-header', {
        scrollTrigger: { trigger: '.diff-header', start: 'top 80%', once: true },
        y: 50, opacity: 0, duration: 0.8, ease: 'power3.out',
      });
      gsap.from('.diff-card', {
        scrollTrigger: { trigger: '.diff-grid', start: 'top 75%', once: true },
        y: 60, opacity: 0, rotateX: 15, duration: 0.7, stagger: 0.1, ease: 'power3.out',
        transformOrigin: 'bottom center',
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32" style={{ background: '#050505' }}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-lime-500/20 to-transparent" />
      <div className="absolute bottom-1/3 right-0 w-[500px] h-[500px] rounded-full bg-lime-600/5 blur-[150px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="diff-header mb-16 text-center">
          <p className="text-lime-400 text-sm font-bold tracking-[0.3em] uppercase mb-4">
            Diferenciais do evento
          </p>
          <h2
            className="text-2xl sm:text-4xl lg:text-[56px] font-light tracking-tight leading-snug max-w-5xl mx-auto"
            style={{
              background: 'linear-gradient(180deg, #ffffff 0%, #9ca3af 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Obras públicas exigem planejamento,{' '}<br className="hidden lg:block" />
            gestão eficiente e diálogo permanente{' '}<br className="hidden lg:block" />
            com os órgãos de controle.
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="diff-grid grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <SpotlightCard
                key={card.title}
                className="diff-card group rounded-[20px] border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm p-7 hover:border-lime-500/30 hover:bg-lime-500/[0.04] hover:shadow-[0_0_30px_rgba(140,212,32,0.08)] transition-all duration-500 hover:-translate-y-2"
              >
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300" style={{ background: '#6cb204' }}>
                    <Icon className="w-6 h-6 text-black" />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-3 leading-snug group-hover:text-lime-400 transition-colors duration-300">
                    {card.title}
                  </h3>
                  <p className="text-white/40 text-base leading-relaxed group-hover:text-white/60 transition-colors">
                    {card.description}
                  </p>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
