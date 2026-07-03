import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: '2º Seminário de Obras e Serviços de Engenharia | Plenum Brasil',
    template: '%s | Plenum Brasil',
  },
  description:
    '2º Seminário de Obras e Serviços de Engenharia — Lei nº 14.133/2021. Da orçamentação à execução: regimes de contratação, obras paralisadas, gestão contratual, manutenção e controle. 13 e 14 de agosto de 2026, Belo Horizonte/MG. Com Min. Benjamin Zymler (TCU), André Kuhn, Fabrício Mareco (TCU), Douglas Oliveira (TCE/MG) e Carlos Tiago J. de Azevedo.',
  keywords: [
    'obras públicas',
    'serviços de engenharia',
    'lei 14.133',
    'nova lei de licitações',
    'BDI',
    'SINAPI',
    'SICRO',
    'contratação integrada',
    'obras paralisadas',
    'manutenção predial',
    'TCU',
    'plenum brasil',
    'seminário de obras',
  ],
  authors: [{ name: 'Grupo Plenum' }],
  creator: 'Grupo Plenum',
  publisher: 'Grupo Plenum',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: '2º Seminário de Obras e Serviços de Engenharia | Plenum Brasil',
    description:
      'Aplicação prática da Lei 14.133/2021 em obras públicas e serviços de engenharia. 13 e 14 de agosto de 2026, Belo Horizonte/MG. Presencial e online ao vivo — 12h de carga horária.',
    type: 'website',
    locale: 'pt_BR',
  },
  twitter: {
    card: 'summary_large_image',
    title: '2º Seminário de Obras e Serviços de Engenharia | Plenum Brasil',
    description:
      'Da orçamentação à execução: regimes de contratação, obras paralisadas, gestão contratual, manutenção e controle. 13 e 14 de agosto de 2026, Belo Horizonte/MG.',
  },
};

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
