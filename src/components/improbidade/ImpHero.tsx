import Image from 'next/image';
import { MapPin, Calendar, Clock, Download, ArrowRight } from 'lucide-react';

const speakers = [
  {
    name: 'Douglas Oliveira',
    role: 'Auditor de Controle Externo no Tribunal de Contas de Minas Gerais.',
  },
  {
    name: 'André Kuhn',
    role: 'Mestre em Engenharia Civil. Referência Nacional.',
  },
  {
    name: 'Min. Benjamin Zymler',
    role: 'Ministro do Tribunal de Contas da União.',
  },
  {
    name: 'Fabrício Mareco',
    role: 'Auditor Federal do Tribunal de Contas da União.',
  },
  {
    name: 'Carlos Tiago J. de Azevedo',
    role: 'Presidente do Instituto Minas Gerais de Pesquisa, Ensino e Inovação.',
  },
];

export default function ImpHero() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-between overflow-hidden"
      style={{ background: '#050505' }}
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/obras/fundohero.jpg"
          alt=""
          fill
          className="object-cover object-center"
          priority
        />
      </div>

      {/* Green light sweeps (folder cover effect) */}
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-lime-500/10 blur-[160px] pointer-events-none" />
      <div className="absolute top-1/4 -right-40 w-[500px] h-[500px] rounded-full bg-lime-600/10 blur-[150px] pointer-events-none" />

      {/* Dark gradient overlay — black at top fading down */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/60" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 lg:pt-28 flex-1 flex flex-col items-center">
        {/* Logo — top center (folder exact position) */}
        <div className="mb-8 lg:mb-10 animate-[fadeInDown_1s_0.2s_both]">
          <Image
            src="/logo-plenum-aberta2.png"
            alt="Instituto Plenum Brasil"
            width={180}
            height={50}
            className="brightness-0 invert opacity-85"
          />
        </div>

        {/* Glass card — folder cover box (no opacity animation here: it would create a
            backdrop root and break the backdrop-filter blur in Chrome) */}
        <div className="relative w-full max-w-[620px]">
          {/* Glow behind the card */}
          <div className="absolute -inset-3 rounded-[40px] bg-lime-500/[0.07] blur-2xl pointer-events-none" />

          <div
            className="relative rounded-[32px] border border-white/[0.14] bg-white/[0.06] shadow-[0_25px_80px_rgba(0,0,0,0.55)] overflow-hidden"
            style={{ backdropFilter: 'blur(28px) saturate(140%)', WebkitBackdropFilter: 'blur(28px) saturate(140%)' }}
          >
            {/* Inner subtle green sheen */}
            <div className="absolute inset-0 bg-gradient-to-br from-lime-500/[0.06] via-transparent to-lime-500/[0.05] pointer-events-none" />

            <div className="relative px-6 sm:px-12 pt-9 sm:pt-11 pb-0 text-center">
              {/* Green badge — 2º SEMINÁRIO */}
              <div className="animate-[fadeInUp_0.6s_0.7s_both] mb-6">
                <span
                  className="inline-block px-6 py-2 text-black font-black text-sm sm:text-base uppercase tracking-[0.35em]"
                  style={{ background: '#6cb204' }}
                >
                  2º Seminário
                </span>
              </div>

              {/* Big title — yellow (folder cover) */}
              <h1 className="uppercase leading-[0.98] animate-[fadeInUp_0.8s_0.85s_both]">
                <span
                  className="block text-4xl sm:text-6xl lg:text-[4.2rem] tracking-[0.02em] font-black"
                  style={{
                    background: 'linear-gradient(180deg, #ffd240 0%, #f5a800 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Obras e
                </span>
                <span
                  className="block text-[1.9rem] sm:text-5xl lg:text-[3.6rem] tracking-[0.02em] font-black"
                  style={{
                    background: 'linear-gradient(180deg, #ffd240 0%, #f5a800 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Serviços de
                </span>
                <span
                  className="block text-[1.9rem] sm:text-5xl lg:text-[3.6rem] tracking-[0.02em] font-black"
                  style={{
                    background: 'linear-gradient(180deg, #ffd240 0%, #f5a800 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Engenharia
                </span>
              </h1>

              {/* Lei 14.133/2021 — green (folder cover) */}
              <p
                className="mt-5 text-lg sm:text-2xl lg:text-[1.7rem] font-black uppercase tracking-[0.18em] animate-[fadeInUp_0.7s_1s_both]"
                style={{ color: '#8bd420' }}
              >
                Lei nº 14.133/2021
              </p>

              {/* Subtitle */}
              <div className="mt-5 pb-10 animate-[fadeInUp_0.7s_1.15s_both] max-w-md mx-auto">
                <p className="text-white text-sm sm:text-base leading-relaxed">
                  <strong className="font-bold">Da orçamentação à execução:</strong>{' '}
                  <span className="text-white/75 font-light">
                    regimes de contratação, obras paralisadas, gestão contratual, manutenção e controle
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Speakers — TEXT ONLY in 5 columns with vertical dividers */}
        <div className="w-full max-w-5xl mt-12 animate-[fadeInUp_0.6s_1.7s_both]">
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
            {speakers.map((speaker) => (
              <div key={speaker.name} className="px-4 sm:px-5 py-5 sm:py-4 text-center sm:text-left">
                <p className="font-bold text-sm sm:text-[13px] tracking-wide leading-tight mb-2" style={{ color: '#fcbd00' }}>
                  {speaker.name}
                </p>
                <p className="text-white/35 text-xs leading-relaxed">
                  {speaker.role}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-8" />
      </div>

      {/* Bottom section — Info Bar + CTAs */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 lg:pb-12">
        {/* Info Bar — pill glass black */}
        <div className="flex justify-center mb-8 animate-[fadeInUp_0.6s_2s_both]">
          <div className="inline-flex flex-col sm:flex-row items-stretch rounded-3xl sm:rounded-full bg-black/60 backdrop-blur-xl border border-white/[0.10] overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-white/[0.10]">
            {[
              { icon: Clock, label: 'Carga horária:', value: '12h' },
              { icon: MapPin, label: '', value: 'Belo Horizonte e Ao Vivo' },
              { icon: Calendar, label: '', value: '13 e 14 de agosto de 2026' },
            ].map((item) => (
              <div key={item.value} className="flex items-center gap-3 px-6 sm:px-8 py-4">
                <div className="w-9 h-9 rounded-full bg-lime-500/10 border border-lime-400/20 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-4 h-4 text-lime-400" />
                </div>
                <p className="text-white font-semibold text-base">
                  {item.label && <span className="text-white/50 font-normal">{item.label} </span>}
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-[fadeInUp_0.6s_2.2s_both]">
          <a
            href="/OBRAS_ENGENHARIA_BH_13E14AGO2026.pdf"
            download="OBRAS_ENGENHARIA_BH_13E14AGO2026.pdf"
            className="inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-full bg-white/[0.06] border border-white/[0.18] text-white text-sm font-medium tracking-wide backdrop-blur-sm hover:bg-white/[0.12] hover:border-white/[0.3] transition-all duration-300"
          >
            <Download className="w-4 h-4" />
            Baixar o folder
          </a>
          <a
            href="#investimento"
            className="inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-full bg-lime-600/20 border border-lime-400/30 text-white text-sm font-medium tracking-wide backdrop-blur-sm hover:bg-lime-600/30 hover:border-lime-400/50 transition-all duration-300"
          >
            Quero me inscrever
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050505] to-transparent" />
    </section>
  );
}
