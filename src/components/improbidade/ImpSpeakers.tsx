'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const speakers = [
  {
    name: 'Min. Benjamin Zymler',
    role: 'Ministro do Tribunal de Contas da União',
    subtitle: '',
    image: '/obras/speakers/sq-zymler.png',
    bio: 'Coordenador do Fórum de Infraestrutura da Fundação Getúlio Vargas (FGV Conhecimento) e membro da FGV Justiça. É graduado em Engenharia Elétrica pelo Instituto Militar de Engenharia (IME) e em Direito pela Universidade de Brasília (UnB), pela qual também é Mestre em Direito e Estado.',
  },
  {
    name: 'André Kuhn',
    role: 'Mestre em Engenharia Civil. Referência Nacional',
    subtitle: '',
    image: '/obras/speakers/sq-andre-kuhn.png',
    bio: 'Profissional certificado por Notório Saber em Engenharia de Custos pelo IBEC/ICEC. Mestre em Engenharia Civil na Universidade Federal Fluminense (UFF); Graduado em Engenharia de Fortificação e Construção no Instituto Militar de Engenharia (IME); Bacharel em Ciências Militares pela AMAN. Engenheiro do Quadro de Engenheiros do Exército Brasileiro até 2013; Secretário de Engenharia e Arquitetura do Ministério Público Federal de 2014 a 2019; Diretor Executivo do DNIT de 2019 a 2020; Presidente do Conselho de Administração e Diretor Presidente da VALEC Engenharia, Construções e Ferrovias S.A. (2019–2022). Autor dos livros "Qualidade e Licitação de Obras Públicas: uma Análise Crítica" e "Contratos de Obras Públicas – Uma Visão Gerencial", e coautor de "Lei das Estatais Comentada – Lei 13.303/16". Agraciado com o título de Engenheiro de Custos do Ano de 2023 pelo IBEC. Professor nos cursos de Pós-Graduação do Ibmec; Consultor do Instituto Protege; Diretor Administrativo e de Negócios da Meta5.',
  },
  {
    name: 'Fabrício Mareco',
    role: 'Auditor Federal do Tribunal de Contas da União',
    subtitle: '',
    image: '/obras/speakers/sq-fabricio-mareco.png',
    bio: 'Auditor na 6ª Diretoria da Auditoria Especializada em Contratações (AudContratações), que trata de denúncias e representações na área de Obras e Serviços de Engenharia, com mais de 19 anos de experiência fiscalizando e instruindo processos de licitações e contratos. Dupla formação em Engenharia Civil (UFC) e Engenharia Generalista (École Centrale de Lyon, França), com Mestrado em Engenharia de Transportes pela UFC. Agraciado com a Cruz do Mérito da Engenharia – Grau Comendador. Contribuiu na elaboração do novo Manual de Licitações e Contratos do TCU com base na Lei 14.133/21, sendo o atual responsável pela sua atualização. Membro da comissão de obras do IBDA e da Comissão de Acompanhamento de Licitações e Contratos da OAB/CE. Professor da pós-graduação de Licitações e Contratos do IDP, do Verbo Jurídico e da Escola Mineira de Direito. Coordenador Científico do Congresso Brasileiro da 14.133 e do Congresso Licita Centro-Oeste. Integrou a equipe de auditoria do TCU que acompanha a implementação da Lei 14.133/21 e desenvolveu o índice IMIL. Coordenou a elaboração da Orientação Técnica IBR 009/2024 do Ibraop sobre Reequilíbrio Econômico-Financeiro de contratos de Obras e Serviços de Engenharia.',
  },
  {
    name: 'Douglas Oliveira',
    role: 'Auditor de Controle Externo no Tribunal de Contas de Minas Gerais',
    subtitle: '',
    image: '/obras/speakers/sq-douglas-oliveira.png',
    bio: 'Especialista em auditoria de obras públicas. Mestre em Engenharia Civil pela UFRJ, com pós-graduações em Estruturas de Concreto e Fundações e em Patologia das Obras Civis. Atua também como perito de engenharia, projetista e professor. Possui experiência em grandes obras de infraestrutura e é autor de publicações na área.',
  },
  {
    name: 'Carlos Tiago J. de Azevedo',
    role: 'Presidente do Instituto Minas Gerais de Pesquisa, Ensino e Inovação',
    subtitle: '',
    image: '/obras/speakers/sq-carlos-tiago.png',
    bio: 'Especialista em Administração Pública e mestrando em Direito (FDSM). Sociólogo e cientista político, com mais de 18 anos de experiência em gestão pública municipal e mais de 3.500 horas de palestras. Foi Secretário de Planejamento e Desenvolvimento Econômico e é professor da PUC-MG na área de Gestão e Captação de Recursos.',
  },
];

export default function ImpSpeakers() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.speakers-header', {
        scrollTrigger: { trigger: '.speakers-header', start: 'top 80%', once: true },
        y: 50, opacity: 0, duration: 0.8,
      });
      gsap.from('.speaker-card', {
        scrollTrigger: { trigger: '.speakers-list', start: 'top 75%', once: true },
        y: 40, opacity: 0, duration: 0.8, stagger: 0.2, ease: 'power3.out',
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="palestrantes" className="relative py-24 lg:py-32" style={{ background: '#050505' }}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-lime-500/20 to-transparent" />
      <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] rounded-full bg-lime-600/4 blur-[150px]" />

      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="speakers-header mb-14 text-center">
          <h2 className="text-4xl sm:text-5xl lg:text-[72px] font-bold tracking-tight leading-none bg-gradient-to-b from-white via-white/90 to-white/55 bg-clip-text text-transparent">
            Palestrantes
          </h2>
        </div>

        {/* Folder page 7 layout — photo left, name + role + bio, divider lines */}
        <div className="speakers-list flex flex-col">
          {speakers.map((speaker, i) => (
            <div key={speaker.name} className="speaker-card relative">
              {/* Divider line (green gradient, like the folder) */}
              {i > 0 && (
                <div className="h-px w-full bg-gradient-to-r from-lime-500/40 via-lime-500/10 to-transparent" />
              )}

              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-10 py-10 lg:py-12 group">
                {/* Photo — rounded square with green outline (folder style) */}
                <div className="relative flex-none">
                  <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border border-lime-500/40 bg-black/30">
                    <Image
                      src={speaker.image}
                      alt={speaker.name}
                      width={240}
                      height={240}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="absolute inset-0 -z-10 blur-2xl bg-lime-500/10" />
                </div>

                {/* Text */}
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="text-xl md:text-2xl font-bold text-white uppercase tracking-wide mb-1.5">
                    {speaker.name}
                  </h3>
                  <p className="text-sm font-semibold italic tracking-wider mb-4" style={{ color: '#fcbd00' }}>
                    {speaker.role}
                  </p>
                  <p className="text-white/45 text-[15px] leading-relaxed">
                    {speaker.bio}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
