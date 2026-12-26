"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

// No Figma os 4 itens ainda se chamam "Home". Aqui seguem os destinos do plano.
const itens = [
  { href: "/", rotulo: "Início", icone: "home" },
  { href: "/grupos", rotulo: "Grupos", icone: "grupos" },
  { href: "/rotina", rotulo: "Rotina", icone: "rotina" },
  { href: "/perfil/eu", rotulo: "Perfil", icone: "perfil" },
] as const;

function Icone({ nome }: { nome: (typeof itens)[number]["icone"] }) {
  if (nome === "home") return <Image src="/figma/home.svg" alt="" width={25} height={25} />;
  const comum = { width: 25, height: 25, viewBox: "0 0 24 24", fill: "none", stroke: "#A6A4A4", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (nome === "grupos")
    return (
      <svg {...comum}>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" />
        <path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.3c2.1.7 3.5 2.8 3.5 5.7" />
      </svg>
    );
  if (nome === "rotina")
    return (
      <svg {...comum}>
        <rect x="4" y="4" width="16" height="17" rx="2" />
        <path d="M8 2.5v3M16 2.5v3M8 11l2.5 2.5L16 9" />
      </svg>
    );
  return (
    <svg {...comum}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
    </svg>
  );
}

export function BottomNav() {
  const path = usePathname();
  const [aberto, setAberto] = useState(false);
  const item = (i: (typeof itens)[number]) => (
    <Link key={i.href} href={i.href} className="flex w-[60px] flex-col items-center gap-[2px]" aria-current={path === i.href ? "page" : undefined}>
      <Icone nome={i.icone} />
      <span className={`font-syne text-[15px] font-semibold ${path === i.href ? "text-white" : "text-white/70"}`}>{i.rotulo}</span>
    </Link>
  );
  return (
    <>
      {aberto && (
        <div className="fixed inset-x-0 bottom-[110px] z-30 mx-auto flex w-full max-w-[440px] justify-center gap-3">
          <Link href="/rotina" className="rounded-[20px] bg-acao px-5 py-2 font-syne font-semibold text-bg shadow">Check-in</Link>
          <Link href="/" className="rounded-[20px] bg-acao px-5 py-2 font-syne font-semibold text-bg shadow">Resenha</Link>
        </div>
      )}
      <nav className="fixed inset-x-0 bottom-0 z-20 mx-auto flex h-[99px] w-full max-w-[440px] items-start justify-around bg-navbar px-4 pt-[18px] shadow-[0_-4px_4px_#00000040]">
        {itens.slice(0, 2).map(item)}
        <button
          onClick={() => setAberto((v) => !v)}
          aria-label="Nova ação"
          aria-expanded={aberto}
          className="flex h-[54px] w-[50px] items-center justify-center rounded-full bg-acao text-[28px] leading-none text-black"
        >
          +
        </button>
        {itens.slice(2).map(item)}
      </nav>
    </>
  );
}
