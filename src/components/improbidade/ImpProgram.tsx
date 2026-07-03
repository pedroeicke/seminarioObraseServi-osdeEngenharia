'use client';

import Image from 'next/image';
import { Clock, CheckCircle2, Calendar, UserCheck } from 'lucide-react';

const GREEN = '#5aa000';

interface Palestra {
  id: number;
  day: string;
  dayLabel: string;
  title: string;
  speaker: string;
  speakerRole: string;
  speakerImage: string;
  time: string;
  subtitle: string;
  topics: string[];
}

const palestras: Palestra[] = [
  {
    id: 1, day: '13 AGO', dayLabel: 'Quinta-feira', title: 'Palestra 1',
    speaker: 'Carlos Tiago Jorge de Azevedo',
    speakerRole: 'Presidente do Instituto Minas Gerais de Pesquisa, Ensino e Inovação',
    speakerImage: '/obras/speakers/sq-carlos-tiago.png',
    time: '08:30 — 10:00',
    subtitle: 'Orçamentação de Obras e Serviços de Engenharia na Lei 14.133: BDI, SINAPI, SICRO e Prevenção de Sobrepreço',
    topics: [
      'Fundamentos da orçamentação de obras e serviços de engenharia na Lei 14.133',
      'Elaboração do orçamento de referência: custos diretos, composições e quantitativos',
      'BDI na prática: composição, cálculo, justificativa e limites de aplicação',
      'Uso correto do SINAPI, SICRO e demais referenciais oficiais de custos',
      'Sobrepreço e jogo de planilha: principais riscos na formação do orçamento estimado',
    ],
  },
  {
    id: 2, day: '13 AGO', dayLabel: 'Quinta-feira', title: 'Palestra 2',
    speaker: 'Fabrício Mareco',
    speakerRole: 'Auditor Federal do Tribunal de Contas da União',
    speakerImage: '/obras/speakers/sq-fabricio-mareco.png',
    time: '10:30 — 12:00',
    subtitle: 'Contratação Integrada e Semi-Integrada na Lei 14.133: planejamento, matriz de riscos e execução eficiente de obras públicas',
    topics: [
      'Como escolher o regime de execução mais adequado para obras e serviços de engenharia',
      'Diferenças práticas entre contratação integrada e semi-integrada',
      'Anteprojeto, projeto básico e projeto executivo: responsabilidades da Administração e do contratado',
      'Matriz de riscos, aditivos e reequilíbrio econômico-financeiro',
      'Erros mais comuns na estruturação desses contratos e como evitá-los',
    ],
  },
  {
    id: 3, day: '13 AGO', dayLabel: 'Quinta-feira', title: 'Palestra 3',
    speaker: 'Douglas Oliveira',
    speakerRole: 'Auditor de Controle Externo no Tribunal de Contas de Minas Gerais',
    speakerImage: '/obras/speakers/sq-douglas-oliveira.png',
    time: '14:00 — 15:30',
    subtitle: 'Obras Paralisadas e Inacabadas: causas, responsabilidades e caminhos para retomada segura',
    topics: [
      'Principais causas de paralisação de obras públicas identificadas pelos órgãos de controle',
      'Falhas de projeto, orçamento, licenciamento e fluxo financeiro: onde a obra começa a dar errado',
      'Quando a Administração pode suspender ou paralisar uma obra e quais cuidados deve adotar',
      'Responsabilidades do gestor, fiscal, projetista, contratado e ordenador de despesa',
      'Retomada, rescisão, relicitação ou abandono: como decidir o caminho juridicamente mais seguro',
    ],
  },
  {
    id: 4, day: '13 AGO', dayLabel: 'Quinta-feira', title: 'Palestra 4',
    speaker: 'André Kuhn',
    speakerRole: 'Mestre em Engenharia Civil. Referência Nacional',
    speakerImage: '/obras/speakers/sq-andre-kuhn.png',
    time: '16:00 — 18:00',
    subtitle: 'Gestão Contratual de Obras e Serviços de Engenharia: medições, reajustes, alterações contratuais e responsabilização',
    topics: [
      'Gestão e fiscalização de contratos de obras: papéis do gestor, fiscal técnico, fiscal administrativo e equipe de apoio',
      'Medições, diário de obras, cronograma físico-financeiro e registros essenciais da execução contratual',
      'Reajuste, repactuação, revisão e reequilíbrio econômico-financeiro: diferenças e hipóteses de aplicação',
      'Alterações contratuais, acréscimos, supressões, serviços novos e limites legais em obras públicas',
      'Subcontratação, atrasos, inadimplemento da contratada e providências para evitar dano ao erário',
    ],
  },
  {
    id: 5, day: '14 AGO', dayLabel: 'Sexta-feira', title: 'Palestra 5',
    speaker: 'André Kuhn',
    speakerRole: 'Mestre em Engenharia Civil. Referência Nacional',
    speakerImage: '/obras/speakers/sq-andre-kuhn.png',
    time: '08:30 — 10:00',
    subtitle: 'Contratação de Serviços Continuados de Engenharia e Manutenção Predial: planejamento, modelos de remuneração e fiscalização',
    topics: [
      'Enquadramento do objeto: diferenças entre obra, reforma, manutenção, conservação e serviço continuado de engenharia',
      'Hipóteses de cabimento e limites para contratação de serviços continuados de engenharia',
      'Planejamento da contratação: estimativa de demanda, composição de equipe, insumos e formação de preços',
      'Modelos de remuneração e medição: demanda, produtividade, posto, SLA e ordens de serviço',
      'Riscos e boas práticas: contrato guarda-chuva, fracionamento indevido, pequenas reformas e política de manutenção predial',
    ],
  },
  {
    id: 6, day: '14 AGO', dayLabel: 'Sexta-feira', title: 'Palestra 6',
    speaker: 'Ministro Benjamin Zymler',
    speakerRole: 'Ministro do Tribunal de Contas da União',
    speakerImage: '/obras/speakers/sq-zymler.png',
    time: '10:30 — 12:00',
    subtitle: 'Obras Públicas na Visão do TCU: entendimentos, riscos recorrentes e diretrizes para a aplicação da Lei 14.133',
    topics: [
      'A atuação do TCU na consolidação de boas práticas em obras e serviços de engenharia',
      'Principais riscos identificados nas contratações de obras públicas sob a Lei 14.133',
      'Planejamento, orçamento, matriz de riscos e fiscalização: pontos críticos observados pelo controle externo',
      'Como utilizar a jurisprudência do TCU com segurança por estados, municípios e demais órgãos públicos',
      'Tendências de controle e orientações práticas para prevenir irregularidades, paralisações e responsabilizações',
    ],
  },
];

export default function ImpProgram() {
  const day1 = palestras.filter((m) => m.day === '13 AGO');
  const day2 = palestras.filter((m) => m.day === '14 AGO');

  const renderPalestra = (mod: Palestra) => (
    <div key={mod.id} className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
      {/* Header: photo + info */}
      <div className="flex flex-row items-center gap-5 p-6 pb-4">
        {/* Speaker photo */}
        <div className="relative flex-shrink-0 w-28 h-28 rounded-2xl overflow-hidden bg-gray-100">
          <Image src={mod.speakerImage} alt={mod.speaker} fill className="object-cover object-top" />
        </div>

        {/* Info */}
        <div className="flex-1">
          <h3 className="font-extrabold text-2xl tracking-wide mb-1" style={{ color: GREEN }}>
            {mod.title}
          </h3>
          <p className="text-gray-500 text-sm font-bold tracking-wider mb-0.5">
            Palestrante:
          </p>
          <p className="font-bold text-base leading-snug" style={{ color: GREEN }}>
            {mod.speaker}
          </p>
          <p className="text-gray-500 text-sm leading-snug">
            {mod.speakerRole}
          </p>
        </div>
      </div>

      {/* Time badge */}
      <div className="px-6 pb-4">
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 text-base text-gray-600 font-medium">
          <Clock className="w-4 h-4" style={{ color: GREEN }} />
          Horário — {mod.time}
        </span>
      </div>

      {/* Divider */}
      <div className="mx-6 h-px bg-gray-200" />

      {/* Content / Ementa */}
      <div className="p-6">
        <p className="text-gray-900 font-bold text-base tracking-wide mb-4">
          Conteúdo — <span className="normal-case font-semibold">{mod.subtitle}</span>
        </p>
        <div className="space-y-3">
          {mod.topics.map((topic, i) => (
            <div key={i} className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: GREEN }} />
              <span className="text-base text-gray-600 leading-relaxed">{topic}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderDay = (dayModules: Palestra[], dayNum: string, dayMonth: string, dayName: string, extra?: React.ReactNode) => (
    <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 border-b border-gray-200 py-16 last:border-0">
      {/* Sticky Date Column */}
      <div className="lg:w-48 flex-none">
        <div className="lg:sticky lg:top-32 text-left">
          <span className="text-5xl sm:text-7xl lg:text-8xl font-bold text-gray-900 tracking-tighter leading-none block">
            {dayNum}
          </span>
          <span className="text-xl lg:text-2xl font-bold tracking-wide block -mt-1 mb-2" style={{ color: GREEN }}>
            {dayMonth}
          </span>
          <div className="h-1 w-12 bg-gray-900 rounded-full mb-3" />
          <span className="text-base font-bold text-gray-400 tracking-widest">
            {dayName}
          </span>
        </div>
      </div>

      {/* Palestras */}
      <div className="flex-1 space-y-6">
        {extra}
        {dayModules.map(renderPalestra)}
      </div>
    </div>
  );

  return (
    <section id="programacao" className="py-20 lg:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-gray-900 text-white text-sm font-bold px-5 py-2.5 rounded-full tracking-wider">
            <Calendar className="w-4 h-4" />
            13 e 14 de Agosto
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[72px] font-bold text-gray-900 leading-none tracking-tight">
            Programação
          </h2>
        </div>

        {/* Days */}
        <div className="flex flex-col">
          {renderDay(
            day1, '13', 'de Agosto', 'Quinta-feira',
            <div className="flex items-center gap-3 rounded-2xl border border-dashed border-gray-300 bg-gray-50 px-6 py-4">
              <UserCheck className="w-5 h-5 flex-shrink-0" style={{ color: GREEN }} />
              <p className="text-gray-600 text-base">
                <strong className="text-gray-900">07:30 — 08:30</strong> · Credenciamento e recepção dos participantes
              </p>
            </div>,
          )}
          {renderDay(day2, '14', 'de Agosto', 'Sexta-feira')}
        </div>
      </div>
    </section>
  );
}
