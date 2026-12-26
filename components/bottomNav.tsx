"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

// Destinos do plano: Início, Grupos, + (Check-in ou Resenha), Rotina, Perfil.
const ITENS = [
  { href: "/home", rotulo: "Início", d: "M3.8 21h16.4M3.8 21V8.5M20.2 21V8.5M1.5 10.5 12 2l10.5 8.5M9.2 21v-8.5h5.6V21" },
  { href: "/grupos", rotulo: "Grupos", d: "M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.3c2.1.7 3.5 2.8 3.5 5.7M12.5 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z" },
  { href: "/rotina", rotulo: "Rotina", d: "M6 4h12a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM8 2.5v3M16 2.5v3M8 12l2.5 2.5L16 10" },
  { href: "/perfil/sergio", rotulo: "Perfil", d: "M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" },
];

export function BottomNav() {
  const path = usePathname();
  const [aberto, setAberto] = useState(false);
  const [visivel, setVisivel] = useState(true);
  const ultimoY = useRef(0);
  const noRodape = useRef(false);

  // Some ao rolar para baixo, volta ao rolar para cima e fica escondida
  // enquanto o rodapé está na tela, para os dois não brigarem por espaço.
  useEffect(() => {
    const rodape = document.querySelector("footer");
    const obs = rodape
      ? new IntersectionObserver(([e]) => {
          noRodape.current = e.isIntersecting;
          setVisivel(!e.isIntersecting);
        })
      : null;
    if (rodape && obs) obs.observe(rodape);

    const rolar = () => {
      const y = window.scrollY;
      if (!noRodape.current) setVisivel(y < ultimoY.current || y < 80);
      ultimoY.current = y;
    };
    window.addEventListener("scroll", rolar, { passive: true });
    return () => {
      window.removeEventListener("scroll", rolar);
      obs?.disconnect();
    };
  }, []);

  const mostrar = visivel || aberto;

  const item = (i: (typeof ITENS)[number]) => {
    const ativo = path === i.href;
    return (
      <Link key={i.href} href={i.href} className={`flex w-14 flex-col items-center gap-1 py-1 ${ativo ? "text-white" : "text-white/60"}`}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d={i.d} />
        </svg>
        <span className="font-syne text-[11px] font-semibold leading-none">{i.rotulo}</span>
      </Link>
    );
  };

  return (
    <>
      {aberto && mostrar && (
        <div className="fixed inset-x-0 bottom-24 z-30 flex justify-center gap-3 md:hidden">
          <Link href="/rotina" className="rounded-full bg-[#A6E7F9] px-5 py-2 font-syne font-semibold text-[#2D2D2D] shadow-lg">Check-in</Link>
          <Link href="/skincare" className="rounded-full bg-[#A6E7F9] px-5 py-2 font-syne font-semibold text-[#2D2D2D] shadow-lg">Resenha</Link>
        </div>
      )}
      <nav className={`fixed inset-x-0 bottom-0 z-20 flex items-center justify-around rounded-t-[22px] bg-[#3B2C2C] px-2 pb-[max(10px,env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-6px_20px_#00000030] transition-transform duration-300 md:hidden ${mostrar ? "translate-y-0" : "translate-y-[140%]"}`}>
        {ITENS.slice(0, 2).map(item)}
        <button
          onClick={() => setAberto((v) => !v)}
          aria-label="Nova ação"
          aria-expanded={aberto}
          className="-mt-7 flex size-[56px] border-4 border-[#3B2C2C] items-center justify-center rounded-full bg-[#A6E7F9] text-3xl text-black shadow-[0_6px_14px_#A6E7F966] transition-transform active:scale-95"
        >
          +
        </button>
        {ITENS.slice(2).map(item)}
      </nav>
    </>
  );
}
