'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Menu, X, ArrowRight } from 'lucide-react';

const links = [
  { href: '#sobre', label: 'O Evento' },
  { href: '#publico-alvo', label: 'Público-Alvo' },
  { href: '#programacao', label: 'Programação' },
  { href: '#palestrantes', label: 'Palestrantes' },
  { href: '#folder', label: 'Folder' },
  { href: '#local', label: 'Local' },
  { href: '#investimento', label: 'Investimento' },
];

export default function ImpHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 px-4 pt-3 sm:px-6 lg:px-8 lg:pt-5 ${
        scrolled || open
          ? 'bg-gradient-to-b from-black/50 to-transparent'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-[1180px]">
        <div
          className={`flex h-14 items-center justify-between rounded-full border px-2.5 pl-3 shadow-[0_18px_60px_rgba(0,0,0,0.34)] backdrop-blur-xl transition-all duration-300 lg:h-[64px] lg:px-3 lg:pl-5 ${
            scrolled || open
              ? 'border-white/[0.12] bg-[#050505]/85'
              : 'border-white/[0.10] bg-black/45'
          }`}
        >
          {/* Logo */}
          <a
            href="#"
            onClick={() => setOpen(false)}
            className="flex h-10 w-[128px] flex-none items-center rounded-full sm:w-[144px]"
            aria-label="Instituto Plenum Brasil"
          >
            <Image
              src="/logo-plenum-aberta2.png"
              alt="Instituto Plenum Brasil"
              width={138}
              height={34}
              className="h-auto w-[118px] brightness-0 invert opacity-90 sm:w-[132px]"
            />
          </a>

          {/* Desktop nav */}
          <nav className="hidden xl:flex flex-1 items-center justify-center gap-0.5 px-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-2 text-[13px] font-medium leading-none text-white/64 transition-colors hover:bg-white/[0.08] hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#investimento"
              className="ml-3 inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-black text-black transition-all hover:-translate-y-0.5 hover:shadow-[0_0_24px_rgba(140,212,32,0.42)]"
              style={{ background: '#8bd420' }}
            >
              Inscreva-se
              <ArrowRight className="w-4 h-4" />
            </a>
          </nav>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.06] text-white xl:hidden"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className="overflow-hidden rounded-[28px] bg-black/90 shadow-[0_22px_70px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-all duration-300 xl:hidden"
        style={{ maxHeight: open ? '480px' : '0px' }}
      >
        <nav className="px-4 py-4 flex flex-col gap-1 border-t border-white/[0.06]">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="px-4 py-3 rounded-xl text-white/70 hover:text-white hover:bg-white/[0.06] transition-colors text-base"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#investimento"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-black text-base font-bold"
            style={{ background: '#8bd420' }}
          >
            Inscreva-se
            <ArrowRight className="w-4 h-4" />
          </a>
        </nav>
      </div>
    </header>
  );
}
