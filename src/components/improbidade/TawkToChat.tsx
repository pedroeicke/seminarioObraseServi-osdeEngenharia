'use client';

import Script from 'next/script';

/**
 * Widget de chat tawk.to (https://tawk.to)
 *
 * COMO CONFIGURAR:
 * 1. Crie/acesse a conta em https://dashboard.tawk.to
 * 2. Vá em: Administration (engrenagem) → Channels → Chat Widget
 * 3. No "Widget Code" aparece um script com um endereço no formato:
 *      https://embed.tawk.to/PROPERTY_ID/WIDGET_ID
 *    (ex.: https://embed.tawk.to/64f1c2a8b2d3e4001c9a8b7d/1h8abcd2e)
 * 4. Cole os dois valores nas constantes abaixo.
 *
 * DIRECIONAR OS CHATS (Fernando Lemos / Kelly Carolina):
 * No dashboard → Administration → Property Members → "Invite Member",
 * convide os dois pelos e-mails deles. Eles respondem pelo painel web
 * ou pelo app do tawk.to (iOS/Android). Isso é configuração da conta,
 * não do código.
 *
 * Enquanto os IDs estiverem vazios, o widget simplesmente não aparece.
 */
// Property dedicada: "Seminário de Obras e Serviços de Engenharia BH"
// (membros: Fernando Lemos e Kelly Carolina)
const TAWK_PROPERTY_ID = '6a5a1991ebe9ff1d48854c92';
const TAWK_WIDGET_ID = '1jtnv7nur';

export default function TawkToChat() {
  if (!TAWK_PROPERTY_ID || !TAWK_WIDGET_ID) return null;

  return (
    <Script id="tawk-to" strategy="afterInteractive">
      {`
        var Tawk_API = Tawk_API || {}, Tawk_LoadStart = new Date();
        (function () {
          var s1 = document.createElement('script'), s0 = document.getElementsByTagName('script')[0];
          s1.async = true;
          s1.src = 'https://embed.tawk.to/${TAWK_PROPERTY_ID}/${TAWK_WIDGET_ID}';
          s1.charset = 'UTF-8';
          s1.setAttribute('crossorigin', '*');
          s0.parentNode.insertBefore(s1, s0);
        })();
      `}
    </Script>
  );
}
