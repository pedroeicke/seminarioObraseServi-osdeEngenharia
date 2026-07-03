'use client';

import { useState, useEffect, useRef } from 'react';
import { Check, ChevronDown, ArrowRight, Phone, CreditCard } from 'lucide-react';

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 448 512" fill="currentColor" className={className} aria-hidden="true">
      <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
    </svg>
  );
}
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const presencialBenefits = [
  'Acesso aos 2 dias de evento presencial',
  'Kit do participante',
  'Apostila física',
  'Coffee break em todos os dias do evento',
  'Networking',
  'Certificado de conclusão digital',
];

const onlineBenefits = [
  'Acesso à plataforma de transmissão ao vivo do evento',
  'Apostila digital',
  'Acesso à gravação por 30 dias',
  'Certificado de conclusão digital',
];

const whatsappInscricaoPresencial =
  'https://api.whatsapp.com/send?phone=5531999271528&text=' +
  encodeURIComponent(
    'Olá! Quero me inscrever na modalidade PRESENCIAL do 2º Seminário de Obras e Serviços de Engenharia (Belo Horizonte, 13 e 14/08/2026).',
  );

const whatsappInscricaoOnline =
  'https://api.whatsapp.com/send?phone=5531999271528&text=' +
  encodeURIComponent(
    'Olá! Quero me inscrever na modalidade ONLINE — AO VIVO do 2º Seminário de Obras e Serviços de Engenharia (13 e 14/08/2026).',
  );

export default function ImpInvestment() {
  const [faqOpen, setFaqOpen] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const toggleFaq = (id: string) => setFaqOpen((prev) => (prev === id ? null : id));

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.inv-header', {
        scrollTrigger: { trigger: '.inv-header', start: 'top 80%', once: true },
        y: 50, opacity: 0, duration: 0.8,
      });
      gsap.from('.inv-card', {
        scrollTrigger: { trigger: '.inv-cards', start: 'top 80%', once: true },
        y: 60, opacity: 0, scale: 0.95, duration: 0.8, stagger: 0.15, ease: 'back.out(1.5)',
      });
      gsap.from('.inv-payment', {
        scrollTrigger: { trigger: '.inv-payment', start: 'top 85%', once: true },
        y: 30, opacity: 0, duration: 0.6,
      });
      gsap.from('.inv-faq', {
        scrollTrigger: { trigger: '.inv-faq', start: 'top 85%', once: true },
        y: 20, opacity: 0, duration: 0.5, stagger: 0.1,
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="investimento" className="relative py-24 lg:py-32" style={{ background: '#050505' }}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-lime-500/20 to-transparent" />
      <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-lime-600/4 blur-[150px]" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="inv-header mb-12 text-center">
          <h2 className="text-4xl sm:text-5xl lg:text-[72px] font-bold tracking-tight leading-none bg-gradient-to-b from-white via-white/90 to-white/55 bg-clip-text text-transparent">
            Investimento e Inscrições
          </h2>
        </div>

        {/* Pricing Cards — presencial + online (folder page 9) */}
        <div className="inv-cards grid md:grid-cols-2 gap-6 mb-8">
          {/* Presencial */}
          <div className="inv-card relative group">
            {/* Animated border glow */}
            <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-r from-lime-600/40 via-yellow-500/40 to-lime-600/40 opacity-60 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />
            <div className="relative h-full bg-gradient-to-br from-[#15230a]/80 to-[#050505] rounded-3xl p-8 border border-white/[0.08] shadow-2xl overflow-hidden flex flex-col">
              {/* Top accent bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-lime-600 via-yellow-400 to-lime-600" />
              <div className="absolute top-0 right-0 w-40 h-40 bg-lime-500/5 rounded-full blur-3xl" />
              <div className="relative z-10 space-y-6 flex-1 flex flex-col">
                <h3 className="text-2xl sm:text-3xl font-bold tracking-wide" style={{ color: '#fcbd00' }}>
                  Inscrição Presencial
                </h3>

                <div className="space-y-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                    <p className="text-white/80 text-base mb-1">Lote Promocional <span className="text-white/50 text-sm">— até 31/07</span></p>
                    <p className="text-4xl font-bold text-white">
                      R$ 2.490<span className="text-xl">,00</span>
                    </p>
                    <p className="text-white/60 text-base mt-1">Por Inscrição</p>
                  </div>
                  <div className="h-px bg-white/20" />
                  <div>
                    <p className="text-white/80 text-base mb-2">Após <span className="text-white/50 text-sm">— valor normal</span></p>
                    <p className="text-3xl font-bold text-white">R$ 3.190<span className="text-xl">,00</span></p>
                    <p className="text-white/60 text-base mt-1">Por Inscrição</p>
                  </div>
                </div>

                <div className="flex-1">
                  <h4 className="text-lg font-bold text-white mb-4">Benefícios incluídos</h4>
                  <ul className="space-y-3">
                    {presencialBenefits.map((item, index) => (
                      <li key={index} className="flex items-start gap-3 text-white/90 text-base">
                        <Check className="w-5 h-5 text-lime-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={whatsappInscricaoPresencial}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block mt-auto"
                >
                  <span className="w-full flex items-center justify-center text-black rounded-full py-4 text-lg font-bold tracking-wider transition-all group/btn hover:shadow-[0_0_30px_rgba(140,212,32,0.4)]" style={{ background: '#8bd420' }}>
                    Inscreva-se Agora <ArrowRight className="ml-2 w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Online */}
          <div className="inv-card relative group">
            <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-r from-lime-600/20 via-lime-500/20 to-lime-600/20 opacity-40 group-hover:opacity-80 transition-opacity duration-500 blur-sm" />
            <div className="relative h-full bg-gradient-to-br from-[#0d1506]/80 to-[#050505] rounded-3xl p-8 border border-white/[0.08] shadow-2xl overflow-hidden flex flex-col">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-lime-700 via-lime-500 to-lime-700" />
              <div className="relative z-10 space-y-6 flex-1 flex flex-col">
                <h3 className="text-2xl sm:text-3xl font-bold tracking-wide" style={{ color: '#fcbd00' }}>
                  Inscrição Online — Ao Vivo
                </h3>

                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                  <p className="text-4xl font-bold text-white">
                    R$ 1.890<span className="text-xl">,00</span>
                  </p>
                  <p className="text-white/60 text-base mt-1">Por Inscrição</p>
                </div>

                <div className="flex-1">
                  <h4 className="text-lg font-bold text-white mb-4">Benefícios incluídos</h4>
                  <ul className="space-y-3">
                    {onlineBenefits.map((item, index) => (
                      <li key={index} className="flex items-start gap-3 text-white/90 text-base">
                        <Check className="w-5 h-5 text-lime-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={whatsappInscricaoOnline}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block mt-auto"
                >
                  <span className="w-full flex items-center justify-center bg-white/10 hover:bg-white/20 text-white border border-lime-400/30 rounded-full py-4 text-lg font-bold tracking-wider backdrop-blur-sm transition-all group/btn">
                    Inscreva-se Agora <ArrowRight className="ml-2 w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Consultores */}
        <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto mb-8">
          {[
            { label: 'Consultor', name: 'Fernando Lemos', phone: '(31) 99927-1528', link: 'https://api.whatsapp.com/send?phone=5531999271528' },
            { label: 'Consultora', name: 'Kelly Carolina', phone: '(61) 99287-3844', link: 'https://api.whatsapp.com/send?phone=5561992873844' },
          ].map((c) => (
            <a
              key={c.name}
              href={c.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 rounded-2xl bg-white/[0.04] backdrop-blur-sm border border-white/[0.08] p-5 hover:border-lime-500/30 hover:bg-lime-500/[0.04] transition-all"
            >
              <div>
                <p className="text-xs font-bold tracking-wider text-white/30 uppercase">{c.label}</p>
                <p className="text-white font-bold text-lg">{c.name}</p>
                <p className="text-white/50 text-base">{c.phone}</p>
              </div>
              <div className="w-11 h-11 rounded-full bg-[#25D366] flex items-center justify-center shrink-0">
                <WhatsAppIcon className="w-5 h-5 text-white" />
              </div>
            </a>
          ))}
        </div>

        {/* Payment methods */}
        <div className="inv-payment rounded-2xl bg-white/[0.04] backdrop-blur-sm border border-white/[0.08] p-6 mb-8 hover:border-lime-500/20 transition-colors">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <CreditCard className="w-5 h-5 text-lime-400 flex-shrink-0" />
              <div>
                <p className="text-xs font-bold tracking-wider text-white/30">Meios de Pagamento:</p>
                <p className="text-base text-white/60">PIX, Boleto bancário, Transferência, Cheque ou Dinheiro. Depósito, TED ou Ordem bancária.</p>
              </div>
            </div>
            <a
              href="https://api.whatsapp.com/send?phone=553125311750&text=Ol%C3%A1!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20pagamento."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white text-base font-bold transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(37,211,102,0.35)] whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4" />
              (31) 2531-1750
            </a>
          </div>
        </div>

        {/* FAQ */}
        <div className="space-y-3 max-w-3xl mx-auto">
          {[
            {
              id: 'cancel',
              title: 'Política de Cancelamento',
              content: (
                <div className="space-y-2">
                  <p>Cancelamentos até <strong className="text-white">72 horas antes</strong> do evento terão reembolso integral.</p>
                  <p>No-show: taxa de <strong className="text-white">50% do valor</strong> da inscrição.</p>
                  <p>Substituição de participantes é permitida mediante comunicação prévia.</p>
                </div>
              ),
            },
            {
              id: 'company',
              title: 'Dados da Empresa',
              content: (
                <div className="space-y-1">
                  <p><strong className="text-white">Instituto Plenum Brasil</strong></p>
                  <p>CNPJ: 21.803.699/0001-50</p>
                  <p>Sede Belo Horizonte/MG: Rua Espírito Santo, 1204 — 2º andar, Centro</p>
                  <p>Sede Brasília/DF: SCS Quadra 01, Bloco H, Edifício Morro Vermelho, 8º andar — Asa Sul</p>
                  <p className="flex items-center gap-2 mt-2">
                    <Phone className="w-3.5 h-3.5 text-lime-400" />
                    (31) 2531-1750 / (31) 2531-1776
                  </p>
                  <p>cursos@plenumbrasil.com.br | instituto@plenumbrasil.com.br</p>
                </div>
              ),
            },
          ].map(({ id, title, content }) => (
            <div key={id} className="inv-faq rounded-2xl bg-white/[0.03] border border-white/[0.08] overflow-hidden hover:border-white/[0.12] transition-colors">
              <button
                onClick={() => toggleFaq(id)}
                className="w-full flex items-center justify-between p-5 text-left cursor-pointer"
              >
                <span className="text-white font-bold text-base tracking-wider">{title}</span>
                <div className={`w-7 h-7 rounded-full bg-white/5 flex items-center justify-center transition-transform duration-300 ${faqOpen === id ? 'rotate-180 bg-lime-500/10' : ''}`}>
                  <ChevronDown className="w-4 h-4 text-white/40" />
                </div>
              </button>
              <div
                className="grid transition-all duration-500 ease-in-out"
                style={{ gridTemplateRows: faqOpen === id ? '1fr' : '0fr' }}
              >
                <div className="overflow-hidden">
                  <div className="px-5 pb-5 text-base text-white/40 leading-relaxed">
                    {content}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
